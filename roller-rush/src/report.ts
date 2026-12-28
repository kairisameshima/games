import { METER } from './course.ts'
import type { OutfitId } from './outfits.ts'
import { element } from './page.ts'
import type { Venue } from './route.ts'
import { BOARD_SIZE, LETTERS, tidyInitials, type Score, type Scores } from './scores.ts'
import type { Run } from './run.ts'

/** Milliseconds: the tumble has the screen to itself, then the score counts up. */
const TUMBLE = 1150
const COUNT = 1000
/** Steps of the count that make a sound. */
const TICKS = 16
/** Share of the bar that the longer of the two runs fills. */
const FULL = 0.9

/** A score that is being counted up. Beyond `mark` it is a record. */
type Count = { value: number; end: number; mark: number; start: number; ticks: number }

/** The place a run began, and what she wore for it. */
export type RunContext = { venue: Venue; outfit: OutfitId }

function write(target: Element, text: string): void {
  if (target.textContent !== text) target.textContent = text
}

/** 1st, 2nd, 3rd, 4th, and so on. */
function ordinal(n: number): string {
  const teens = n % 100
  if (teens >= 11 && teens <= 13) return `${n}th`
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`
}

/** One wheel of an arcade initials entry: a letter that steps by touch, keyboard arrows, or typing. */
class LetterSpinner {
  readonly root = document.createElement('div')
  /** Wired up from outside once every wheel exists, to move between them. */
  left: () => void = () => {}
  right: () => void = () => {}
  private readonly label: HTMLElement
  private index = 0
  private readonly changed: () => void

  constructor(position: number, changed: () => void) {
    this.changed = changed
    this.root.className = 'letter'
    this.root.tabIndex = 0
    this.root.setAttribute('role', 'spinbutton')
    this.root.setAttribute('aria-valuemin', '0')
    this.root.setAttribute('aria-valuemax', String(LETTERS.length - 1))
    this.root.setAttribute('aria-label', `Letter ${position} of 3`)
    // One tall cell instead of separate buttons: a tap on its top or bottom half steps the letter that way.
    this.root.innerHTML = '<svg class="up" aria-hidden="true"><use href="#arrow"/></svg><b></b><svg class="down" aria-hidden="true"><use href="#arrow"/></svg>'
    this.label = this.root.querySelector('b')!
    this.root.addEventListener('click', this.tap)
    this.root.addEventListener('keydown', this.key)
    this.draw()
  }

  get letter(): string {
    return LETTERS[this.index]
  }

  set(letter: string): void {
    this.index = Math.max(0, LETTERS.indexOf(letter))
    this.draw()
  }

  private step(by: number): void {
    this.index = (this.index + by + LETTERS.length) % LETTERS.length
    this.draw()
    this.changed()
  }

  private draw(): void {
    write(this.label, this.letter)
    this.root.setAttribute('aria-valuenow', String(this.index))
    this.root.setAttribute('aria-valuetext', this.letter)
  }

  private readonly tap = (event: MouseEvent): void => {
    const { top, height } = this.root.getBoundingClientRect()
    this.step(event.clientY - top < height / 2 ? 1 : -1)
  }

  private readonly key = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowUp') this.step(1)
    else if (event.key === 'ArrowDown') this.step(-1)
    else if (event.key === 'ArrowLeft') this.left()
    else if (event.key === 'ArrowRight') this.right()
    else if (/^[a-z]$/i.test(event.key)) {
      this.set(event.key.toUpperCase())
      this.changed()
      this.right()
    } else return
    // Letters are also keys of the game, and R would start a new run.
    event.preventDefault()
    event.stopPropagation()
  }
}

/** The result of a run, counted up as a race against the best score before it. */
export class Report {
  private readonly panel = element('#over')
  private readonly headline = element('#headline')
  private readonly reached = element('#reached b')
  private readonly rank = element('#reached small')
  private readonly race = element('#race')
  private readonly margin = element('#versus b')
  private readonly versus = element('#versus span')
  private readonly skated = element('#skated')
  private readonly peak = element('#peak')
  private readonly streak = element('#streak')
  private readonly stars = element('#collected')
  private readonly timed = element('#timed')
  private readonly speed = element('#fastest')
  private readonly enter = element('#enter')
  private readonly letters: readonly LetterSpinner[]
  private readonly ticked: (share: number) => void
  private readonly passed: () => void
  private count: Count = { value: 0, end: 1, mark: Infinity, start: 0, ticks: 0 }
  private frame = 0
  /** The entry this run made on the board, while its initials are still being chosen. */
  private entered: Score | null = null
  private onInitials: (initials: string) => void = () => {}

  /** `ticked` is called while it counts, with how far it is, and `passed` when it goes past the old best. */
  constructor(ticked: (share: number) => void, passed: () => void) {
    this.ticked = ticked
    this.passed = passed
    this.letters = [1, 2, 3].map(position => new LetterSpinner(position, this.relabel))
    for (const [i, spinner] of this.letters.entries()) {
      spinner.left = () => this.letters[(i + this.letters.length - 1) % this.letters.length].root.focus()
      spinner.right = () => this.letters[(i + 1) % this.letters.length].root.focus()
    }
    element('#initials').append(...this.letters.map(spinner => spinner.root))
  }

  /** `initials` is what was typed last time, kept as the default. `onInitials` hears every change, including the one this run makes on its own. */
  show(run: Run, scores: Scores, context: RunContext, initials: string, onInitials: (initials: string) => void): void {
    const { score } = run, best = scores.best, record = score > best, end = Math.max(score, best, 1)
    write(this.skated, `${run.distance.toLocaleString('en-US')} m`)
    write(this.peak, run.bestCombo.toLocaleString('en-US'))
    write(this.streak, run.bestStreak.toLocaleString('en-US'))
    write(this.stars, run.stars.toLocaleString('en-US'))
    write(this.timed, run.perfects.toLocaleString('en-US'))
    write(this.speed, String(Math.round(run.topSpeed / METER * 3.6)))
    this.headline.textContent = 'Wipeout!'
    this.panel.classList.remove('record')
    this.race.classList.toggle('first', best === 0)
    this.race.style.setProperty('--best', String(best / end * FULL))
    this.margin.textContent = best ? Math.abs(score - best).toLocaleString('en-US') : ''
    this.versus.textContent = !best ? 'Your first mark' : record ? 'past your best' : 'off your best'

    this.onInitials = onInitials
    const placement = scores.rank(score)
    const placed = placement <= BOARD_SIZE
    write(this.rank, placed ? `${ordinal(placement)} best score` : '')
    this.enter.hidden = !placed
    this.panel.classList.toggle('placed', placed)
    this.entered = placed ? scores.add({ initials: tidyInitials(initials), score, distance: run.distance, ...context }) : null
    if (this.entered) {
      for (const [spinner, letter] of this.letters.map((spinner, i) => [spinner, this.entered!.initials[i]] as const)) spinner.set(letter)
      onInitials(this.entered.initials)
    }

    // The very first run has nothing to pass, so it is a record once it is counted.
    this.count = { value: score, end, mark: record ? best || score - 1 : Infinity, start: performance.now() + TUMBLE, ticks: 0 }
    this.draw(0)
    this.stop()
    this.frame = requestAnimationFrame(this.advance)
  }

  stop(): void {
    cancelAnimationFrame(this.frame)
  }

  private readonly relabel = (): void => {
    if (!this.entered) return
    this.entered.initials = this.letters.map(spinner => spinner.letter).join('')
    this.onInitials(this.entered.initials)
  }

  private readonly advance = (now: number): void => {
    const { count } = this
    const t = Math.min(1, Math.max(0, (now - count.start) / COUNT)), at = Math.round(count.value * (1 - (1 - t) ** 3))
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

  private draw(value: number): void {
    this.reached.textContent = value.toLocaleString('en-US')
    this.race.style.setProperty('--share', String(value / this.count.end * FULL))
  }
}
