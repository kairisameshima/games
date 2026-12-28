import { OUTFITS, type OutfitId } from './outfits.ts'
import { VENUES, type Venue } from './route.ts'

/** Runs kept on the board. */
export const BOARD_SIZE = 10
/** Letters a set of initials is made of. */
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export type Score = { initials: string; score: number; distance: number; venue: Venue; outfit: OutfitId; date: number }

function positive(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0
}

/** Three letters, upper-cased and padded. Anything that is not a letter becomes the first one. */
export function tidyInitials(value: string): string {
  const letters = value.toUpperCase().replace(/[^A-Z]/g, '')
  return (letters.slice(0, 3) || LETTERS[0]).padEnd(3, LETTERS[0])
}

function sanitize(raw: unknown): Score | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (typeof r.score !== 'number') return null
  return {
    initials: tidyInitials(typeof r.initials === 'string' ? r.initials : ''),
    score: positive(r.score),
    distance: positive(r.distance),
    venue: VENUES.includes(r.venue as Venue) ? (r.venue as Venue) : VENUES[0],
    outfit: OUTFITS.some(outfit => outfit.id === r.outfit) ? (r.outfit as OutfitId) : OUTFITS[0].id,
    date: positive(r.date) || Date.now(),
  }
}

/** Lower score first, and the older run first where two runs scored the same. */
function order(a: Score, b: Score): number {
  return b.score - a.score || a.date - b.date
}

function parse(saved: string | null): Score[] {
  try {
    const parsed: unknown = JSON.parse(saved ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.map(sanitize).filter((score): score is Score => score !== null).sort(order).slice(0, BOARD_SIZE)
  } catch (error) {
    console.warn('Saved leaderboard is damaged, starting over', error)
    return []
  }
}

/** The ten best runs on this device. Ties go to the older run. */
export class Scores {
  private readonly list: Score[]

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. */
  constructor(saved: string | null) {
    this.list = parse(saved)
  }

  get entries(): readonly Score[] {
    return this.list
  }

  get best(): number {
    return this.list[0]?.score ?? 0
  }

  serialize(): string {
    return JSON.stringify(this.list)
  }

  /** The rank a run with this score would reach if it were added now. */
  rank(score: number): number {
    return this.list.filter(entry => entry.score >= score).length + 1
  }

  /** Adds a run and keeps the ten best. Returns its rank if it made the board, or null. */
  add(entry: Omit<Score, 'date'>): Score | null {
    const full: Score = { ...entry, date: Date.now() }
    this.list.splice(this.list.filter(e => e.score >= full.score).length, 0, full)
    this.list.length = Math.min(this.list.length, BOARD_SIZE)
    return this.list.includes(full) ? full : null
  }
}
