import './style.css'
import { Career } from './career.ts'
import { handheld } from './device.ts'
import { watchLoading } from './library.ts'
import { ChaseView } from './view.ts'
import { TRICK_NAMES } from './moves.ts'
import type { Outfit } from './outfits.ts'
import { clamp, openingAt, Run, SHIELD_COST, STEP, type Crash, type Cue } from './run.ts'
import { Sounds } from './sound.ts'
import { Wardrobe } from './wardrobe.ts'

type Mode = 'loading' | 'failed' | 'ready' | 'wardrobe' | 'playing' | 'paused' | 'over'
/** How long the wipeout keeps moving, and how much of that is slow motion. */
const WIPEOUT = 4200
const SLOW_MOTION = 480
/** Milliseconds between frames. Phones with fast displays draw every other frame, which keeps them cool. */
const SHORTEST_FRAME = handheld ? 10 : 0
const SOONEST_RELOAD = 10_000
/** Radians the skater turns per pixel of dragging on the wardrobe screen. */
const TURN_PER_PIXEL = 0.012
const canvas = document.querySelector('canvas')!
const play = document.querySelector<HTMLButtonElement>('#play')!
const hold = document.querySelector<HTMLButtonElement>('#hold')!
const audio = document.querySelector<HTMLButtonElement>('#audio')!
/** The switch in the corner, and the one on the pause screen that also spells out the choice. */
const cameraButton = document.querySelector<HTMLButtonElement>('#camera')!
const lensButton = document.querySelector<HTMLButtonElement>('#lens')!
const bestLabel = document.querySelector('#best')!
const distance = document.querySelector('#distance')!
const timer = document.querySelector('#timer')!
const stars = document.querySelector('#stars')!
const fill = document.querySelector<HTMLElement>('#fill')!
const power = document.querySelector<HTMLElement>('#power')!
const trick = document.querySelector<HTMLElement>('#trick')!
const sounds = new Sounds()
const prompt = document.querySelector<HTMLElement>('#prompt')!
const loading = document.querySelector<HTMLElement>('#loading')!
const legend = document.querySelector('.legend')!
const caption = document.querySelector('#caption')!
const rail = document.querySelector('#rail')!
const reward = document.querySelector<HTMLButtonElement>('#reward')!
const hints: Record<Crash, string> = { gap: 'Jump at the arrows. Flip for extra distance', barrier: 'Dodge or jump over striped barriers', gate: 'Slide under the arrows', wall: 'Steer into the open lane' }
const tricks: Partial<Record<Cue, string>> = { grind: 'Rail grind!', launch: 'Big air!', shield: 'Shield up!', save: 'Saved!' }
let mode: Mode = 'loading'
let run = new Run(7)
let swipe: { id: number; x: number; y: number } | null = null
let clock = 0
let last = 0
let accumulated = 0
let trickStart = -1
let pauseTime = 0
let slidePointer: number | null = null
let turning: { id: number; x: number } | null = null
/** Longest run before the current one. */
let previousBest = 0
/** Outfits unlocked in the current run. */
let fresh: Outfit[] = []
/** Where the row under the results leads. */
let offered: Outfit | null = null
/** The outfit she is waiting for. */
let dressing: Outfit | null = null

const career = new Career(recall('career'), Number(recall('best')))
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

function updateSound(): void {
  audio.querySelector('use')!.setAttribute('href', sounds.muted ? '#mute' : '#sound')
  audio.setAttribute('aria-label', sounds.muted ? 'Enable sound' : 'Mute sound')
}

function updateCamera(): void {
  for (const button of [cameraButton, lensButton]) button.querySelector('use')!.setAttribute('href', close ? '#close' : '#wide')
  cameraButton.setAttribute('aria-label', close ? 'Switch to the wide camera' : 'Switch to the close camera')
  lensButton.querySelector('b')!.textContent = close ? 'Close' : 'Wide'
}

function switchCamera(): void {
  if (mode !== 'playing' && mode !== 'paused') return
  close = !close
  save('camera', close ? 'close' : 'wide')
  view.film(close, mode !== 'playing')
  updateCamera()
  sounds.unlock()
  sounds.swish()
  if (mode === 'paused') render(0)
  if (mode !== 'playing') return
  trick.textContent = close ? 'Close camera' : 'Wide camera'
  trickStart = clock
}

function resize(): void {
  view.resize()
  frameTitle()
  render(0)
}

/** Upright screens stack the interface above and below the skater, so the camera needs to know how much room is left between. */
function frameTitle(): void {
  if (mode !== 'ready' && mode !== 'wardrobe') return
  const { width, height } = canvas.getBoundingClientRect()
  const [above, below, gap] = mode === 'ready' ? [play, legend, 0.02] : [caption, rail, 0.034]
  view.frameTitle(width < height ? { top: above.getBoundingClientRect().bottom / height + 0.015, bottom: below.getBoundingClientRect().top / height - gap } : null)
}

function elapsed(): string {
  return `${Math.floor(run.elapsed / 60)}:${String(Math.floor(run.elapsed) % 60).padStart(2, '0')}`
}

function enter(next: Mode): void {
  mode = next
  document.body.dataset.mode = mode
  accumulated = 0
}

function show(next: 'playing' | 'paused' | 'over'): void {
  enter(next)
  if (next === 'playing') return
  pauseTime = performance.now()
  slidePointer = null
  swipe = null
  run.slide(false)
  sounds.roll(0, false, false)
  remember()
  bestLabel.textContent = `${career.totals.best} m`
  label(next === 'paused' ? 'Resume' : 'Try again')
  document.querySelector('#headline')!.textContent = next === 'paused' ? 'Paused' : run.distance > previousBest ? 'New best!' : 'Wipeout!'
  document.querySelector('#stats')!.textContent = `${run.distance} m  /  ${elapsed()}  /  ${run.stars} ${run.stars === 1 ? 'star' : 'stars'}`
  document.querySelector('#reason')!.textContent = run.crash ? hints[run.crash] : `Collect ${SHIELD_COST} stars for a shield`
  if (next === 'paused') render(0)
  else {
    offered = wardrobe.report(fresh)
    wardrobe.refresh()
    // Ready before the player gets to try it on.
    for (const outfit of fresh) view.prepare(outfit).catch(unavailable)
  }
}

function label(text: string): void {
  play.querySelector('span')!.textContent = text
}

function remember(): void {
  save('best', String(career.totals.best))
  save('career', career.serialize())
}

function begin(title: boolean): void {
  run = new Run(Math.floor(Math.random() * 4294967296))
  view.reset(title)
  trickStart = -1
  fresh = []
}

function start(): void {
  if (mode === 'playing' || mode === 'loading' || mode === 'failed' || play.disabled || (mode === 'over' && performance.now() - pauseTime < 450)) return
  sounds.unlock()
  if (mode === 'over') begin(false)
  if (mode !== 'paused') previousBest = career.totals.best
  show('playing')
  updateHud()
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

function updateStart(): void {
  const locked = mode === 'wardrobe' && wardrobe.locked
  play.disabled = locked || dressing !== null
  play.classList.toggle('locked', locked)
  play.querySelector('use')!.setAttribute('href', locked ? '#lock' : '#go')
  label(locked ? 'Locked' : dressing ? 'Changing' : 'Start run')
}

function pause(): void {
  if (mode === 'playing') show('paused')
  else if (mode === 'paused') start()
}

function key(event: KeyboardEvent): void {
  const code = event.code
  if (event.altKey || event.metaKey || event.ctrlKey) return
  // These press the button that has the focus. In a run, Space always jumps.
  if ((code === 'Enter' || (code === 'Space' && mode !== 'playing')) && event.target instanceof HTMLButtonElement) return
  const left = code === 'ArrowLeft' || code === 'KeyA'
  const right = code === 'ArrowRight' || code === 'KeyD'
  if (!left && !right && !['KeyP', 'Escape', 'Space', 'KeyW', 'ArrowUp', 'ArrowDown', 'KeyS', 'Enter', 'KeyR', 'KeyC'].includes(code)) return
  event.preventDefault()
  if (event.repeat) return
  if (left || right) {
    if (event.type !== 'keydown') return
    if (mode === 'playing') run.steer(left ? -1 : 1)
    else if (mode === 'wardrobe') wardrobe.step(left ? -1 : 1)
  } else if (code === 'KeyP' || code === 'Escape') {
    if (event.type !== 'keydown') return
    if (mode === 'wardrobe') closeWardrobe()
    else pause()
  } else if (code === 'KeyC') {
    if (event.type === 'keydown') switchCamera()
  } else if (code === 'ArrowDown' || code === 'KeyS') {
    if (mode === 'playing') run.slide(event.type === 'keydown')
  } else if (event.type === 'keydown') {
    if (mode !== 'playing') start()
    else if (code !== 'Enter' && code !== 'KeyR') run.jump()
  }
}

function press(event: PointerEvent): void {
  if (event.button !== 0) return
  if (mode === 'wardrobe') turning = { id: event.pointerId, x: event.clientX }
  if (mode !== 'playing') return
  const id = (event.currentTarget as HTMLElement).id
  if (id === 'duck') {
    slidePointer = event.pointerId
    run.slide(true)
  } else if (id === 'leap') run.jump()
  else if (id === 'left' || id === 'right') run.steer(id === 'left' ? -1 : 1)
  else swipe = { id: event.pointerId, x: event.clientX, y: event.clientY }
}

function drag(event: PointerEvent): void {
  if (turning?.id === event.pointerId) {
    view.turn((event.clientX - turning.x) * TURN_PER_PIXEL)
    turning.x = event.clientX
  }
  if (!swipe || event.pointerId !== swipe.id) return
  const dx = event.clientX - swipe.x
  const dy = event.clientY - swipe.y
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return
  swipe = null
  if (Math.abs(dx) > Math.abs(dy)) run.steer(dx < 0 ? -1 : 1)
  else if (dy < 0) run.jump()
  else {
    run.slide(true)
    run.slide(false)
  }
}

function release(event: PointerEvent): void {
  if (turning?.id === event.pointerId) turning = null
  if (swipe?.id === event.pointerId) {
    swipe = null
    if (event.type === 'pointerup') run.jump()
  }
  if (slidePointer === event.pointerId) {
    slidePointer = null
    run.slide(false)
  }
}

function step(): void {
  run.step()
  for (const cue of run.events) {
    sounds.play(cue, run.stars)
    view.burst(run, cue)
    career.record(cue, run)
    const name = cue === 'flip' ? TRICK_NAMES[view.trick] : tricks[cue]
    if (name) {
      trick.textContent = name
      trickStart = clock
    }
  }
  run.events.length = 0
  career.reach(run.distance)
  const unlocked = career.claim()
  if (unlocked.length) {
    fresh.push(...unlocked)
    wardrobe.announce(unlocked[unlocked.length - 1])
    sounds.fanfare()
    view.celebrate(run)
  }
  if (run.crash) show('over')
}

function laneHint(lane: number, target: number): string {
  if (lane === 0) return target === -1 ? '→ Center' : '← Center'
  return lane < 0 ? '← Left lane' : 'Right lane →'
}

function guidance(): string {
  if (run.speed === 0) return ''
  for (const h of run.course.hazards) {
    const seconds = (h.x - run.x - h.half) / run.speed
    if (seconds < 0 || seconds > 0.85 || Math.abs(h.lane - run.targetLane) >= h.span / 2) continue
    if (h.kind === 'wall') return laneHint(openingAt(run.course.hazards, h.x), run.targetLane)
    if (h.kind === 'gate') return run.sliding || seconds > 0.62 ? '' : 'Slide'
    if (run.grounded && seconds < 0.56) return 'Jump'
  }
  for (const deck of run.course.decks) {
    const seconds = (deck.end - run.x) / run.speed
    if (deck.ramp || seconds < -0.55 || seconds > 1.08) continue
    if (deck.wide && seconds < -0.06 && run.spin === 0 && !run.grounded) return 'Jump again'
    if (seconds < 0) continue
    let onLine = false
    let railLane: number | undefined
    for (const rail of run.course.rails) {
      if (rail.start < deck.end || rail.start > deck.end + 180) continue
      railLane = rail.lane
      if (rail.lane === run.targetLane) onLine = true
    }
    if (!onLine && railLane !== undefined) return laneHint(railLane, run.targetLane)
    if (!run.grounded || seconds > 0.42) return ''
    if (deck.wide) return 'Double jump'
    return onLine ? 'Jump to grind' : 'Jump'
  }
  return ''
}

function updateHud(): void {
  const label = `${run.distance} m`
  if (distance.textContent !== label) distance.textContent = label
  const time = elapsed()
  if (timer.textContent !== time) timer.textContent = time
  const count = String(run.stars)
  if (stars.textContent !== count || !fill.style.transform || run.shield !== power.classList.contains('active')) {
    power.classList.toggle('active', run.shield)
    stars.textContent = count
    fill.style.transform = `scaleX(${run.charge / SHIELD_COST})`
    power.style.color = run.shield ? '#ffdf29' : ''
  }
  trick.style.opacity = String(clamp((trickStart + 0.9 - clock) * 5))
  const cue = guidance()
  if (prompt.textContent !== cue) prompt.textContent = cue
}

function render(dt: number): void {
  view.draw(run, clock, dt, mode === 'ready' || mode === 'wardrobe')
}

function tick(now: number): void {
  requestAnimationFrame(tick)
  if (now - last < SHORTEST_FRAME) return
  const live = mode === 'playing' || mode === 'ready' || mode === 'wardrobe'
  if (live) view.adapt((now - last) / 1000)
  const dt = Math.min(0.075, (now - last) / 1000)
  last = now
  if (live) {
    clock += dt
    if (mode === 'playing') {
      accumulated += dt
      while (accumulated >= STEP && !run.crash) {
        accumulated -= STEP
        step()
      }
      sounds.roll(run.grounded && !run.crash ? run.speed : 0, run.grinding, run.sliding)
      updateHud()
    }
    render(dt)
  } else if (mode === 'over' && now - pauseTime < WIPEOUT) {
    const rate = 0.3 + 0.7 * clamp((now - pauseTime - SLOW_MOTION) / 260)
    clock += dt * rate
    render(dt * rate)
  }
}

function fail(reason: string): void {
  enter('failed')
  loading.querySelector('span')!.textContent = reason
  label('Try again')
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

bestLabel.textContent = `${career.totals.best} m`
updateSound()
updateCamera()
const wardrobe = new Wardrobe(career, change)
watchLoading(share => loading.style.setProperty('--loaded', String(share)))
const view = await ChaseView.load(canvas, career.worn).catch((error: unknown) => {
  const supported = document.createElement('canvas').getContext('webgl2') !== null
  fail(supported ? 'The game did not load. Check your connection' : 'This game needs WebGL 2, which this browser lacks')
  throw error
})
view.film(close, true)
play.addEventListener('click', start)
hold.addEventListener('click', pause)
cameraButton.addEventListener('click', switchCamera)
lensButton.addEventListener('click', switchCamera)
document.querySelector('#outfits')!.addEventListener('click', () => openWardrobe(null))
document.querySelector('#back')!.addEventListener('click', closeWardrobe)
reward.addEventListener('click', () => openWardrobe(offered))
audio.addEventListener('click', () => {
  sounds.muted = !sounds.muted
  sounds.unlock()
  save('mute', String(sounds.muted))
  updateSound()
})
const surfaces: HTMLElement[] = [canvas, ...document.querySelectorAll<HTMLElement>('.pads button')]
for (const target of surfaces) {
  target.addEventListener('pointerdown', press)
  target.addEventListener('touchstart', claim, { passive: false })
}
canvas.addEventListener('webglcontextlost', restore)
window.addEventListener('pointermove', drag)
window.addEventListener('pointerup', release)
window.addEventListener('pointercancel', release)
window.addEventListener('keydown', key)
window.addEventListener('keyup', key)
// After a click or a tap, the keys belong to the game again. A button that was pressed with a key keeps the focus.
window.addEventListener('click', event => { if (event.detail && document.activeElement instanceof HTMLButtonElement) document.activeElement.blur() })
window.addEventListener('blur', () => { if (mode === 'playing') show('paused') })
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'playing') show('paused') })
window.addEventListener('pointermove', event => view.pointer.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2))
mode = 'ready'
// The first frame compiles every shader. Drawn now, the wait falls behind the loading bar and not on a frozen title.
render(0)
document.body.dataset.mode = mode
// Both also call back once right away. The second one covers the logo and the fonts, which can arrive late.
new ResizeObserver(resize).observe(canvas)
for (const box of [document.querySelector('.center')!, caption, rail]) new ResizeObserver(frameTitle).observe(box)
requestAnimationFrame(tick)
