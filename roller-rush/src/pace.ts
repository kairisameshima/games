const FULL_RATE = 1 / 60
const HALF_RATE = 1 / 30
/** A frame is late once it takes this much longer than planned, which means that it missed a refresh of the display. */
const LATE = 1.25
/** Share of late frames at which something has to give, and how much of it each frame decides. Four in a row are a hitch, more are a slow scene. */
const TOLERANCE = 0.13
const WEIGHT = 0.03
/** Seconds to judge a setting before moving on, and at the bottom before giving up on the full rate. */
const VERDICT = 0.5
const SURRENDER = 3
/** Share of late frames that means the display never shows the full rate. */
const NEVER = 0.95
/** A setting that failed this often is not tried again. */
const TRIES = 2
/** A longer stall is a hidden tab or a load, not a slow scene. */
const STALL = 0.2

/** Picks a rung on a ladder of render settings, 0 being the best, from how many frames come late. Only ever gets cheaper while she skates, so that the picture stays calm. */
export class Pace {
  rung = 0
  private readonly failures: number[]
  private goal = FULL_RATE
  private late = 0
  /** Share of frames that miss the full rate, whatever the goal is. */
  private slow = 0
  private steady = 0

  constructor(rungs: number) {
    this.failures = new Array<number>(rungs).fill(0)
  }

  /** Takes the seconds since the last frame. Returns whether the rung changed. */
  frame(elapsed: number): boolean {
    if (elapsed > STALL) return false
    const { goal } = this
    this.late += (Number(elapsed > goal * LATE) - this.late) * WEIGHT
    this.slow += (Number(elapsed > FULL_RATE * LATE) - this.slow) * WEIGHT
    this.steady += elapsed
    if (goal === HALF_RATE && this.slow < TOLERANCE && this.steady > VERDICT) this.goal = FULL_RATE
    if (this.late < TOLERANCE || this.steady < VERDICT) return false
    if (this.rung < this.failures.length - 1) {
      this.failures[this.rung]++
      return this.move(this.rung + 1)
    }
    if (goal === HALF_RATE || this.steady < SURRENDER || this.late < NEVER) return false
    // Low power modes hold the display at half rate, and no setting wins that back. Look good at 30 instead.
    this.goal = HALF_RATE
    this.failures.fill(0)
    return this.move(0)
  }

  /** Call between two runs, when a sharper picture does not catch the eye. Tries one rung better, unless it failed too often. Returns whether the rung changed. */
  rest(): boolean {
    return this.rung > 0 && this.failures[this.rung - 1] < TRIES && this.move(this.rung - 1)
  }

  private move(rung: number): boolean {
    this.rung = rung
    this.steady = this.late = 0
    return true
  }
}
