import { openingAt } from './course.ts'
import { WORDS } from './ride.ts'
import type { Crash, Run } from './run.ts'
import type { Way } from './swipes.ts'

const LESSONS = ['jump', 'flip', 'slide', 'steer', 'smash', 'hop', 'ride', 'tap'] as const
export type Lesson = (typeof LESSONS)[number]
/** A swipe, or a tap for an extra trick. */
export type Gesture = Way | 'tap'
/** What to do next, the gesture for it, and its name. */
export type Advice = { lesson: Lesson; way: Gesture; text: string }
/** At first the player sees a gesture to copy, then the name of the move, then an arrow, and in the end nothing. */
export type Form = 'gesture' | 'name' | 'arrow'
/** Times a move has to come at the right moment before it needs less explaining. */
const GESTURES = 2
const NAMES = 7
const ARROWS = 24
/** Jumps after which extra tricks are worth talking about. */
const SETTLED = 4
const MISSED: Record<Crash, Lesson> = { gap: 'jump', rail: 'hop', board: 'ride', barrier: 'jump', gate: 'slide', wall: 'steer', stack: 'smash' }

function change(lane: number, target: number): Advice {
  return { lesson: 'steer', way: lane < target ? 'left' : 'right', text: lane === 0 ? 'Center' : lane < 0 ? 'Left lane' : 'Right lane' }
}

/** Teaches the moves while they are needed, and says less with every time the player gets one right. */
export class Coach {
  private readonly learned = {} as Record<Lesson, number>
  words = WORDS.skates
  /** What the player is being asked for, until it is done. */
  private asked: Advice | null = null

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. */
  constructor(saved: string | null) {
    const counts = (saved ?? '').split(',').map(count => Math.max(0, Math.floor(Number(count)) || 0))
    // Moves that were added later are missing in older saves.
    for (const [i, lesson] of LESSONS.entries()) this.learned[lesson] = counts[i] ?? 0
  }

  serialize(): string {
    return LESSONS.map(lesson => this.learned[lesson]).join()
  }

  advise(run: Run): (Advice & { form: Form }) | null {
    this.asked = run.speed === 0 ? null : this.dodge(run) ?? this.hop(run) ?? this.cross(run) ?? this.shine(run)
    if (!this.asked) return null
    const times = this.learned[this.asked.lesson]
    if (times >= ARROWS) return null
    return { ...this.asked, form: times < GESTURES ? 'gesture' : times < NAMES ? 'name' : 'arrow' }
  }

  /** Whether the player is being asked for something they have never done. The run slows down for that. */
  get firstTime(): boolean {
    return this.asked !== null && this.learned[this.asked.lesson] === 0
  }

  /** Whether a new move is being taught that she needs. Extra tricks wait for that. */
  get busy(): boolean {
    return this.firstTime && this.asked?.way !== 'tap'
  }

  /** The player lets a trick go that nobody has to do. It is not offered in slow motion again. */
  skip(): void {
    if (this.asked?.lesson === 'tap') this.learned.tap = 1
  }

  /** The player moved. It counts if it was what they were asked for. */
  made(way: Gesture): void {
    if (this.asked?.way !== way) return
    this.learned[this.asked.lesson]++
    this.asked = null
  }

  /** Explains the move again that ended a run. */
  missed(crash: Crash): void {
    const lesson = MISSED[crash]
    this.learned[lesson] = Math.min(this.learned[lesson], GESTURES)
  }

  /** Seconds of warning. The first time comes in slow motion, so there the advice waits until an instant answer is right as well. */
  private ahead(lesson: Lesson, seconds: number, slowly: number): number {
    return this.learned[lesson] ? seconds : slowly
  }

  private dodge(run: Run): Advice | null {
    for (const h of run.course.hazards) {
      const seconds = (h.x - run.x - h.half) / run.speed
      if (seconds < 0 || seconds > 0.85 || Math.abs(h.lane - run.targetLane) >= h.span / 2) continue
      if (h.kind === 'wall') return change(openingAt(run.course.hazards, h.x), run.targetLane)
      if (h.kind === 'gate') return run.sliding || seconds > this.ahead('slide', 0.62, 0.42) ? null : { lesson: 'slide', way: 'down', text: 'Slide' }
      if (h.kind === 'stack') return run.sliding || !run.grounded || seconds > this.ahead('smash', 0.5, 0.36) ? null : { lesson: 'smash', way: 'down', text: 'Smash it' }
      if (run.grounded && seconds < this.ahead('jump', 0.56, 0.36)) return { lesson: 'jump', way: 'up', text: 'Jump' }
    }
    return null
  }

  /** Where a rail ends above a gap, the next one leads on. */
  private hop(run: Run): Advice | null {
    if (!run.grinding) return null
    const here = run.course.rails.find(({ lane, start, end }) => lane === run.targetLane && run.x >= start && run.x <= end)
    for (const side of [-1, 1] as const) {
      const next = run.railBeside(side)
      if (here && next && next.end > here.end + run.speed * 0.2) return { lesson: 'hop', way: side < 0 ? 'left' : 'right', text: 'Next rail' }
    }
    return null
  }

  private cross(run: Run): Advice | null {
    for (const deck of run.course.decks) {
      const seconds = (deck.end - run.x) / run.speed
      if (deck.exit === 'board' && seconds > -0.35 && seconds < 1.9) return this.ride(run, deck.end)
      if (deck.exit === 'ramp' || deck.exit === 'mega' || deck.exit === 'helix' || deck.exit === 'corkscrew' || deck.exit === 'pads' || deck.exit === 'board' || seconds < -0.55 || seconds > 1.08) continue
      if (seconds < 0) {
        if (deck.exit === 'wide' && seconds < -this.ahead('flip', 0.06, 0.2) && run.spin === 0 && !run.grounded) return { lesson: 'flip', way: 'up', text: 'Jump again' }
        continue
      }
      const rails = run.course.rails.filter(rail => rail.start >= deck.end && rail.start <= deck.end + 0.5 * run.speed)
      const onLine = rails.some(rail => rail.lane === run.targetLane)
      if (rails.length && !onLine) return change(rails[0].lane, run.targetLane)
      if (!run.grounded || seconds > this.ahead('jump', 0.42, 0.26)) return null
      return { lesson: 'jump', way: 'up', text: deck.exit === 'wide' ? 'Double jump' : onLine ? this.words.ontoRail : 'Jump' }
    }
    return null
  }

  /** Leads to the wall beside a gap that no jump can cross, and onto it. */
  private ride(run: Run, edge: number): Advice | null {
    const board = run.course.boards.find(({ start, end }) => start < edge && end > edge)
    if (!board || run.riding) return null
    if (run.targetLane !== board.side) return change(board.side, run.targetLane)
    return run.x < board.start ? null : { lesson: 'ride', way: board.side < 0 ? 'left' : 'right', text: this.words.ontoWall }
  }

  /** An extra trick, once the moves that keep her alive have settled in. The ring around her shows the moment, so the words soon stop. */
  private shine(run: Run): Advice | null {
    const { jump, slide, steer, tap } = this.learned
    if (jump < SETTLED || !slide || !steer || tap >= NAMES) return null
    const left = run.moment
    // A little late still counts.
    return left === null || left < -0.1 || left > this.ahead('tap', 0.24, 0.07) ? null : { lesson: 'tap', way: 'tap', text: 'Now!' }
  }
}
