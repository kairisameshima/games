import { RIDER_IDS, type RiderId } from "./render/roster.ts";

const STORAGE_KEY = "fresh-tracks:rider";
const FIRST_CHOICE: RiderId = "yuki";

function isRider(value: string | null): value is RiderId {
  return RIDER_IDS.some((id) => id === value);
}

/** The nameplate with arrows on the title and pause screens, which remembers the choice between visits. */
export class RiderPicker {
  choice: RiderId;
  onChoice: (id: RiderId) => void = () => {};
  private readonly names = [...document.querySelectorAll<HTMLElement>(".rider-name")];

  constructor() {
    const saved = localStorage.getItem(STORAGE_KEY);
    this.choice = isRider(saved) ? saved : FIRST_CHOICE;
    for (const button of document.querySelectorAll<HTMLButtonElement>("[data-step]")) {
      // A tap anywhere else on the title starts the run.
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      button.addEventListener("click", () => {
        this.step(Number(button.dataset.step));
        // Or the space bar would press it again on the way down the hill.
        button.blur();
      });
    }
    this.show();
  }

  step(direction: number): void {
    const next = (RIDER_IDS.indexOf(this.choice) + direction + RIDER_IDS.length) % RIDER_IDS.length;
    this.choice = RIDER_IDS[next];
    localStorage.setItem(STORAGE_KEY, this.choice);
    this.show();
    for (const name of this.names) {
      name.style.setProperty("--from", String(direction));
      name.classList.remove("changed");
      void name.offsetWidth;
      name.classList.add("changed");
    }
    this.onChoice(this.choice);
  }

  /** The name glows while a rider is on the way. */
  showLoading(loading: boolean): void {
    for (const name of this.names) name.classList.toggle("loading", loading);
  }

  /** Shows who is really riding when a choice could not be met, without saving it. */
  fallBack(id: RiderId): void {
    this.choice = id;
    this.show();
  }

  private show(): void {
    for (const name of this.names) name.textContent = this.choice;
  }
}
