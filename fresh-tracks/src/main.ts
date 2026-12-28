import { Sound } from "./audio/sound.ts";
import { Hud } from "./hud.ts";
import { Controls, type ActionKey } from "./input.ts";
import { ChaseCamera } from "./render/chaseCamera.ts";
import type { FilmLook } from "./render/film.ts";
import { Landmarks } from "./render/landmarks.ts";
import { trackCamera } from "./render/motion.ts";
import { PALETTES, clonePalette, paletteAt } from "./render/palette.ts";
import { detectQuality } from "./render/quality.ts";
import { RideEffects } from "./render/rideEffects.ts";
import { Roster, type RiderId } from "./render/roster.ts";
import { Stage } from "./render/scene.ts";
import { Snowfall } from "./render/snowfall.ts";
import { TerrainView } from "./render/terrainView.ts";
import { RiderPicker } from "./riderPicker.ts";
import { normalizeAngle, riderSpeed, travelHeading, type RiderInput } from "./sim/rider.ts";
import { World, type WorldEvent } from "./sim/world.ts";

const PHYSICS_DT = 1 / 240;
const MAX_FRAME_SECONDS = 0.1;
const BEST_SCORE_KEY = "fresh-tracks:best-score";
const STUCK_HINT_SECONDS = 3;
/** Speeds over which the edges of the frame start to streak, m/s. */
const RUSH_FROM = 16;
const RUSH_FULL = 30;
/** Menus put the mountains out of focus and bring them back at this rate. */
const FOCUS_RESPONSE = 5;
const TITLE_DEFOCUS = 0.55;
/** The title shows the scarf at a good length, whatever the attract run has earned. */
const TITLE_FLOW = 0.45;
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

const world = new World(Math.floor(Math.random() * 1_000_000_000));
const quality = detectQuality();
const stage = new Stage(canvas, quality);
const terrainView = new TerrainView(stage.scene, world.terrain, quality);
const landmarks = new Landmarks(stage.scene, world.terrain);
const roster = new Roster(stage, world.rider);
const effects = new RideEffects(world.terrain);
const snowfall = new Snowfall(effects.grains);
const chase = new ChaseCamera();
const hud = new Hud();
const picker = new RiderPicker();
const controls = new Controls(canvas, titleOverlay);
const sound = new Sound();
const palette = clonePalette(PALETTES[0]);
const look: FilmLook = { exposure: 1, defocus: TITLE_DEFOCUS, rush: 0, shade: 1 };
const attractInput: RiderInput = { steer: 0, tuck: false, brake: 0, jump: false };
const events: WorldEvent[] = [];

let state: GameState = "title";
let accumulator = 0;
let lastFrame = performance.now();
let clock = 0;
let bestScore = Number(localStorage.getItem(BEST_SCORE_KEY) ?? 0) || 0;
let shownZone = palette.name;
let shownLevel = 0;
let stuckSeconds = 0;
let titleRun = true;
let staleFrame = false;

// Dev builds expose the live game for browser-driven checks.
if (import.meta.env.DEV) Object.assign(window, { fresh: { world, stage, controls, roster } });
sound.onTrackChange = (title) => hud.setTrack(title);
chase.snap(world.rider, world.terrain);
picker.onChoice = (id) => {
  startMusic();
  void changeRider(id);
};
void changeRider(picker.choice);

/** A puff of snow covers the change. If a rider cannot be loaded, Sol rides instead. */
async function changeRider(id: RiderId): Promise<void> {
  let changed: boolean;
  picker.showLoading(true);
  try {
    changed = await roster.choose(id);
  } catch (error) {
    console.warn(`Could not load ${id}`, error);
    picker.fallBack("sol");
    changed = await roster.choose("sol");
  }
  // An earlier choice may finish while a later one is still loading.
  if (roster.settled) picker.showLoading(false);
  if (!changed) return;
  effects.burst(world.rider, 0.7, 2.6);
  if (state !== "playing") roster.current.greet();
  // The pause screen shows a frozen frame, which has to be drawn again with the new rider in it.
  if (state === "paused") poseRider(0);
  staleFrame = true;
}

function setState(next: GameState): void {
  state = next;
  titleOverlay.hidden = next !== "title";
  pauseOverlay.hidden = next !== "paused";
  if (next === "playing") {
    roster.fillIn();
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
    controls.cancelTouches();
    sound.suspend();
    hud.setPlaying(false);
  }
}

function handleAction(action: ActionKey): void {
  if (state !== "playing" && (action === "previous" || action === "next")) {
    picker.step(action === "next" ? 1 : -1);
    return;
  }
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

/**
 * Browsers only let audio start from inside an input handler, so the title screen's music
 * begins with the first key or tap rather than on load.
 */
function startMusic(): void {
  if (state === "paused") return;
  sound.start();
  hud.setPlaying(true);
}

for (const type of ["keydown", "pointerdown"]) window.addEventListener(type, startMusic);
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

function handleEvent(event: WorldEvent): void {
  const rider = world.rider;
  roster.current.react(event);
  switch (event.kind) {
    case "pop":
      sound.pop(event.strength);
      effects.burst(rider, 0.12 + event.strength * 0.2, 1.4);
      break;
    case "land":
      if (event.airTime < 0.3) break;
      sound.land(event.impact);
      chase.addShake(Math.min(0.6, event.impact * 0.06));
      effects.burst(rider, Math.min(1, 0.2 + event.impact * 0.09), 2.6);
      break;
    case "wipeout":
      hud.popup("wipeout", "wipeout");
      sound.wipeout();
      chase.addShake(0.8);
      effects.burst(rider, 1, 3.8);
      break;
    case "hit":
      if (!event.wipeout) sound.bump(event.speed);
      if (event.obstacle.kind === "pine") effects.shakePine(event.obstacle);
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

function updatePalette(): void {
  paletteAt(world.distance, palette);
  stage.applyPalette(palette, clock);
  terrainView.applyPalette(palette);
  snowfall.setDensity(palette.snowfall);
  look.exposure = palette.exposure;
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
  hud.popup(window.matchMedia("(pointer: coarse)").matches ? "drag up to push off" : "hold W to push off", "flow");
}

function poseRider(dt: number): void {
  const title = state === "title";
  roster.current.update(world.terrain, title ? TITLE_FLOW : world.style.flow, stage.camera.position, dt, title);
}

function focusOn(defocus: number, shade: number, dt: number): void {
  const blend = 1 - Math.exp(-FOCUS_RESPONSE * dt);
  look.defocus += (defocus - look.defocus) * blend;
  look.shade += (shade - look.shade) * blend;
  if (Math.abs(defocus - look.defocus) < 0.01) look.defocus = defocus;
}

function frame(now: number): void {
  requestAnimationFrame(frame);
  // A frame's timestamp can be older than the moment the clock was started, and a negative step wrecks the rider's pose.
  const dt = Math.max(0, Math.min(MAX_FRAME_SECONDS, (now - lastFrame) / 1000));
  lastFrame = now;
  for (const action of controls.takeActions()) handleAction(action);
  if (state === "paused") {
    // Keep drawing only until the frozen scene has gone soft behind the menu.
    if (look.defocus === 1 && !staleFrame) return;
    staleFrame = false;
    focusOn(1, 0, dt);
    stage.render(effects, look, dt);
    return;
  }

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
  const speed = riderSpeed(rider);
  updatePalette();
  const snow = effects.update(rider, dt);
  sound.update({ speed, carve: snow.carve, skid: snow.skid, powder: rider.powder, airTime: rider.airTime, airborne: rider.airborne });

  terrainView.update(rider.x, rider.z);
  landmarks.update(rider.x, rider.z, clock);
  poseRider(dt);
  const { point, amount } = roster.current.skim;
  effects.skim(rider, point, amount, dt);
  chase.update(stage.camera, rider, world.terrain, dt, state === "title");
  trackCamera(stage.camera.position, dt);
  stage.follow(world.terrain);
  effects.flush();
  terrainView.drawTracks(stage.renderer, rider);
  hud.update(world.style, Math.max(bestScore, world.style.total), world.distance, speed);
  if (state === "title") focusOn(TITLE_DEFOCUS, 1, dt);
  else focusOn(0, 0, dt);
  look.rush = Math.max(0, Math.min(1, (speed - RUSH_FROM) / (RUSH_FULL - RUSH_FROM)));
  stage.render(effects, look, dt);
}

requestAnimationFrame(frame);
