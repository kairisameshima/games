import type { RiderInput } from "./sim/rider.ts";

/** Keyboard steering eases onto the edge and lets go a little faster. */
const STEER_IN_RATE = 4.5;
const STEER_RETURN_RATE = 7;
const STICK_DEADZONE = 0.12;
const TRIGGER_DEADZONE = 0.05;
const DRAG_DEAD_ZONE = 8;
const TAP_MS = 240;
const DRAG_RANGE = 84;
const VERTICAL_THRESHOLD = 28;
const TUCK_THRESHOLD = 42;

const LEFT_KEYS = ["ArrowLeft", "KeyA"];
const RIGHT_KEYS = ["ArrowRight", "KeyD"];
const TUCK_KEYS = ["ArrowUp", "KeyW"];
const BRAKE_KEYS = ["ArrowDown", "KeyS"];
const JUMP_KEYS = ["Space"];
const GAME_KEYS = [...LEFT_KEYS, ...RIGHT_KEYS, ...TUCK_KEYS, ...BRAKE_KEYS, ...JUMP_KEYS];

export type ActionKey = "pause" | "reset" | "mute" | "start" | "previous" | "next";

/** Any key that is not listed counts as `start`. Left and right only choose something while a menu is open. */
const ACTION_KEYS: Record<string, ActionKey> = {
  Escape: "pause",
  KeyP: "pause",
  KeyR: "reset",
  KeyM: "mute",
  ArrowLeft: "previous",
  KeyA: "previous",
  ArrowRight: "next",
  KeyD: "next",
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
  private dragId: number | null = null;
  private jumpId: number | null = null;
  private tapDeadline = 0;
  private tapJump = false;
  private originX = 0;
  private originY = 0;
  private dragSteer = 0;
  private dragTuck = false;
  private dragBrake = 0;
  private touchSteering = false;
  private readonly actions: ActionKey[] = [];
  private readonly padPressed = new Set<number>();

  constructor(canvas: HTMLCanvasElement, title: HTMLElement) {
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
      this.cancelTouches();
    });
    // Capture on the canvas so the gesture that starts a run can steer immediately.
    for (const surface of [canvas, title]) {
      surface.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse") return;
        if (this.dragId === null) {
          this.dragId = event.pointerId;
          this.originX = event.clientX;
          this.originY = event.clientY;
          this.tapDeadline = surface === title ? 0 : event.timeStamp + TAP_MS;
        } else if (this.jumpId === null) {
          this.jumpId = event.pointerId;
          this.tapDeadline = 0;
          this.tapJump = true;
        } else return;
        canvas.setPointerCapture(event.pointerId);
      });
    }
    canvas.addEventListener("pointermove", (event) => this.drag(event));
    canvas.addEventListener("pointerup", (event) => {
      if (event.pointerId === this.dragId) {
        this.drag(event);
        if (event.timeStamp < this.tapDeadline) this.tapJump = true;
      }
      this.release(event.pointerId);
    });
    canvas.addEventListener("pointercancel", (event) => this.release(event.pointerId));
    canvas.addEventListener("lostpointercapture", (event) => this.release(event.pointerId));
  }

  cancelTouches(): void {
    if (this.dragId !== null) this.release(this.dragId);
    this.jumpId = null;
    this.tapJump = false;
  }

  private release(id: number): void {
    if (id === this.jumpId) this.jumpId = null;
    if (id !== this.dragId) return;
    this.dragId = null;
    this.dragSteer = 0;
    this.dragTuck = false;
    this.dragBrake = 0;
  }

  private drag(event: PointerEvent): void {
    if (event.pointerId !== this.dragId) return;
    const dx = event.clientX - this.originX;
    const dy = event.clientY - this.originY;
    if (Math.hypot(dx, dy) > DRAG_DEAD_ZONE) this.tapDeadline = 0;
    // Slide the origin at full deflection so a long swipe doesn't require a long return.
    const x = Math.max(-DRAG_RANGE, Math.min(DRAG_RANGE, dx));
    const y = Math.max(-DRAG_RANGE, Math.min(DRAG_RANGE, dy));
    this.originX = event.clientX - x;
    this.originY = event.clientY - y;
    this.dragSteer = Math.sign(x) * Math.max(0, Math.abs(x) - DRAG_DEAD_ZONE) / (DRAG_RANGE - DRAG_DEAD_ZONE);
    this.dragTuck = y < -TUCK_THRESHOLD;
    this.dragBrake = Math.max(0, y - VERTICAL_THRESHOLD) / (DRAG_RANGE - VERTICAL_THRESHOLD);
  }

  pushAction(action: ActionKey): void {
    this.actions.push(action);
  }

  takeActions(): ActionKey[] {
    return this.actions.splice(0, this.actions.length);
  }

  update(dt: number): void {
    const left = this.isHeld(LEFT_KEYS);
    const right = this.isHeld(RIGHT_KEYS);
    const keySteer = (right ? 1 : 0) - (left ? 1 : 0);
    const steering = this.state.steer;
    const rate = keySteer === 0 || Math.sign(keySteer) !== Math.sign(steering) ? STEER_RETURN_RATE : STEER_IN_RATE;
    let steer = steering + (keySteer - steering) * (1 - Math.exp(-rate * dt));
    if (this.dragId !== null || this.touchSteering) steer = this.dragSteer;
    this.touchSteering = this.dragId !== null;
    let tuck = this.isHeld(TUCK_KEYS) || this.dragTuck;
    let brake = this.isHeld(BRAKE_KEYS) ? 1 : this.dragBrake;
    let jump = this.isHeld(JUMP_KEYS) || this.jumpId !== null || this.tapJump;
    this.tapJump = false;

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
