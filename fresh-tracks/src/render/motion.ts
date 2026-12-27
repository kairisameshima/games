import { Vector3 } from "three";

/** Faster than any ride: a respawn moves the camera at once, and must not streak the whole sky. */
const FASTEST = 60;
const SMOOTHING = 14;

/** Camera velocity, shared by everything that streaks with speed. */
export const motion = { uCameraVelocity: { value: new Vector3() } };

const previous = new Vector3();
const measured = new Vector3();

export function trackCamera(position: Vector3, dt: number): void {
  if (dt <= 0) return;
  measured.copy(position).sub(previous).divideScalar(dt);
  previous.copy(position);
  if (measured.length() > FASTEST) return;
  motion.uCameraVelocity.value.lerp(measured, 1 - Math.exp(-SMOOTHING * dt));
}
