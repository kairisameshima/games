import { element } from './page.ts'
import { METER, type Run } from './run.ts'

/** Milliseconds: the tumble has the screen to itself, then the distance counts up. */
const TUMBLE = 1150
const COUNT = 1000
/** Steps of the count that make a sound. */
const TICKS = 16
/** Share of the bar that the longer of the two runs fills. */
const FULL = 0.9

/** A distance that is being counted up. Beyond `mark` it is a record. */
type Count = { distance: number; end: number; mark: number; start: number; ticks: number }

/** The result of a run, counted up as a race against the best one before it. */
export class Report {
  private readonly panel = element('#over')
  private readonly headline = element('#headline')
  private readonly reached = element('#reached b')
  private readonly race = element('#race')
  private readonly margin = element('#versus b')
  private readonly versus = element('#versus span')
  private readonly ticked: (share: number) => void
  private readonly passed: () => void
  private count: Count = { distance: 0, end: 1, mark: Infinity, start: 0, ticks: 0 }
  private frame = 0

  /** `ticked` is called while it counts, with how far it is, and `passed` when it goes past the old best. */
  constructor(ticked: (share: number) => void, passed: () => void) {
    this.ticked = ticked
    this.passed = passed
  }

  show(run: Run, best: number): void {
    const { distance } = run, record = distance > best, end = Math.max(distance, best, 1)
    element('#collected').textContent = run.stars.toLocaleString('en-US')
    element('#peak').textContent = run.bestCombo.toLocaleString('en-US')
    element('#fastest').textContent = String(Math.round(run.topSpeed / METER * 3.6))
    this.headline.textContent = 'Wipeout!'
    this.panel.classList.remove('record')
    this.race.classList.toggle('first', best === 0)
    this.race.style.setProperty('--best', String(best / end * FULL))
    this.margin.textContent = best ? `${Math.abs(distance - best).toLocaleString('en-US')} m` : ''
    this.versus.textContent = !best ? 'Your first mark' : record ? 'past your best' : 'off your best'
    // The very first run has nothing to pass, so it is a record once it is counted.
    this.count = { distance, end, mark: record ? best || distance - 1 : Infinity, start: performance.now() + TUMBLE, ticks: 0 }
    this.draw(0)
    this.stop()
    this.frame = requestAnimationFrame(this.advance)
  }

  stop(): void {
    cancelAnimationFrame(this.frame)
  }

  private readonly advance = (now: number): void => {
    const { count } = this
    const t = Math.min(1, Math.max(0, (now - count.start) / COUNT)), at = Math.round(count.distance * (1 - (1 - t) ** 3))
    this.draw(at)
    if (t * TICKS > count.ticks + 1) this.ticked(++count.ticks / TICKS)
    if (at > count.mark) {
      count.mark = Infinity
      this.headline.textContent = 'New best!'
      this.panel.classList.add('record')
      this.passed()
    }
    if (t < 1) this.frame = requestAnimationFrame(this.advance)
  }

  private draw(distance: number): void {
    this.reached.textContent = distance.toLocaleString('en-US')
    this.race.style.setProperty('--share', String(distance / this.count.end * FULL))
  }
}
