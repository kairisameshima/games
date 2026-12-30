import { LANE_WIDTH } from './course.ts'
import type { Stretch } from './route.ts'
import type { Frame } from './scenery.ts'

/** Cross-section of the glass hall on flat ground, in metres from the middle of the track and up from the deck. `art/oceanarium.py` builds the ribs with the same numbers. */
export const HALL = { left: -4.6, right: 10.8, apex: 10.4 } as const
/** With 2 it would be half an ellipse. More makes the walls steeper and the roof flatter, which leaves room above the outer lanes. */
export const POWER = 2.8
/** Metres from one point at which the height is decided to the next. */
export const KNOT = 3.5

/** Metres above a deck to the top of her helmet at the most: she slams onto a pad and adds a flip. And what has to stay free above anything else. */
const LEAP = 8.3
const MARGIN = 0.8
/** Metres from one point at which the decks are measured to the next. A longer step would miss the lip of a ramp. */
const STEP = 0.8
/** Metres that the roof stays up before and behind something tall, and that it takes to come down again. */
const HOLD = 6
const EASE = 26
/** How quickly it follows when the course turns out to be taller far ahead, as a share of the way in a second. */
const PACE = 1.8

/** How high the roof is at some metres from the middle of the track, as a share of its highest point. */
export function shareAt(across: number): number {
  const u = Math.min(1, Math.abs((across - (HALL.left + HALL.right) / 2) / ((HALL.right - HALL.left) / 2)))
  return (1 - u ** POWER) ** (1 / POWER)
}

/** The outermost place where anything is tall: her shoulder in the lane on the side of the reef. */
const OVER_LANES = shareAt(-LANE_WIDTH - 0.4)

/** From 0 to 1 between two values, without a jolt at either end. */
function eased(value: number, from: number, to: number): number {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

/** `wanted` is what the course needs there, and `shown` follows it. */
type Knot = { wanted: number; shown: number }

/** How much higher than on flat ground the roof is, all along the course. It rises with the track, and further above a loop or a flight. */
export class Headroom {
  private readonly knots = new Map<number, Knot>()
  private stretch: Stretch = { from: 0, to: 0 }

  /** Metres by which the roof is higher at a point. */
  at(s: number): number {
    const at = s / KNOT, k = Math.floor(at), t = at - k, height = (i: number): number => this.knots.get(i)?.shown ?? 0
    const a = height(k - 1), b = height(k), c = height(k + 1), d = height(k + 2)
    // A curve through all knots, so that the glass has no edges where they lie.
    return Math.max(0, b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))))
  }

  /** Decides between two points of the course how high the roof has to be. In a stretch that has just begun it is there at once. */
  measure(from: number, to: number, { stretch, lift, peaks }: Pick<Frame, 'stretch' | 'lift' | 'peaks'>): void {
    const begins = stretch !== this.stretch, reach = HOLD + EASE, first = Math.floor(from / KNOT) - 2, last = Math.ceil(to / KNOT) + 2
    this.stretch = stretch
    if (begins) this.knots.clear()
    const tall = peaks().map(({ s, top }) => ({ s, rise: (top + MARGIN) / OVER_LANES - HALL.apex }))
    for (let s = first * KNOT - reach; s < last * KNOT + reach; s += STEP) tall.push({ s, rise: (lift(s) + LEAP) / OVER_LANES - HALL.apex })
    for (const k of [...this.knots.keys()]) if (k < first || k > last) this.knots.delete(k)
    for (let k = first; k <= last; k++) {
      const s = k * KNOT, known = this.knots.get(k)
      let wanted = 0
      for (const { s: at, rise } of tall) if (rise > wanted) wanted = Math.max(wanted, rise * (1 - eased(Math.abs(s - at), HOLD, reach)))
      // At both ends it meets the wall with the tunnel, where the track is flat.
      wanted *= eased(Math.min(s - stretch.from, stretch.to - s), 0, HOLD * 2)
      if (known) known.wanted = wanted
      else this.knots.set(k, { wanted, shown: wanted })
    }
  }

  /** Moves the roof along. Returns the points of the course where it has changed. */
  ease(dt: number): number[] {
    const changed: number[] = []
    for (const [k, knot] of this.knots) {
      if (knot.shown === knot.wanted) continue
      const left = (knot.wanted - knot.shown) * Math.exp(-PACE * dt)
      knot.shown = Math.abs(left) < 0.01 ? knot.wanted : knot.wanted - left
      changed.push(k * KNOT)
    }
    return changed
  }
}
