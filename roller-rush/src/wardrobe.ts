import type { Career } from './career.ts'
import { calm } from './device.ts'
import { alternateOf, ORIGINALS, originalOf, type Outfit } from './outfits.ts'
import { element } from './page.ts'
import type { Ride } from './skateboard.ts'

/** Milliseconds. */
const ANNOUNCEMENT = 3200
const PICTURES = import.meta.glob<string>('../outfits/*/*.webp', { eager: true, query: '?url', import: 'default' })

export function picture(outfit: Outfit): string {
  return PICTURES[`../outfits/${outfit.base ?? outfit.id}/${outfit.id}.webp`]
}

/** For example "212 / 500". */
function tally(career: Career, { goal }: Outfit): string {
  if (!goal) return ''
  const count = Math.min(career.totals[goal.tally], goal.target)
  return `${count.toLocaleString('en-US')} / ${goal.target.toLocaleString('en-US')}`
}

function fill(bar: HTMLElement, share: number): void {
  bar.style.setProperty('--share', String(share))
}

/** The screen where outfits are tried on, and the row under the results that leads to it. */
export class Wardrobe {
  /** What she has on, or is about to. Locked outfits can be tried on too. */
  shown: Outfit
  /** What she really has on. */
  private worn: Outfit
  private readonly career: Career
  private readonly change: (outfit: Outfit) => void
  private readonly buttons = new Map<Outfit, HTMLButtonElement>()
  /** The original and the alternate, in that order. */
  private readonly swatches: readonly HTMLButtonElement[]
  private readonly name = element('#outfit')
  private readonly task = element('#task')
  private readonly goal = element('#goal')
  private readonly open = element('#outfits')
  private readonly owned = element('#outfits b')
  private readonly rail = element('#rail')
  private readonly reward = element<HTMLButtonElement>('#reward')
  private readonly unlocked = element('#unlocked')
  private readonly ride = element<HTMLButtonElement>('#ride')

  /** `change` is called with every outfit the player picks, `changeRide` with the switch below. */
  constructor(career: Career, change: (outfit: Outfit) => void, changeRide: (ride: Ride) => void) {
    this.career = career
    this.change = change
    this.shown = this.worn = career.worn
    const { rail } = this
    for (const outfit of ORIGINALS) {
      const button = document.createElement('button')
      button.className = 'outfit'
      button.innerHTML = '<img alt="" draggable="false" loading="lazy"><svg><use href="#lock"/></svg><i class="bar"></i>'
      button.querySelector('img')!.src = picture(outfit)
      button.addEventListener('click', () => this.pick(outfit))
      this.buttons.set(outfit, button)
      rail.append(button)
    }
    this.swatches = [...element('#swatches').querySelectorAll('button')]
    this.swatches.forEach((button, i) => {
      button.innerHTML = '<img alt="" draggable="false" loading="lazy"><svg><use href="#lock"/></svg><i class="bar"></i>'
      button.addEventListener('click', () => this.pick(i === 0 ? originalOf(this.shown) : alternateOf(this.shown)))
    })
    this.ride.addEventListener('click', () => {
      const next = career.ride === 'skates' ? 'board' : 'skates'
      career.useRide(next)
      changeRide(next)
      this.refreshRide()
    })
    this.refresh()
  }

  private refreshRide(): void {
    this.ride.setAttribute('aria-checked', String(this.career.ride === 'board'))
  }

  pick(outfit: Outfit): void {
    if (this.career.owns(outfit)) this.career.wear(outfit)
    const changed = outfit !== this.shown
    this.shown = outfit
    this.refresh()
    this.reveal()
    if (changed) this.change(outfit)
  }

  /** Moves between originals, whichever colourway of the current one is shown. */
  step(direction: -1 | 1): void {
    const current = originalOf(this.shown)
    this.pick(ORIGINALS[(ORIGINALS.indexOf(current) + direction + ORIGINALS.length) % ORIGINALS.length])
  }

  /** Puts a locked outfit back. */
  leave(): void {
    if (!this.career.owns(this.shown)) this.pick(this.career.worn)
  }

  /** She has changed into `outfit`. */
  arrived(outfit: Outfit): void {
    this.worn = outfit
  }

  /** The files of an outfit did not come, so she keeps what she has on. */
  failed(outfit: Outfit): void {
    this.shown = this.worn
    if (this.career.owns(this.worn)) this.career.wear(this.worn)
    this.refresh()
    this.task.textContent = `${outfit.name} did not load`
    this.goal.classList.add('done')
    this.goal.querySelector('span')!.textContent = 'Check your connection'
  }

  get locked(): boolean {
    return !this.career.owns(this.shown)
  }

  /** Scrolls the outfit she has on into view, without moving the rest of the page. */
  reveal(): void {
    this.buttons.get(originalOf(this.shown))?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' })
  }

  refresh(): void {
    const { career, shown } = this
    const original = originalOf(shown)
    this.refreshRide()
    for (const [outfit, button] of this.buttons) {
      const owned = career.owns(outfit)
      button.classList.toggle('locked', !owned)
      button.classList.toggle('new', career.isNew(outfit) || career.isNew(alternateOf(outfit)))
      button.setAttribute('aria-pressed', String(outfit === original))
      button.setAttribute('aria-label', owned ? outfit.name : `${outfit.name}, locked. ${outfit.goal!.task}, ${tally(career, outfit)}`)
      fill(button.querySelector<HTMLElement>('.bar')!, career.progress(outfit))
    }
    const pair = [original, alternateOf(original)]
    this.swatches.forEach((button, i) => {
      const outfit = pair[i]
      const owned = career.owns(outfit)
      button.querySelector('img')!.src = picture(outfit)
      button.classList.toggle('locked', !owned)
      button.setAttribute('aria-pressed', String(outfit === shown))
      button.setAttribute('aria-label', owned ? outfit.name : `${outfit.name}, locked. ${outfit.goal!.task}, ${tally(career, outfit)}`)
      fill(button.querySelector<HTMLElement>('.bar')!, career.progress(outfit))
    })
    this.name.textContent = shown.name
    this.name.classList.toggle('long', shown.name.length > 16)
    this.task.textContent = shown.goal ? shown.goal.task : 'Yours from the start'
    this.goal.classList.toggle('done', !this.locked)
    this.goal.querySelector('span')!.textContent = this.locked ? tally(career, shown) : shown.goal ? 'Unlocked' : ''
    fill(this.goal.querySelector<HTMLElement>('.bar')!, career.progress(shown))
    this.open.classList.toggle('new', ORIGINALS.some(outfit => career.isNew(outfit) || career.isNew(alternateOf(outfit))))
    this.owned.textContent = this.rail.dataset.owned = `${ORIGINALS.filter(outfit => career.owns(outfit)).length}/${ORIGINALS.length}`
  }

  /** Shows an outfit that was unlocked in the middle of a run. */
  announce(outfit: Outfit): void {
    const { unlocked } = this
    unlocked.querySelector('img')!.src = picture(outfit)
    unlocked.querySelector('i')!.textContent = outfit.base ? 'New colour' : 'New outfit'
    unlocked.querySelector('b')!.textContent = outfit.name
    unlocked.animate({ opacity: [0, 1, 1, 0], translate: calm ? ['0', '0', '0', '0'] : ['0 5rem', '0 0', '0 0', '0 5rem'], offset: [0, 0.09, 0.92, 1] }, { duration: ANNOUNCEMENT, easing: 'ease-out' })
  }

  /** After a run: what was unlocked, or how far the nearest goal is. Returns the outfit the row leads to. */
  report(fresh: readonly Outfit[]): Outfit | null {
    const { career, reward } = this
    const outfit = fresh.at(-1) ?? career.next()
    reward.hidden = !outfit
    if (!outfit) return null
    const unlocked = fresh.includes(outfit)
    reward.classList.toggle('new', unlocked)
    reward.querySelector('img')!.src = picture(outfit)
    reward.querySelector('small')!.textContent = unlocked ? (outfit.base ? 'New colour' : 'New outfit') : (outfit.base ? 'Next colour' : 'Next outfit')
    reward.querySelector('b')!.textContent = unlocked ? outfit.name : outfit.goal!.task
    reward.querySelector('em')!.textContent = unlocked ? 'Try it on' : tally(career, outfit)
    fill(reward.querySelector<HTMLElement>('.bar')!, career.progress(outfit))
    return outfit
  }
}
