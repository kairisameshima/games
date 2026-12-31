import { METER } from './course.ts'
import type { Run } from './run.ts'

/** The numbers under a result, in their order. */
export const MARKS = ['distance', 'combo', 'streak', 'stars', 'perfects', 'speed'] as const
export type Mark = (typeof MARKS)[number]
export type Marks = Readonly<Record<Mark, number>>

/** What a run came to, in the units that the results show. */
export function marksOf(run: Pick<Run, 'distance' | 'bestCombo' | 'bestStreak' | 'stars' | 'perfects' | 'topSpeed'>): Marks {
  return { distance: run.distance, combo: run.bestCombo, streak: run.bestStreak, stars: run.stars, perfects: run.perfects, speed: Math.round(run.topSpeed / METER * 3.6) }
}

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0
}

/** The highest that each of these numbers has ever been. */
export class Bests {
  private readonly highest: Record<Mark, number>

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. `known` are bests from before they were kept here. */
  constructor(saved: string | null, known: Partial<Marks> = {}) {
    let stored: Record<string, unknown> = {}
    try {
      const parsed: unknown = JSON.parse(saved ?? '{}')
      if (typeof parsed === 'object' && parsed !== null) stored = parsed as Record<string, unknown>
    } catch (error) {
      console.warn('Saved bests are damaged, starting over', error)
    }
    this.highest = Object.fromEntries(MARKS.map(mark => [mark, Math.max(count(stored[mark]), count(known[mark]))])) as Record<Mark, number>
  }

  /** Takes in a run, and tells which of its numbers beat an earlier one. The first of its kind has nothing to beat. */
  beat(marks: Marks): Set<Mark> {
    const beaten = new Set<Mark>()
    for (const mark of MARKS) {
      if (marks[mark] <= this.highest[mark]) continue
      if (this.highest[mark] > 0) beaten.add(mark)
      this.highest[mark] = marks[mark]
    }
    return beaten
  }

  serialize(): string {
    return JSON.stringify(this.highest)
  }
}
