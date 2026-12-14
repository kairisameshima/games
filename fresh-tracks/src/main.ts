import { Color } from "three";
import { Sound } from "./audio/sound.ts";
import { Hud } from "./hud.ts";
import { Controls, type ActionKey } from "./input.ts";
import { ChaseCamera } from "./render/chaseCamera.ts";
import { CarveTrail, GLINT_STYLE, ParticlePool, POWDER_STYLE } from "./render/effects.ts";
import { PALETTES, clonePalette, paletteAt } from "./render/palette.ts";
import { RiderModel } from "./render/riderModel.ts";
import { Stage } from "./render/scene.ts";
import { Snowfall } from "./render/snowfall.ts";
import { TerrainView } from "./render/terrainView.ts";
import { RIDER, normalizeAngle, riderSpeed, travelHeading, type RiderInput } from "./sim/rider.ts";
import type { Obstacle } from "./sim/terrain.ts";
import { World, type WorldEvent } from "./sim/world.ts";

const PHYSICS_DT = 1 / 240;
const MAX_FRAME_SECONDS = 0.1;
const BEST_SCORE_KEY = "fresh-tracks:best-score";
const CARVE_SPRAY_PER_SECOND = 90;
const SKID_SPRAY_PER_SECOND = 320;
const TUMBLE_SPRAY_PER_SECOND = 140;
const GLINT_SHARE = 0.3;
/** The board's half-length: a fully sideways board cuts a groove this wide either side. */
const BOARD_HALF_LENGTH = 0.75;
const GROOVE_HALF_WIDTH = 0.13;
const STUCK_HINT_SECONDS = 3;
/** Attract mode on the title screen: weave gently around the run's centre line. */
const ATTRACT_WEAVE_METRES = 9;
const ATTRACT_WEAVE_RATE = 0.8;
const ATTRACT_LOOK_AHEAD = 14;

/** Scoring events, which the title screen's attract run keeps quiet. */
const STYLE_EVENT_KINDS: WorldEvent["kind"][] = ["carve", "trick", "close", "flow"];

type GameState = "title" | "playing" | "paused";

const canvas = document.getElementById("game") as HTMLCanvasElement;
const titleOverlay = document.getElementById("title")!;
const pauseOverlay = document.getElementById("pause")!;
const touchControls = document.getElementById("touch")!;

const world = new World(Math.floor(Math.random() * 1_000_000_000));
const stage = new Stage(canvas);
const terrainView = new TerrainView(stage.scene, world.terrain);
const riderModel = new RiderModel();
stage.scene.add(riderModel.root);
const trail = new CarveTrail(stage.scene);
const powder = new ParticlePool(stage.scene, POWDER_STYLE);
const glints = new ParticlePool(stage.scene, GLINT_STYLE);
const snowfall = new Snowfall(stage.scene);
const chase = new ChaseCamera();
const hud = new Hud();
const controls = new Controls();
const sound = new Sound();
const palette = clonePalette(PALETTES[0]);
const glintColor = new Color();
const attractInput: RiderInput = { steer: 0, tuck: false, brake: 0, jump: false };
const events: WorldEvent[] = [];

let state: GameState = "title";
let accumulator = 0;
let lastFrame = performance.now();
let clock = 0;
let bestScore = Number(localStorage.getItem(BEST_SCORE_KEY) ?? 0) || 0;
let shownZone = palette.name;
let shownLevel = 0;
let sprayDebt = 0;
let stuckSeconds = 0;
let titleRun = true;

if (window.matchMedia("(pointer: coarse)").matches) touchControls.hidden = false;
// Dev builds expose the live game for browser-driven checks.
if (import.meta.env.DEV) Object.assign(window, { fresh: { world, stage, controls } });
sound.onTrackChange = (title) => hud.setTrack(title);
chase.snap(world.rider, world.terrain);

function setState(next: GameState): void {
  state = next;
  titleOverlay.hidden = next !== "title";
  pauseOverlay.hidden = next !== "paused";
  if (next === "playing") {
    // The title screen's attract run does not count toward the player's score.
    if (titleRun) {
      titleRun = false;
      world.style.reset();
      sound.setFlowLevel(0);
    }
    sound.start();
    hud.setPlaying(true);
    lastFrame = performance.now();
  } else if (next === "paused") {
    sound.suspend();
    hud.setPlaying(false);
  }
}

function handleAction(action: ActionKey): void {
  if (state === "title") {
    if (action === "mute") sound.toggleMute();
    else setState("playing");
    return;
  }
  if (action === "pause") setState(state === "paused" ? "playing" : "paused");
  else if (action === "mute") sound.toggleMute();
  else if (action === "reset" && state === "playing") world.respawn();
  else if (action === "start" && state === "paused") setState("playing");
}

// Browsers only let audio start from inside an input handler, so the title screen's music
// begins with the first key or tap rather than on load.
for (const type of ["keydown", "pointerdown"]) {
  window.addEventListener(type, () => {
    if (state === "paused") return;
    sound.start();
    hud.setPlaying(true);
  });
}
titleOverlay.addEventListener("pointerdown", () => controls.pushAction("start"));
document.getElementById("resume")!.addEventListener("click", () => setState("playing"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden && state === "playing") setState("paused");
});
window.addEventListener("resize", () => stage.resize());

function updateAttractInput(): RiderInput {
  const rider = world.rider;
  const targetX = world.terrain.runCenter(rider.z + ATTRACT_LOOK_AHEAD) + Math.sin(clock * ATTRACT_WEAVE_RATE) * ATTRACT_WEAVE_METRES;
  const error = normalizeAngle(Math.atan2(targetX - rider.x, ATTRACT_LOOK_AHEAD) - travelHeading(rider));
  attractInput.steer = rider.airborne ? 0 : Math.max(-1, Math.min(1, -error * 3));
  attractInput.brake = riderSpeed(rider) > 19 ? 0.3 : 0;
  return attractInput;
}

/** A burst of powder thrown outward from a point, for landings, wipeouts and pops. */
function burst(x: number, y: number, z: number, count: number, spread: number, rise: number): void {
  const rider = world.rider;
  for (let index = 0; index < count; index++) {
    const angle = Math.random() * Math.PI * 2;
    const outward = spread * (0.4 + Math.random() * 0.6);
    powder.emit(
      x + Math.cos(angle) * 0.4,
      y + 0.15,
      z + Math.sin(angle) * 0.4,
      rider.vx * 0.3 + Math.cos(angle) * outward,
      rise * (0.5 + Math.random()),
      rider.vz * 0.3 + Math.sin(angle) * outward,
      0.8 + Math.random() * 0.8,
      0.2 + Math.random() * 0.2,
      0.8 + Math.random() * 0.8,
      0.45,
    );
  }
}

/** Snow shaken loose from a pine's branches when the rider clips it. */
function shakePine(obstacle: Obstacle): void {
  const ground = world.terrain.height(obstacle.x, obstacle.z);
  for (let index = 0; index < 36; index++) {
    powder.emit(
      obstacle.x + (Math.random() - 0.5) * 3 * obstacle.scale,
      ground + (1.5 + Math.random() * 4) * obstacle.scale,
      obstacle.z + (Math.random() - 0.5) * 3 * obstacle.scale,
      (Math.random() - 0.5) * 1.5,
      -0.5 - Math.random(),
      (Math.random() - 0.5) * 1.5,
      1.4 + Math.random() * 1.2,
      0.3,
      1 + Math.random(),
      0.55,
    );
  }
}

function handleEvent(event: WorldEvent): void {
  const rider = world.rider;
  switch (event.kind) {
    case "pop":
      sound.pop(event.strength);
      burst(rider.x, rider.y, rider.z, 8 + Math.round(event.strength * 10), 2, 1.5);
      break;
    case "land":
      if (event.airTime < 0.3) break;
      sound.land(event.impact);
      chase.addShake(Math.min(0.6, event.impact * 0.06));
      burst(rider.x, rider.y, rider.z, 14 + Math.round(event.impact * 5), 3 + event.impact * 0.4, 2.5);
      break;
    case "wipeout":
      hud.popup("wipeout", "wipeout");
      sound.wipeout();
      chase.addShake(0.8);
      burst(rider.x, rider.y, rider.z, 70, 5, 4);
      break;
    case "hit":
      if (!event.wipeout) sound.bump(event.speed);
      if (event.obstacle.kind === "pine") shakePine(event.obstacle);
      chase.addShake(Math.min(0.5, event.speed * 0.08));
      break;
    case "carve":
      hud.popup(event.link > 1 ? `linked ×${event.link}  +${event.points}` : `carve +${event.points}`, "carve");
      sound.chime(Math.min(event.link, 8));
      break;
    case "trick":
      hud.popup(`${event.label}  +${event.points}`, "trick");
      sound.flourish(3, 4);
      break;
    case "close":
      hud.popup(`close!  +${event.points}`, "close");
      sound.close();
      break;
    case "flow":
      sound.setFlowLevel(event.level);
      if (event.level > shownLevel) {
        hud.popup(`flow ×${event.level + 1}`, "flow");
        sound.flourish(event.level * 2, 4);
      }
      shownLevel = event.level;
      break;
  }
}

/** Grooves, powder spray and glints from the board; returns how hard it carves and skids for the sound. */
function updateSnowEffects(dt: number): { carve: number; skid: number } {
  const rider = world.rider;
  const terrain = world.terrain;
  const speed = riderSpeed(rider);
  const onSnow = !rider.airborne;
  const tumbling = rider.wipeoutSeconds > 0;
  const depth = terrain.powderDepth(rider.x, rider.z);
  const carve = onSnow && !tumbling ? Math.min(1, rider.carveAccel / RIDER.carveAccelLimit) * Math.min(1, speed / 14) : 0;
  const skid = onSnow && !tumbling ? Math.min(1, rider.skidSpeed / 6) : 0;

  if (onSnow && !tumbling && speed > 0.5) {
    const slip = Math.abs(Math.sin(rider.heading - travelHeading(rider)));
    const halfWidth = GROOVE_HALF_WIDTH + BOARD_HALF_LENGTH * slip;
    trail.track(rider.x, rider.z, halfWidth, (0.45 + 0.3 * carve + 0.2 * skid) * (0.75 + 0.4 * depth), terrain);
  } else trail.lift();
  trail.flush();

  const rate =
    (carve * CARVE_SPRAY_PER_SECOND * (0.35 + depth) + skid * SKID_SPRAY_PER_SECOND * (0.6 + depth)) * Math.min(1, speed / 6) +
    (tumbling && onSnow ? TUMBLE_SPRAY_PER_SECOND * Math.min(1, speed / 5) : 0);
  sprayDebt += rate * dt;
  if (sprayDebt < 1) return { carve, skid };

  // Carves throw snow off the outside of the turn; skids push it ahead along the slide.
  const sinH = Math.sin(rider.heading);
  const cosH = Math.cos(rider.heading);
  const turnOutside = rider.yawRate > 0 ? -1 : 1;
  const travelX = speed > 0.1 ? rider.vx / speed : 0;
  const travelZ = speed > 0.1 ? rider.vz / speed : 0;
  const skidShare = skid / Math.max(0.001, skid + carve);
  const outwardX = cosH * turnOutside * (1 - skidShare) + travelX * skidShare;
  const outwardZ = -sinH * turnOutside * (1 - skidShare) + travelZ * skidShare;
  const tailX = rider.x - sinH * 0.4;
  const tailZ = rider.z - cosH * 0.4;
  const throwSpeed = 2 + speed * 0.28 + skid * 3;
  while (sprayDebt >= 1) {
    sprayDebt--;
    const along = (Math.random() - 0.5) * 1.2;
    const x = tailX + sinH * along;
    const z = tailZ + cosH * along;
    const kick = throwSpeed * (0.4 + Math.random() * 0.8);
    const vx = rider.vx * 0.45 + outwardX * kick + (Math.random() - 0.5) * 2;
    const vy = 1.2 + Math.random() * (2.5 + skid * 3 + depth * 2);
    const vz = rider.vz * 0.45 + outwardZ * kick + (Math.random() - 0.5) * 2;
    powder.emit(x, rider.y + 0.1, z, vx, vy, vz, 0.6 + Math.random() * 0.8, 0.12 + Math.random() * 0.14, 0.45 + depth * 0.6 + skid * 0.45 + Math.random() * 0.4, 0.36 + 0.16 * depth);
    if (Math.random() < GLINT_SHARE) glints.emit(x, rider.y + 0.2, z, vx * 1.1, vy * 1.2, vz * 1.1, 0.4 + Math.random() * 0.6, 0.09, 0.05, 0.9);
  }
  return { carve, skid };
}

function updatePalette(): void {
  paletteAt(world.distance, palette);
  stage.applyPalette(palette);
  terrainView.applyPalette(palette);
  trail.material.color.copy(palette.trail);
  powder.color.copy(palette.spray);
  glints.color.copy(glintColor.copy(palette.sun).multiplyScalar(1.6));
  if (palette.name !== shownZone) {
    shownZone = palette.name;
    hud.announceZone(palette.name);
  }
}

function updateStuckHint(dt: number): void {
  const rider = world.rider;
  stuckSeconds = state === "playing" && riderSpeed(rider) < 1 && rider.wipeoutSeconds <= 0 ? stuckSeconds + dt : 0;
  if (stuckSeconds < STUCK_HINT_SECONDS) return;
  stuckSeconds = -STUCK_HINT_SECONDS;
  hud.popup("hold W to push off", "flow");
}

function frame(now: number): void {
  requestAnimationFrame(frame);
  const dt = Math.min(MAX_FRAME_SECONDS, (now - lastFrame) / 1000);
  lastFrame = now;
  for (const action of controls.takeActions()) handleAction(action);
  if (state === "paused") return;

  clock += dt;
  controls.update(dt);
  const input = state === "playing" ? controls.state : updateAttractInput();
  accumulator += dt;
  while (accumulator >= PHYSICS_DT) {
    world.step(input, PHYSICS_DT, events);
    accumulator -= PHYSICS_DT;
  }
  for (const event of events) {
    if (state === "title" && STYLE_EVENT_KINDS.includes(event.kind)) continue;
    handleEvent(event);
  }
  events.length = 0;
  if (state === "playing" && world.style.total > bestScore) {
    bestScore = world.style.total;
    localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
  }
  updateStuckHint(dt);

  const rider = world.rider;
  const snow = updateSnowEffects(dt);
  sound.update({ speed: riderSpeed(rider), carve: snow.carve, skid: snow.skid, airTime: rider.airTime, airborne: rider.airborne });

  terrainView.update(rider.x, rider.z);
  updatePalette();
  riderModel.update(rider, world.terrain, dt, state === "title");
  chase.update(stage.camera, rider, world.terrain, dt, state === "title");
  stage.follow(rider.x, rider.y, rider.z);
  powder.update(dt, stage.fog);
  glints.update(dt, stage.fog);
  snowfall.update(clock, stage.camera.position, palette.spray, palette.snowfall, stage.renderer.domElement.height);
  hud.update(world.style, Math.max(bestScore, world.style.total), world.distance, riderSpeed(rider));
  stage.render();
}

requestAnimationFrame(frame);
