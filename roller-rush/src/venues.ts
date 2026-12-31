import { element } from './page.ts'
import { VENUES, VENUE_NAMES, type Venue } from './route.ts'

const PICTURES = import.meta.glob<string>('./assets/venues/*.webp', { eager: true, query: '?url', import: 'default' })

function picture(venue: Venue): string {
  return PICTURES[`./assets/venues/${venue}.webp`]
}

type State = 'ready' | 'loading' | 'failed'

/** The row on the title screen where a run begins. */
export class Venues {
  readonly root = element('#venues')
  private readonly buttons = new Map<Venue, HTMLButtonElement>()
  private readonly badge = document.createElement('i')
  private song?: { venue: Venue; title: string; position: string }

  /** `pick` is called with the place the player chose, loaded or not: picking a place that failed tries it again. */
  constructor(shown: Venue, pick: (venue: Venue) => void) {
    this.badge.setAttribute('aria-hidden', 'true')
    this.badge.innerHTML = '<svg><use href="#note"/></svg><b></b><svg><use href="#go"/></svg>'
    for (const venue of VENUES) {
      const button = document.createElement('button')
      button.className = 'venue'
      button.innerHTML = '<img alt="" draggable="false" loading="lazy"><svg class="spin"><use href="#redo"/></svg><svg class="warn"><use href="#redo"/></svg><span></span>'
      button.querySelector('img')!.src = picture(venue)
      button.querySelector('span')!.textContent = VENUE_NAMES[venue]
      button.setAttribute('aria-label', VENUE_NAMES[venue])
      button.addEventListener('click', () => pick(venue))
      this.buttons.set(venue, button)
      this.root.append(button)
    }
    this.select(shown)
  }

  /** Marks the place that is chosen for the next run. */
  select(venue: Venue): void {
    for (const [v, button] of this.buttons) button.setAttribute('aria-pressed', String(v === venue))
    this.buttons.get(venue)!.append(this.badge)
    this.label()
  }

  music(enabled: boolean): void {
    this.badge.hidden = !enabled
    this.label()
  }

  playing(venue: Venue, title: string, position: string): void {
    this.song = { venue, title, position }
    this.label()
  }

  private label(): void {
    for (const [place, button] of this.buttons) {
      if (!this.badge.hidden && button === this.badge.parentElement) {
        const song = this.song?.venue === place ? this.song : null
        this.badge.querySelector('b')!.textContent = song?.position ?? ''
        button.title = song ? `${song.title} · Play next song` : 'Play music'
        button.setAttribute('aria-description', button.title)
      } else {
        button.removeAttribute('title')
        button.removeAttribute('aria-description')
      }
    }
  }

  /** The state a place arrived in, or failed to. */
  mark(venue: Venue, state: State): void {
    const button = this.buttons.get(venue)!
    button.classList.toggle('loading', state === 'loading')
    button.classList.toggle('failed', state === 'failed')
  }
}
