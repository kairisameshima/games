import { MARKS, type Mark, type Marks } from './bests.ts'
import { calm } from './device.ts'
import type { OutfitId } from './outfits.ts'
import { element } from './page.ts'
import type { Venue } from './route.ts'
import { BOARD_SIZE, LETTERS, tidyInitials, type Score, type Scores } from './scores.ts'

/** Milliseconds: the panel arrives, the score counts up, and after a pause the numbers below it come one after the other. A new best is cheered for a while first. */
const ARRIVES = 450
const COUNT = 1000
const PAUSE = 160
const CHEERED = 1900
const APART = 105
/** Steps of the count that make a sound. */
const TICKS = 16
/** Share of the bar that the longer of the two runs fills. */
const FULL = 0.9

/** A score that is being counted up. Beyond `mark` it is a record. `shown` are the numbers below it that are there already. */
type Count = { value: number; end: number; mark: number; start: number; ticks: number; pause: number; shown: number }

/** What the results answer to: `ticked` while the score counts, with how far it is, `passed` when it goes past the old best, `raised` when the panel comes up as far as it goes, and `revealed` with every number below the score. */
type Answers = { ticked: (share: number) => void; passed: () => void; raised: () => void; revealed: (beaten: boolean) => void }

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
  /** The cells of the numbers, in the order of `MARKS`. */
  private readonly cells = [...element('#stats').children] as HTMLElement[]
  private readonly enter = element('#enter')
  private readonly title = element('#enter p b')
  private readonly letters: readonly LetterSpinner[]
  private readonly answers: Answers
  private count: Count = { value: 0, end: 1, mark: Infinity, start: 0, ticks: 0, pause: 0, shown: 0 }
  private beaten: ReadonlySet<Mark> = new Set()
  private frame = 0
  /** The entry this run made on the board, while its initials are still being chosen. */
  private entered: Score | null = null
  private onInitials: (initials: string) => void = () => {}

  constructor(answers: Answers) {
    this.answers = answers
    this.letters = [1, 2, 3].map(position => new LetterSpinner(position, this.relabel))
    for (const [i, spinner] of this.letters.entries()) {
      spinner.left = () => this.letters[(i + this.letters.length - 1) % this.letters.length].root.focus()
      spinner.right = () => this.letters[(i + 1) % this.letters.length].root.focus()
    }
    element('#initials').append(...this.letters.map(spinner => spinner.root))
    // Whoever has seen enough gets the rest at once.
    this.panel.addEventListener('click', event => {
      if (event.target instanceof Element && !event.target.closest('button, .letter')) this.count.start = -Infinity
    })
  }

  /** `beaten` are the numbers that were never as high. `initials` is what was typed last time, kept as the default. `onInitials` hears every change, including the one this run makes on its own. */
  show({ score, distance }: { score: number; distance: number }, marks: Marks, beaten: ReadonlySet<Mark>, scores: Scores, context: RunContext, initials: string, onInitials: (initials: string) => void): void {
    const best = scores.best, record = score > best, end = Math.max(score, best, 1)
    for (const [i, mark] of MARKS.entries()) {
      write(this.cells[i].querySelector('span')!, marks[mark].toLocaleString('en-US'))
      this.cells[i].className = beaten.has(mark) ? 'beaten' : ''
    }
    this.beaten = beaten
    this.reached.style.setProperty('--digits', String(score.toLocaleString('en-US').length))
    this.headline.textContent = 'Wipeout!'
    this.panel.classList.remove('record', 'counted', 'settled')
    // At first only the score and the race come up, so that she can cheer in full view.
    this.panel.classList.toggle('low', record && !calm)
    this.race.classList.toggle('first', best === 0)
    this.race.style.setProperty('--best', String(best / end * FULL))
    this.margin.textContent = best ? Math.abs(score - best).toLocaleString('en-US') : ''
    this.versus.textContent = !best ? 'Your first mark' : record ? 'past your best' : 'off your best'

    this.onInitials = onInitials
    const placement = scores.rank(score)
    const placed = placement <= BOARD_SIZE
    // On a board with free places every run is among the best ten, which is nothing to celebrate yet.
    const earned = placed && (placement === 1 || scores.entries.length >= BOARD_SIZE)
    write(this.rank, placed && placement > 1 ? `${ordinal(placement)} best score` : '')
    this.enter.hidden = !earned
    this.panel.classList.toggle('placed', earned)
    write(this.title, placement === 1 ? 'Top score!' : 'Top 10!')
    this.entered = placed ? scores.add({ initials: tidyInitials(initials), score, distance, ...context }) : null
    if (this.entered) {
      for (const [spinner, letter] of this.letters.map((spinner, i) => [spinner, this.entered!.initials[i]] as const)) spinner.set(letter)
      onInitials(this.entered.initials)
    }

    // The very first run has nothing to pass, so it is a record once it is counted.
    this.count = { value: score, end, mark: record ? best || score - 1 : Infinity, start: calm ? -Infinity : performance.now() + ARRIVES, ticks: 0, pause: record ? CHEERED : PAUSE, shown: 0 }
    this.panel.style.setProperty('--low', `${this.race.offsetTop + this.race.offsetHeight}px`)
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
    const { count, answers, cells, panel } = this, since = now - count.start
    const t = Math.min(1, Math.max(0, since / COUNT)), at = Math.round(count.value * (1 - (1 - t) ** 3))
    this.draw(at)
    if (t < 1 && t * TICKS > count.ticks + 1) answers.ticked(++count.ticks / TICKS)
    if (at > count.mark) {
      count.mark = Infinity
      this.headline.textContent = 'New best!'
      panel.classList.add('record')
      answers.passed()
    }
    if (since >= COUNT + count.pause) {
      if (!panel.classList.contains('counted')) {
        panel.classList.add('counted')
        panel.classList.remove('low')
        answers.raised()
      }
      const due = Math.min(cells.length, Math.floor((since - COUNT - count.pause) / APART) + 1), rushed = due - count.shown > 1
      while (count.shown < due) {
        cells[count.shown].classList.add('shown')
        // All at once they would only make noise.
        if (!rushed) answers.revealed(this.beaten.has(MARKS[count.shown]))
        count.shown++
      }
    }
    if (count.shown < cells.length) this.frame = requestAnimationFrame(this.advance)
    else panel.classList.add('settled')
  }

  private draw(value: number): void {
    this.reached.textContent = value.toLocaleString('en-US')
    this.race.style.setProperty('--share', String(value / this.count.end * FULL))
  }
}
