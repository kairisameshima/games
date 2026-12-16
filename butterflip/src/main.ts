import './style.css'
import { Kitchen, type Fault, type Phase } from './game.ts'
import { View } from './view.ts'
import { openBoard, resetRun } from './leaderboard.ts'
import { earn, previewing, redrawPreview, setupShop } from './shop.ts'

const game = new Kitchen()
const view = new View()
setupShop(view)
const surface = document.querySelector<HTMLCanvasElement>('#skillet')!
const intro = document.getElementById('intro')!
const overlay = document.getElementById('overlay')!
const cue = document.getElementById('cue')!
const resume = document.getElementById('resume')!
const sound = document.getElementById('sound')!
const bestLabel = document.getElementById('best')!
const streak = document.getElementById('streak')!
const recordKey = 'butterflip.best'
let best = Number(localStorage.getItem(recordKey)) || 0
bestLabel.textContent = String(best)

const mistakes: Record<Fault, [string, string]> = {
  pale: ['Not quite cooked!', 'Wait for the bubbles to pop on the first side and steam to rise on the second.'],
  burnt: ['A little too crispy!', 'Flip or serve while the steam is white, before it turns to smoke.'],
  short: ['Halfway there!', 'Lift faster and stop sharply to give the pancake more spin.'],
  over: ['Too much spin!', 'Try a gentler lift.'],
  edge: ['Off center!', 'Keep the pan centered under the pancake.'],
  miss: ['Missed the pan!', 'Drag sideways to follow the pancake.'],
  hard: ['Hard landing!', 'Lower the pan with the pancake as they touch.']
}

let audio: AudioContext | undefined
let enabled = true
let paused = false
let pointer: PointerEvent | undefined
let touchPhase: Phase = 'ready'
let lastX = 0
let lastY = 0
let dragged = false
let dx = 0
let dy = 0
let previous: Phase = 'ready'
let clock = 0
let last = performance.now()

function note(hz: number, duration: number, end = hz, delay = 0): void {
  if (!audio || !enabled) return
  const oscillator = audio.createOscillator()
  const volume = audio.createGain()
  const start = audio.currentTime + delay
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(hz, start)
  oscillator.frequency.exponentialRampToValueAtTime(end, start + duration)
  volume.gain.setValueAtTime(0, start)
  volume.gain.linearRampToValueAtTime(0.115, start + 0.008)
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  oscillator.connect(volume).connect(audio.destination)
  oscillator.start(start)
  oscillator.stop(start + duration)
}

function start(): void {
  if (enabled) {
    audio ??= new AudioContext()
    void audio.resume()
  }
  intro.hidden = overlay.hidden = true
  cue.hidden = true
  paused = false
  pointer = undefined
  game.start()
  resetRun()
  streak.textContent = String(game.streak)
  note(360, 0.21, 690)
}

function dialog(title: string, message: string, button: string): void {
  paused = true
  pointer = undefined
  overlay.hidden = false
  document.getElementById('heading')!.textContent = title
  const detail = document.getElementById('detail')!
  detail.textContent = message
  detail.hidden = !message
  document.getElementById('instructions')!.hidden = !!message
  document.getElementById('show-board')!.textContent = game.fault && game.streak ? 'Rank my streak' : 'Global leaderboard'
  resume.textContent = button
  resume.focus({ preventScroll: true })
}

function pause(): void {
  if (paused || game.phase === 'failed' || previewing()) return
  dx = dy = 0
  const home = game.phase === 'ready'
  dialog(home ? 'How to play' : 'Paused', '', home ? 'Got it' : 'Resume')
}

document.getElementById('play')!.onclick = start
document.getElementById('scores')!.onclick = () => openBoard()
document.getElementById('show-board')!.onclick = () => openBoard(game.fault ? game.streak : 0)
document.getElementById('help')!.onclick = pause
document.getElementById('pause')!.onclick = pause
resume.onclick = () => {
  if (game.phase === 'failed') return start()
  overlay.hidden = true
  paused = false
}
sound.onclick = () => {
  enabled = !enabled
  sound.setAttribute('aria-pressed', String(enabled))
  if (enabled) {
    audio ??= new AudioContext()
    void audio.resume()
    note(565, 0.22, 770)
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.phase !== 'ready') pause()
})
window.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return
  if (paused && !game.fault) resume.click()
  else pause()
})

surface.onpointerdown = event => {
  if (paused || pointer || event.button !== 0) return
  if (game.phase === 'ready' || game.phase === 'served' || game.phase === 'failed') return
  surface.setPointerCapture(event.pointerId)
  pointer = event
  touchPhase = game.phase
  lastX = event.clientX
  lastY = event.clientY
  dragged = false
}

function movePan(event: PointerEvent): void {
  if (!pointer || pointer.pointerId !== event.pointerId) return
  const scale = 3.3 / view.panWidth
  dx += (event.clientX - lastX) * scale
  dy += (lastY - event.clientY) * scale / 0.83
  lastX = event.clientX
  lastY = event.clientY
  if (Math.hypot(lastX - pointer.clientX, lastY - pointer.clientY) > 7) dragged = true
}

surface.onpointermove = movePan
surface.onpointerup = event => {
  if (pointer?.pointerId !== event.pointerId) return
  movePan(event)
  if (touchPhase === 'second' && !dragged) game.serve()
  pointer = undefined
}
surface.onpointercancel = event => {
  if (pointer?.pointerId === event.pointerId) pointer = undefined
}

function feedback(): void {
  const { phase, elapsed } = game
  if (phase !== previous) {
    if (phase === 'second') earn(0, true)
    if (phase === 'served') earn(game.streak, previous === 'air')
    previous = phase
    document.body.classList.toggle('airborne', phase === 'air')
    if (phase === 'air') note(225, 0.35, 925)
    if (phase === 'second') note(510, 0.18, 720)
    if (phase === 'failed') note(260, 0.51, 91)
    if (phase === 'served') {
      streak.textContent = String(game.streak)
      if (game.streak > best) {
        best = game.streak
        bestLabel.textContent = String(best)
        localStorage.setItem(recordKey, String(best))
      }
      note(523, 0.29)
      note(659, 0.29, 659, 0.1)
      note(784, 0.48, 784, 0.2)
    }
  }
  if (phase === 'failed' && game.fault) {
    cue.hidden = true
    if (elapsed > 0.54) {
      const [title, reason] = mistakes[game.fault]
      dialog(title, `${reason} Streak: ${game.streak}`, 'Try again')
    }
  } else if (phase === 'served') {
    cue.hidden = false
    if (elapsed > 1.25) start()
  }
}

function frame(now: number): void {
  const dt = Math.min((now - last) / 1000, 0.1)
  last = now
  if (!paused && !previewing()) {
    clock += dt
    game.advance(dt, dx, dy)
    dx = dy = 0
    feedback()
    view.draw(game, clock)
  }
  requestAnimationFrame(frame)
}
document.getElementById('shop')!.addEventListener('close', () => view.draw(game, clock))
window.addEventListener('resize', () => {
  view.resize()
  if (previewing()) redrawPreview()
  else view.draw(game, clock)
})
requestAnimationFrame(frame)
