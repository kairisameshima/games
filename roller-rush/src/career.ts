import { OUTFITS, outfitNamed, TALLIES, type Outfit, type OutfitId, type Tally } from './outfits.ts'
import type { Cue, Run } from './run.ts'
import { RIDES, type Ride } from './ride.ts'

/** What adds to which total. The star that fills the shield is only reported as a shield. */
const COUNTED: Partial<Record<Cue, Tally>> = {
  star: 'stars', shield: 'stars', grind: 'grinds', save: 'shields', smash: 'smashes', bounce: 'bounces', slam: 'bounces', hop: 'hops', ride: 'rides', perfect: 'perfects',
}

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0
}

const DAYTIME = OUTFITS.filter(outfit => !outfit.afterDark)

/** Everything that outlives a run: totals, unlocked outfits and the one she wears. */
export class Career {
  readonly totals: Record<Tally, number>
  /** Outfits the player has looked at since unlocking them. */
  private readonly seen: Set<OutfitId>
  /** Unlocked outfits that were already announced. */
  private readonly announced: Set<OutfitId>
  private revealed: boolean
  private chosen: OutfitId = 'classic'
  private chosenRide: Ride = 'skates'
  private flipping = false
  /** Metres of the current run that are already counted. */
  private walked = 0

  /** `saved` is the text of an earlier `serialize`, or anything else that was found in its place. */
  constructor(saved: string | null, best: number) {
    let stored: Record<string, unknown> = {}
    try {
      const parsed: unknown = JSON.parse(saved ?? '{}')
      if (typeof parsed === 'object' && parsed !== null) stored = parsed as Record<string, unknown>
    } catch (error) {
      console.warn('Saved progress is damaged, starting over', error)
    }
    this.totals = Object.fromEntries(TALLIES.map(tally => [tally, count(tally === 'best' ? best : stored[tally])])) as Record<Tally, number>
    const names: unknown[] = Array.isArray(stored.seen) ? stored.seen : []
    this.seen = new Set(OUTFITS.filter(outfit => names.includes(outfit.id)).map(outfit => outfit.id))
    const worn = OUTFITS.find(outfit => outfit.id === stored.worn)
    // Before the collections split, either festival look could already be equipped.
    const model = worn?.base ?? worn?.id
    this.revealed = stored.afterDark === true || (stored.afterDark === undefined && !!worn
      && (model === 'bloomnight' || model === 'midnight') && this.earned(worn))
    this.announced = new Set(this.catalogue.filter(outfit => this.earned(outfit)).map(outfit => outfit.id))
    if (worn && this.owns(worn)) this.chosen = worn.id
    this.chosenRide = RIDES.find(ride => ride === stored.ride) ?? this.chosenRide
  }

  serialize(): string {
    const { best: _, ...counts } = this.totals
    return JSON.stringify({ ...counts, seen: [...this.seen], worn: this.chosen, ride: this.chosenRide, afterDark: this.revealed })
  }

  /** Counts what just happened in a run. */
  record(cue: Cue, run: Pick<Run, 'fell'>): void {
    const tally = COUNTED[cue]
    if (tally) this.totals[tally]++
    if (cue === 'crash' && run.fell) this.totals.falls++
    if (cue === 'flip') this.flipping = true
    else if (cue === 'crash' || cue === 'save') this.flipping = false
    else if (this.flipping && (cue === 'land' || cue === 'grind' || cue === 'ride')) {
      this.flipping = false
      this.totals.flips++
    }
  }

  /** Call while a run goes on, for everything that is measured and not counted. */
  reach({ distance, combo, score, streak }: Pick<Run, 'distance' | 'combo' | 'score' | 'streak'>): void {
    const { totals } = this
    // A shorter distance than before belongs to a new run.
    totals.metres += distance - (distance < this.walked ? 0 : this.walked)
    this.walked = distance
    totals.best = Math.max(totals.best, distance)
    totals.combo = Math.max(totals.combo, combo)
    totals.score = Math.max(totals.score, score)
    totals.streak = Math.max(totals.streak, streak)
  }

  get afterDark(): boolean {
    return this.revealed
  }

  /** Hidden goals still accrue, but never appear in a reward or the next challenge. */
  private get catalogue(): readonly Outfit[] {
    return this.revealed ? OUTFITS : DAYTIME
  }

  revealAfterDark(): void {
    this.revealed = true
    // Show earned looks as new in the wardrobe, not as a flood of rewards on the next run.
    for (const outfit of OUTFITS) {
      if (outfit.afterDark && this.earned(outfit)) this.announced.add(outfit.id)
    }
  }

  private earned({ goal }: Outfit): boolean {
    return !goal || this.totals[goal.tally] >= goal.target
  }

  owns(outfit: Outfit): boolean {
    return (!outfit.afterDark || this.revealed) && this.earned(outfit)
  }

  /** From 0 to 1. */
  progress({ goal }: Outfit): number {
    return goal ? Math.min(1, this.totals[goal.tally] / goal.target) : 1
  }

  /** Outfits unlocked since the last time this was asked. */
  claim(): Outfit[] {
    const fresh = this.catalogue.filter(outfit => this.earned(outfit) && !this.announced.has(outfit.id))
    for (const { id } of fresh) this.announced.add(id)
    return fresh
  }

  /** The locked outfit that is closest to its goal. An alternate is never offered before its original is owned. */
  next(): Outfit | null {
    const locked = this.catalogue.filter(outfit => !this.earned(outfit) && (!outfit.base || this.earned(outfitNamed(outfit.base))))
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

  get ride(): Ride {
    return this.chosenRide
  }

  useRide(ride: Ride): void {
    this.chosenRide = ride
  }
}
