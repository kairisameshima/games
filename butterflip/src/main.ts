import './style.css'
import { Kitchen, golden, minimumStroke, step, type Stroke, type Fault, type Phase } from './game.ts'
import { View } from './view.ts'
import { openBoard, resetRun } from './leaderboard.ts'

const game = new Kitchen()
const view = new View()
const surface = document.querySelector<HTMLCanvasElement>('#skillet')!
const intro = document.getElementById('intro')!
const overlay = document.getElementById('overlay')!
const cue = document.getElementById('cue')!
const hint = document.getElementById('hint')!
const gesture = document.getElementById('gesture')!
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
  short: ['Halfway there!', 'Swipe up a little faster or farther to finish the flip.'],
  over: ['Too much spin!', 'Try a shorter, gentler swipe up.'],
  edge: ['Off center!', 'Steer the pan under the pancake as you swipe down.'],
  miss: ['Missed the pan!', 'Swipe straight up. Drag sideways to line up the catch.'],
  hard: ['Hard landing!', 'Swipe down just as the pancake starts to fall to soften the catch.']
}

let audio: AudioContext | undefined
let enabled = true
let paused = false
let pointer: PointerEvent | undefined
let touchPhase: Phase = 'ready'
let lastX = 0
let peak: PointerEvent | undefined
let previous: Phase = 'ready'
let clock = 0
let remainder = 0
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
  cue.hidden = false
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
  if (paused || game.phase === 'failed') return
  if (game.phase === 'first') game.release({ x: 0, y: 0, seconds: 1 })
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

function stroke(from: PointerEvent, to: PointerEvent): Stroke {
  return {
    x: (to.clientX - (game.phase === 'air' ? lastX : from.clientX)) / view.panWidth,
    y: (from.clientY - to.clientY) / view.panWidth,
    seconds: Math.max(0.025, (to.timeStamp - from.timeStamp) / 1000)
  }
}

surface.onpointerdown = event => {
  if (paused || pointer || event.button !== 0) return
  if (game.phase === 'ready' || game.phase === 'served' || game.phase === 'failed') return
  surface.setPointerCapture(event.pointerId)
  pointer = peak = event
  touchPhase = game.phase
  lastX = event.clientX
}
surface.onpointermove = event => {
  if (pointer?.pointerId !== event.pointerId || !peak) return
  if (event.clientY < peak.clientY) peak = event
  if (game.phase === 'first' && event.clientY - peak.clientY > 0.04 * view.panWidth && stroke(pointer, peak).y >= minimumStroke) {
    game.release(stroke(pointer, peak))
    pointer = peak
    lastX = peak.clientX
  }
  game.drag(stroke(pointer, event))
  lastX = event.clientX
}
surface.onpointerup = event => {
  if (pointer?.pointerId !== event.pointerId) return
  const motion = stroke(pointer, event)
  game.drag(motion)
  if (touchPhase === game.phase) game.release(motion)
  pointer = undefined
}
surface.onpointercancel = () => {
  pointer = undefined
  if (game.phase === 'first') game.release({ x: 0, y: 0, seconds: 1 })
}

function prompt(text: string, icon = ''): void {
  if (hint.textContent === text) return
  hint.textContent = text
  gesture.textContent = icon
  gesture.hidden = !icon
}

function feedback(): void {
  const { phase, doneness, elapsed } = game
  if (phase !== previous) {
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
    prompt('Perfect!', '✦')
    if (elapsed > 1.25) start()
  } else if (phase === 'air') {
    if (game.cake.vy < -1.34) prompt('Swipe down to catch', '↓')
    else prompt('Line up the pan')
  } else if (phase === 'first') {
    if (game.streak) prompt('Flip when bubbles pop')
    else if (doneness < golden) prompt('Wait for bubbles')
    else prompt('Swipe up to flip', '↑')
  } else if (phase === 'second') {
    if (elapsed < 0.94) prompt('Soft catch!', '✦')
    else if (game.streak) prompt('Serve when golden')
    else if (doneness < golden) prompt('Watch for steam')
    else prompt('Tap to serve', '✦')
  }
}

function frame(now: number): void {
  const dt = Math.min((now - last) / 1000, 0.1)
  last = now
  if (!paused) {
    clock += dt
    // Ease time during descent so the player can steer and cushion the pan with one thumb.
    remainder += dt * (game.phase === 'air' && game.cake.vy < 0 ? 0.62 : 1)
    while (remainder >= step) {
      game.tick(step)
      remainder -= step
    }
    feedback()
    view.draw(game, clock)
  }
  requestAnimationFrame(frame)
}
window.addEventListener('resize', () => {
  view.resize()
  view.draw(game, clock)
})
requestAnimationFrame(frame)
