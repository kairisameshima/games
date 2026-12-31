import type { Career } from './career.ts'
import { calm } from './device.ts'
import { alternateOf, ORIGINALS, originalOf, type Outfit } from './outfits.ts'
import { element } from './page.ts'
import { RIDE_NAMES, type Ride } from './ride.ts'
import { Selector } from './selector.ts'

/** Milliseconds. */
const ANNOUNCEMENT = 3200
const SECRET_HOLD = 2000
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

function collection(selector: string, night: boolean) {
  const tab = element<HTMLButtonElement>(selector)
  const outfits = ORIGINALS.filter(outfit => !!outfit.afterDark === night)
  return { tab, outfits, last: outfits[0] }
}

/** The screen where outfits are tried on, and the row under the results that leads to it. */
export class Wardrobe {
  /** What she has on, or is about to. Locked outfits can be tried on too. */
  shown: Outfit
  /** The last one that she could change into, or that was here before. */
  private worn: Outfit
  /** What was chosen while its files are still on their way. */
  awaited: Outfit | null = null
  /** The one that was picked last, if its files did not come. */
  private missed: Outfit | null = null
  private readonly career: Career
  private readonly change: (outfit: Outfit) => void
  private readonly buttons = new Map<Outfit, HTMLButtonElement>()
  /** The original and the alternate, in that order. */
  private readonly swatches: readonly HTMLButtonElement[]
  private readonly wrap = element('#wrap')
  private readonly name = element<HTMLButtonElement>('#outfit')
  private readonly tabs = element('#collections')
  private readonly day = collection('#originals', false)
  private readonly night = collection('#after-dark', true)
  private readonly collections = [this.day, this.night]
  private hold = 0
  private readonly task = element('#task')
  private readonly goal = element('#goal')
  private readonly open = element('#outfits')
  private readonly owned = element('#outfits b')
  private readonly rail = element('#rail')
  private readonly reward = element<HTMLButtonElement>('#reward')
  private readonly looks = element('#looks')
  /** Where the row under the results leads. */
  private offered: Outfit | null = null
  private readonly visit: (outfit: Outfit) => void
  private readonly unlocked = element('#unlocked')
  private readonly ride: Selector<Ride>

  /** `change` is called with every outfit the player picks, `changeRide` with the switch below, and `visit` with one that is offered under the results. */
  constructor(career: Career, change: (outfit: Outfit) => void, changeRide: (ride: Ride) => void, visit: (outfit: Outfit) => void, discovered: () => void) {
    this.career = career
    this.change = change
    this.visit = visit
    this.reward.addEventListener('click', () => { if (this.offered) visit(this.offered) })
    this.shown = this.worn = career.worn
    if (career.afterDark) this.showTabs()
    else this.listenForHold(discovered)
    for (const group of this.collections) {
      group.tab.addEventListener('click', () => this.pick(group.last))
      group.tab.addEventListener('keydown', event => {
        const other = group === this.day ? this.night : this.day
        const target = event.key === 'Home' ? this.day : event.key === 'End' ? this.night
          : event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? other : null
        if (!target) return
        event.preventDefault()
        event.stopPropagation()
        if (event.repeat) return
        this.pick(target.last)
        target.tab.focus()
      })
    }
    this.swatches = [...element('#swatches').querySelectorAll<HTMLButtonElement>('.swatch')]
    this.swatches.forEach((button, i) => {
      button.innerHTML = '<img alt="" draggable="false" loading="lazy"><svg><use href="#lock"/></svg><i class="bar"></i>'
      button.addEventListener('click', () => this.pick(i === 0 ? originalOf(this.shown) : alternateOf(this.shown)))
    })
    this.ride = new Selector(element('#ride'), RIDE_NAMES, ride => {
      if (ride === career.ride) return
      career.useRide(ride)
      changeRide(ride)
      this.refreshRide()
    })
    this.refresh()
  }

  private get current() {
    return this.shown.afterDark ? this.night : this.day
  }

  private showTabs(): void {
    this.name.disabled = true
    this.name.removeAttribute('aria-description')
    this.tabs.hidden = false
    this.rail.setAttribute('role', 'tabpanel')
  }

  /** A single continuous hold, separate from the version tap secret. */
  private listenForHold(discovered: () => void): void {
    const { name, cancelHold } = this
    const controller = new AbortController()
    const options = { signal: controller.signal }
    const begin = (keys: boolean): void => {
      if (this.hold) return
      name.classList.add('holding')
      this.hold = window.setTimeout(() => {
        cancelHold()
        if (document.body.dataset.mode !== 'wardrobe') return
        controller.abort()
        this.career.revealAfterDark()
        this.showTabs()
        this.pick(this.night.last)
        if (keys) this.night.tab.focus()
        discovered()
      }, SECRET_HOLD)
    }
    name.style.setProperty('--hold', `${SECRET_HOLD}ms`)
    name.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return
      name.setPointerCapture(event.pointerId)
      begin(false)
    }, options)
    name.addEventListener('pointermove', event => {
      if (!this.hold || !name.hasPointerCapture(event.pointerId)) return
      const { left, right, top, bottom } = name.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) cancelHold()
    }, options)
    name.addEventListener('contextmenu', event => event.preventDefault(), options)
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur', 'keyup']) name.addEventListener(type, cancelHold, options)
    name.addEventListener('keydown', event => {
      if (event.code !== 'Space' && event.code !== 'Enter') return
      event.preventDefault()
      if (!event.repeat) begin(true)
    }, options)
    window.addEventListener('blur', cancelHold, options)
    document.addEventListener('visibilitychange', cancelHold, options)
  }

  private readonly cancelHold = (): void => {
    if (!this.hold) return
    clearTimeout(this.hold)
    this.hold = 0
    this.name.classList.remove('holding')
  }

  /** Mount just this collection, keeping its buttons for the next visit. */
  private fillRail(): void {
    this.rail.replaceChildren()
    for (const outfit of this.current.outfits) {
      let button = this.buttons.get(outfit)
      if (!button) {
        button = document.createElement('button')
        button.className = 'outfit'
        button.innerHTML = '<img alt="" draggable="false" loading="lazy"><svg><use href="#lock"/></svg><i class="bar"></i>'
        button.querySelector('img')!.src = picture(outfit)
        button.addEventListener('click', () => this.pick(outfit))
        this.buttons.set(outfit, button)
      }
      this.rail.append(button)
    }
  }

  private refreshRide(): void {
    this.ride.show(this.career.ride)
  }

  pick(outfit: Outfit): void {
    this.cancelHold()
    this.missed = null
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
    const { outfits } = this.current
    this.pick(outfits[(outfits.indexOf(current) + direction + outfits.length) % outfits.length])
  }

  /** Puts a locked outfit back. */
  leave(): void {
    this.cancelHold()
    this.missed = null
    if (!this.career.owns(this.shown)) this.pick(this.career.worn)
  }

  /** She has changed into `outfit`, or does so as soon as it is here. */
  settle(outfit: Outfit): void {
    this.worn = outfit
  }

  /** The files of an outfit did not come, so the choice from before stands. */
  failed(outfit: Outfit): void {
    this.missed = outfit
    this.shown = this.worn
    if (this.career.owns(this.worn)) this.career.wear(this.worn)
    this.refresh()
  }

  get locked(): boolean {
    return !this.career.owns(this.shown)
  }

  /** Scrolls the outfit she has on into view, without moving the rest of the page. */
  reveal(): void {
    this.buttons.get(originalOf(this.shown))?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' })
  }

  refresh(): void {
    const { career, shown, current } = this
    const original = originalOf(shown)
    this.refreshRide()
    current.last = shown
    if (!this.buttons.get(original)?.isConnected) this.fillRail()
    if (career.afterDark) this.rail.setAttribute('aria-labelledby', current.tab.id)
    let total = 0, owned = 0, anyNew = false
    for (const group of this.collections) {
      if (group === this.night && !career.afterDark) continue
      const active = group === current
      let count = 0, fresh = false
      for (const outfit of group.outfits) {
        const unlocked = career.owns(outfit)
        if (unlocked) count++
        const unseen = career.isNew(outfit) || career.isNew(alternateOf(outfit))
        fresh ||= unseen
        if (!active) continue
        const button = this.buttons.get(outfit)!
        button.classList.toggle('locked', !unlocked)
        button.classList.toggle('new', unseen)
        button.setAttribute('aria-pressed', String(outfit === original))
        button.setAttribute('aria-label', unlocked ? outfit.name : `${outfit.name}, locked. ${outfit.goal!.task}, ${tally(career, outfit)}`)
        fill(button.querySelector<HTMLElement>('.bar')!, career.progress(outfit))
      }
      group.tab.tabIndex = active ? 0 : -1
      group.tab.setAttribute('aria-selected', String(active))
      group.tab.classList.toggle('new', fresh && !active)
      if (active) this.rail.dataset.owned = `${count}/${group.outfits.length}`
      total += group.outfits.length
      owned += count
      anyNew ||= fresh
    }
    this.open.classList.toggle('new', anyNew)
    this.owned.textContent = `${owned}/${total}`
    const pair = [original, alternateOf(original)]
    this.wrap.hidden = !original.detachable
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
    this.name.style.setProperty('--letters', String(shown.name.length))
    this.goal.classList.toggle('done', !!this.missed || !this.locked)
    fill(this.goal.querySelector<HTMLElement>('.bar')!, career.progress(shown))
    const [task, goal] = this.news() ?? [
      shown.goal ? shown.goal.task : shown.afterDark ? 'After Dark unlocked' : 'Yours from the start',
      this.locked ? tally(career, shown) : shown.goal ? 'Unlocked' : '',
    ]
    this.task.textContent = task
    this.goal.querySelector('span')!.textContent = goal
  }

  /** What there is to say about files that did not come, or not yet. */
  private news(): [task: string, goal: string] | null {
    if (this.missed) return [`${this.missed.name} did not load`, 'Check your connection']
    return this.shown === this.awaited ? ['Still on its way', 'You can skate already'] : null
  }

  /** Shows an outfit that was unlocked in the middle of a run. */
  announce(outfit: Outfit): void {
    const { unlocked } = this
    unlocked.querySelector('img')!.src = picture(outfit)
    unlocked.querySelector('i')!.textContent = outfit.base ? 'New colour' : 'New outfit'
    unlocked.querySelector('b')!.textContent = outfit.name
    unlocked.animate({ opacity: [0, 1, 1, 0], translate: calm ? ['0', '0', '0', '0'] : ['0 5rem', '0 0', '0 0', '0 5rem'], offset: [0, 0.09, 0.92, 1] }, { duration: ANNOUNCEMENT, easing: 'ease-out' })
  }

  /** After a run: everything that was unlocked, or how far the nearest goal is. */
  report(fresh: readonly Outfit[]): void {
    const { career, reward, looks } = this, several = fresh.length > 1
    const outfit = this.offered = fresh.at(-1) ?? career.next()
    looks.hidden = !several
    reward.hidden = several || !outfit
    if (several) {
      looks.querySelector('b')!.textContent = `${fresh.length} new looks`
      looks.querySelector('div')!.replaceChildren(...fresh.map((look, i) => this.sample(look, i)))
    }
    if (reward.hidden || !outfit) return
    const unlocked = fresh.includes(outfit)
    reward.classList.toggle('new', unlocked)
    reward.querySelector('img')!.src = picture(outfit)
    reward.querySelector('small')!.textContent = unlocked ? (outfit.base ? 'New colour' : 'New outfit') : (outfit.base ? 'Next colour' : 'Next outfit')
    reward.querySelector('b')!.textContent = unlocked ? outfit.name : outfit.goal!.task
    reward.querySelector('em')!.textContent = unlocked ? 'Try it on' : tally(career, outfit)
    fill(reward.querySelector<HTMLElement>('.bar')!, career.progress(outfit))
  }

  /** One of several outfits that a run unlocked. */
  private sample(outfit: Outfit, place: number): HTMLButtonElement {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-label', outfit.name)
    button.style.setProperty('--i', String(place))
    button.innerHTML = '<img alt="" draggable="false">'
    button.querySelector('img')!.src = picture(outfit)
    button.addEventListener('click', () => this.visit(outfit))
    return button
  }
}
