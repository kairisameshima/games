import "./style.css";
import { createSound } from "./audio.ts";
import { createInput } from "./input.ts";
import { createStage } from "./render/scene.ts";
import { createView } from "./render/view.ts";
import { TICK_SECONDS } from "./sim/layout.ts";
import { offlineEarnings, parseSave, restoreWorld, snapshotWorld, soldFarmSave, type OfflineEarnings } from "./sim/save.ts";
import { createWorld, stepWorld } from "./sim/world.ts";

// A long pause (tab hidden, debugger) resumes from where it was instead of fast-forwarding.
const MAX_FRAME_SECONDS = 0.1;
const CASH_BUMP_KEYFRAMES: Keyframe[] = [{ transform: "scale(1.15)" }, { transform: "scale(1)" }];
const CASH_BUMP_MILLISECONDS = 180;
const SAVE_KEY = "tall-order-save";
const SAVE_INTERVAL_MILLISECONDS = 2000;
const ORDER_NOTICE_SECONDS = 2.5;
const GREYSCALE_KEY = "tall-order-greyscale";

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
const orderChip = requireElement("order");
const greyscaleButton = requireElement("greyscale");
const starsChip = requireElement("stars");
const welcome = requireElement("welcome");
const welcomeText = requireElement("welcome-text");
const welcomeCollect = requireElement("welcome-collect");

/** Drains the colour from the whole page, game and HUD alike, and labels the button with the mode it switches to. */
function applyGreyscale(enabled: boolean): void {
  document.documentElement.classList.toggle("greyscale", enabled);
  greyscaleButton.textContent = enabled ? "COLOR" : "GREY";
  greyscaleButton.setAttribute("aria-pressed", String(enabled));
}

applyGreyscale(localStorage.getItem(GREYSCALE_KEY) === "on");
greyscaleButton.addEventListener("click", () => {
  const enabled = !document.documentElement.classList.contains("greyscale");
  applyGreyscale(enabled);
  localStorage.setItem(GREYSCALE_KEY, enabled ? "on" : "off");
});

const world = createWorld(Date.now() >>> 0);
const save = parseSave(readSavedJson());
if (save) restoreWorld(world, save);

if (world.stars > 0) {
  starsChip.textContent = `★ ${world.stars}`;
  starsChip.hidden = false;
}

function formatAway(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

/** Shows what the helpers earned while the game was closed; the cash lands in the wallet on COLLECT. */
function showWelcome(earnings: OfflineEarnings): void {
  welcomeText.textContent = `Your helpers earned $${earnings.cash} in the ${formatAway(earnings.seconds)} you were away.`;
  welcome.hidden = false;
  welcomeCollect.addEventListener(
    "click",
    () => {
      world.wallet += earnings.cash;
      world.runEarnings += earnings.cash;
      welcome.hidden = true;
    },
    { once: true },
  );
}

const awayEarnings = save ? offlineEarnings(save, Date.now()) : null;
if (awayEarnings) showWelcome(awayEarnings);

// Turned off by a reset, so the page unload that follows cannot write the old world back.
let savingEnabled = true;

function writeSave(): void {
  if (!savingEnabled) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(snapshotWorld(world, Date.now())));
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

/** Asks before selling; a sale writes a fresh farm that keeps the stars, then reloads into it. */
function confirmFarmSale(stars: number): void {
  const plural = stars === 1 ? "star" : "stars";
  const question = `Sell the farm for ${stars} ${plural}?\n\nEverything resets, but every star raises prices by 10% and speed by 5% for good.`;
  if (!window.confirm(question)) return;
  savingEnabled = false;
  localStorage.setItem(SAVE_KEY, JSON.stringify(soldFarmSave(world, Date.now())));
  window.location.reload();
}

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
let shownOrder = "";
let hudNotice = "";
let hudNoticeSeconds = 0;
let accumulator = 0;
let lastFrameAt = performance.now();

/** The chip under the cash shows the running order, or briefly news about an order or a VIP. */
function orderChipText(): string {
  if (hudNoticeSeconds > 0) return hudNotice;
  const { order } = world;
  if (!order) return "";
  return `ORDER ${order.delivered}/${order.quantity} ${order.product.toUpperCase()} · ${Math.ceil(order.secondsLeft)}s`;
}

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
  let saleStars = 0;
  for (const event of world.events) {
    if (event.type === "order") {
      hudNotice = event.outcome === "filled" ? "ORDER FILLED!" : "ORDER MISSED";
      hudNoticeSeconds = ORDER_NOTICE_SECONDS;
    } else if (event.type === "vip") {
      hudNotice = event.outcome === "arrived" ? "A VIP IS SHOPPING!" : "A VIP GAVE UP";
      hudNoticeSeconds = ORDER_NOTICE_SECONDS;
    } else if (event.type === "sell-farm") {
      saleStars = event.stars;
    }
  }
  view.update(frameSeconds);
  world.events.length = 0;
  if (saleStars > 0) confirmFarmSale(saleStars);

  hudNoticeSeconds = Math.max(0, hudNoticeSeconds - frameSeconds);
  const orderText = orderChipText();
  if (orderText !== shownOrder) {
    shownOrder = orderText;
    orderChip.textContent = orderText;
    orderChip.hidden = orderText === "";
  }

  if (world.wallet !== shownWallet) {
    if (world.wallet > shownWallet) cashPill.animate(CASH_BUMP_KEYFRAMES, { duration: CASH_BUMP_MILLISECONDS, easing: "ease-out" });
    shownWallet = world.wallet;
    cashLabel.textContent = `${shownWallet}`;
  }

  stage.render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
