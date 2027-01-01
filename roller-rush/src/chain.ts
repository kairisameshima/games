import { clamp } from './course.ts'
import { mirror, mix, smooth, type BoardSpin, type Hold, type Pose } from './moves.ts'

/** Turns of her whole body away from how she would stand there, one after the other from the outside in: `roll` sideways like a wheel, `spin` around what is up, `flip` backward over her head, and `twist` around her own length. */
const AXES = ['roll', 'spin', 'flip', 'twist'] as const
type Axis = (typeof AXES)[number]
export type Turns = Record<Axis, number>

/**
 * A shape that a tap opens, and how she lies in the air in it. In one with `plant` she stands on her hands. One with `air` she shows so many metres above the track.
 * On the way from there to the next one she comes down halfway, on whatever is below her at that moment, and pushes herself up again.
 */
export type Figure = { name: string; pose: Pose; lies?: Partial<Turns>; plant?: boolean; hold?: Hold; air?: number }
/**
 * How she gets from one figure to the next: she pulls herself together, turns, and opens again. `least` are the turns that it takes at the least, with their
 * direction. Whatever is missing to the next figure comes on top, and more whole turns around the axis `more` where there is time. `halfway` are turns that she
 * makes until halfway and takes back again, and `hop` is how many metres she leaves the ground for it.
 */
export type Passage = { name: string; through: Pose; least: Partial<Turns>; more?: Axis; halfway?: Partial<Turns>; hop?: number; boardSpin?: BoardSpin }
/** A figure and how she gets there from the one before it. */
export type Link = { figure: Figure; by: Passage }
/** Links that follow each other well. `out` is how she gets back to her feet if there is time after the last beat. In one that goes `round` she begins where she was the last time, so that short ways show all of it sooner or later. */
export type Routine = { links: readonly Link[]; out: Passage; round?: boolean }

/** Share of the way to the next beat for which she shows the figure, and the most seconds of that. */
const HOLD = 0.3
const LONGEST_HOLD = 0.42
/** Shares of what is left in which she pulls herself together, and from which on she opens up for the next figure, and how far she does before the tap. */
const GATHERS = 0.34
const OPENS = 0.76
const READY = 0.35
/** Shares of a turn in which it speeds up and slows down. */
const WHIRL = { up: 0.3, down: 0.36 } as const
/** Share of a whirl after which she is back on the track from a hop. */
const LANDED = 0.93
/** Seconds of her leap up to the first figure in the air, and how high she goes once more on the way out, as a share of the figure's height. */
const LEAPS = 0.24
const REBOUNDS = 0.4
/** Share of a whirl before and after the middle of it in which whatever she comes down on stays on the ground. */
const TOUCHES = 0.09
/** Share of a whirl up to which another turn still fits into it. */
const LATEST = 0.3
/** Share of the whirl after which the board leaves her feet. */
const POPS = 0.12
/** Share of the whirl in which it turns over. After that her feet have caught it. */
export const CAUGHT = 0.66
/** Turns by which she drifts on while she shows a figure, so that she never stands still in the air. */
const DRIFT = 0.035
/** Seconds that a whole turn takes at the least. */
const PACE: Readonly<Record<Axis, number>> = { roll: 0.4, spin: 0.24, flip: 0.4, twist: 0.24 }
/** Most whole turns that a long way adds. Only a perfect tap earns any. */
const MOST_EXTRA = 3
/** Seconds in which she is back on her feet after a missed beat. */
const LEAVE = 0.42
/** The least seconds for the last figure and a way out of it. Where there are fewer she shows only the figure, for this long. */
export const FINISH = 0.5
/** Seconds for what is left of another turn to halve. */
const SETTLE = 0.05
/** Part of a turn that she would rather turn back than finish. */
const NEAR = 0.12

/** What so many whole turns are called. */
const TIMES = ['', '', 'double ', 'triple ', 'quad '] as const

export const STILL: Turns = { roll: 0, spin: 0, flip: 0, twist: 0 }
const each = (value: (axis: Axis) => number): Turns => ({ roll: value('roll'), spin: value('spin'), flip: value('flip'), twist: value('twist') })

/** The turn from one angle to the next in the direction of `least`, and at least that far. Without it, the shortest one. */
export function wayTo(from: number, to: number, least = 0): number {
  const there = to - from
  if (!least) return there - Math.round(there)
  const side = Math.sign(least), rest = (there * side) % 1, turn = rest < 0 ? rest + 1 : rest
  return side * (turn + Math.ceil(Math.max(0, Math.abs(least) - turn - 1e-6)))
}

/** Share of a turn that is done, `t` of the way (0..1) through its time: it speeds up, goes on evenly and slows down. */
export function whirl(t: number): number {
  const { up, down } = WHIRL, top = 1 / (1 - (up + down) / 2), x = clamp(t)
  if (x < up) return top * x * x / (2 * up)
  if (x > 1 - down) return 1 - top * (1 - x) ** 2 / (2 * down)
  return top * (x - up / 2)
}

/**
 * Tricks that flow into each other for as long as the beats are hit. A tap opens a figure, and from there she turns on so that she arrives in the next one
 * exactly on the next beat, however far away that is. After a missed one she finishes the turn and is back in her usual pose.
 */
export class Chain {
  /** Figures in a row. */
  length = 0
  /** What the last tap showed, with the way to it. */
  name = ''
  /** What she shows, or showed last. */
  figure: Figure | null = null
  passage: Passage | null = null
  /** How she is turned right now, and metres above whatever she skates on. */
  readonly turns: Turns = { ...STILL }
  lift = 0
  private routine: Routine | null = null
  private at = 0
  /** The link of each routine that comes next. */
  private readonly reached = new Map<Routine, number>()
  private next: Figure | null = null
  private side = 1
  private clock = 0
  private lasts = 1
  private strength = 1
  private leaving = false
  /** Where this link began and what it adds. */
  private from: Turns = STILL
  private by: Turns = STILL
  /** What is left of the turn before it, and its pace. */
  private readonly rest: Turns = { ...STILL }
  private readonly restRate: Turns = { ...STILL }
  private readonly rate: Turns = { ...STILL }
  private liftRest = 0
  /** How high she was when she began to leave. */
  private leaves = 0
  private last: Pose | null = null
  private flips = false
  /** Turns that the player added and that she has not begun yet. */
  private added = 0

  get active(): boolean {
    return this.figure !== null
  }

  /** Whether she still shows the figure of the last tap, from 0 to 1. */
  get showing(): number {
    return this.figure && !this.leaving ? 1 - smooth(0, GATHERS, this.whirling) : 0
  }

  /** How far the whirl to the next figure is. */
  get whirling(): number {
    const held = Math.min(HOLD * this.lasts, LONGEST_HOLD)
    return clamp((this.clock - held) / Math.max(this.lasts - held, 0.05))
  }

  /** Seconds that the whirl takes. */
  get whirlTime(): number {
    return this.lasts - Math.min(HOLD * this.lasts, LONGEST_HOLD)
  }

  /** The flip of the board in this whirl, once, when it is due. */
  boardFlip(): BoardSpin | null {
    const { boardSpin } = this.passage ?? {}
    if (!boardSpin || this.flips || this.leaving || this.whirling < POPS) return null
    this.flips = true
    return boardSpin
  }

  /** Whether she is on her way to a beat, and the seconds until then. */
  get awaits(): boolean {
    return this.next !== null
  }
  get left(): number {
    return this.lasts - this.clock
  }

  /** How firmly she is on the ground halfway between two figures in the air, from 0 to 1. */
  get touching(): number {
    return this.figure?.air && this.passage ? 1 - smooth(TOUCHES, 2 * TOUCHES, Math.abs(this.whirling - 0.5)) : 0
  }

  /** Whether she is head down right now. */
  get inverted(): boolean {
    return Math.cos(this.turns.roll * Math.PI * 2) * Math.cos(this.turns.flip * Math.PI * 2) < 0
  }

  /** Whether she will be on her hands, or is. */
  get planted(): boolean {
    return (this.whirling > 0.5 ? this.next : this.figure)?.plant === true
  }

  reset(): void {
    this.figure = this.next = this.passage = this.routine = this.last = null
    this.length = this.lift = this.liftRest = this.leaves = this.added = 0
    this.leaving = false
    Object.assign(this.turns, STILL)
    Object.assign(this.rate, STILL)
  }

  /**
   * A tap that hit. `beat` are the seconds until the next one, or null after the last, `end` those until she has to be back on her feet, and `side` is 1 or
   * -1 for figures the other way round. `routine` is what she begins with if this is the first figure in a row.
   */
  hit(beat: number | null, end: number, side: number, perfect: boolean, routine: () => Routine): void {
    const linked = this.next !== null && !this.leaving
    if (linked) {
      this.name = `${TIMES[Math.floor(Math.max(...AXES.map(axis => Math.abs(this.by[axis]))) + 0.01)] ?? 'mega '}${this.passage!.name} to ${this.next!.name}`
      this.figure = this.next
      this.at = (this.at + 1) % this.routine!.links.length
      this.length++
    } else {
      this.routine = routine()
      this.at = this.opening(this.routine)
      this.length = 1
      this.side = side
      this.name = this.routine.links[this.at].figure.name
      this.figure = this.routine.links[this.at].figure
    }
    this.leaving = false
    this.strength = perfect ? 1 : 0.72
    const { links, out } = this.routine!, further = (this.at + 1) % links.length, following = links[further], before = this.turns
    this.reached.set(this.routine!, further)
    const lies = this.lying(this.figure!)
    // The same angle as far on as she has turned already.
    this.from = each(axis => before[axis] + wayTo(before[axis], lies[axis]))
    this.next = beat === null ? null : following.figure
    this.passage = beat !== null ? following.by : end >= FINISH ? out : null
    this.begin(beat ?? Math.max(end, FINISH), this.lying(this.next))
  }

  /** One more turn, for a flip that the player adds. It comes into this whirl if that has only just begun, and otherwise into the next one. */
  add(): void {
    this.added = 1
    if (this.whirling < LATEST) this.turnMore()
  }

  /** Lets it end: she turns on to her feet. */
  leave(within = LEAVE): void {
    if (!this.figure || this.leaving) return
    this.last = this.shape(this.figure.pose)
    this.leaves = this.figure.air ? this.lift : 0
    this.leaving = true
    this.next = null
    const { turns, by } = this
    this.from = { ...turns }
    this.passage = null
    this.by = each(axis => {
      const back = wayTo(turns[axis], 0), on = Math.abs(back) < NEAR || !by[axis] ? back : wayTo(turns[axis], 0, Math.sign(by[axis]) * 1e-3)
      return Math.abs(on) > 0.6 ? back : on
    })
    this.clock = 0
    this.lasts = within
    this.rebase()
  }

  /** Goes on by `dt` seconds. `left` are those until the next beat that she turns toward, or until the end if there is none. */
  update(dt: number, left: number): void {
    if (!this.figure || dt <= 0) return
    this.clock += dt
    // The time that is left changes with her pace. It is known only in steps, which must not show.
    // Without a way out it does not matter, or a leg would whip up and down where the end is near.
    if (this.passage) this.lasts += (Math.max(this.clock + left, 0.05) - this.lasts) * Math.min(1, dt * 12)
    if (this.clock >= this.lasts && (this.leaving || !this.next)) {
      this.reset()
      return
    }
    const fade = Math.exp(-Math.LN2 * 2 / SETTLE * dt), damping = Math.LN2 * 2 / SETTLE, was = { ...this.turns }, target = this.aim
    for (const axis of AXES) {
      const j = this.restRate[axis] + this.rest[axis] * damping
      this.rest[axis] = fade * (this.rest[axis] + j * dt)
      this.restRate[axis] = fade * (this.restRate[axis] - j * damping * dt)
      this.turns[axis] = target[axis] + this.rest[axis]
      this.rate[axis] = (this.turns[axis] - was[axis]) / dt
    }
    this.liftRest *= fade
    this.lift = this.hopping + this.liftRest
  }

  /** Her shape. `base` is what she would do without it. */
  shape(base: Pose): Pose {
    if (!this.figure) return base
    if (this.leaving) return mix(this.last!, base, smooth(0, 1, this.clock / this.lasts))
    const turned = (pose: Pose): Pose => this.side > 0 ? pose : mirror(pose), shown = mix(base, turned(this.figure.pose), this.strength)
    if (!this.passage) return mix(shown, base, smooth(0.45, 1, this.clock / this.lasts))
    const t = this.whirling, { through, boardSpin } = this.passage, opening = smooth(OPENS, 1, t)
    // While the board turns below her she kicks it, draws up and reaches for it.
    const small = mix(shown, turned(boardSpin ? boardSpin.act(clamp((t - POPS) / CAUGHT)) : through), smooth(0, GATHERS, t))
    return this.next ? mix(small, turned(this.next.pose), READY * opening) : mix(small, base, opening)
  }

  /** The link to begin a routine with: one that she can open standing. */
  private opening(routine: Routine): number {
    const { links, round } = routine, from = round ? this.reached.get(routine) ?? 0 : 0
    for (let i = 0; i < links.length; i++) {
      const at = (from + i) % links.length, { lies, plant } = links[at].figure
      if (!plant && !lies?.flip) return at
    }
    return 0
  }

  private begin(lasts: number, to: Turns): void {
    const { passage, from, side } = this
    this.clock = 0
    this.flips = false
    this.lasts = lasts
    const least = each(axis => (passage?.least[axis] ?? 0) * (axis === 'flip' ? 1 : side))
    const by = each(axis => wayTo(from[axis], to[axis], least[axis]))
    if (passage?.more) {
      const { more } = passage, busy = Math.max(...AXES.map(axis => Math.abs(by[axis]) * PACE[axis])), free = this.whirlTime - busy
      by[more] += Math.sign(by[more] || 1) * clamp(Math.floor(free / PACE[more]), 0, this.strength < 1 ? 0 : MOST_EXTRA)
    }
    this.by = by
    this.rebase()
    this.turnMore()
  }

  private turnMore(): void {
    const axis = this.passage?.more
    if (!axis || !this.added) return
    this.by = { ...this.by, [axis]: this.by[axis] + Math.sign(this.by[axis] || 1) * this.added }
    this.added = 0
    this.rebase()
  }

  /** What she still turns from before fades away with its momentum, instead of a jump to the new link. */
  private rebase(): void {
    const target = this.aim
    for (const axis of AXES) {
      this.rest[axis] = this.turns[axis] - target[axis]
      this.restRate[axis] = this.rate[axis]
    }
    this.liftRest = this.lift - this.hopping
  }

  private lying(figure: Figure | null): Turns {
    return each(axis => (figure?.lies?.[axis] ?? 0) * (axis === 'flip' ? 1 : this.side))
  }

  /** Where the turns of this link are right now. */
  private get aim(): Turns {
    const { from, by, passage } = this, u = clamp(this.clock / this.lasts), t = this.leaving ? smooth(0, 1, u) : whirl(this.whirling)
    const over = Math.sin(Math.PI * t)
    return each(axis => {
      const drift = Math.abs(by[axis]) > DRIFT * 2 && !this.leaving ? Math.sign(by[axis]) * DRIFT : 0
      return from[axis] + drift * u + (by[axis] - drift) * t + (passage?.halfway?.[axis] ?? 0) * (axis === 'flip' ? 1 : this.side) * over
    })
  }

  private get hopping(): number {
    const { figure, next, passage, clock, lasts } = this, high = figure?.air, u = clamp(clock / lasts)
    if (this.leaving) return this.leaves * (1 - u * u)
    if (high) {
      if (!passage) return high * (1 - u * u)
      // Down, and up again: to the next figure, or a little for the landing on her feet.
      const t = 2 * this.whirling - 1
      if (t > 0) return next ? (next.air ?? 0) * (1 - (1 - t) ** 2) : high * REBOUNDS * 4 * t * (1 - t)
      return high * (1 - (1 + t) ** 2) * (this.length === 1 ? smooth(0, LEAPS, clock) : 1)
    }
    const t = clamp(this.whirling / LANDED)
    return passage?.hop ? passage.hop * 4 * t * (1 - t) : 0
  }
}
