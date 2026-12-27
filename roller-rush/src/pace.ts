const FULL_RATE = 1 / 60
const HALF_RATE = 1 / 30
/** Frames may take this much longer than planned before something has to give. */
const TOLERANCE = 1.15
/** Seconds to judge a setting before moving down, before moving back up, and at the bottom before giving up on the full rate. */
const VERDICT = 0.7
const PATIENCE = 12
const SURRENDER = 3
/** A setting that failed this often is not tried again. */
const TRIES = 2
/** A longer stall is a hidden tab or a load, not a slow scene. */
const STALL = 0.2

/** Picks a rung on a ladder of render settings, 0 being the best, from how long frames take. */
export class Pace {
  rung = 0
  private readonly failures: number[]
  private goal = FULL_RATE
  private average = FULL_RATE
  private steady = 0

  constructor(rungs: number) {
    this.failures = new Array<number>(rungs).fill(0)
  }

  /** Takes the time since the last frame. Returns whether the rung changed. */
  frame(elapsed: number): boolean {
    if (elapsed > STALL) return false
    // One hitch barely counts. A run of slow frames compounds until it does.
    this.average += (Math.min(elapsed, this.average * 1.5) - this.average) * 0.05
    this.steady += elapsed
    const last = this.failures.length - 1
    if (this.average > this.goal * TOLERANCE) {
      if (this.steady < VERDICT) return false
      if (this.rung < last) {
        this.failures[this.rung]++
        return this.move(this.rung + 1)
      }
      if (this.goal === HALF_RATE || this.steady < SURRENDER) return false
      // Low power modes hold the display at half rate, and no setting wins that back. Look good at 30 instead.
      this.goal = HALF_RATE
      this.failures.fill(0)
      return this.move(0)
    }
    if (this.goal === HALF_RATE && this.average < FULL_RATE * TOLERANCE && this.steady > VERDICT) this.goal = FULL_RATE
    return this.rung > 0 && this.steady > PATIENCE && this.failures[this.rung - 1] < TRIES && this.move(this.rung - 1)
  }

  private move(rung: number): boolean {
    this.rung = rung
    this.steady = 0
    this.average = this.goal
    return true
  }
}
