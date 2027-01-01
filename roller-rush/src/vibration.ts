import { comboStage, type Cue, type Run } from './run.ts'

/** Milliseconds of vibration and of rest, in turn. */
const CRASH = [50, 40, 70]
/** For a lost shield, the last warning before a crash. */
const SHIELD = [35]
/** Every pulse is longer than the one before. */
const ULTIMATE = [15, 25, 25, 25, 50]
const PERFECT = [12]
const RAIL = [10]
/** For a trick that she lands, and how much every stage of the combo adds to that. */
const LANDING = 20
const LANDING_PER_STAGE = 3
/** The ways to land a trick. */
const LANDINGS: readonly Cue[] = ['land', 'grind', 'ride']

/** Lets a phone vibrate at single moments of a run. Nothing that lasts or that happens all the time does, or the phone would never be still. */
export class Vibration {
  on: boolean
  /** Whether she did a trick in this flight that she has not landed yet. */
  private tricked = false
  /** When the last pattern ends, on the clock of the page. */
  private until = 0

  constructor(on: boolean) {
    this.on = on
  }

  /** Call at the start of a run. */
  reset(): void {
    this.tricked = false
  }

  /** Call after every step with what happened in it, of which only the strongest is felt. `stops` says whether an ultimate trick stops the world. */
  feel(run: Pick<Run, 'events' | 'combo' | 'struck' | 'chill'>, stops: boolean): void {
    const { events } = run
    if (!events.length) return
    const landed = events.some(cue => LANDINGS.includes(cue))
    if (events.includes('crash')) this.play(CRASH)
    // A mistake in a chill ride costs nothing and passes without a sign.
    else if (events.includes('save') && !run.chill) this.play(SHIELD)
    else if (stops && events.includes('ultimate')) this.play(ULTIMATE)
    else if (landed && this.tricked) this.play([LANDING + LANDING_PER_STAGE * comboStage(run.combo)])
    else if (events.includes('perfect')) this.play(PERFECT)
    else if (events.includes('grind')) this.play(RAIL)
    if (landed || events.includes('crash') || events.includes('save')) this.tricked = false
    // A well-timed trick on a rail, a wall or the ground is not one that she lands.
    else if (events.includes('flip') || (run.struck === 'air' && (events.includes('perfect') || events.includes('good')))) this.tricked = true
  }

  /** Ends at once what still runs. */
  stop(): void {
    if (performance.now() >= this.until) return
    this.until = 0
    navigator.vibrate(0)
  }

  private play(pattern: number[]): void {
    const now = performance.now()
    // A new pattern cuts off the one that still runs, and only what goes wrong may do that.
    if (!this.on || (now < this.until && pattern !== CRASH && pattern !== SHIELD)) return
    this.until = now + pattern.reduce((sum, part) => sum + part, 0)
    navigator.vibrate(pattern)
  }
}
