import assert from "node:assert/strict";
import { after, test } from "node:test";
import { resolve } from "node:path";
import { createServer } from "vite";

const server = await createServer({
  root: resolve(import.meta.dirname, ".."),
  configFile: false,
  server: { middlewareMode: true, watch: null, hmr: false },
  appType: "custom",
});
/** @type {typeof import('../src/ship-of-the-line/simulation.ts')} */
const { createSimulation } = await server.ssrLoadModule("/src/ship-of-the-line/simulation.ts");

// Crossing three decks through combat traffic can take a carpenter two minutes or more; a site left
// undone for three means work has stalled.
const STALLED_WORK_SECONDS = 180;

after(async () => { await server.close(); });

/** @param {ReturnType<typeof createSimulation>} simulation @param {number} seconds @param {() => void} [observe] */
function run(simulation, seconds, observe) {
  const end = simulation.state.time + seconds;
  while (simulation.state.time < end) {
    simulation.update(.1);
    observe?.();
  }
}

/** @param {{ fireAtWill?: boolean }} [options] */
function action({ fireAtWill = true } = {}) {
  const simulation = createSimulation();
  simulation.command({ type: "stations", active: true });
  simulation.command({ type: "engage", active: true });
  if (fireAtWill) simulation.command({ type: "fireAtWill", active: true });
  return simulation;
}

test("ready parties answer every hole, fire and cut rope at quarters without being ordered", { timeout: 120_000 }, () => {
  const simulation = action();
  const born = new Map(), answered = new Map(), resolved = new Set();
  run(simulation, 300, () => {
    const state = simulation.state;
    for (const site of state.damage) {
      if (!born.has(site.id)) born.set(site.id, { kind: site.kind, time: state.time });
      if (site.workers.length && !answered.has(site.id)) answered.set(site.id, state.time - born.get(site.id).time);
    }
    for (const id of born.keys()) if (!state.damage.some(site => site.id === id)) resolved.add(id);
  });
  assert.equal(simulation.state.repairing, false);
  const kinds = new Set([...born.values()].map(site => site.kind));
  assert.deepEqual([...kinds].sort(), ["fire", "hole", "rigging"], "the action produced every kind of damage");
  const slow = [...born.keys()].filter(id => !(answered.get(id) <= 1));
  assert.deepEqual(slow, [], "damage sites nobody was sent to within a second");
  const overdue = [...born].filter(([id, site]) => site.time < simulation.state.time - STALLED_WORK_SECONDS && !resolved.has(id))
    .map(([id, site]) => `${site.kind} ${id}`);
  assert.deepEqual(overdue, [], "damage sites left unrepaired for three minutes");
});

test("a badly wounded gunner walks below to the surgeon and his gun is manned again at once", { timeout: 120_000 }, () => {
  const simulation = action();
  const crew = simulation.state.crew;
  /** @type {{ id: number, gun: number, crewAfter: number } | null} */
  let casualty = null;
  const stationBefore = new Map();
  run(simulation, 300, () => {
    if (casualty) return;
    for (const member of crew) {
      if (member.task === "wounded" && stationBefore.get(member.id) >= 0 && member.role === "gunner") {
        const gun = stationBefore.get(member.id);
        casualty = { id: member.id, gun, crewAfter: simulation.state.guns[gun].crew.length };
        return;
      }
      stationBefore.set(member.id, member.duty === "gun" ? member.station : -1);
    }
  });
  assert.ok(casualty, "no gunner was badly wounded in the action");
  assert.ok(!simulation.state.guns[casualty.gun].crew.includes(casualty.id), "the wounded man is still counted in his gun's crew");
  assert.equal(casualty.crewAfter, 4, "his gun was not made up again in the same moment");
  const wounded = crew[casualty.id];
  run(simulation, 150, () => {});
  const recovered = wounded.task !== "wounded";
  const inCockpit = !wounded.moving && Math.abs(wounded.position.y - 1) < .2 && wounded.position.x > 20;
  assert.ok(recovered || inCockpit, `wounded man ${wounded.id} is neither with the surgeon nor back at duty`);
});

test("brace trimmers haul while the ship comes round and stand by once she is steady", { timeout: 120_000 }, () => {
  const simulation = createSimulation();
  simulation.command({ type: "stations", active: true });
  run(simulation, 450);
  const atPost = member => !member.moving
    && Math.hypot(member.position.x - member.destination.x, member.position.z - member.destination.z) < .4;
  const trimmers = simulation.state.crew.filter(member => member.duty === "brace trimmer");
  assert.ok(trimmers.filter(atPost).length >= 40, "the brace trimmers did not reach their posts");
  assert.ok(trimmers.filter(atPost).every(member => member.task === "stand by"));
  simulation.command({ type: "heading", degrees: 140 });
  run(simulation, 1);
  // A trimmer shouldered off his place steps back to it before he takes hold again.
  assert.ok(trimmers.filter(atPost).every(member => member.task === "haul braces"), "trimmers are not hauling while she turns");
  run(simulation, 120);
  assert.ok(Math.abs(((simulation.state.ship.heading - 140 + 540) % 360) - 180) < 2, "the ship never came round");
  assert.ok(trimmers.filter(atPost).every(member => member.task === "stand by"), "trimmers are still hauling with the ship steady");
});

test("marines fire on the enemy for show without touching her crew", { timeout: 120_000 }, () => {
  const simulation = action({ fireAtWill: false });
  let lastEvent = 0, muskets = 0;
  run(simulation, 300, () => {
    for (const event of simulation.state.events) {
      if (event.id <= lastEvent) continue;
      lastEvent = event.id;
      if (event.kind === "musket") muskets++;
    }
  });
  assert.ok(muskets > 20, `only ${muskets} musket shots in five minutes of action`);
  assert.ok(simulation.state.crew.some(member => member.task === "fire musket"));
  assert.equal(simulation.state.enemy.crewHealth, 100);
});
