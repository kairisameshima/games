import { clamp } from './course.ts'

/** Seconds of the world that a replay shows before the crash and after it. */
export const BEFORE = 1.05
export const AFTER = 0.9
/** Seconds between two pictures that are kept. Slow motion draws far more than are needed. */
const APART = 1 / 90
/** Speed of the world in a replay: on the way to the crash, around it, and when all is over. */
const RATES = { before: 0.7, crash: 0.28, after: 0.6 }
/** Seconds around the crash in which one speed goes over into the next. */
const SLOWS = { from: -0.75, until: -0.2 }
const RECOVERS = { from: 0.4, until: 0.85 }

function smooth(from: number, to: number, value: number): number {
  const t = clamp((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** Two pictures and how far the present is between them. */
export type Scene<F> = {
  from: F
  to: F
  between: number
  /** Time of the world, and how much of it passed since the last scene. */
  time: number
  passed: number
  /** How far the replay is, from 0 to 1. */
  share: number
  /** The replay begins with it. */
  first: boolean
  /** The crash happens in this very scene. */
  hit: boolean
}

/** Keeps the last moments of a run, and plays them back slowly once it has ended in a crash. */
export class Reel<F> {
  private readonly frames: { time: number; frame: F }[] = []
  private crashedAt: number | null = null
  private time = 0
  private start = 0

  clear(): void {
    this.frames.length = 0
    this.crashedAt = null
  }

  /** Keeps what was just drawn. `take` gets an old picture to write over, if there is one to spare. */
  keep(time: number, crashed: boolean, take: (spare: F | undefined) => F): void {
    const { frames } = this, last = frames.at(-1)
    if (crashed) this.crashedAt ??= time
    if (this.crashedAt === null ? last && time - last.time < APART : time > this.crashedAt + AFTER) return
    // One picture from before the window stays, so that the replay can begin right at its edge.
    let spare: F | undefined
    while (frames.length > 1 && frames[1].time < (this.crashedAt ?? time) - BEFORE) spare = frames.shift()!.frame
    frames.push({ time, frame: take(spare) })
  }

  /** Goes back to the beginning. Returns whether there is anything to see. */
  rewind(): boolean {
    const { frames, crashedAt } = this
    if (crashedAt === null || frames.length < 2 || frames[0].time >= crashedAt) return false
    this.start = this.time = Math.max(frames[0].time, crashedAt - BEFORE)
    return true
  }

  /** Goes on by some seconds of the player's time. Returns null when it is over. */
  play(seconds: number): Scene<F> | null {
    const { frames } = this, crash = this.crashedAt!, end = frames.at(-1)!.time, before = this.time
    if (before >= end) return null
    const since = before - crash, slowed = RATES.before + (RATES.crash - RATES.before) * smooth(SLOWS.from, SLOWS.until, since)
    this.time = Math.min(end, before + seconds * (slowed + (RATES.after - RATES.crash) * smooth(RECOVERS.from, RECOVERS.until, since)))
    const next = Math.max(1, frames.findIndex(({ time }) => time >= this.time)), a = frames[next - 1], b = frames[next]
    return {
      from: a.frame, to: b.frame, between: clamp((this.time - a.time) / Math.max(b.time - a.time, 1e-6)),
      time: this.time, passed: this.time - before, share: (this.time - this.start) / (end - this.start), first: before === this.start, hit: before < crash && this.time >= crash,
    }
  }

  /** The last picture, which is what is really there. */
  get latest(): F {
    return this.frames.at(-1)!.frame
  }
}
