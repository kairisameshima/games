import './style.css'
import { handheld } from './device.ts'
import { watchLoading } from './library.ts'
import { ChaseView } from './view.ts'
import { TRICK_NAMES } from './moves.ts'
import { clamp, openingAt, Run, SHIELD_COST, STEP, type Crash, type Cue } from './run.ts'
import { Sounds } from './sound.ts'

type Mode = 'loading' | 'failed' | 'ready' | 'playing' | 'paused' | 'over'
/** How long the wipeout keeps moving, and how much of that is slow motion. */
const WIPEOUT = 4200
const SLOW_MOTION = 480
/** Milliseconds between frames. Phones with fast displays draw every other frame, which keeps them cool. */
const SHORTEST_FRAME = handheld ? 10 : 0
const SOONEST_RELOAD = 10_000
const canvas = document.querySelector('canvas')!
const play = document.querySelector<HTMLButtonElement>('#play')!
const hold = document.querySelector<HTMLButtonElement>('#hold')!
const audio = document.querySelector<HTMLButtonElement>('#audio')!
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
const hints: Record<Crash, string> = { gap: 'Jump at the arrows. Flip for extra distance', barrier: 'Dodge or jump over striped barriers', gate: 'Slide under the arrows', wall: 'Steer into the open lane' }
const tricks: Partial<Record<Cue, string>> = { grind: 'Rail grind!', launch: 'Big air!', shield: 'Shield up!', save: 'Saved!' }
let mode: Mode = 'loading'
let run = new Run(7)
let swipe: { id: number; x: number; y: number } | null = null
let clock = 0
let last = 0
let accumulated = 0
let trickStart = -1
let best = 0
let pauseTime = 0
let slidePointer: number | null = null

try {
  best = Number(localStorage.getItem('roller-rush.best')) || 0
  sounds.muted = localStorage.getItem('roller-rush.mute') === 'true'
} catch (error) {
  console.warn('Local scores and sound settings unavailable', error)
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

function resize(): void {
  view.resize()
  frameTitle()
  render(0)
}

/** Upright screens stack the logo, the skater and the legend, so the camera needs to know how much room is left between them. */
function frameTitle(): void {
  if (mode !== 'ready') return
  const { width, height } = canvas.getBoundingClientRect()
  view.frameTitle(width < height ? { top: play.getBoundingClientRect().bottom / height + 0.015, bottom: legend.getBoundingClientRect().top / height - 0.02 } : null)
}

function elapsed(): string {
  return `${Math.floor(run.elapsed / 60)}:${String(Math.floor(run.elapsed) % 60).padStart(2, '0')}`
}

function show(next: Mode): void {
  mode = next
  document.body.dataset.mode = mode
  accumulated = 0
  if (mode === 'playing') return
  pauseTime = performance.now()
  slidePointer = null
  swipe = null
  run.slide(false)
  sounds.roll(0, false, false)
  const record = run.distance > best
  if (mode === 'over') keepBest()
  bestLabel.textContent = `${best} m`
  play.querySelector('span')!.textContent = mode === 'paused' ? 'Resume' : 'Try again'
  document.querySelector('#headline')!.textContent = mode === 'paused' ? 'Paused' : record ? 'New best!' : 'Wipeout!'
  document.querySelector('#stats')!.textContent = `${run.distance} m  /  ${elapsed()}  /  ${run.stars} ${run.stars === 1 ? 'star' : 'stars'}`
  document.querySelector('#reason')!.textContent = run.crash ? hints[run.crash] : `Collect ${SHIELD_COST} stars for a shield`
  if (mode === 'paused') render(0)
}

function keepBest(): void {
  if (run.distance <= best) return
  best = run.distance
  save('best', String(best))
}

function start(): void {
  if (mode === 'playing' || mode === 'loading' || mode === 'failed' || (mode === 'over' && performance.now() - pauseTime < 450)) return
  sounds.unlock()
  if (mode === 'over') {
    run = new Run(Math.floor(Math.random() * 4294967296))
    view.reset()
    trickStart = -1
  }
  show('playing')
  updateHud()
}

function pause(): void {
  if (mode === 'playing') show('paused')
  else if (mode === 'paused') start()
}

function key(event: KeyboardEvent): void {
  const code = event.code
  if (event.altKey || event.metaKey || event.ctrlKey) return
  if (code === 'Enter' && event.target instanceof HTMLButtonElement) return
  const left = code === 'ArrowLeft' || code === 'KeyA'
  const right = code === 'ArrowRight' || code === 'KeyD'
  if (!left && !right && !['KeyP', 'Escape', 'Space', 'KeyW', 'ArrowUp', 'ArrowDown', 'KeyS', 'Enter', 'KeyR'].includes(code)) return
  event.preventDefault()
  if (event.repeat) return
  if (left || right) {
    if (event.type === 'keydown' && mode === 'playing') run.steer(left ? -1 : 1)
  } else if (code === 'KeyP' || code === 'Escape') {
    if (event.type === 'keydown') pause()
  } else if (code === 'ArrowDown' || code === 'KeyS') {
    if (mode === 'playing') run.slide(event.type === 'keydown')
  } else if (event.type === 'keydown') {
    if (mode !== 'playing') start()
    else if (code !== 'Enter' && code !== 'KeyR') run.jump()
  }
}

function press(event: PointerEvent): void {
  if (mode !== 'playing' || event.button !== 0) return
  const id = (event.currentTarget as HTMLElement).id
  if (id === 'duck') {
    slidePointer = event.pointerId
    run.slide(true)
  } else if (id === 'leap') run.jump()
  else if (id === 'left' || id === 'right') run.steer(id === 'left' ? -1 : 1)
  else swipe = { id: event.pointerId, x: event.clientX, y: event.clientY }
}

function drag(event: PointerEvent): void {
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
    const name = cue === 'flip' ? TRICK_NAMES[view.trick] : tricks[cue]
    if (name) {
      trick.textContent = name
      trickStart = clock
    }
  }
  run.events.length = 0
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
  view.draw(run, clock, dt, mode === 'ready')
}

function tick(now: number): void {
  requestAnimationFrame(tick)
  if (now - last < SHORTEST_FRAME) return
  if (mode === 'playing' || mode === 'ready') view.adapt((now - last) / 1000)
  const dt = Math.min(0.075, (now - last) / 1000)
  last = now
  if (mode === 'playing' || mode === 'ready') {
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
  mode = 'failed'
  document.body.dataset.mode = mode
  loading.querySelector('span')!.textContent = reason
  play.querySelector('span')!.textContent = 'Try again'
  play.addEventListener('click', () => location.reload())
}

/** Phones may take back the graphics memory of a page they put in the background, and everything drawn lives there. */
function restore(): void {
  if (mode === 'playing') keepBest()
  // Reloading straight away again would loop on a device that cannot hold the game at all.
  if (performance.now() < SOONEST_RELOAD) fail('This device ran out of graphics memory')
  else if (!document.hidden) location.reload()
  else document.addEventListener('visibilitychange', () => location.reload(), { once: true })
}

/** Stops the browser from reading a swipe along the edge as "go back". */
function claim(event: TouchEvent): void {
  if (mode === 'playing') event.preventDefault()
}

bestLabel.textContent = `${best} m`
updateSound()
watchLoading(share => loading.style.setProperty('--loaded', String(share)))
const view = await ChaseView.load(canvas).catch((error: unknown) => {
  const supported = document.createElement('canvas').getContext('webgl2') !== null
  fail(supported ? 'The game did not load. Check your connection' : 'This game needs WebGL 2, which this browser lacks')
  throw error
})
play.addEventListener('click', start)
hold.addEventListener('click', pause)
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
window.addEventListener('blur', () => { if (mode === 'playing') show('paused') })
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'playing') show('paused') })
window.addEventListener('pointermove', event => view.pointer.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2))
mode = 'ready'
// The first frame compiles every shader. Drawn now, the wait falls behind the loading bar and not on a frozen title.
render(0)
document.body.dataset.mode = mode
// Both also call back once right away. The second one covers the logo and the fonts, which can arrive late.
new ResizeObserver(resize).observe(canvas)
new ResizeObserver(frameTitle).observe(document.querySelector('.center')!)
requestAnimationFrame(tick)
