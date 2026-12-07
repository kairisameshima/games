import type { Point } from "./sim/layout.ts";

export interface MoveInput {
  /** Desired move direction on the ground, length 0..1. Screen up is world -z. */
  read(): Point;
}

export interface JoystickElements {
  readonly base: HTMLElement;
  readonly knob: HTMLElement;
}

const JOYSTICK_RADIUS = 56;
const KEY_DIRECTIONS: Record<string, Readonly<Point>> = {
  KeyW: { x: 0, z: -1 },
  ArrowUp: { x: 0, z: -1 },
  KeyS: { x: 0, z: 1 },
  ArrowDown: { x: 0, z: 1 },
  KeyA: { x: -1, z: 0 },
  ArrowLeft: { x: -1, z: 0 },
  KeyD: { x: 1, z: 0 },
  ArrowRight: { x: 1, z: 0 },
};
const NO_POINTER = -1;

/** `onGesture` runs on every press, which is where browsers allow audio to start. */
export function createInput(surface: HTMLElement, joystick: JoystickElements, onGesture: () => void): MoveInput {
  const pressed = new Set<string>();
  const drag = { pointerId: NO_POINTER, originX: 0, originY: 0, x: 0, z: 0 };

  function releaseDrag(event: PointerEvent): void {
    if (event.pointerId !== drag.pointerId) return;
    drag.pointerId = NO_POINTER;
    drag.x = 0;
    drag.z = 0;
    joystick.base.hidden = true;
  }

  surface.addEventListener("pointerdown", (event) => {
    onGesture();
    if (drag.pointerId !== NO_POINTER) return;
    drag.pointerId = event.pointerId;
    drag.originX = event.clientX;
    drag.originY = event.clientY;
    surface.setPointerCapture(event.pointerId);
    joystick.base.style.left = `${event.clientX}px`;
    joystick.base.style.top = `${event.clientY}px`;
    joystick.knob.style.transform = "translate(0px, 0px)";
    joystick.base.hidden = false;
  });
  surface.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag.pointerId) return;
    const offsetX = event.clientX - drag.originX;
    const offsetY = event.clientY - drag.originY;
    const distance = Math.hypot(offsetX, offsetY);
    const clamped = Math.min(distance, JOYSTICK_RADIUS);
    const unitX = distance > 0 ? offsetX / distance : 0;
    const unitY = distance > 0 ? offsetY / distance : 0;
    drag.x = (unitX * clamped) / JOYSTICK_RADIUS;
    drag.z = (unitY * clamped) / JOYSTICK_RADIUS;
    joystick.knob.style.transform = `translate(${unitX * clamped}px, ${unitY * clamped}px)`;
  });
  surface.addEventListener("pointerup", releaseDrag);
  surface.addEventListener("pointercancel", releaseDrag);

  window.addEventListener("keydown", (event) => {
    if (!(event.code in KEY_DIRECTIONS)) return;
    event.preventDefault();
    onGesture();
    pressed.add(event.code);
  });
  window.addEventListener("keyup", (event) => pressed.delete(event.code));
  window.addEventListener("blur", () => pressed.clear());

  return {
    read() {
      if (drag.pointerId !== NO_POINTER) return { x: drag.x, z: drag.z };
      let x = 0;
      let z = 0;
      for (const code of pressed) {
        x += KEY_DIRECTIONS[code].x;
        z += KEY_DIRECTIONS[code].z;
      }
      const length = Math.hypot(x, z);
      return length > 0 ? { x: x / length, z: z / length } : { x: 0, z: 0 };
    },
  };
}
