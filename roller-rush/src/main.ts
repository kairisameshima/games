import { version } from '../package.json'
import './style.css'
import { Board } from './board.ts'
import { ANGLES, type Angle } from './camera.ts'
import { Career } from './career.ts'
import { Coach } from './coach.ts'
import { calm, handheld } from './device.ts'
import { Hud } from './hud.ts'
import { watchLoading } from './library.ts'
import type { Outfit } from './outfits.ts'
import { element } from './page.ts'
import { Report } from './report.ts'
import { VENUES, VENUE_NAMES, type Venue } from './route.ts'
import { clamp } from './course.ts'
import { comboStage, POINTS, Run, STEP, type Crash, type Cue } from './run.ts'
import { Scores } from './scores.ts'
import { SlowMotion, type Strength, STRENGTHS } from './slow-motion.ts'
import { Music } from './music.ts'
import { Sounds } from './sound.ts'
import type { Ride } from './skateboard.ts'
import { CLOTHING, type Clothing } from './underlayer.ts'
import { Swipes, type Way } from './swipes.ts'
import { Venues } from './venues.ts'
import { ChaseView } from './view.ts'
import { Ultimate } from './ultimate.ts'
import { Wardrobe } from './wardrobe.ts'

type Mode = 'loading' | 'failed' | 'ready' | 'wardrobe' | 'playing' | 'paused' | 'crashed' | 'over' | 'board'
/** A run has to clear this many points before a mid-run "new best" means anything. */
const MIN_RECORD_SCORE = 500
/** Milliseconds of slow motion after a wipeout. */
const SLOW_MOTION = 480
/** Milliseconds after a wipeout at which its replay begins, and before which nobody means to skip it. */
const REPLAYED = 1350
const UNSKIPPED = 400
/** Beats that are counted before a paused run goes on, and their length in milliseconds. */
const BEATS = 3
const BEAT = 430
/** Milliseconds that a run waits for the world to be drawn: until it says so, until it counts down as well, and before it goes ahead regardless. */
const WAIT_SHOWN = 450
const WAIT_LONG = 700
const WAIT_LIMIT = 12_000
/** Seconds at the start of a run in which nothing new is unpacked, because that makes a phone stutter. */
const UNDISTURBED = 8
/**
 * Speed of the world while a move is taught for the first time. It falls further by the second, until everything all but stands still.
 * However long the player thinks, no more than an eighth of a second passes in the run, so nobody fails a lesson by being slow.
 */
const LESSON_RATE = 0.1
const LESSON_FADE = 0.7
/** Seconds of that after which an extra trick, which nobody has to do, is let go. */
const PATIENCE = 1.6
/** Speed of the world as she smashes through something or slams down. It is back to normal within a tenth of a second, just long enough to feel the hit. */
const HIT_RATE = 0.06
/** How fast she changes lanes in slow motion, as a share of her own pace. Any faster would tear the camera along with her. */
const SIDESTEP = 0.6
/** Milliseconds between frames. Phones with fast displays draw every other frame, which keeps them cool. */
const SHORTEST_FRAME = handheld ? 10 : 0
const SOONEST_RELOAD = 10_000
/** How loud the music is in a tunnel and after a run, as a share. */
const MUSIC_BEHIND = 0.4
/** The same while the camera goes around her in an ultimate trick, and seconds after the tap at which it all goes on. */
const MUSIC_HELD = 0.2
const ULTIMATE_HELD = 2.5
/** Radians the skater turns per pixel of dragging on the wardrobe screen. */
const TURN_PER_PIXEL = 0.012
const hints: Record<Crash, string> = {
  gap: 'Jump at the arrows, flip for more', rail: 'Hop to the next rail before one ends', board: 'Steer into the wall to ride across', barrier: 'Jump or dodge striped barriers',
  gate: 'Slide under the arrows', wall: 'Steer into the open lane', stack: 'Slide through stacks to smash them',
}
const tricks: Partial<Record<Cue, string>> = {
  grind: 'Rail grind!', launch: 'Big air!', shield: 'Shield up!', save: 'Saved!', hop: 'Rail hop!', ride: 'Wall ride!', bounce: 'Bounce!', slam: 'Power slam!', smash: 'Smash!', mega: 'Mega jump!', loop: 'Loop the loop!', helix: 'Helix!', corkscrew: 'Corkscrew!', edge: 'Last second!',
}

const canvas = element<HTMLCanvasElement>('canvas')
const play = element<HTMLButtonElement>('#play')
const chill = element<HTMLButtonElement>('#chill')
const skate = element<HTMLButtonElement>('#skate')
const logo = element('.logo')
const caption = element('#caption')
const shelf = element('#shelf')
const lens = element('#lens')
const ANGLE_NAMES: Record<Angle, string> = { wide: 'Far', close: 'Near', low: 'Low' }
const slowness = element('#slowness')
const STRENGTH_NAMES: Record<Strength, string> = { off: 'Off', original: 'Original', strong: 'Strong', extreme: 'Extreme' }
const CLOTHING_NAMES: Record<Clothing, string> = { shorts: 'Shorts', briefs: 'Briefs', thong: 'V-Cut' }
const tunes = element('#tunes')
const marvels = element('#marvels')
const audio = element('#audio')
const full = element<HTMLButtonElement>('#full')
const loading = element('#loading')
const bestChip = element<HTMLButtonElement>('#best')
const cover = element('#cover')
const versionLabel = element('#version')
const clothingButton = element<HTMLButtonElement>('#clothing')

let mode: Mode = 'loading'
let run: Run
let clock = 0
let last = 0
let accumulated = 0
/** Speed of the world, 1 except in slow motion. */
let rate = 1
/** Seconds that a lesson has been waiting for an answer. */
let waited = 0
/** Slow motion for well-timed tricks, and for those on something golden. */
const slow = new SlowMotion()
slow.strength = STRENGTHS.find(name => name === recall('slow-motion')) ?? 'strong'
const ultimate = new Ultimate()
let stoppedAt = 0
/** When she crashed, and whether that is being replayed. */
let crashedAt = 0
let replaying = false
/** When the count before a paused run is over. */
let goesOn = 0
/** When a run began to wait for the world to be drawn, or 0. */
let heldSince = 0
/** Everything in the first place is ready for the graphics chip. */
let settled = false
let turning: { id: number; x: number } | null = null
/** Best score before the current run, and whether this one has passed it already. */
let previousBestScore = 0
let surpassedScore = false
/** Where the leaderboard was opened from, to go back to it. */
let boardFrom: 'ready' | 'over' = 'ready'
/** The place that was chosen and is not here yet. */
let heading: Venue | null = null
/** Outfits unlocked in the current run. */
let fresh: Outfit[] = []
/** Where the row under the results leads. */
let offered: Outfit | null = null
/** The outfit she is waiting for. */
let dressing: Outfit | null = null

const sounds = new Sounds()
const music = new Music(sounds.context)
const career = new Career(recall('career'), Number(recall('best')))
// For a scripted test run: an address that asks for a ride overrides what was saved.
const urlRide = new URLSearchParams(location.search).get('ride')
if (urlRide === 'board' || urlRide === 'skates') career.useRide(urlRide)
const coach = new Coach(recall('coach'))
const hud = new Hud(coach)
const scores = new Scores(recall('scores'))
const board = new Board(scores)
const report = new Report(share => sounds.tick(share), () => sounds.fanfare())
const swipes = new Swipes(swipe)
sounds.muted = recall('mute') === 'true'
/** Whether there is music. Muting silences it along with everything else. */
let musical = recall('music') !== 'off'
/** Whether time stops for a trick on something golden. The points are the same without. */
let awed = recall('ultimates') !== 'off'
let angle: Angle = ANGLES.find(name => name === recall('camera')) ?? 'wide'
/** The place where runs begin. */
let venue: Venue = VENUES.find(name => name === recall('venue')) ?? VENUES[0]
/** The initials she had last time, kept as the default. */
let lastInitials = recall('initials') ?? 'YOU'
/** Only a recognised saved choice unlocks the control. */
const savedClothing = recall('clothing')
const unlockedClothing = CLOTHING.find(choice => choice === savedClothing)
let clothing: Clothing = unlockedClothing ?? 'shorts'
let versionTaps = 0
const venues = new Venues(venue, pickVenue)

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
  const { best } = scores
  bestChip.hidden = best === 0
  bestChip.querySelector('span')!.textContent = best.toLocaleString('en-US')
}

function updateSound(): void {
  audio.querySelector('use')!.setAttribute('href', sounds.muted ? '#mute' : '#sound')
  audio.setAttribute('aria-label', sounds.muted ? 'Enable sound' : 'Mute sound')
}

async function switchFullScreen(): Promise<void> {
  if (!document.fullscreenEnabled) return
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
  } catch (error) {
    console.warn('The browser refused to change to or from full screen', error)
  }
}

function onFullScreen(): void {
  const on = document.fullscreenElement !== null
  full.querySelector('use')!.setAttribute('href', on ? '#shrink' : '#expand')
  full.setAttribute('aria-label', on ? 'Leave full screen' : 'Full screen')
  // Browsers keep the Escape key to themselves in full screen, but the player pressed it to pause.
  if (!on && mode === 'playing') pause()
}

function switchMusic(): void {
  musical = !musical
  save('music', musical ? 'on' : 'off')
  tunes.setAttribute('aria-checked', String(musical))
}

function switchUltimates(): void {
  awed = !awed
  save('ultimates', awed ? 'on' : 'off')
  marvels.setAttribute('aria-checked', String(awed))
  if (!awed) ultimate.reset()
}

function tapVersion(): void {
  if (!clothingButton.hidden || ++versionTaps !== 7) return
  clothingButton.hidden = false
  save('clothing', 'shorts')
  const note = element('#clothing-note')
  note.textContent = 'Clothing unlocked! Pause a run to change it.'
  setTimeout(() => { note.textContent = '' }, 4500)
}

function showClothing(): void {
  clothingButton.dataset.clothing = clothing
  clothingButton.setAttribute('aria-label', `Clothing: ${CLOTHING_NAMES[clothing]}`)
}

function switchClothing(event: Event): void {
  clothing = picked(CLOTHING, clothing, event)
  save('clothing', clothing)
  showClothing()
  view.setClothing(clothing)
  if (mode === 'paused') render(0)
}

function updateStart(): void {
  const locked = mode === 'wardrobe' && wardrobe.locked
  chill.disabled = dressing !== null || heading !== null
  for (const button of [play, skate]) {
    button.disabled = locked || dressing !== null || heading !== null
    button.querySelector('use')!.setAttribute('href', locked ? '#lock' : '#go')
    button.querySelector('span')!.textContent = locked ? 'Locked' : dressing ? 'Changing' : heading ? 'Loading' : 'Start run'
  }
}

/** What a tap on a switch chooses: the option under the finger, or the next one if that is on already or the tap was beside them all. */
function picked<T>(options: readonly T[], present: T, event?: Event): T {
  const choices = event ? [...(event.currentTarget as Element).querySelectorAll('b')] : [], option = options[choices.indexOf(event?.target as HTMLElement)]
  return option && option !== present ? option : options[(options.indexOf(present) + 1) % options.length]
}

function switchCamera(event?: Event): void {
  if (mode !== 'playing' && mode !== 'paused') return
  angle = picked(ANGLES, angle, event)
  save('camera', angle)
  view.film(angle, mode !== 'playing')
  showAngle()
  sounds.unlock()
  sounds.swish()
  if (mode === 'paused') render(0)
  else hud.trick(`${ANGLE_NAMES[angle]} camera`)
}

function showAngle(): void {
  lens.dataset.angle = angle
  lens.setAttribute('aria-label', `Camera: ${ANGLE_NAMES[angle]}`)
}

function switchStrength(event: Event): void {
  slow.strength = picked(STRENGTHS, slow.strength, event)
  save('slow-motion', slow.strength)
  showStrength()
  sounds.unlock()
  sounds.swish()
}

function showStrength(): void {
  slowness.dataset.strength = slow.strength
  slowness.setAttribute('aria-label', `Slow motion: ${STRENGTH_NAMES[slow.strength]}`)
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
  // A page in the background may have no size for a while.
  if (!height) return
  const [above, below, gap] = mode === 'ready' ? [logo, venues.root, 0.02] : [caption, shelf, 0.045]
  view.frameTitle(width <= height ? { top: (topOf(above) + above.offsetHeight) / height + 0.015, bottom: topOf(below) / height - gap } : null)
}

/** Opens the leaderboard, from the title or from the results. */
function openBoard(from: 'ready' | 'over'): void {
  if (mode !== 'ready' && mode !== 'over') return
  sounds.unlock()
  boardFrom = from
  enter('board')
  board.refresh()
}

function closeBoard(): void {
  if (mode !== 'board') return
  enter(boardFrom)
  if (boardFrom === 'ready') frameTitle()
}

/** The back chip means different things depending on what it is behind. */
function back(): void {
  if (mode === 'wardrobe') closeWardrobe()
  else if (mode === 'board') closeBoard()
}

/** Lets the cover fall over the picture, or lifts it. */
async function draw(covered: boolean): Promise<void> {
  const [from, to] = covered ? [0, 1] : [1, 0]
  await cover.animate({ opacity: [from, to] }, { duration: calm ? 0 : 200, easing: 'ease-out', fill: 'forwards' }).finished
}

/** Chooses the place where runs begin. Until its files are here, the start button waits for them, and the player may still choose another. */
async function pickVenue(next: Venue): Promise<void> {
  if (mode !== 'ready' || next === (heading ?? venue)) return
  sounds.unlock()
  sounds.swish()
  heading = next === venue ? null : next
  venues.select(next)
  updateStart()
  try {
    await view.open(next)
    venues.mark(next, 'ready')
  } catch (error) {
    venues.mark(next, 'failed')
    console.warn('This place did not load', error)
    if (heading !== next) return
    heading = null
    venues.select(venue)
    updateStart()
    return
  }
  if (heading !== next) return
  venue = next
  save('venue', next)
  await draw(true)
  await view.visit(venue)
  // The course of the old one leads through other places.
  begin(true)
  render(0)
  frameTitle()
  // Behind the curtain the player may have chosen a third one, which then follows by itself.
  if (heading === next) heading = null
  updateStart()
  await draw(false)
}

/** Readies the rest of the place on the title, and then fetches the others, one after another. */
async function openPlaces(): Promise<void> {
  try {
    await view.settle()
  } finally {
    settled = true
  }
  for (const place of VENUES) {
    if (place === venue) continue
    while (mode === 'playing' && run.elapsed < UNDISTURBED) await new Promise(resolve => setTimeout(resolve, 500))
    try {
      await view.open(place)
      venues.mark(place, 'ready')
    } catch (error) {
      venues.mark(place, 'failed')
      console.warn('This place did not load', error)
    }
  }
}

/** The extra trick: a tap on touch, X on a keyboard, or a right or middle click. */
function trick(): void {
  // While time stands still a second tap would count as one for the next trick, far too early.
  if (mode !== 'playing' || goesOn || heldSince || coach.busy || ultimate.active) return
  const hits = run.streak
  run.tap()
  // Only a tap at the right moment shows that the player has understood it.
  if (run.streak > hits) coach.made('tap')
}

function enter(next: Mode): void {
  versionTaps = 0
  mode = next
  document.body.dataset.mode = mode
  accumulated = 0
}

/** Sets up a new run, behind the title or right away. */
function begin(title: boolean, chill = false): void {
  run = new Run(Math.floor(Math.random() * 4294967296), venue, chill)
  run.course.placeAt = leg => view.placeAt(leg)
  document.body.classList.toggle('chill', chill)
  view.reset(title)
  hud.reset()
  report.stop()
  fresh = []
  slow.reset()
  ultimate.reset()
}

/** Keeps the run at its start until the world is on screen. */
function hold(): void {
  heldSince = performance.now()
  view.arrival.reset()
}

function launch(): void {
  hold()
  previousBestScore = scores.best
  surpassedScore = false
  enter('playing')
  hud.update(run)
}

function start(): void {
  if (mode === 'playing' || mode === 'loading' || mode === 'failed' || play.disabled || (mode === 'over' && performance.now() - stoppedAt < 450)) return
  sounds.unlock()
  if (mode === 'paused') {
    hold()
    enter('playing')
    return
  }
  if (mode === 'over') begin(false)
  launch()
}

/** Rides without an end, a score or a rising pace. */
function startChill(): void {
  if (mode !== 'ready' || chill.disabled) return
  sounds.unlock()
  // The title stands in front of an ordinary run, and this one needs a course of its own.
  begin(true, true)
  launch()
}

/** Gives up the paused run for a new one. */
function restart(): void {
  if (mode !== 'paused') return
  begin(false, run.chill)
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
function halt(next: 'paused' | 'crashed'): void {
  enter(next)
  stoppedAt = performance.now()
  goesOn = heldSince = 0
  swipes.clear()
  hud.count(0)
  hud.hush()
  run.slide(false)
  sounds.roll(0, false, false)
  if (next === 'paused') quiet()
}

/** Silences the place around her and its music. */
function quiet(): void {
  sounds.surround(null, false)
  music.hush()
}

function pause(): void {
  if (mode === 'paused') return start()
  if (mode !== 'playing') return
  halt('paused')
  remember()
  element('#so-far').textContent = `${run.chill ? '' : `${run.score.toLocaleString('en-US')} points, `}${run.distance.toLocaleString('en-US')} m`
  render(0)
}

/** She crashed. The results wait until that has been shown again. */
function finish(crash: Crash): void {
  halt('crashed')
  crashedAt = stoppedAt
  coach.missed(crash)
  remember()
  element('#reason').textContent = hints[crash]
}

/** Shows the crash once more, slowly and from the side. */
function replay(seconds: number): void {
  if (!replaying) {
    replaying = view.rewind()
    if (!replaying) return conclude()
    document.body.classList.add('replay')
    sounds.swish()
  }
  const { hit, over } = view.replay(seconds)
  if (hit) sounds.play('crash', 0)
  if (over) conclude()
}

function skip(): void {
  if (performance.now() - crashedAt > UNSKIPPED) conclude()
}

/** Brings up the results. */
function conclude(): void {
  if (replaying) view.resume()
  replaying = false
  document.body.classList.remove('replay')
  enter('over')
  stoppedAt = performance.now()
  report.show(run, scores, { venue, outfit: career.worn.id }, lastInitials, onInitials)
  updateBest()
  offered = wardrobe.report(fresh)
  wardrobe.refresh()
  // Ready before the player gets to try it on.
  for (const outfit of fresh) view.prepare(outfit).catch(unavailable)
}

/** The initials on the board changed, by a run that just made it or by the player steering a wheel. */
function onInitials(initials: string): void {
  lastInitials = initials
  save('initials', initials)
  save('scores', scores.serialize())
  updateBest()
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
  wardrobe.reveal()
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

/** The wardrobe switches rides; the run, course and scoring stay exactly as they are. */
async function changeRide(ride: Ride): Promise<void> {
  const outfit = wardrobe.shown
  dressing = outfit
  updateStart()
  try {
    await view.wear(outfit, true, ride)
    if (dressing === outfit) sounds.swish()
  } catch (error) {
    unavailable(error)
  }
  if (dressing !== outfit) return
  dressing = null
  sounds.ride = ride
  remember()
  updateStart()
}

function unavailable(error: unknown): void {
  console.warn('This outfit did not load', error)
}

/** Something the player wants her to do, by swipe or by key. */
function move(way: Way): void {
  if (mode !== 'playing' || goesOn || heldSince) return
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
  if (mode === 'crashed' && code !== 'KeyF') {
    event.preventDefault()
    if (event.type === 'keydown' && !event.repeat) skip()
    return
  }
  // These press the button that has the focus. In a run, Space always jumps.
  if ((code === 'Enter' || (code === 'Space' && mode !== 'playing')) && event.target instanceof HTMLButtonElement) return
  const left = code === 'ArrowLeft' || code === 'KeyA'
  const right = code === 'ArrowRight' || code === 'KeyD'
  const down = code === 'ArrowDown' || code === 'KeyS'
  if (!left && !right && !down && !['KeyP', 'Escape', 'Space', 'KeyW', 'ArrowUp', 'Enter', 'KeyR', 'KeyC', 'KeyX', 'KeyF'].includes(code)) return
  event.preventDefault()
  if (event.repeat) return
  if (event.type === 'keyup') {
    // Until here the slide was held.
    if (down) run.slide(false)
  } else if (code === 'KeyP' || code === 'Escape') {
    if (mode === 'wardrobe' || mode === 'board') back()
    else pause()
  } else if (code === 'KeyF') void switchFullScreen()
  else if (code === 'KeyC') switchCamera()
  else if (code === 'KeyR' && mode === 'paused') restart()
  else if (mode === 'wardrobe' && (left || right)) wardrobe.step(left ? -1 : 1)
  else if (mode !== 'playing') {
    if (!left && !right && !down) start()
  } else if (left || right) move(left ? 'left' : 'right')
  else if (down) move('down')
  else if (code === 'KeyX') trick()
  else if (code !== 'Enter' && code !== 'KeyR') move('up')
}

function press(event: PointerEvent): void {
  if (event.button === 1 || event.button === 2) {
    event.preventDefault()
    trick()
    return
  }
  if (event.button !== 0) return
  if (mode === 'wardrobe') turning = { id: event.pointerId, x: event.clientX }
  else if (mode === 'playing') swipes.press(event)
  else if (mode === 'crashed') skip()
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
  if (event.pointerType === 'mouse') move('up')
  else if (run.moment !== null && !coach.busy) trick()
  // A finger that taps where there is no trick to time expects something, so it learns what to do instead.
  else hud.trick('Swipe to move')
}

/** In a chill ride only what she does is named, and nothing is counted. */
function murmur(cue: Cue): void {
  if (cue === 'perfect' || cue === 'good') hud.perfect(view.style.name)
  else if (cue === 'flip') hud.trick(view.trickName.replace('!', ''))
  else if (cue === 'arrive') hud.trick(VENUE_NAMES[view.whereabouts(run).venue])
}

/** Slows the world down for a trick on something golden. */
function marvel(): void {
  if (!awed) return
  ultimate.begin()
  sounds.ultimate(ULTIMATE_HELD)
}

/** A named cue with the points it was worth, multiplied as they were when it happened. Some, like a shield save, carry none of their own. */
function worth(name: string, cue: Cue): string {
  const amount = (POINTS[cue] ?? 0) * run.multiplier
  return amount > 0 ? `${name} +${amount.toLocaleString('en-US')}` : name
}

function step(): void {
  // In slow motion a step gets shorter instead of rarer. What moves with the steps, like the camera in a loop, would stand still and jump otherwise.
  run.step(STEP * rate)
  const stage = comboStage(run.combo), inRow = run.streak > 1 ? ` x${run.streak}` : '!'
  for (const cue of run.events) {
    // A mistake in a chill ride passes without a sound or a flash.
    if (run.chill && cue === 'save') continue
    sounds.play(cue, cue === 'combo' ? stage : cue === 'star' ? run.stars : run.streak)
    if (cue === 'land' && stage) sounds.chime(stage)
    if (cue === 'smash' || cue === 'slam') rate = HIT_RATE
    // A golden trick stops the world anyway.
    if ((cue === 'perfect' || cue === 'good') && !(awed && run.events.includes('ultimate'))) slow.begin(run, cue === 'perfect')
    view.burst(run, cue, clock)
    if (run.chill) {
      if (cue === 'ultimate') marvel()
      else murmur(cue)
      continue
    }
    // Outfits ask for falls into the sea.
    career.record(cue, { fell: run.fell && !view.whereabouts(run).dry })
    if (cue === 'star' || cue === 'shield') hud.collect(view.spot())
    if (cue === 'combo') hud.banner(`${run.combo} combo!`, 'combo', stage)
    else if (cue === 'ultimate') {
      hud.banner(worth('Ultimate!', cue), 'ultimate')
      marvel()
    } else if (cue === 'faster') hud.banner(worth('Speed up!', cue), 'pace')
    else if (cue === 'arrive') hud.banner(worth(VENUE_NAMES[view.whereabouts(run).venue], cue), 'arrive')
    else if (cue === 'perfect') hud.perfect(`Perfect ${view.style.name}${inRow}`)
    else if (cue === 'good') hud.trick(`Good${inRow}`)
    else if (cue === 'flip') hud.trick(worth(view.trickName, cue))
    else if (tricks[cue]) hud.trick(worth(tricks[cue]!, cue))
  }
  run.events.length = 0
  if (run.chill) return
  career.reach(run)
  if (!surpassedScore && run.score > previousBestScore && run.score >= MIN_RECORD_SCORE) {
    surpassedScore = true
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

/** Draws her where she is between two steps. `passed` are the seconds of the player. */
function render(dt: number, passed = dt): void {
  const { x, y } = run
  run.x += run.speed * accumulated * rate
  if (!run.grounded && !run.riding) run.y += run.vy * accumulated * rate
  view.offersTricks = !coach.busy && !ultimate.active
  view.orbit = ultimate.turn
  view.draw(run, clock, dt, mode === 'ready' || mode === 'wardrobe' || (mode === 'board' && boardFrom === 'ready'), passed)
  run.x = x
  run.y = y
}

/** The speed that the world is heading for. */
function wantedRate(): number {
  if (ultimate.active) return ultimate.rate
  if (waited) return LESSON_RATE * Math.exp(-waited / LESSON_FADE)
  return slow.rate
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

/** Draws the world without moving her until the graphics chip keeps up. Returns whether the run still waits. */
function holds(now: number, passed: number): boolean {
  if (!heldSince) return false
  const waitedFor = now - heldSince, resumed = run.elapsed > 0, dt = Math.min(0.075, passed)
  if (!resumed) clock += dt
  render(resumed ? 0 : dt)
  if (waitedFor < WAIT_LIMIT && !(view.arrival.check(now, passed * 1000) && settled)) {
    if (waitedFor > WAIT_SHOWN) hud.ready()
    return true
  }
  heldSince = 0
  hud.count(0)
  if (resumed || waitedFor > WAIT_LONG) goesOn = now + BEATS * BEAT
  return true
}

function tick(now: number): void {
  requestAnimationFrame(tick)
  if (now - last < SHORTEST_FRAME) return
  const passed = (now - last) / 1000
  last = now
  if (mode === 'loading' || mode === 'failed' || mode === 'paused' || (mode === 'playing' && holds(now, passed)) || waits(now)) return
  if (mode !== 'over' && mode !== 'crashed') view.adapt(passed)
  waited = mode === 'playing' && coach.firstTime ? waited + passed : 0
  slow.pass(passed)
  ultimate.pass(passed)
  document.body.classList.toggle('ultimate', ultimate.active && mode === 'playing')
  if (waited > PATIENCE) coach.skip()
  if (mode === 'over' || mode === 'crashed') rate = 0.3 + 0.7 * clamp((now - crashedAt - SLOW_MOTION) / 260)
  else rate += (wantedRate() - rate) * (1 - Math.exp(-22 * passed))
  const dt = Math.min(0.075, passed) * rate
  clock += dt
  if (mode === 'playing') {
    // Slow motion leaves time to steer, so she answers to that far sooner than the world.
    if (!waited && !ultimate.active) run.sidestep((Math.min(0.075, passed) - dt) * SIDESTEP)
    accumulated += Math.min(0.075, passed)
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
  if (mode === 'crashed' && now - crashedAt > REPLAYED) replay(Math.min(0.075, passed))
  else render(dt, Math.min(0.075, passed))
  const { venue: around, tunnel } = view.whereabouts(run)
  sounds.surround(around, tunnel)
  const loudness = sounds.muted || !musical ? 0 : ultimate.active ? MUSIC_HELD : tunnel || mode === 'over' || mode === 'crashed' ? MUSIC_BEHIND : 1
  music.follow(around, loudness, tunnel ? VENUES[(VENUES.indexOf(around) + 1) % VENUES.length] : undefined)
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
versionLabel.textContent = `v${version}`
versionLabel.addEventListener('click', tapVersion)
versionLabel.addEventListener('keydown', event => { if (event.repeat && event.key === 'Enter') event.preventDefault() })
clothingButton.hidden = !unlockedClothing
clothingButton.addEventListener('click', switchClothing)
showClothing()
showAngle()
showStrength()
updateBest()
updateSound()
const wardrobe = new Wardrobe(career, change, changeRide)
watchLoading(share => loading.style.setProperty('--share', String(share)))
const view = await ChaseView.load(canvas, career.worn, venue, career.ride).catch((error: unknown) => {
  const supported = document.createElement('canvas').getContext('webgl2') !== null
  fail(supported ? 'The game did not load. Check your connection' : 'This game needs WebGL 2, which this browser lacks')
  throw error
})
sounds.ride = career.ride
view.film(angle, true)
view.setClothing(clothing)
venues.mark(venue, 'ready')
for (const place of VENUES) if (place !== venue) venues.mark(place, 'loading')
for (const button of document.querySelectorAll('.go')) button.addEventListener('click', start)
chill.addEventListener('click', startChill)
element('#hold').addEventListener('click', pause)
element('#restart').addEventListener('click', restart)
element('#home').addEventListener('click', leave)
element('#outfits').addEventListener('click', () => openWardrobe(null))
element('#back').addEventListener('click', back)
element('#reward').addEventListener('click', () => openWardrobe(offered))
bestChip.addEventListener('click', () => openBoard(mode === 'over' ? 'over' : 'ready'))
lens.addEventListener('click', switchCamera)
slowness.addEventListener('click', switchStrength)
tunes.setAttribute('aria-checked', String(musical))
tunes.addEventListener('click', switchMusic)
marvels.setAttribute('aria-checked', String(awed))
marvels.addEventListener('click', switchUltimates)
// Phones by Apple only give it to videos, and an installed game has the whole screen anyway.
full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches
full.addEventListener('click', switchFullScreen)
document.addEventListener('fullscreenchange', onFullScreen)
audio.addEventListener('click', () => {
  sounds.muted = !sounds.muted
  sounds.unlock()
  save('mute', String(sounds.muted))
  updateSound()
})
canvas.addEventListener('pointerdown', press)
canvas.addEventListener('touchstart', claim, { passive: false })
canvas.addEventListener('webglcontextlost', restore)
canvas.addEventListener('contextmenu', event => event.preventDefault())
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
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return
  if (mode === 'playing') pause()
  else {
    // The score is only saved with the results, and the page may never come back.
    if (mode === 'crashed') conclude()
    quiet()
  }
})
begin(true)
mode = 'ready'
// The first frame compiles every shader. Drawn now, the wait falls behind the loading bar and not on a frozen title.
render(0)
document.body.dataset.mode = mode
// Both also call back once right away. The second one covers the logo and the fonts, which can arrive late.
new ResizeObserver(resize).observe(canvas)
for (const part of [logo, play, caption, shelf, venues.root]) new ResizeObserver(frameTitle).observe(part)
requestAnimationFrame(tick)
void openPlaces()
