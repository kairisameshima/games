import type { RiderInput } from "./sim/rider.ts";

/** Keyboard steering eases onto the edge and lets go a little faster. */
const STEER_IN_RATE = 4.5;
const STEER_RETURN_RATE = 7;
const STICK_DEADZONE = 0.12;
const TRIGGER_DEADZONE = 0.05;

const LEFT_KEYS = ["ArrowLeft", "KeyA"];
const RIGHT_KEYS = ["ArrowRight", "KeyD"];
const TUCK_KEYS = ["ArrowUp", "KeyW"];
const BRAKE_KEYS = ["ArrowDown", "KeyS"];
const JUMP_KEYS = ["Space"];
const GAME_KEYS = [...LEFT_KEYS, ...RIGHT_KEYS, ...TUCK_KEYS, ...BRAKE_KEYS, ...JUMP_KEYS];

export type ActionKey = "pause" | "reset" | "mute" | "start";

const ACTION_KEYS: Record<string, ActionKey> = {
  Escape: "pause",
  KeyP: "pause",
  KeyR: "reset",
  KeyM: "mute",
  Enter: "start",
};

/** Gamepad buttons in the standard mapping. */
const PAD_JUMP = 0;
const PAD_RESET = 3;
const PAD_PAUSE = 9;
const PAD_BRAKE_TRIGGER = 6;
const PAD_TUCK_TRIGGER = 7;

export class Controls {
  readonly state: RiderInput = { steer: 0, tuck: false, brake: 0, jump: false };
  private readonly held = new Set<string>();
  private readonly touchHeld = new Set<string>();
  private readonly actions: ActionKey[] = [];
  private readonly padPressed = new Set<number>();

  constructor() {
    window.addEventListener("keydown", (event) => {
      if (GAME_KEYS.includes(event.code)) event.preventDefault();
      if (event.repeat) return;
      this.held.add(event.code);
      const action = ACTION_KEYS[event.code];
      this.actions.push(action ?? "start");
    });
    window.addEventListener("keyup", (event) => this.held.delete(event.code));
    window.addEventListener("blur", () => {
      this.held.clear();
      this.touchHeld.clear();
    });
    for (const button of document.querySelectorAll<HTMLElement>("[data-touch]")) {
      const control = button.dataset.touch!;
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        this.touchHeld.add(control);
      });
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        button.addEventListener(type, () => this.touchHeld.delete(control));
      }
    }
  }

  pushAction(action: ActionKey): void {
    this.actions.push(action);
  }

  takeActions(): ActionKey[] {
    return this.actions.splice(0, this.actions.length);
  }

  update(dt: number): void {
    const left = this.isHeld(LEFT_KEYS) || this.touchHeld.has("left");
    const right = this.isHeld(RIGHT_KEYS) || this.touchHeld.has("right");
    const keySteer = (right ? 1 : 0) - (left ? 1 : 0);
    const steering = this.state.steer;
    const rate = keySteer === 0 || Math.sign(keySteer) !== Math.sign(steering) ? STEER_RETURN_RATE : STEER_IN_RATE;
    let steer = steering + (keySteer - steering) * (1 - Math.exp(-rate * dt));
    let tuck = this.isHeld(TUCK_KEYS) || this.touchHeld.has("tuck");
    let brake = this.isHeld(BRAKE_KEYS) || this.touchHeld.has("brake") ? 1 : 0;
    let jump = this.isHeld(JUMP_KEYS) || this.touchHeld.has("jump");

    for (const pad of navigator.getGamepads()) {
      if (!pad) continue;
      const stick = pad.axes[0] ?? 0;
      if (Math.abs(stick) > STICK_DEADZONE) steer = stick;
      const brakeTrigger = pad.buttons[PAD_BRAKE_TRIGGER]?.value ?? 0;
      if (brakeTrigger > TRIGGER_DEADZONE) brake = Math.max(brake, brakeTrigger);
      tuck ||= (pad.buttons[PAD_TUCK_TRIGGER]?.value ?? 0) > 0.5;
      jump ||= pad.buttons[PAD_JUMP]?.pressed ?? false;
      this.edgeButton(pad, PAD_RESET, "reset");
      this.edgeButton(pad, PAD_PAUSE, "pause");
    }

    this.state.steer = Math.abs(steer) < 0.001 ? 0 : steer;
    this.state.tuck = tuck;
    this.state.brake = brake;
    this.state.jump = jump;
  }

  private isHeld(keys: string[]): boolean {
    return keys.some((key) => this.held.has(key));
  }

  private edgeButton(pad: Gamepad, index: number, action: ActionKey): void {
    const key = pad.index * 100 + index;
    const pressed = pad.buttons[index]?.pressed ?? false;
    if (pressed && !this.padPressed.has(key)) this.actions.push(action);
    if (pressed) this.padPressed.add(key);
    else this.padPressed.delete(key);
  }
}
