import { HEIGHT } from './course.ts'
import type { Run } from './run.ts'

/** Lets a camera glide over hills instead of copying every rise and dip. Jumps and gaps do not touch it, so those keep their snap. */
export class Hills {
  /** Metres that she seems lower or higher to the camera than she is. */
  offset = 0
  private lag = 0
  private readonly pace: number
  private readonly limit: number

  /** `pace` is the share of the lag that it makes up for in a second, and `limit` the most that it may lag, so that she stays in the picture. */
  constructor(pace: number, limit: number) {
    this.pace = pace
    this.limit = limit
  }

  reset(): void {
    this.offset = this.lag = 0
  }

  follow(run: Run, dt: number): number {
    const climbing = run.grounded && !run.grinding && !run.loop ? Math.tan(-run.angle) * run.speed / HEIGHT : 0
    this.lag = (this.lag - climbing * dt) * Math.exp(-this.pace * dt)
    // Bends toward the limit. Running into it would be a jolt of its own.
    this.offset = this.limit * Math.tanh(this.lag / this.limit)
    return this.offset
  }
}
