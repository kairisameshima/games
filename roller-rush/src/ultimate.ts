import { clamp } from './course.ts'

/** Chance that a trick at the highest multiplier becomes an ultimate one, and seconds of the run between two of them. */
const CHANCE = 1 / 16
const REST = 25
/** Speed of the world while the camera goes around her. */
const FROZEN = 0.025
/** Seconds of the player's time since the tap: when time begins to stop, when it stands still, when it goes on, and when it is back at its pace. */
const STOPS = { from: 0.06, still: 0.24, until: 2.45, over: 2.85 }
/** The same for the camera: when it sets off around her, and when it is back behind her. It arrives before time does, so that the player sees the way again before anything is asked of them. */
const TURNS = { from: 0.16, until: 2.5 }

function smooth(from: number, to: number, value: number): number {
  const t = clamp((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** A rare trick for which time all but stops and the camera goes once around her. */
export class Ultimate {
  private since = Infinity
  private last = -Infinity
  private readonly random: () => number

  constructor(random: () => number) {
    this.random = random
  }

  reset(): void {
    this.since = Infinity
    this.last = -Infinity
  }

  /** Decides whether a trick becomes one, `elapsed` seconds into the run. */
  strikes(elapsed: number): boolean {
    if (this.active || elapsed - this.last < REST || this.random() >= CHANCE) return false
    this.last = elapsed
    this.since = 0
    return true
  }

  /** Call once per frame with the seconds that passed for the player. */
  pass(seconds: number): void {
    this.since += seconds
  }

  get active(): boolean {
    return this.since < STOPS.over
  }

  /** The speed that the world is heading for. */
  get rate(): number {
    return 1 - (1 - FROZEN) * smooth(STOPS.from, STOPS.still, this.since) * (1 - smooth(STOPS.until, STOPS.over, this.since))
  }

  /** How far the camera has come on its way around her, from 0 to 1. */
  get turn(): number {
    return this.active ? smooth(TURNS.from, TURNS.until, this.since) : 0
  }
}
