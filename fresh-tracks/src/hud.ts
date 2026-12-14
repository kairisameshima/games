import type { StyleScore } from "./sim/style.ts";

const POPUP_SECONDS = 1.6;
const ZONE_SECONDS = 3.2;
const numberFormat = new Intl.NumberFormat("en-US");

export type PopupTone = "carve" | "trick" | "close" | "wipeout" | "flow";

export class Hud {
  private readonly score = document.getElementById("score")!;
  private readonly best = document.getElementById("best")!;
  private readonly distance = document.getElementById("distance")!;
  private readonly speed = document.getElementById("speed")!;
  private readonly flowFill = document.getElementById("flow-fill")!;
  private readonly flowMultiplier = document.getElementById("flow-multiplier")!;
  private readonly flowPips = [...document.querySelectorAll<HTMLElement>("#flow-pips i")];
  private readonly popups = document.getElementById("popups")!;
  private readonly zone = document.getElementById("zone")!;
  private readonly track = document.getElementById("track")!;
  private readonly nowPlaying = document.getElementById("now-playing")!;
  private zoneTimer = 0;
  private shown = { score: -1, best: -1, distance: -1, speed: -1, level: -1 };

  update(style: StyleScore, best: number, distance: number, speed: number): void {
    const score = style.total;
    if (score !== this.shown.score) this.score.textContent = numberFormat.format((this.shown.score = score));
    if (best !== this.shown.best) this.best.textContent = numberFormat.format((this.shown.best = best));
    const metres = Math.floor(distance);
    if (metres !== this.shown.distance) this.distance.textContent = numberFormat.format((this.shown.distance = metres));
    const kmh = Math.round(speed * 3.6);
    if (kmh !== this.shown.speed) this.speed.textContent = String((this.shown.speed = kmh));
    // Progress inside the current flow level.
    const levels = this.flowPips.length;
    const within = Math.min(1, style.flow * levels - style.level);
    this.flowFill.style.transform = `scaleX(${style.level >= levels - 1 ? 1 : Math.max(0, within)})`;
    if (style.level !== this.shown.level) {
      this.shown.level = style.level;
      this.flowMultiplier.textContent = `×${style.multiplier}`;
      this.flowPips.forEach((pip, index) => pip.classList.toggle("lit", index <= style.level));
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
