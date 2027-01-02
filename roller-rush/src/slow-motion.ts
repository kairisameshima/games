import { clamp } from './course.ts'
import { smooth } from './moves.ts'
import type { Run } from './run.ts'

/** How strong it is, as the player likes it. */
export const STRENGTHS = ['off', 'original', 'strong', 'extreme'] as const
export type Strength = (typeof STRENGTHS)[number]

/** How fast the world still is, and for how many seconds that holds at the calm pace. */
type Size = { rate: number; holds: number }
type Feel = {
  /** Seconds since the tap at which the world begins to slow down, which is after the pose, and at which it is slow. */
  from: number
  slow: number
  /** Whether it brakes hard at first and then ever more gently. A long way down would cost her the height of the jump otherwise. */
  glides: boolean
  /** Seconds that it takes to be back at its pace, after a jump and where another trick follows, which needs an even beat. */
  back: number
  backInRow: number
  /** By how much longer it holds for every calm pace that she is faster than that, as a share. There is more of the way to read in the same time. */
  faster: number
  /** For a perfect trick, for one of a quick row, and for a trick that was only good, if that earns any. */
  long: Size
  short: Size
  brief: Size | null
}
const FEELS: Record<Exclude<Strength, 'off'>, Feel> = {
  original: { from: 0.04, slow: 0.3, glides: false, back: 0.55, backInRow: 0.55, faster: 0, long: { rate: 0.2, holds: 0.4 }, short: { rate: 0.2, holds: 0.4 }, brief: null },
  strong: { from: 0.04, slow: 0.16, glides: false, back: 0.4, backInRow: 0.4, faster: 0.3, long: { rate: 0.07, holds: 0.95 }, short: { rate: 0.16, holds: 0.5 }, brief: { rate: 0.4, holds: 0.2 } },
  extreme: { from: 0, slow: 0.6, glides: true, back: 1, backInRow: 0.6, faster: 0.3, long: { rate: 0.03, holds: 1.3 }, short: { rate: 0.07, holds: 1 }, brief: { rate: 0.25, holds: 0.4 } },
}
/** Speed up or down below which she is at the top of a jump. */
const LEVEL = 200

/** What a well-timed trick earns: the world slows down, which shows it off and leaves time to read the way ahead. All times are those of the player. */
export class SlowMotion {
  /** Counts from the next trick on. */
  strength: Strength = 'original'
  private since = Infinity
  private until = 0
  private back = 0
  private feel = FEELS.original
  private lowest = 1

  begin(run: Run, perfect: boolean): void {
    if (this.strength === 'off') return
    const feel = FEELS[this.strength], size = !perfect ? feel.brief : deserves(run) ? feel.long : feel.short
    if (!size) return
    const until = feel.slow + size.holds * (1 + feel.faster * (run.boost - 1))
    // A shorter one must not end a longer one.
    if (until < this.until - this.since) return
    const back = run.struck === 'air' && !run.flight && !run.loop ? feel.back : feel.backInRow
    Object.assign(this, { feel, lowest: size.rate, until, back, since: 0 })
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
    const { since, until, back, feel: { from, slow, glides }, lowest } = this
    const down = glides ? 1 - (1 - clamp((since - from) / (slow - from))) ** 3 : smooth(from, slow, since)
    return 1 - (1 - lowest) * down * (1 - smooth(until, until + back, since))
  }
}

/** Whether a trick gets the long one: at the moment of a jump that is meant for one, on a wall, and anywhere on curved track. */
function deserves({ loop, struck, vy, trickTime }: Run): boolean {
  return loop !== null || struck === 'wall' || struck === 'air' && (trickTime === 'early' || Math.abs(vy) < LEVEL)
}
