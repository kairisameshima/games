import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createRider,
  normalizeAngle,
  riderSpeed,
  stepRider,
  travelHeading,
  type RiderEvent,
  type RiderInput,
  type RiderState,
  type Snowfield,
} from "../src/sim/rider.ts";
import { StyleScore, type StyleEvent } from "../src/sim/style.ts";
import { CHUNK_SIZE, CLEAR_LANE_HALF_WIDTH, Terrain, type SlopeGradient } from "../src/sim/terrain.ts";
import { World, type WorldEvent } from "../src/sim/world.ts";

const DT = 1 / 240;
const GRADE = 0.3;
const idle: RiderInput = { steer: 0, tuck: false, brake: 0, jump: false };

/** An even groomed slope falling toward +z. */
const plane: Snowfield = {
  height: (_x, z) => -GRADE * z,
  gradient: (_x, _z, out: SlopeGradient) => {
    out.x = 0;
    out.z = -GRADE;
    return out;
  },
  powderDepth: () => 0,
};

function ride(rider: RiderState, seconds: number, policy: (time: number, rider: RiderState) => RiderInput, events: RiderEvent[] = []) {
  for (let step = 0; step < Math.round(seconds / DT); step++) stepRider(rider, policy(step * DT, rider), plane, DT, events);
  return events;
}

function riderOnPlane(speed: number, heading = 0): RiderState {
  return createRider(plane, 0, 0, heading, speed);
}

test("the run is a valley that keeps falling downhill", () => {
  const terrain = new Terrain(11);
  for (let z = 0; z < 5000; z += 250) {
    const center = terrain.runCenter(z);
    const floor = terrain.height(center, z);
    assert.ok(terrain.height(center, z + 200) < floor - 30, `no fall at z=${z}`);
    const wallOffset = terrain.runHalfWidth(z) + 70;
    assert.ok(terrain.height(center + wallOffset, z) > floor + 15, `no left wall at z=${z}`);
    assert.ok(terrain.height(center - wallOffset, z) > floor + 15, `no right wall at z=${z}`);
  }
});

test("obstacles regenerate identically and never block the centre lane", () => {
  const terrain = new Terrain(5);
  const again = new Terrain(5);
  let checked = 0;
  for (let cz = 0; cz < 40; cz++) {
    const cx = Math.floor(terrain.runCenter((cz + 0.5) * CHUNK_SIZE) / CHUNK_SIZE);
    for (let dx = -2; dx <= 2; dx++) {
      const obstacles = terrain.chunkObstacles(cx + dx, cz);
      assert.deepEqual(obstacles, again.chunkObstacles(cx + dx, cz));
      for (const obstacle of obstacles) {
        const offset = Math.abs(obstacle.x - terrain.runCenter(obstacle.z));
        assert.ok(offset - obstacle.radius > CLEAR_LANE_HALF_WIDTH, `obstacle ${obstacle.id} in the lane`);
        checked++;
      }
    }
  }
  assert.ok(checked > 500, `only ${checked} obstacles generated`);
});

test("pointing straight down settles at a cruising speed, and tucking runs faster", () => {
  const cruising = riderOnPlane(5);
  ride(cruising, 40, () => idle);
  const tucked = riderOnPlane(5);
  ride(tucked, 40, () => ({ ...idle, tuck: true }));
  assert.ok(riderSpeed(cruising) > 17 && riderSpeed(cruising) < 26, `cruise ${riderSpeed(cruising)} m/s`);
  assert.ok(riderSpeed(tucked) > riderSpeed(cruising) + 4, `tuck ${riderSpeed(tucked)} m/s`);
});

test("a held turn at speed carves across the hill without skidding", () => {
  const rider = riderOnPlane(18);
  let worstSkid = 0;
  ride(rider, 2, (_time, state) => {
    worstSkid = Math.max(worstSkid, state.skidSpeed);
    return { ...idle, steer: -1 };
  });
  assert.ok(travelHeading(rider) > 70 * (Math.PI / 180), `turned ${(travelHeading(rider) * 180) / Math.PI}°`);
  assert.ok(worstSkid < 0.5, `skidded at ${worstSkid} m/s`);
});

test("a slash throws the board sideways and scrubs off speed", () => {
  const rider = riderOnPlane(18);
  let widestSkid = 0;
  ride(rider, 2.5, (_time, state) => {
    widestSkid = Math.max(widestSkid, state.skidSpeed);
    return { ...idle, brake: 1 };
  });
  assert.ok(riderSpeed(rider) < 4, `still at ${riderSpeed(rider)} m/s`);
  assert.ok(widestSkid > 8, `widest skid ${widestSkid} m/s`);
});

test("a charged pop leaves the snow and lands clean", () => {
  const rider = riderOnPlane(12);
  const events = ride(rider, 3, (time) => ({ ...idle, jump: time < 0.4 }));
  const landing = events.find((event) => event.kind === "land");
  assert.ok(events.some((event) => event.kind === "pop"));
  assert.ok(landing && landing.kind === "land" && landing.airTime > 0.8, `landing ${JSON.stringify(landing)}`);
  assert.ok(!events.some((event) => event.kind === "wipeout"));
});

test("spinning a full turn in the air lands as a 360", () => {
  const rider = riderOnPlane(12);
  const events = ride(rider, 3.5, (time, state) => ({
    ...idle,
    jump: time < 0.4,
    steer: state.airborne && state.spin < Math.PI * 2 - 0.15 ? -1 : 0,
  }));
  const landing = events.find((event) => event.kind === "land");
  assert.ok(landing && landing.kind === "land" && landing.spinDegrees === 360, `landing ${JSON.stringify(landing)}`);
});

test("touching down sideways wipes out, then the rider gets back up", () => {
  // Falling faster than the slope drops away, so it touches down before the board can straighten.
  const rider = { ...riderOnPlane(12), y: 0.05, vy: -8, airborne: true, heading: Math.PI / 2 };
  const events = ride(rider, 2.5, () => idle);
  assert.ok(events.some((event) => event.kind === "wipeout" && event.cause === "landing"));
  assert.ok(rider.wipeoutSeconds === 0 && !rider.airborne, "rider never got back up");
});

function carvingRider(yawRate: number): RiderState {
  return { ...riderOnPlane(15), yawRate, carveAccel: 10, skidSpeed: 0 };
}

test("alternating carves link into a chain and build flow", () => {
  const style = new StyleScore();
  const events: StyleEvent[] = [];
  const phases = [carvingRider(1), carvingRider(-1), carvingRider(1), riderOnPlane(15)];
  for (const state of phases) {
    for (let step = 0; step < Math.round(1.4 / DT); step++) style.update(state, DT, events);
  }
  const carves = events.filter((event) => event.kind === "carve");
  assert.deepEqual(
    carves.map((event) => event.kind === "carve" && event.link),
    [1, 2, 3],
  );
  assert.ok(style.flow > 0.15, `flow ${style.flow}`);
  style.wipeout(events);
  assert.ok(style.flow < 0.15, `flow kept ${style.flow}`);
});

test("riding head-on into a pine wipes out, brushing it slowly does not", () => {
  const world = new World(3);
  const pine = [...Array(30).keys()]
    .flatMap((cz) => world.terrain.chunkObstacles(Math.floor(world.terrain.runCenter(cz * CHUNK_SIZE) / CHUNK_SIZE) + 1, cz))
    .find((obstacle) => obstacle.kind === "pine")!;
  const aim = (speed: number) => {
    world.respawn();
    Object.assign(world.rider, createRider(world.terrain, pine.x, pine.z - 3, 0, speed));
  };

  aim(16);
  const fast: WorldEvent[] = [];
  for (let step = 0; step < 120; step++) world.step(idle, DT, fast);
  assert.ok(fast.some((event) => event.kind === "hit" && event.wipeout));
  assert.ok(world.rider.wipeoutSeconds > 0);

  aim(3);
  const slow: WorldEvent[] = [];
  for (let step = 0; step < 480; step++) world.step(idle, DT, slow);
  assert.ok(slow.some((event) => event.kind === "hit" && !event.wipeout));
  assert.ok(!slow.some((event) => event.kind === "wipeout"));
});

test("a rider following the centre line gets 2 km down any seed without wiping out", () => {
  for (const seed of [1, 9, 77, 2024]) {
    const world = new World(seed);
    const events: WorldEvent[] = [];
    const lookAhead = 14;
    let seconds = 0;
    while (world.distance < 2000 && seconds < 400) {
      const rider = world.rider;
      const targetX = world.terrain.runCenter(rider.z + lookAhead);
      const wanted = Math.atan2(targetX - rider.x, lookAhead);
      const error = normalizeAngle(wanted - travelHeading(rider));
      const input = { ...idle, steer: Math.max(-1, Math.min(1, -error * 3)), brake: riderSpeed(rider) > 20 ? 0.4 : 0 };
      world.step(input, DT, events);
      seconds += DT;
    }
    assert.ok(world.distance >= 2000, `seed ${seed} stalled at ${world.distance.toFixed(0)} m`);
    const wipeouts = events.filter((event) => event.kind === "wipeout");
    assert.equal(wipeouts.length, 0, `seed ${seed}: ${JSON.stringify(wipeouts)}`);
  }
});
