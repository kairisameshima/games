import type { Coach, Gesture } from './coach.ts'
import type { Commentary, Grade, News } from './commentary.ts'
import { calm } from './device.ts'
import { element } from './page.ts'
import { METER, PACE_LIMIT, PACE_STRETCH } from './course.ts'
import { COMBO_STAGES, comboStage, SHIELD_COST, type Run } from './run.ts'

/** Milliseconds that the name of a trick stays, and a banner. */
const TRICK_TIME = 950
const BANNER_TIME = 1650
/** Stars that can be on their way to the counter at the same time. */
const FLYERS = 8
/** CSS pixels between the stars and a trick passing below them. */
const METER_GAP = 8
/** Steps in which a gauge moves. More would only cost drawing time. */
const FINENESS = 32
const GESTURES: Record<Gesture, string> = { up: 'Swipe up', down: 'Swipe down', left: 'Swipe left', right: 'Swipe right', tap: 'Tap' }

type Banner = { text: string; news: News; stage: number }

function write(target: Element, text: string): void {
  if (target.textContent !== text) target.textContent = text
}

/** Sets a CSS variable that a gauge is drawn from. */
function tune(target: HTMLElement, name: string, value: number): void {
  const text = String(Math.round(value * FINENESS) / FINENESS)
  if (target.style.getPropertyValue(name) !== text) target.style.setProperty(name, text)
}

/** What is on screen during a run. */
export class Hud implements Commentary {
  private readonly coach: Coach
  private readonly points = element('#points')
  private readonly distance = element('#distance')
  private readonly revs = element('#revs')
  private readonly meter = element('#meter')
  private readonly ring = element('#ring')
  private readonly charge = element('#charge')
  private readonly times = element('#times')
  private readonly combo = element('#combo')
  private readonly unit = element('#meter small')
  private readonly climb = element('#climb')
  private readonly trickName = element('#trick')
  private readonly band = element('#banner')
  private readonly bandText = element('#banner span')
  private readonly prompt = element('#prompt')
  private readonly promptIcon = element<SVGUseElement>('#prompt use')
  private readonly promptText = element('#prompt span')
  private readonly gesture = element('#coach')
  private readonly gestureText = element('#coach b')
  private readonly counter = element('#count')
  private readonly flyers: SVGElement[] = []
  private flight = 0
  /** Banners that wait for the one on screen, or for the coach to stop asking for something. */
  private readonly waiting: Banner[] = []
  private showing: Animation | null = null
  /** A trick that came while a banner had the spot, shown once it is gone. */
  private pendingTrick: string | null = null
  /** The combo on screen, and the multiplier it last showed. */
  private counted = 0
  private multiplied = 1
  /** First clear row below the counter, as a share of the screen height. */
  belowMeter = 0

  constructor(coach: Coach) {
    this.coach = coach
    for (let i = 0; i < PACE_LIMIT; i++) {
      const bar = document.createElement('i')
      bar.style.setProperty('--n', String(i))
      this.revs.append(bar)
    }
    for (let i = 0; i < FLYERS; i++) {
      const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      star.classList.add('flyer')
      star.innerHTML = '<use href="#gold"/>'
      this.ring.append(star)
      this.flyers.push(star)
    }
    // The charge hangs below the meter and disappears while the shield is up.
    const screen = element('#hud')
    const layout = new ResizeObserver(() => {
      const bottom = Math.max(this.meter.getBoundingClientRect().bottom, this.charge.getBoundingClientRect().bottom)
      this.belowMeter = bottom ? (bottom + METER_GAP) / screen.clientHeight : 0
    })
    for (const part of [screen, this.meter, this.charge]) layout.observe(part)
  }

  /** Clears everything that a run left behind. */
  reset(): void {
    this.waiting.length = 0
    this.pendingTrick = null
    this.multiplied = 1
    this.showing?.cancel()
    this.clearTrick()
    this.hush()
  }

  private clearTrick(): void {
    for (const animation of this.trickName.getAnimations()) animation.cancel()
  }

  /** Takes the advice off the screen. */
  hush(): void {
    this.prompt.dataset.way = this.gesture.dataset.way = ''
  }

  update(run: Run): void {
    if (!run.chill) this.tally(run)
    this.advise(run)
    // The coach just stepped out of the way of a banner that was waiting for it.
    if (!this.showing && this.waiting.length && !this.advising) this.unroll()
  }

  private tally(run: Run): void {
    write(this.points, run.score.toLocaleString('en-US'))
    write(this.distance, run.distance.toLocaleString('en-US'))
    tune(this.revs, '--steps', Math.min(PACE_LIMIT, (run.x - run.course.cleanFrom) / (PACE_STRETCH * METER)))
    tune(this.ring, '--share', run.shield ? 1 : run.charge / SHIELD_COST)
    write(this.charge, run.shield ? '' : `${run.charge}/${SHIELD_COST}`)
    this.meter.classList.toggle('safe', run.shield)
    if (run.combo !== this.counted) this.recount(run.combo)
    if (run.multiplier !== this.multiplied) this.remultiply(run.multiplier)
  }

  private recount(combo: number): void {
    const lost = combo < this.counted, stage = comboStage(combo), from = COMBO_STAGES[stage - 1] ?? 0, to = COMBO_STAGES[stage]
    this.counted = combo
    write(this.combo, String(combo))
    write(this.unit, stage ? 'Combo' : combo === 1 ? 'Star' : 'Stars')
    this.meter.dataset.stage = String(stage)
    // The bar already has the colour that comes next.
    this.climb.dataset.stage = String(Math.min(stage + 1, COMBO_STAGES.length))
    tune(this.climb, '--share', to ? (combo - from) / (to - from) : 1)
    if (calm) return
    if (lost) this.meter.animate({ translate: ['-.7rem', '.55rem', '-.35rem', '.2rem', '0'] }, { duration: 340 })
    else this.combo.animate({ scale: ['1.28', '1'] }, { duration: 170, easing: 'ease-out' })
  }

  /** The multiplier changed stage. It pops like a stat that just went up. */
  private remultiply(multiplier: number): void {
    this.multiplied = multiplier
    write(this.times, `×${multiplier}`)
    if (!calm) this.times.animate({ scale: ['1.5', '1'] }, { duration: 220, easing: 'ease-out' })
  }

  private advise(run: Run): void {
    const advice = this.coach.advise(run)
    if (!advice) return this.hush()
    const { way, text, form, lesson } = advice
    if (this.prompt.dataset.way !== way) this.promptIcon.setAttribute('href', way === 'tap' ? '#tap' : '#arrow')
    this.prompt.dataset.way = way
    this.prompt.classList.toggle('bare', form === 'arrow')
    write(this.promptText, text)
    this.gesture.dataset.way = form === 'gesture' ? way : ''
    write(this.gestureText, lesson === 'flip' ? `${GESTURES.up} again` : GESTURES[way])
  }

  /** Whether there is advice on screen. */
  get advising(): boolean {
    return !!this.prompt.dataset.way
  }

  /** Names a trick. It stands where banners do, and they matter more: it waits its turn behind one, or behind another trick still on screen. */
  trick(name: string, worth = ''): void {
    const text = worth ? `${name} ${worth}` : name
    if (this.showing || this.trickName.getAnimations().length) { this.pendingTrick = text; return }
    this.showTrick(text)
  }

  timed(name: string, grade: Grade, row: number, linked: boolean): void {
    const inRow = row > 1 ? ` x${row}` : '!'
    if (grade === 'perfect') this.perform(`${linked ? '' : 'Perfect '}${name}${inRow}`)
    else this.trick(`Good${inRow}`)
  }

  /** Names the trick she is doing right now. Late it would stand over the next one, so it takes the place of another name, and gives way to a banner. */
  perform(name: string): void {
    if (this.showing) return
    for (const animation of this.trickName.getAnimations()) animation.cancel()
    this.pendingTrick = null
    this.showTrick(name)
  }

  private showTrick(name: string): void {
    write(this.trickName, name)
    const animation = this.trickName.animate({ opacity: [0, 1, 1, 0], scale: calm ? ['1', '1', '1', '1'] : ['.6', '1.08', '1', '.96'], offset: [0, 0.14, 0.82, 1] }, { duration: TRICK_TIME })
    animation.addEventListener('finish', this.settleTrick)
  }

  /** The trick on screen is gone, so a name that was waiting behind it can show. */
  private readonly settleTrick = (): void => {
    if (this.showing || !this.pendingTrick) return
    const name = this.pendingTrick
    this.pendingTrick = null
    this.showTrick(name)
  }

  /** Sends a band across the screen for something that does not happen often. It waits behind the coach, who matters more. */
  banner(text: string, news: News, worth = '', stage = 0): void {
    this.waiting.push({ text: worth ? `${text} ${worth}` : text, news, stage })
    if (!this.showing && !this.advising) this.unroll()
  }

  private unroll(): void {
    if (this.advising) return
    const next = this.waiting.shift()
    if (!next) return
    const { band, bandText } = this
    write(bandText, next.text)
    band.className = next.news
    band.dataset.stage = String(next.stage)
    this.clearTrick()
    const offset = [0, 0.12, 0.87, 1]
    if (calm) this.showing = band.animate({ opacity: [0, 1, 1, 0], offset }, { duration: BANNER_TIME })
    else {
      const [closed, open, gone] = ['inset(-50% 100% -50% 0)', 'inset(-50% 0 -50% 0)', 'inset(-50% 0 -50% 100%)']
      this.showing = band.animate({ clipPath: [closed, open, open, gone], opacity: [1, 1, 1, 1], offset }, { duration: BANNER_TIME, easing: 'ease-in-out' })
      bandText.animate({ translate: ['-9rem', '.7rem', '0', '1rem', '9rem'], offset: [0, 0.15, 0.24, 0.86, 1] }, { duration: BANNER_TIME })
      bandText.animate({ scale: ['1.5', '.95', '1'], offset: [0, 0.15, 0.24] }, { duration: BANNER_TIME })
    }
    this.showing.addEventListener('finish', this.settle)
    this.showing.addEventListener('cancel', this.settle)
  }

  /** A banner is gone, so the next one can come, or the trick name it was standing in front of. */
  private readonly settle = (): void => {
    this.showing = null
    this.unroll()
    if (!this.showing) this.settleTrick()
  }

  /** Lets a star fly from a point of the screen, in pixels, to the counter. */
  collect({ x, y }: { x: number; y: number }): void {
    if (calm) return
    const star = this.flyers[this.flight++ % FLYERS], home = this.ring.getBoundingClientRect()
    star.animate({
      transform: [`translate(${x - home.left - home.width / 2}px, ${y - home.top - home.height / 2}px) scale(1.1)`, 'translate(0, 0) scale(.5)'],
      // Comes into view on its way, because at first it would cover her.
      opacity: [0, 1, 1, 0.8],
    }, { duration: 340, easing: 'cubic-bezier(.35, .1, .85, .6)' }).onfinish = () => this.ring.animate({ scale: ['1.15', '1'] }, { duration: 150 })
  }

  /** Counts down to the moment the run goes on. 0 clears it. Returns whether the number is a new one. */
  count(left: number): boolean {
    const text = left ? String(left) : ''
    if (this.counter.textContent === text) return false
    this.counter.textContent = text
    this.counter.classList.remove('words')
    if (left && !calm) this.counter.animate({ scale: ['1.8', '1', '.92'], opacity: [0, 1, 1], offset: [0, 0.35, 1] }, { duration: 420 })
    return true
  }

  /** Says that the run is about to begin, until a number or nothing takes its place. */
  ready(): void {
    this.counter.textContent = 'Get ready'
    this.counter.classList.add('words')
  }
}
