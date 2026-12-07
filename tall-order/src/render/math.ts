/** Moves `from` toward `to` by `amount` along the shorter way around the circle. */
export function lerpAngle(from: number, to: number, amount: number): number {
  return from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * amount;
}
