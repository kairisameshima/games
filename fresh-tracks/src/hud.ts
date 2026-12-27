import type { StyleScore } from "./sim/style.ts";

const POPUP_SECONDS = 1.6;
const ZONE_SECONDS = 4.2;
/** The meter only redraws when it has moved by this fraction of a segment. */
const FLOW_STEPS = 40;
const numberFormat = new Intl.NumberFormat("en-US");

export type PopupTone = "carve" | "trick" | "close" | "wipeout" | "flow";

export class Hud {
  private readonly totals = document.querySelector<HTMLElement>(".totals")!;
  private readonly score = document.getElementById("score")!;
  private readonly best = document.getElementById("best")!;
  private readonly distance = document.getElementById("distance")!;
  private readonly speed = document.getElementById("speed")!;
  private readonly flowMultiplier = document.getElementById("flow-multiplier")!;
  private readonly flowPips = [...document.querySelectorAll<HTMLElement>("#flow-pips i")];
  private readonly popups = document.getElementById("popups")!;
  private readonly zone = document.getElementById("zone")!;
  private readonly track = document.getElementById("track")!;
  private readonly nowPlaying = document.getElementById("now-playing")!;
  private zoneTimer = 0;
  private shown = { score: -1, best: -1, distance: -1, speed: -1, filled: -1 };

  update(style: StyleScore, best: number, distance: number, speed: number): void {
    const score = style.total;
    if (score !== this.shown.score) this.score.textContent = numberFormat.format((this.shown.score = score));
    if (best !== this.shown.best) this.best.textContent = numberFormat.format((this.shown.best = best));
    const metres = Math.floor(distance);
    if (metres !== this.shown.distance) this.distance.textContent = numberFormat.format((this.shown.distance = metres));
    const kmh = Math.round(speed * 3.6);
    if (kmh !== this.shown.speed) this.speed.textContent = String((this.shown.speed = kmh));
    // One segment per level; the one being earned fills as flow builds.
    const filled = Math.round(style.flow * this.flowPips.length * FLOW_STEPS) / FLOW_STEPS;
    if (filled !== this.shown.filled) {
      this.shown.filled = filled;
      this.flowPips.forEach((pip, index) => pip.style.setProperty("--fill", String(Math.max(0, Math.min(1, filled - index)))));
      this.flowMultiplier.textContent = `×${style.multiplier}`;
      this.totals.classList.toggle("flowing", style.level === this.flowPips.length - 1);
    }
  }

  popup(text: string, tone: PopupTone): void {
    const popup = document.createElement("div");
    popup.className = `popup ${tone}`;
    popup.textContent = text;
    popup.style.animationDuration = `${POPUP_SECONDS}s`;
    popup.addEventListener("animationend", () => popup.remove());
    this.popups.prepend(popup);
    while (this.popups.childElementCount > 4) this.popups.lastElementChild!.remove();
  }

  announceZone(name: string): void {
    this.zone.textContent = name;
    this.zone.classList.remove("show");
    void this.zone.offsetWidth;
    this.zone.classList.add("show");
    window.clearTimeout(this.zoneTimer);
    this.zoneTimer = window.setTimeout(() => this.zone.classList.remove("show"), ZONE_SECONDS * 1000);
  }

  setTrack(title: string): void {
    this.track.textContent = title;
    this.nowPlaying.classList.remove("fresh");
    void this.nowPlaying.offsetWidth;
    this.nowPlaying.classList.add("fresh");
  }

  setPlaying(playing: boolean): void {
    this.nowPlaying.classList.toggle("playing", playing);
  }
}
