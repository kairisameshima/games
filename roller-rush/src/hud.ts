import type { Coach } from './coach.ts'
import { calm } from './device.ts'
import { element } from './page.ts'
import { COMBO_STAGES, comboStage, METER, PACE_LIMIT, PACE_STRETCH, SHIELD_COST, type Run } from './run.ts'
import type { Way } from './swipes.ts'

/** Milliseconds that the name of a trick stays, and a banner. */
const TRICK_TIME = 950
const BANNER_TIME = 1650
/** Stars that can be on their way to the counter at the same time. */
const FLYERS = 8
/** Steps in which a gauge moves. More would only cost drawing time. */
const FINENESS = 32
const SWIPES: Record<Way, string> = { up: 'Swipe up', down: 'Swipe down', left: 'Swipe left', right: 'Swipe right' }

type Banner = { text: string; kind: 'combo' | 'pace' | 'best'; stage: number }

function write(target: Element, text: string): void {
  if (target.textContent !== text) target.textContent = text
}

/** Sets a CSS variable that a gauge is drawn from. */
function tune(target: HTMLElement, name: string, value: number): void {
  const text = String(Math.round(value * FINENESS) / FINENESS)
  if (target.style.getPropertyValue(name) !== text) target.style.setProperty(name, text)
}

/** What is on screen during a run. */
export class Hud {
  private readonly coach: Coach
  private readonly distance = element('#distance')
  private readonly revs = element('#revs')
  private readonly meter = element('#meter')
  private readonly ring = element('#ring')
  private readonly combo = element('#combo')
  private readonly unit = element('#meter small')
  private readonly climb = element('#climb')
  private readonly trickName = element('#trick')
  private readonly band = element('#banner')
  private readonly bandText = element('#banner span')
  private readonly prompt = element('#prompt')
  private readonly promptText = element('#prompt span')
  private readonly gesture = element('#coach')
  private readonly gestureText = element('#coach b')
  private readonly counter = element('#count')
  private readonly flyers: SVGElement[] = []
  private flight = 0
  /** Banners that wait for the one on screen. */
  private readonly waiting: Banner[] = []
  private showing: Animation | null = null
  /** The combo on screen. */
  private counted = 0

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
  }

  /** Clears everything that a run left behind. */
  reset(): void {
    this.waiting.length = 0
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
    write(this.distance, run.distance.toLocaleString('en-US'))
    tune(this.revs, '--steps', Math.min(PACE_LIMIT, (run.x - run.course.cleanFrom) / (PACE_STRETCH * METER)))
    tune(this.ring, '--share', run.shield ? 1 : run.charge / SHIELD_COST)
    this.meter.classList.toggle('safe', run.shield)
    if (run.combo !== this.counted) this.recount(run.combo)
    this.advise(run)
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

  private advise(run: Run): void {
    const advice = this.coach.advise(run)
    if (!advice) return this.hush()
    const { way, text, form, lesson } = advice
    this.prompt.dataset.way = way
    this.prompt.classList.toggle('bare', form === 'arrow')
    write(this.promptText, text)
    this.gesture.dataset.way = form === 'gesture' ? way : ''
    write(this.gestureText, lesson === 'flip' ? `${SWIPES.up} again` : SWIPES[way])
  }

  /** Names a trick. It stands where banners do, and they matter more. */
  trick(name: string): void {
    if (this.showing) return
    write(this.trickName, name)
    this.trickName.animate({ opacity: [0, 1, 1, 0], scale: calm ? ['1', '1', '1', '1'] : ['.6', '1.08', '1', '.96'], offset: [0, 0.14, 0.82, 1] }, { duration: TRICK_TIME })
  }

  /** Sends a band across the screen for something that does not happen often. */
  banner(text: string, kind: Banner['kind'], stage = 0): void {
    this.waiting.push({ text, kind, stage })
    if (!this.showing) this.unroll()
  }

  private unroll(): void {
    const next = this.waiting.shift()
    if (!next) return
    const { band, bandText } = this
    write(bandText, next.text)
    band.className = next.kind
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

  /** A banner is gone, so the next one can come. */
  private readonly settle = (): void => {
    this.showing = null
    this.unroll()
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
    if (left && !calm) this.counter.animate({ scale: ['1.8', '1', '.92'], opacity: [0, 1, 1], offset: [0, 0.35, 1] }, { duration: 420 })
    return true
  }
}
