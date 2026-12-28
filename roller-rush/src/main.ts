import './style.css'
import { Career } from './career.ts'
import { Coach } from './coach.ts'
import { handheld } from './device.ts'
import { Hud } from './hud.ts'
import { watchLoading } from './library.ts'
import { TRICK_NAMES } from './moves.ts'
import type { Outfit } from './outfits.ts'
import { element } from './page.ts'
import { Report } from './report.ts'
import { clamp, comboStage, Run, STEP, type Crash, type Cue } from './run.ts'
import { Sounds } from './sound.ts'
import { Swipes, type Way } from './swipes.ts'
import { ChaseView } from './view.ts'
import { Wardrobe } from './wardrobe.ts'

type Mode = 'loading' | 'failed' | 'ready' | 'wardrobe' | 'playing' | 'paused' | 'over'
/** Milliseconds of slow motion after a wipeout. */
const SLOW_MOTION = 480
/** Beats that are counted before a paused run goes on, and their length in milliseconds. */
const BEATS = 3
const BEAT = 430
/**
 * Speed of the world while a move is taught for the first time. It falls further by the second, until everything all but stands still.
 * However long the player thinks, no more than an eighth of a second passes in the run, so nobody fails a lesson by being slow.
 */
const LESSON_RATE = 0.1
const LESSON_FADE = 0.7
/** Milliseconds between frames. Phones with fast displays draw every other frame, which keeps them cool. */
const SHORTEST_FRAME = handheld ? 10 : 0
const SOONEST_RELOAD = 10_000
/** Radians the skater turns per pixel of dragging on the wardrobe screen. */
const TURN_PER_PIXEL = 0.012
const hints: Record<Crash, string> = { gap: 'Jump at the arrows, flip for more', barrier: 'Jump or dodge striped barriers', gate: 'Slide under the arrows', wall: 'Steer into the open lane' }
const tricks: Partial<Record<Cue, string>> = { grind: 'Rail grind!', launch: 'Big air!', shield: 'Shield up!', save: 'Saved!' }

const canvas = element<HTMLCanvasElement>('canvas')
const play = element<HTMLButtonElement>('#play')
const skate = element<HTMLButtonElement>('#skate')
const logo = element('.logo')
const caption = element('#caption')
const shelf = element('#shelf')
const lens = element('#lens')
const audio = element('#audio')
const loading = element('#loading')
const bestChip = element('#best')

let mode: Mode = 'loading'
let run = new Run(7)
let clock = 0
let last = 0
let accumulated = 0
/** Speed of the world, 1 except in slow motion. */
let rate = 1
/** Seconds that a lesson has been waiting for an answer. */
let waited = 0
let stoppedAt = 0
/** When the count before a paused run is over. */
let goesOn = 0
let turning: { id: number; x: number } | null = null
/** Longest run before the current one, and whether this one is longer already. */
let previousBest = 0
let surpassed = false
/** Outfits unlocked in the current run. */
let fresh: Outfit[] = []
/** Where the row under the results leads. */
let offered: Outfit | null = null
/** The outfit she is waiting for. */
let dressing: Outfit | null = null

const sounds = new Sounds()
const career = new Career(recall('career'), Number(recall('best')))
const coach = new Coach(recall('coach'))
const hud = new Hud(coach)
const report = new Report(share => sounds.tick(share), () => sounds.fanfare())
const swipes = new Swipes(swipe)
sounds.muted = recall('mute') === 'true'
/** The low camera right behind her, instead of the wide view from above. */
let close = recall('camera') === 'close'

/** Saved values, or null in browsers that keep none. */
function recall(key: string): string | null {
  try {
    return localStorage.getItem(`roller-rush.${key}`)
  } catch (error) {
    console.warn('Saved progress and settings are unavailable', error)
    return null
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(`roller-rush.${key}`, value)
  } catch (error) {
    console.warn('Could not save game preference', error)
  }
}

function remember(): void {
  save('best', String(career.totals.best))
  save('career', career.serialize())
  save('coach', coach.serialize())
  updateBest()
}

function updateBest(): void {
  const { best } = career.totals
  bestChip.hidden = best === 0
  bestChip.querySelector('span')!.textContent = `${best.toLocaleString('en-US')} m`
}

function updateSound(): void {
  audio.querySelector('use')!.setAttribute('href', sounds.muted ? '#mute' : '#sound')
  audio.setAttribute('aria-label', sounds.muted ? 'Enable sound' : 'Mute sound')
}

function updateStart(): void {
  const locked = mode === 'wardrobe' && wardrobe.locked
  for (const button of [play, skate]) {
    button.disabled = locked || dressing !== null
    button.querySelector('use')!.setAttribute('href', locked ? '#lock' : '#go')
    button.querySelector('span')!.textContent = locked ? 'Locked' : dressing ? 'Changing' : 'Start run'
  }
}

function switchCamera(): void {
  if (mode !== 'playing' && mode !== 'paused') return
  close = !close
  save('camera', close ? 'close' : 'wide')
  view.film(close, mode !== 'playing')
  lens.setAttribute('aria-checked', String(close))
  sounds.unlock()
  sounds.swish()
  if (mode === 'paused') render(0)
  else hud.trick(close ? 'Close camera' : 'Wide camera')
}

function resize(): void {
  view.resize()
  frameTitle()
  render(0)
}

/** Height at which a part of the page belongs, wherever an animation has it right now. */
function topOf(part: HTMLElement): number {
  return part.offsetTop + (part.offsetParent instanceof HTMLElement ? topOf(part.offsetParent) : 0)
}

/** Upright screens stack the interface above and below the skater, so the camera needs to know how much room is left between. */
function frameTitle(): void {
  if (mode !== 'ready' && mode !== 'wardrobe') return
  const { clientWidth: width, clientHeight: height } = canvas
  const [above, below, gap] = mode === 'ready' ? [logo, play, 0.02] : [caption, shelf, 0.045]
  view.frameTitle(width <= height ? { top: (topOf(above) + above.offsetHeight) / height + 0.015, bottom: topOf(below) / height - gap } : null)
}

function enter(next: Mode): void {
  mode = next
  document.body.dataset.mode = mode
  accumulated = 0
}

/** Sets up a new run, behind the title or right away. */
function begin(title: boolean): void {
  run = new Run(Math.floor(Math.random() * 4294967296))
  view.reset(title)
  hud.reset()
  report.stop()
  fresh = []
}

function launch(): void {
  previousBest = career.totals.best
  surpassed = false
  enter('playing')
  hud.update(run)
}

function start(): void {
  if (mode === 'playing' || mode === 'loading' || mode === 'failed' || play.disabled || (mode === 'over' && performance.now() - stoppedAt < 450)) return
  sounds.unlock()
  if (mode === 'paused') {
    goesOn = performance.now() + BEATS * BEAT
    enter('playing')
    return
  }
  if (mode === 'over') begin(false)
  launch()
}

/** Gives up the paused run for a new one. */
function restart(): void {
  if (mode !== 'paused') return
  begin(false)
  launch()
}

/** Back to the title, from a run that is paused or over. */
function leave(): void {
  if (mode !== 'paused' && mode !== 'over') return
  begin(true)
  enter('ready')
  updateStart()
  frameTitle()
}

/** Stops the run and everything that belongs to it. */
function halt(next: 'paused' | 'over'): void {
  enter(next)
  stoppedAt = performance.now()
  goesOn = 0
  swipes.clear()
  hud.count(0)
  hud.hush()
  run.slide(false)
  sounds.roll(0, false, false)
}

function pause(): void {
  if (mode === 'paused') return start()
  if (mode !== 'playing') return
  halt('paused')
  remember()
  element('#so-far').textContent = `${run.distance.toLocaleString('en-US')} m${run.combo ? `, combo ${run.combo}` : ''}`
  render(0)
}

function finish(crash: Crash): void {
  halt('over')
  coach.missed(crash)
  remember()
  element('#reason').textContent = hints[crash]
  report.show(run, previousBest)
  offered = wardrobe.report(fresh)
  wardrobe.refresh()
  // Ready before the player gets to try it on.
  for (const outfit of fresh) view.prepare(outfit).catch(unavailable)
}

/** Opens the wardrobe, on a certain outfit if there is one. */
function openWardrobe(outfit: Outfit | null): void {
  if (mode !== 'ready' && mode !== 'over') return
  sounds.unlock()
  if (mode === 'over') begin(true)
  enter('wardrobe')
  wardrobe.refresh()
  updateStart()
  frameTitle()
  if (outfit) wardrobe.pick(outfit)
}

function closeWardrobe(): void {
  if (mode !== 'wardrobe') return
  wardrobe.leave()
  remember()
  enter('ready')
  updateStart()
  frameTitle()
}

/** She changes as soon as the outfit has arrived. Until then the run cannot start. */
async function change(outfit: Outfit): Promise<void> {
  dressing = outfit
  updateStart()
  try {
    await view.wear(outfit, true)
    if (dressing === outfit) {
      sounds.swish()
      wardrobe.arrived(outfit)
    }
  } catch (error) {
    unavailable(error)
    if (dressing === outfit) wardrobe.failed(outfit)
  }
  // The player has picked something else since.
  if (dressing !== outfit) return
  dressing = null
  remember()
  updateStart()
}

function unavailable(error: unknown): void {
  console.warn('This outfit did not load', error)
}

/** Something the player wants her to do, by swipe or by key. */
function move(way: Way): void {
  if (mode !== 'playing' || goesOn) return
  coach.made(way)
  if (way === 'up') run.jump()
  else if (way === 'down') run.slide(true)
  else run.steer(way === 'left' ? -1 : 1)
}

/** Unlike a key, a swipe cannot hold a slide. */
function swipe(way: Way): void {
  move(way)
  run.slide(false)
}

function key(event: KeyboardEvent): void {
  const code = event.code
  if (event.altKey || event.metaKey || event.ctrlKey) return
  document.body.dataset.input = 'keys'
  // These press the button that has the focus. In a run, Space always jumps.
  if ((code === 'Enter' || (code === 'Space' && mode !== 'playing')) && event.target instanceof HTMLButtonElement) return
  const left = code === 'ArrowLeft' || code === 'KeyA'
  const right = code === 'ArrowRight' || code === 'KeyD'
  const down = code === 'ArrowDown' || code === 'KeyS'
  if (!left && !right && !down && !['KeyP', 'Escape', 'Space', 'KeyW', 'ArrowUp', 'Enter', 'KeyR', 'KeyC'].includes(code)) return
  event.preventDefault()
  if (event.repeat) return
  if (event.type === 'keyup') {
    // Until here the slide was held.
    if (down) run.slide(false)
  } else if (code === 'KeyP' || code === 'Escape') {
    if (mode === 'wardrobe') closeWardrobe()
    else pause()
  } else if (code === 'KeyC') switchCamera()
  else if (code === 'KeyR' && mode === 'paused') restart()
  else if (mode === 'wardrobe' && (left || right)) wardrobe.step(left ? -1 : 1)
  else if (mode !== 'playing') {
    if (!left && !right && !down) start()
  } else if (left || right) move(left ? 'left' : 'right')
  else if (down) move('down')
  else if (code !== 'Enter' && code !== 'KeyR') move('up')
}

function press(event: PointerEvent): void {
  if (event.button !== 0) return
  if (mode === 'wardrobe') turning = { id: event.pointerId, x: event.clientX }
  else if (mode === 'playing') swipes.press(event)
}

function drag(event: PointerEvent): void {
  view.pointer.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2)
  swipes.move(event)
  if (turning?.id !== event.pointerId) return
  view.turn((event.clientX - turning.x) * TURN_PER_PIXEL)
  turning.x = event.clientX
}

function release(event: PointerEvent): void {
  if (turning?.id === event.pointerId) turning = null
  const tapped = swipes.release(event) && event.type === 'pointerup'
  if (!tapped || mode !== 'playing') return
  // A finger that only taps expects something, so it learns what to do instead.
  if (event.pointerType === 'mouse') move('up')
  else hud.trick('Swipe to move')
}

function step(): void {
  run.step()
  const stage = comboStage(run.combo)
  for (const cue of run.events) {
    sounds.play(cue, cue === 'combo' ? stage : run.stars)
    if (cue === 'land' && stage) sounds.chime(stage)
    view.burst(run, cue)
    career.record(cue, run)
    if (cue === 'star' || cue === 'shield') hud.collect(view.spot())
    if (cue === 'combo') hud.banner(`${run.combo} combo!`, 'combo', stage)
    else if (cue === 'faster') hud.banner('Speed up!', 'pace')
    const name = cue === 'flip' ? TRICK_NAMES[view.trick] : tricks[cue]
    if (name) hud.trick(name)
  }
  run.events.length = 0
  career.reach(run.distance)
  if (previousBest && !surpassed && run.distance > previousBest) {
    surpassed = true
    hud.banner('New best!', 'best')
    sounds.fanfare()
  }
  const unlocked = career.claim()
  if (unlocked.length) {
    fresh.push(...unlocked)
    wardrobe.announce(unlocked[unlocked.length - 1])
    sounds.fanfare()
    view.celebrate(run)
  }
  if (run.crash) finish(run.crash)
}

function render(dt: number): void {
  view.draw(run, clock, dt, mode === 'ready' || mode === 'wardrobe')
}

/** Counts the beats before a paused run goes on. Returns whether it still waits. */
function waits(now: number): boolean {
  if (!goesOn) return false
  const left = Math.ceil((goesOn - now) / BEAT)
  if (left > 0) {
    if (hud.count(left)) sounds.beat(false)
    return true
  }
  goesOn = 0
  hud.count(0)
  sounds.beat(true)
  return false
}

function tick(now: number): void {
  requestAnimationFrame(tick)
  if (now - last < SHORTEST_FRAME) return
  const passed = (now - last) / 1000
  last = now
  if (mode === 'loading' || mode === 'failed' || mode === 'paused' || waits(now)) return
  if (mode !== 'over') view.adapt(passed)
  waited = mode === 'playing' && coach.firstTime ? waited + passed : 0
  if (mode === 'over') rate = 0.3 + 0.7 * clamp((now - stoppedAt - SLOW_MOTION) / 260)
  else rate += ((waited ? LESSON_RATE * Math.exp(-waited / LESSON_FADE) : 1) - rate) * (1 - Math.exp(-22 * passed))
  const dt = Math.min(0.075, passed) * rate
  clock += dt
  if (mode === 'playing') {
    accumulated += dt
    while (accumulated >= STEP && !run.crash) {
      accumulated -= STEP
      step()
    }
    if (!run.crash) {
      sounds.roll(run.grounded ? run.speed * rate : 0, run.grinding, run.sliding)
      hud.update(run)
      document.body.classList.toggle('lesson', coach.firstTime)
    }
  }
  render(dt)
}

function fail(reason: string): void {
  enter('failed')
  loading.querySelector('span')!.textContent = reason
  play.querySelector('span')!.textContent = 'Try again'
  play.addEventListener('click', () => location.reload())
}

/** Phones may take back the graphics memory of a page they put in the background, and everything drawn lives there. */
function restore(): void {
  remember()
  // Reloading straight away again would loop on a device that cannot hold the game at all.
  if (performance.now() < SOONEST_RELOAD) fail('This device ran out of graphics memory')
  else if (!document.hidden) location.reload()
  else document.addEventListener('visibilitychange', () => location.reload(), { once: true })
}

/** Stops the browser from reading a swipe along the edge as "go back". */
function claim(event: TouchEvent): void {
  if (mode === 'playing') event.preventDefault()
}

document.body.dataset.input = handheld ? 'touch' : 'keys'
lens.setAttribute('aria-checked', String(close))
updateBest()
updateSound()
const wardrobe = new Wardrobe(career, change)
watchLoading(share => loading.style.setProperty('--share', String(share)))
const view = await ChaseView.load(canvas, career.worn).catch((error: unknown) => {
  const supported = document.createElement('canvas').getContext('webgl2') !== null
  fail(supported ? 'The game did not load. Check your connection' : 'This game needs WebGL 2, which this browser lacks')
  throw error
})
view.film(close, true)
for (const button of document.querySelectorAll('.go')) button.addEventListener('click', start)
element('#hold').addEventListener('click', pause)
element('#restart').addEventListener('click', restart)
element('#home').addEventListener('click', leave)
element('#outfits').addEventListener('click', () => openWardrobe(null))
element('#back').addEventListener('click', closeWardrobe)
element('#reward').addEventListener('click', () => openWardrobe(offered))
lens.addEventListener('click', switchCamera)
audio.addEventListener('click', () => {
  sounds.muted = !sounds.muted
  sounds.unlock()
  save('mute', String(sounds.muted))
  updateSound()
})
canvas.addEventListener('pointerdown', press)
canvas.addEventListener('touchstart', claim, { passive: false })
canvas.addEventListener('webglcontextlost', restore)
window.addEventListener('pointerdown', event => { if (event.pointerType !== 'mouse') document.body.dataset.input = 'touch' })
window.addEventListener('pointermove', drag)
window.addEventListener('pointerup', release)
window.addEventListener('pointercancel', release)
window.addEventListener('keydown', key)
window.addEventListener('keyup', key)
window.addEventListener('click', event => {
  if (event.target instanceof Element && event.target.closest('button')) sounds.tap()
  // After a click or a tap, the keys belong to the game again. A button that was pressed with a key keeps the focus.
  if (event.detail && document.activeElement instanceof HTMLButtonElement) document.activeElement.blur()
})
window.addEventListener('blur', () => { if (mode === 'playing') pause() })
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'playing') pause() })
mode = 'ready'
// The first frame compiles every shader. Drawn now, the wait falls behind the loading bar and not on a frozen title.
render(0)
document.body.dataset.mode = mode
// Both also call back once right away. The second one covers the logo and the fonts, which can arrive late.
new ResizeObserver(resize).observe(canvas)
for (const part of [logo, play, caption, shelf]) new ResizeObserver(frameTitle).observe(part)
requestAnimationFrame(tick)
