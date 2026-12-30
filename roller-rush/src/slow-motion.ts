import { smooth } from './moves.ts'
import type { Run } from './run.ts'

/** How strong it is, as the player likes it. */
export const STRENGTHS = ['off', 'original', 'strong', 'extreme'] as const
export type Strength = (typeof STRENGTHS)[number]

/** How fast the world still is, and for how many seconds that holds at the calm pace. */
type Size = { rate: number; holds: number }
type Feel = {
  /** Seconds since the tap at which the world is slow, and that it takes to be back at its pace. */
  slow: number
  back: number
  /** By how much longer it holds for every calm pace that she is faster than that, as a share. There is more of the way to read in the same time. */
  faster: number
  /** For a perfect trick, for one of a quick row, and for a trick that was only good, if that earns any. */
  long: Size
  short: Size
  brief: Size | null
}
const FEELS: Record<Exclude<Strength, 'off'>, Feel> = {
  original: { slow: 0.3, back: 0.55, faster: 0, long: { rate: 0.2, holds: 0.4 }, short: { rate: 0.2, holds: 0.4 }, brief: null },
  strong: { slow: 0.16, back: 0.4, faster: 0.3, long: { rate: 0.07, holds: 0.95 }, short: { rate: 0.16, holds: 0.5 }, brief: { rate: 0.4, holds: 0.2 } },
  extreme: { slow: 0.16, back: 0.4, faster: 0.3, long: { rate: 0.03, holds: 1.7 }, short: { rate: 0.07, holds: 1 }, brief: { rate: 0.25, holds: 0.4 } },
}
/** Seconds since the tap at which the world begins to slow down, because the pose comes first. */
const FROM = 0.04
/** Speed up or down below which she is at the top of a jump. */
const LEVEL = 200

/** What a well-timed trick earns: the world slows down, which shows it off and leaves time to read the way ahead. All times are those of the player. */
export class SlowMotion {
  /** Counts from the next trick on. */
  strength: Strength = 'strong'
  private since = Infinity
  private until = 0
  private feel = FEELS.strong
  private lowest = 1

  begin(run: Run, perfect: boolean): void {
    if (this.strength === 'off') return
    const feel = FEELS[this.strength], size = !perfect ? feel.brief : deserves(run) ? feel.long : feel.short
    if (!size) return
    const until = feel.slow + size.holds * (1 + feel.faster * (run.boost - 1))
    // A shorter one must not end a longer one.
    if (until < this.until - this.since) return
    Object.assign(this, { feel, lowest: size.rate, until, since: 0 })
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
    const { since, until, feel: { slow, back }, lowest } = this
    return 1 - (1 - lowest) * smooth(FROM, slow, since) * (1 - smooth(until, until + back, since))
  }
}

/** Whether a trick gets the long one: at the top of a jump, on a wall, and anywhere on curved track. */
function deserves({ loop, struck, vy }: Run): boolean {
  return loop !== null || struck === 'wall' || struck === 'air' && Math.abs(vy) < LEVEL
}
