import { smooth } from './moves.ts'
import type { Run } from './run.ts'

/** Seconds since the tap at which the world begins to slow down, because the pose comes first, at which it is slow, and that it takes to be back at its pace. */
const FROM = 0.04
const SLOW = 0.16
const BACK = 0.4
/** How fast the world still is, and for how many seconds that holds at the calm pace: for a perfect trick, for one of a quick row, and for a trick that was only good. */
const LONG = { rate: 0.07, holds: 0.95 }
const SHORT = { rate: 0.16, holds: 0.5 }
const BRIEF = { rate: 0.4, holds: 0.2 }
/** By how much longer it holds for every calm pace that she is faster than that, as a share. There is more of the way to read in the same time. */
const FASTER = 0.3
/** Speed up or down below which she is at the top of a jump. */
const LEVEL = 200

/** What a well-timed trick earns: the world slows down, which shows it off and leaves time to read the way ahead. All times are those of the player. */
export class SlowMotion {
  private since = Infinity
  private until = 0
  private size = BRIEF

  begin(run: Run, perfect: boolean): void {
    const size = !perfect ? BRIEF : deserves(run) ? LONG : SHORT, until = SLOW + size.holds * (1 + FASTER * (run.boost - 1))
    // A shorter one must not end a longer one.
    if (until < this.until - this.since) return
    Object.assign(this, { size, until, since: 0 })
  }

  /** Ends it at once. */
  reset(): void {
    this.since = Infinity
  }

  /** Call once per frame with the seconds that passed for the player. */
  pass(seconds: number): void {
    this.since += seconds
  }

  /** The speed that the world is heading for. */
  get rate(): number {
    return 1 - (1 - this.size.rate) * smooth(FROM, SLOW, this.since) * (1 - smooth(this.until, this.until + BACK, this.since))
  }
}

/** Whether a trick gets the long one: at the top of a jump, on a wall, and anywhere on curved track. */
function deserves({ loop, struck, vy }: Run): boolean {
  return loop !== null || struck === 'wall' || struck === 'air' && Math.abs(vy) < LEVEL
}
