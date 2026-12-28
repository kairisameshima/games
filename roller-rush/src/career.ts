import { OUTFITS, type Outfit, type OutfitId, type Tally } from './outfits.ts'
import type { Cue, Run } from './run.ts'

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0
}

/** Everything that outlives a run: totals, unlocked outfits and the one she wears. */
export class Career {
  readonly totals: Record<Tally, number>
  /** Outfits the player has looked at since unlocking them. */
  private readonly seen: Set<OutfitId>
  /** Unlocked outfits that were already announced. */
  private readonly announced: Set<OutfitId>
  private chosen: OutfitId = 'classic'
  private flipping = false

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. */
  constructor(saved: string | null, best: number) {
    let stored: Record<string, unknown> = {}
    try {
      const parsed: unknown = JSON.parse(saved ?? '{}')
      if (typeof parsed === 'object' && parsed !== null) stored = parsed as Record<string, unknown>
    } catch (error) {
      console.warn('Saved progress is damaged, starting over', error)
    }
    this.totals = { falls: count(stored.falls), stars: count(stored.stars), grinds: count(stored.grinds), flips: count(stored.flips), shields: count(stored.shields), best: count(best) }
    const names: unknown[] = Array.isArray(stored.seen) ? stored.seen : []
    this.seen = new Set(OUTFITS.filter(outfit => names.includes(outfit.id)).map(outfit => outfit.id))
    this.announced = new Set(OUTFITS.filter(outfit => this.owns(outfit)).map(outfit => outfit.id))
    const worn = OUTFITS.find(outfit => outfit.id === stored.worn)
    if (worn && this.owns(worn)) this.chosen = worn.id
  }

  serialize(): string {
    const { best: _, ...counts } = this.totals
    return JSON.stringify({ ...counts, seen: [...this.seen], worn: this.chosen })
  }

  /** Counts what just happened in a run. */
  record(cue: Cue, run: Pick<Run, 'crash'>): void {
    // The star that fills the shield is only reported as a shield.
    if (cue === 'star' || cue === 'shield') this.totals.stars++
    if (cue === 'grind') this.totals.grinds++
    if (cue === 'crash' && run.crash === 'gap') this.totals.falls++
    if (cue === 'save') this.totals.shields++
    if (cue === 'flip') this.flipping = true
    else if (cue === 'crash' || cue === 'save') this.flipping = false
    else if (this.flipping && (cue === 'land' || cue === 'grind')) {
      this.flipping = false
      this.totals.flips++
    }
  }

  reach(distance: number): void {
    this.totals.best = Math.max(this.totals.best, distance)
  }

  owns({ goal }: Outfit): boolean {
    return !goal || this.totals[goal.tally] >= goal.target
  }

  /** From 0 to 1. */
  progress({ goal }: Outfit): number {
    return goal ? Math.min(1, this.totals[goal.tally] / goal.target) : 1
  }

  /** Outfits unlocked since the last time this was asked. */
  claim(): Outfit[] {
    const fresh = OUTFITS.filter(outfit => this.owns(outfit) && !this.announced.has(outfit.id))
    for (const { id } of fresh) this.announced.add(id)
    return fresh
  }

  /** The locked outfit that is closest to its goal. */
  next(): Outfit | null {
    const locked = OUTFITS.filter(outfit => !this.owns(outfit))
    return locked.length ? locked.reduce((a, b) => (this.progress(b) > this.progress(a) ? b : a)) : null
  }

  isNew(outfit: Outfit): boolean {
    return outfit.goal !== null && this.owns(outfit) && !this.seen.has(outfit.id)
  }

  /** Marks an outfit as looked at. Before it is unlocked a look does not count. */
  look(outfit: Outfit): void {
    if (this.owns(outfit)) this.seen.add(outfit.id)
  }

  get worn(): Outfit {
    return OUTFITS.find(outfit => outfit.id === this.chosen)!
  }

  wear(outfit: Outfit): void {
    if (!this.owns(outfit)) throw new Error(`${outfit.name} is still locked`)
    this.chosen = outfit.id
    this.look(outfit)
  }
}
