import "./style.css";
import { createSound } from "./audio.ts";
import { createInput } from "./input.ts";
import { createStage } from "./render/scene.ts";
import { createView } from "./render/view.ts";
import { TICK_SECONDS } from "./sim/layout.ts";
import { parseSave, restoreWorld, snapshotWorld } from "./sim/save.ts";
import { createWorld, stepWorld } from "./sim/world.ts";

// A long pause (tab hidden, debugger) resumes from where it was instead of fast-forwarding.
const MAX_FRAME_SECONDS = 0.1;
const CASH_BUMP_KEYFRAMES: Keyframe[] = [{ transform: "scale(1.15)" }, { transform: "scale(1)" }];
const CASH_BUMP_MILLISECONDS = 180;
const SAVE_KEY = "tall-order-save";
const SAVE_INTERVAL_MILLISECONDS = 2000;

function requireElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing #${id}`);
  return element;
}

function readSavedJson(): unknown {
  const text = localStorage.getItem(SAVE_KEY);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch (error) {
    // A corrupted save starts a new game rather than blocking the page.
    if (error instanceof SyntaxError) return null;
    throw error;
  }
}

const canvas = requireElement("game");
if (!(canvas instanceof HTMLCanvasElement)) throw new Error("#game must be a canvas");
const cashLabel = requireElement("cash");
const cashPill = requireElement("cash-pill");
const hint = requireElement("hint");
const resetButton = requireElement("reset");

const world = createWorld(Date.now() >>> 0);
const save = parseSave(readSavedJson());
if (save) restoreWorld(world, save);

// Turned off by a reset, so the page unload that follows cannot write the old world back.
let savingEnabled = true;

function writeSave(): void {
  if (!savingEnabled) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(snapshotWorld(world)));
}

window.setInterval(writeSave, SAVE_INTERVAL_MILLISECONDS);
window.addEventListener("pagehide", writeSave);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") writeSave();
});
resetButton.addEventListener("click", () => {
  if (!window.confirm("Reset all progress and start a new farm?")) return;
  savingEnabled = false;
  localStorage.removeItem(SAVE_KEY);
  window.location.reload();
});

const stage = createStage(canvas);
const view = createView(stage, world);
const sound = createSound();
const input = createInput(canvas, { base: requireElement("joystick"), knob: requireElement("joystick-knob") }, () => {
  sound.start();
  hint.classList.add("gone");
});

stage.resize();
window.addEventListener("resize", () => stage.resize());

let shownWallet = 0;
let accumulator = 0;
let lastFrameAt = performance.now();

function frame(now: number): void {
  const frameSeconds = Math.min((now - lastFrameAt) / 1000, MAX_FRAME_SECONDS);
  lastFrameAt = now;
  accumulator += frameSeconds;
  const move = input.read();
  while (accumulator >= TICK_SECONDS) {
    stepWorld(world, TICK_SECONDS, move);
    accumulator -= TICK_SECONDS;
  }
  sound.play(world.events);
  view.update(frameSeconds);
  world.events.length = 0;

  if (world.wallet !== shownWallet) {
    if (world.wallet > shownWallet) cashPill.animate(CASH_BUMP_KEYFRAMES, { duration: CASH_BUMP_MILLISECONDS, easing: "ease-out" });
    shownWallet = world.wallet;
    cashLabel.textContent = `${shownWallet}`;
  }

  stage.renderer.render(stage.scene, stage.camera);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
