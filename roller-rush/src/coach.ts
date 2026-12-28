import { openingAt, type Crash, type Run } from './run.ts'
import type { Way } from './swipes.ts'

const LESSONS = ['jump', 'flip', 'slide', 'steer'] as const
export type Lesson = (typeof LESSONS)[number]
/** What to do next, the way to swipe for it, and its name. */
export type Advice = { lesson: Lesson; way: Way; text: string }
/** At first the player sees a gesture to copy, then the name of the move, then an arrow, and in the end nothing. */
export type Form = 'gesture' | 'name' | 'arrow'
/** Times a move has to come at the right moment before it needs less explaining. */
const GESTURES = 2
const NAMES = 7
const ARROWS = 24
const MISSED: Record<Crash, Lesson> = { gap: 'jump', barrier: 'jump', gate: 'slide', wall: 'steer' }

function change(lane: number, target: number): Advice {
  return { lesson: 'steer', way: lane < target ? 'left' : 'right', text: lane === 0 ? 'Center' : lane < 0 ? 'Left lane' : 'Right lane' }
}

/** Teaches the moves while they are needed, and says less with every time the player gets one right. */
export class Coach {
  private readonly learned: Record<Lesson, number>
  /** What the player is being asked for, until it is done. */
  private asked: Advice | null = null

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. */
  constructor(saved: string | null) {
    const counts = (saved ?? '').split(',').map(count => Math.max(0, Math.floor(Number(count)) || 0))
    this.learned = { jump: counts[0] ?? 0, flip: counts[1] ?? 0, slide: counts[2] ?? 0, steer: counts[3] ?? 0 }
  }

  serialize(): string {
    return LESSONS.map(lesson => this.learned[lesson]).join()
  }

  advise(run: Run): (Advice & { form: Form }) | null {
    this.asked = run.speed === 0 ? null : this.dodge(run) ?? this.cross(run)
    if (!this.asked) return null
    const times = this.learned[this.asked.lesson]
    if (times >= ARROWS) return null
    return { ...this.asked, form: times < GESTURES ? 'gesture' : times < NAMES ? 'name' : 'arrow' }
  }

  /** Whether the player is being asked for something they have never done. The run slows down for that. */
  get firstTime(): boolean {
    return this.asked !== null && this.learned[this.asked.lesson] === 0
  }

  /** The player moved. It counts if it was what they were asked for. */
  made(way: Way): void {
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
      if (run.grounded && seconds < this.ahead('jump', 0.56, 0.36)) return { lesson: 'jump', way: 'up', text: 'Jump' }
    }
    return null
  }

  private cross(run: Run): Advice | null {
    for (const deck of run.course.decks) {
      const seconds = (deck.end - run.x) / run.speed
      if (deck.ramp || seconds < -0.55 || seconds > 1.08) continue
      if (seconds < 0) {
        if (deck.wide && seconds < -this.ahead('flip', 0.06, 0.2) && run.spin === 0 && !run.grounded) return { lesson: 'flip', way: 'up', text: 'Jump again' }
        continue
      }
      const rails = run.course.rails.filter(rail => rail.start >= deck.end && rail.start <= deck.end + 0.5 * run.speed)
      const onLine = rails.some(rail => rail.lane === run.targetLane)
      if (rails.length && !onLine) return change(rails[0].lane, run.targetLane)
      if (!run.grounded || seconds > this.ahead('jump', 0.42, 0.26)) return null
      return { lesson: 'jump', way: 'up', text: deck.wide ? 'Double jump' : onLine ? 'Jump to grind' : 'Jump' }
    }
    return null
  }
}
