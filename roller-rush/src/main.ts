import { version } from '../package.json'
import './style.css'
import { Bests, marksOf } from './bests.ts'
import { Board } from './board.ts'
import { ANGLES, type Angle } from './camera.ts'
import { Career } from './career.ts'
import { Coach } from './coach.ts'
import type { Commentary } from './commentary.ts'
import { calm, handheld } from './device.ts'
import { type Timing, TIMINGS } from './hoop.ts'
import { Hud } from './hud.ts'
import { hasten, unpackWhen, watchLoading } from './library.ts'
import type { Outfit } from './outfits.ts'
import { element } from './page.ts'
import { Report } from './report.ts'
import { VENUES, VENUE_NAMES, type Venue } from './route.ts'
import { clamp } from './course.ts'
import { comboStage, POINTS, Run, TRICK_TIMES, type TrickTime, STEP, type Crash, type Cue } from './run.ts'
import { Scores } from './scores.ts'
import { type Hips, oneSeat } from './seat.ts'
import { Selector } from './selector.ts'
import { SlowMotion, type Strength, STRENGTHS } from './slow-motion.ts'
import { hurry } from './spread.ts'
import { Music } from './music.ts'
import { Sounds } from './sound.ts'
import { RIDES, WORDS, type Ride } from './ride.ts'
import { CLOTHING, type Clothing } from './underlayer.ts'
import { Swipes, type Way } from './swipes.ts'
import { Venues } from './venues.ts'
import { Vibration } from './vibration.ts'
import { ChaseView, STAND_IN } from './view.ts'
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
/** Milliseconds that a run waits for the world to be drawn, until it says so and before it goes ahead regardless. */
const WAIT_SHOWN = 450
const WAIT_LIMIT = 12_000
/** The same since the player asked for it, after which it counts down as well, because they may look elsewhere by then. */
const WAIT_LONG = 6000
/** Seconds at the start of a run in which nothing new is unpacked, because that makes a phone stutter. */
const UNDISTURBED = 8
/** Milliseconds that a player waits at most for an outfit before the run can start without it. */
const HELD_UP = 5000
/** Milliseconds until an outfit that did not come is asked for again. They grow from the first to the last. */
const FIRST_REST = 2000
const LONGEST_REST = 60_000
/** Milliseconds that the other places wait at most for the full pictures of the first one. */
const POLISHED = 8000
/** Milliseconds after a change of screens in which the way back to the shelf stays shut. On the title it lies where Home and Back were, and some people tap twice. */
const SHUT = 500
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
/** Share of her that shows above a panel on an upright screen, and the most that all of her may take, as a share of its height. */
const WAIST_UP = 0.6
const TALLEST = 0.62
/** Share of her room that stays free above her for raised arms and a hop. */
const HEADROOM = 0.36
/** Radians the skater turns per pixel of dragging on the wardrobe screen. */
const TURN_PER_PIXEL = 0.012
const hints: Record<Crash, string> = {
  gap: 'Jump at the arrows, flip for more', rail: 'Hop to the next rail before one ends', board: WORDS.skates.missedWall, barrier: 'Jump or dodge striped barriers',
  gate: 'Slide under the arrows', wall: 'Steer into the open lane', stack: 'Slide through stacks to smash them',
}
const tricks: Partial<Record<Cue, string>> = {
  launch: 'Big air!', shield: 'Shield up!', save: 'Saved!', hop: 'Rail hop!', bounce: 'Bounce!', slam: 'Power slam!', smash: 'Smash!', mega: 'Mega jump!', loop: 'Loop the loop!', helix: 'Helix!', corkscrew: 'Corkscrew!', edge: 'Last second!',
}
/** The same for those that go round twice. */
const doubles: Partial<Record<Cue, string>> = { loop: 'Double loop!', helix: 'Double helix!', corkscrew: 'Double corkscrew!' }

const canvas = element<HTMLCanvasElement>('canvas')
const play = element<HTMLButtonElement>('#play')
const chill = element<HTMLButtonElement>('#chill')
const skate = element<HTMLButtonElement>('#skate')
const logo = element('.logo')
const navigation = element('nav')
const caption = element('#caption')
const shelf = element('#shelf')
const ANGLE_NAMES: Record<Angle, string> = { wide: 'Far', close: 'Near', low: 'Low' }
const STRENGTH_NAMES: Record<Strength, string> = { off: 'Off', original: 'Original', strong: 'Strong', extreme: 'Extreme' }
const TIMING_NAMES: Record<Timing, string> = { original: 'Original', hoop: 'Hoop' }
const TRICK_TIME_NAMES: Record<TrickTime, string> = { top: 'Classic', early: 'Early' }
const HIPS_NAMES: Record<Hips, string> = { classic: 'Classic', new: 'New' }
const clothingRow = element('#clothing')
const lens = new Selector(element('#lens'), ANGLE_NAMES, chooseCamera)
const slowness = new Selector(element('#slowness'), STRENGTH_NAMES, chooseStrength)
const timing = new Selector(element('#timing'), TIMING_NAMES, chooseTiming)
const trickTime = new Selector(element('#trick-time'), TRICK_TIME_NAMES, chooseTrickTime)
const hips = new Selector(element('#hips'), HIPS_NAMES, chooseHips)
const cut = new Selector(clothingRow, CLOTHING, chooseClothing)
const wrap = element('#wrap')
const tunes = element('#tunes')
const buzz = element('#buzz')
const marvels = element('#marvels')
const afloat = element('#afloat')
const audio = element('#audio')
const full = element<HTMLButtonElement>('#full')
const failure = element('#failure')
const bestChip = element<HTMLButtonElement>('#best')
const cover = element('#cover')
const versionLabel = element('#version')
const results = element('#over')
const panel = element('#over .slab')
const headline = element('#headline')
const panelOfBoard = element('#board .slab')

let mode: Mode = 'loading'
let enteredAt = 0
/** What was pressed while the game still loaded. It happens as soon as it can. */
let eager = null as (() => void) | null
let run!: Run
let clock = 0
let last = 0
let accumulated = 0
/** Speed of the world, 1 except in slow motion. */
let rate = 1
/** Seconds that a lesson has been waiting for an answer. */
let waited = 0
/** Slow motion for well-timed tricks, and for those on something golden. */
const slow = new SlowMotion()
slow.strength = STRENGTHS.find(name => name === recall('slow-motion')) ?? slow.strength
const ultimate = new Ultimate()
let stoppedAt = 0
/** When she crashed, and whether that is being replayed. */
let crashedAt = 0
let replaying = false
/** When the count before a paused run is over. */
let goesOn = 0
/** When a run began to wait for the world to be drawn, and when the player asked for it, which may have been earlier, or 0. */
let heldSince = 0
let askedAt = 0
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
/** She cheers a new best, for which the results leave her more room at first. */
let cheering = false
/** Outfits unlocked in the current run. */
let fresh: Outfit[] = []
/** The outfit she is waiting for. */
let dressing: Outfit | null = null
/** The chosen outfit while its files are still on their way. She has on something else until then. */
let awaited: Outfit | null = null
/** Every search for such an outfit has a number, and only the last one counts. */
let search = 0
/** What waits for the game to come to a certain point. */
const moments: { come: () => boolean; go: () => void }[] = []

const career = new Career(recall('career'), Number(recall('best')))
// For a scripted test run: an address that asks for a ride overrides what was saved.
const urlRide = new URLSearchParams(location.search).get('ride')
const asked = RIDES.find(ride => ride === urlRide)
if (asked) career.useRide(asked)
/** The place where runs begin. */
let venue: Venue = VENUES.find(name => name === recall('venue')) ?? VENUES[0]
unpackWhen(() => until(isUnhurried))
// Its files take longest, so nothing else keeps them waiting.
hasten()
const arriving = ChaseView.load(canvas, career.worn, venue, career.ride)
const sounds = new Sounds()
const music = new Music(sounds.context, (place, title, position) => venues.playing(place, title, position))
const coach = new Coach(recall('coach'))
const hud = new Hud(coach)
const scores = new Scores(recall('scores'))
const board = new Board(scores)
/** The highest that each number under the results has been. Three of them were counted for the outfits before. */
const bests = new Bests(recall('bests'), { distance: career.totals.best, combo: career.totals.combo, streak: career.totals.streak })
const report = new Report({
  ticked: share => sounds.tick(share),
  passed: () => {
    sounds.fanfare()
    view.react('proud')
  },
  raised: () => {
    cheering = false
    frameTitle()
  },
  revealed: beaten => beaten ? sounds.ding() : sounds.tick(1),
})
const swipes = new Swipes(swipe)
sounds.muted = recall('mute') === 'true'
/** Whether there is music. Muting silences it along with everything else. */
let musical = recall('music') !== 'off'
/** Whether time stops for a trick on something golden. The points are the same without. */
let awed = recall('ultimates') !== 'off'
/** Whether names of tricks and news float in the world, instead of lying flat on the screen. */
let floating = recall('floating') !== 'off'
// Before she is loaded, so that she comes with the right ones.
oneSeat.value = recall('hips') === 'new'
/** Browsers on computers offer it as well, but have nothing that could vibrate. iPhones do not offer it. */
const vibration = handheld && 'vibrate' in navigator ? new Vibration(recall('vibration') !== 'off') : null
let angle: Angle = ANGLES.find(name => name === recall('camera')) ?? 'wide'
/** The initials she had last time, kept as the default. */
let lastInitials = recall('initials') ?? 'YOU'
/** Only a recognised saved choice unlocks the control. */
const savedClothing = recall('clothing')
const unlockedClothing = savedClothing !== null && Object.hasOwn(CLOTHING, savedClothing)
let clothing: Clothing = unlockedClothing ? savedClothing as Clothing : 'shorts'
let wrapOn = recall('wrap') !== 'off'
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
  venues.music(!!sounds.context && musical && !sounds.muted)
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
  updateSound()
}

/** There is no vibration where the row is hidden. */
function switchVibration(): void {
  if (!vibration) return
  vibration.on = !vibration.on
  save('vibration', vibration.on ? 'on' : 'off')
  buzz.setAttribute('aria-checked', String(vibration.on))
}

function switchUltimates(): void {
  awed = !awed
  save('ultimates', awed ? 'on' : 'off')
  marvels.setAttribute('aria-checked', String(awed))
  if (!awed) ultimate.reset()
}

function switchFloating(): void {
  floating = !floating
  save('floating', floating ? 'on' : 'off')
  afloat.setAttribute('aria-checked', String(floating))
  if (floating) view.words.prepare()
  view.words.reset()
  render(0)
}

/** Whatever says what just happened. */
function commentary(): Commentary {
  return floating ? view.words : hud
}

function tapVersion(): void {
  if (!clothingRow.hidden || ++versionTaps !== 7) return
  clothingRow.hidden = false
  save('clothing', 'shorts')
  tell('Clothing unlocked! Pause a run to change it.')
  setTimeout(tell, 4500)
}

/** The line at the bottom of the title. Without other news it says whether her outfit is missing, but not which one: some names need a second row, and that would cover the buttons. */
function tell(news?: string): void {
  element('#clothing-note').textContent = news ?? (awaited ? 'Your outfit is still on its way' : '')
}

function chooseClothing(choice: Clothing): void {
  clothing = choice
  save('clothing', clothing)
  cut.show(clothing)
  view.setClothing(clothing, wrapOn)
  if (mode === 'paused') render(0)
}

function applyWrap(): void {
  wrap.setAttribute('aria-checked', String(wrapOn))
  wrap.querySelector('b')!.textContent = wrapOn ? 'On' : 'Off'
  view.setClothing(clothing, wrapOn)
}

function updateStart(): void {
  const locked = mode === 'wardrobe' && wardrobe.locked
  chill.disabled = dressing !== null || heading !== null
  play.classList.toggle('eager', eager === start)
  chill.classList.toggle('eager', eager === startChill)
  for (const button of [play, skate]) {
    button.disabled = locked || dressing !== null || heading !== null
    button.querySelector('use')!.setAttribute('href', locked ? '#lock' : '#go')
    button.querySelector('span')!.textContent = locked ? 'Locked' : dressing ? 'Changing' : heading ? 'Loading' : eager === start ? 'Get ready' : 'Start run'
  }
}

function chooseCamera(choice: Angle): void {
  if (mode !== 'playing' && mode !== 'paused') return
  angle = choice
  save('camera', angle)
  view.film(angle, mode !== 'playing')
  lens.show(angle)
  sounds.unlock()
  sounds.swish()
  if (mode === 'paused') render(0)
  else hud.trick(`${ANGLE_NAMES[angle]} camera`)
}

function chooseStrength(choice: Strength): void {
  slow.strength = choice
  save('slow-motion', choice)
  slowness.show(choice)
  sounds.unlock()
  sounds.swish()
}

function chooseTiming(choice: Timing): void {
  view.timing = choice
  save('timing', choice)
  timing.show(choice)
  sounds.unlock()
  sounds.swish()
}

/** Counts from the next jump on, also in a run that is paused. */
function chooseTrickTime(choice: TrickTime): void {
  run.trickTime = choice
  save('trick-time', choice)
  trickTime.show(choice)
  sounds.unlock()
  sounds.swish()
}

function chooseHips(choice: Hips): void {
  oneSeat.value = choice === 'new'
  save('hips', choice)
  hips.show(choice)
  sounds.unlock()
  sounds.swish()
  if (mode === 'paused') render(0)
}

/** When air tricks are due, as the player likes it. */
function wantedTrickTime(): TrickTime {
  return TRICK_TIMES.find(name => name === recall('trick-time')) ?? 'early'
}

function resize(): void {
  view.resize()
  frameTitle()
  render(0)
}

/** Whether she stands at the start and faces the player, beside or behind a menu. */
function onStage(): boolean {
  return mode === 'ready' || mode === 'wardrobe' || mode === 'over' || mode === 'board'
}

/** Whether nobody minds if the picture stops for a moment. */
function isUnhurried(): boolean {
  return mode !== 'playing' && mode !== 'crashed'
}

/** Resolves as soon as the game has come to a certain point, which `enter` watches. */
function until(come: () => boolean): Promise<void> {
  return come() ? Promise.resolve() : new Promise(go => moments.push({ come, go }))
}

/** Height at which a part of the page belongs, wherever an animation has it right now. */
function topOf(part: HTMLElement): number {
  return part.offsetTop + (part.offsetParent instanceof HTMLElement ? topOf(part.offsetParent) : 0)
}

/** Fit the skater between the stacked controls, or below the outfit button on a wide title screen. */
function frameTitle(): void {
  if (!onStage()) return
  const { clientWidth: width, clientHeight: height } = canvas
  // A page in the background may have no size for a while.
  if (!height) return
  const below = (part: HTMLElement): number => (topOf(part) + part.offsetHeight) / height
  if (width > height) {
    // Leave room above tall hats on the title and below the skates for the wardrobe controls.
    const top = below(navigation) + 0.035
    if (mode === 'wardrobe') view.frameTitle({ top: 0.1, bottom: 0.87 })
    else if (mode === 'over') view.frameTitle({ top: cheering ? top + (0.94 - top) * HEADROOM : top, bottom: 0.94, middle: (1 + panel.offsetWidth / width) / 2 })
    else view.frameTitle({ top, bottom: 0.92 })
    return
  }
  if (mode === 'over' || mode === 'board') {
    // Most of an upright screen belongs to the panel, so she stands behind it.
    const top = below(navigation) + 0.02
    if (mode === 'over' && cheering) {
      const bottom = 1 - (parseFloat(results.style.getPropertyValue('--low')) - headline.offsetTop) / height - 0.07
      view.frameTitle({ top: top + (bottom - top) * HEADROOM, bottom })
      return
    }
    const free = topOf(mode === 'over' ? headline : panelOfBoard) / height - top
    view.frameTitle({ top, bottom: top + Math.max(free, Math.min(free / WAIST_UP, TALLEST)) })
    return
  }
  if (mode === 'wardrobe') view.frameTitle({ top: below(caption) + 0.015, bottom: topOf(shelf) / height - 0.045 })
  // The part of the score that can be pressed is taller than what one sees of it, which is distance enough.
  else view.frameTitle({ top: bestChip.hidden ? below(logo) + 0.015 : below(bestChip), bottom: topOf(venues.root) / height - 0.02 })
}

/** Opens the leaderboard, from the title or from the results. */
function openBoard(from: 'ready' | 'over'): void {
  if (mode !== 'ready' && mode !== 'over') return
  sounds.unlock()
  boardFrom = from
  enter('board')
  board.refresh()
  frameTitle()
}

function closeBoard(): void {
  if (mode !== 'board') return
  enter(boardFrom)
  frameTitle()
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
  if (mode !== 'ready' || next === heading) return
  if (!heading && next === venue) {
    if (!musical || sounds.muted) return
    sounds.unlock()
    music.skip()
    return
  }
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
  if (floating) view.words.prepare()
  try {
    await view.settle()
  } finally {
    settled = true
  }
  // The places do not wait for the pictures of an outfit if those take long.
  await Promise.race([polish(), breather(POLISHED)])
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

/** Swaps light pictures for full ones. What does not come now is asked for again at the next title. */
function polish(): Promise<void> {
  return view.refine().catch((error: unknown) => console.warn('Some pictures stay light', error))
}

/** Waits, but not longer than until the device is online again. */
function breather(length: number): Promise<void> {
  return new Promise(resolve => {
    const goOn = (): void => {
      clearTimeout(limit)
      window.removeEventListener('online', goOn)
      resolve()
    }
    const limit = window.setTimeout(goOn, length)
    window.addEventListener('online', goOn)
  })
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
  // The score would go on counting into whatever comes next. The leaderboard only lies on top of it.
  if (mode === 'over' && next !== 'board') report.stop()
  mode = next
  enteredAt = performance.now()
  document.body.dataset.mode = mode
  accumulated = 0
  for (const moment of moments.splice(0)) {
    if (moment.come()) moment.go()
    else moments.push(moment)
  }
}

/** Sets up a new run, behind the title or right away. */
function begin(title: boolean, chill = false): void {
  run = new Run(Math.floor(Math.random() * 4294967296), venue, chill)
  run.trickTime = wantedTrickTime()
  run.course.placeAt = leg => view.placeAt(leg)
  document.body.classList.toggle('chill', chill)
  view.reset(title)
  hud.reset()
  fresh = []
  slow.reset()
  ultimate.reset()
  vibration?.reset()
}

/** Keeps the run at its start until the world is on screen. */
function hold(): void {
  heldSince = performance.now()
  askedAt ||= heldSince
  hurry(!settled)
}

function letGo(): void {
  heldSince = askedAt = 0
  hurry(false)
}

function launch(): void {
  // A retry gets a different song. Starting from the title keeps the player's selection.
  if (mode === 'over' || mode === 'paused') music.skip()
  // Behind the title the same world has usually been on screen for a while.
  if (!settled || !view.arrival.here) hold()
  previousBestScore = scores.best
  surpassedScore = false
  enter('playing')
  hud.update(run)
}

/** Keeps in mind what was pressed if the game is still loading. */
function postpone(wish: () => void): boolean {
  if (mode !== 'loading') return false
  eager = wish
  askedAt = performance.now()
  // Only a tap can turn the sound on, and the start that comes from this one is none.
  sounds.unlock()
  updateStart()
  return true
}

function start(): void {
  if (postpone(start) || mode === 'playing' || mode === 'failed' || play.disabled || (mode === 'over' && performance.now() - stoppedAt < 450)) return
  sounds.unlock()
  if (mode === 'paused') {
    hold()
    enter('playing')
    return
  }
  launch()
}

/** Rides without an end, a score or a rising pace. */
function startChill(): void {
  if (postpone(startChill) || mode !== 'ready' || chill.disabled) return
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
  if (mode === 'paused') begin(true)
  enter('ready')
  updateStart()
  frameTitle()
}

/** Stops the run and everything that belongs to it. */
function halt(next: 'paused' | 'crashed'): void {
  enter(next)
  stoppedAt = performance.now()
  goesOn = 0
  letGo()
  // Whatever comes next begins with a world that may have to be drawn anew.
  view.arrival.reset()
  swipes.clear()
  hud.count(0)
  hud.hush()
  run.slide(false)
  sounds.roll(0, false, false)
  if (next === 'paused') quiet()
}

/** Silences the place around her and its music, and keeps the phone still. */
function quiet(): void {
  sounds.surround(null, false)
  music.hush()
  vibration?.stop()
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
  element('#reason').textContent = crash === 'board' ? WORDS[view.ride].missedWall : hints[crash]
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
  const ended = run, looks = fresh, marks = marksOf(ended), record = ended.score > scores.best
  replaying = false
  document.body.classList.remove('replay')
  // She is back at the start, where she shows what she makes of it and the next run goes on from without a cut.
  begin(true)
  cheering = record && !calm
  void draw(false)
  enter('over')
  stoppedAt = performance.now()
  report.show(ended, marks, bests.beat(marks), scores, { venue, outfit: view.outfit.id }, lastInitials, onInitials)
  save('bests', bests.serialize())
  updateBest()
  wardrobe.report(looks)
  wardrobe.refresh()
  frameTitle()
  if (!record) view.react('sore')
  // Ready before the player gets to try it on.
  const newest = looks.at(-1)
  if (newest) view.prepare(newest).catch(unavailable)
  void polish()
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

/** She changes as soon as the outfit has arrived. The run waits for that, but not for long. */
async function change(outfit: Outfit): Promise<void> {
  dressing = outfit
  // One that is only tried on does not replace the choice she is waiting for.
  if (career.owns(outfit)) expect(null)
  updateStart()
  let here = true
  try {
    const coming = view.prepare(outfit)
    // A locked one holds nothing up, as no run can start in it.
    if (career.owns(outfit)) here = await soon(coming)
    else await coming
    // The player has picked something else since.
    if (dressing !== outfit) return
    if (here) {
      await view.wear(outfit, true)
      if (dressing !== outfit) return
      sounds.swish()
    }
    wardrobe.settle(outfit)
  } catch (error) {
    unavailable(error)
    if (dressing !== outfit) return
    wardrobe.failed(outfit)
  }
  changed()
}

/** Whatever became of a change: if she does not have on what was chosen, that comes later. */
function changed(): void {
  const { shown } = wardrobe
  dressing = null
  if (!view.wears(shown)) void seek(shown)
  else if (shown === awaited) expect(null)
  remember()
  updateStart()
}

/** Whether something is here within the time that a player can be kept waiting. */
function soon(arriving: Promise<unknown>): Promise<boolean> {
  return Promise.race([arriving.then(() => true), breather(HELD_UP).then(() => false)])
}

/** From now on this is the outfit that she waits for, or none. */
function expect(outfit: Outfit | null): void {
  search++
  if (outfit === awaited) return
  awaited = wardrobe.awaited = outfit
  wardrobe.refresh()
  tell()
}

/** Asks for a chosen outfit until it is here, and puts it on her as soon as she is at the start. Until then she keeps what she has on. */
async function seek(outfit: Outfit): Promise<void> {
  expect(outfit)
  const own = search
  for (let rest = FIRST_REST; own === search; rest = Math.min(2 * rest, LONGEST_REST)) {
    try {
      await view.prepare(outfit, career.ride)
      await until(onStage)
      // Another one is being tried on. Leaving the wardrobe brings her back to this one, which is here by then.
      const wanted = wardrobe.shown === outfit
      if (own === search && wanted) await view.wear(outfit, true, career.ride)
      if (own !== search) return
      expect(null)
      if (wanted) sounds.swish()
      // Its pictures are light ones if the game was still starting when they were asked for.
      void polish()
    } catch (error) {
      unavailable(error)
      await breather(rest)
    }
  }
}

/** Everything outside of the picture that is not the same on each ride. */
function tellRide(ride: Ride): void {
  sounds.ride = ride
  coach.words = WORDS[ride]
}

/** The wardrobe switches rides; the run, course and scoring stay exactly as they are. */
async function changeRide(ride: Ride): Promise<void> {
  const outfit = wardrobe.shown
  dressing = outfit
  updateStart()
  const here = await soon(view.prepare(outfit, ride)).catch(unavailable)
  if (dressing !== outfit) return
  try {
    // The ride has to change right away, so in the meantime she takes what is always here.
    await view.wear(here ? outfit : STAND_IN, true, ride)
    if (dressing === outfit) sounds.swish()
  } catch (error) {
    unavailable(error)
  }
  if (dressing !== outfit) return
  tellRide(ride)
  if (!here && !career.owns(outfit)) wardrobe.failed(outfit)
  changed()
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
  if ((code === 'Enter' || (code === 'Space' && mode !== 'playing')) && isPressable(event.target)) return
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
  else if (code === 'KeyC') chooseCamera(ANGLES[(ANGLES.indexOf(angle) + 1) % ANGLES.length])
  else if (code === 'KeyR' && mode === 'paused') restart()
  else if (mode === 'wardrobe' && (left || right)) wardrobe.step(left ? -1 : 1)
  else if (mode !== 'playing') {
    if (!left && !right && !down) start()
  } else if (left || right) move(left ? 'left' : 'right')
  else if (down) move('down')
  else if (code === 'KeyX') trick()
  else if (code !== 'Enter' && code !== 'KeyR') move('up')
}

function isPressable(target: EventTarget | null): target is HTMLElement {
  return target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement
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
  // The tap that started the run may have come before there was any sound to turn on.
  sounds.unlock()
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
  if (cue === 'perfect' || cue === 'good') commentary().perform(view.style.name)
  else if (cue === 'flip') commentary().trick(view.trickName.replace('!', ''))
  else if (cue === 'arrive') commentary().trick(VENUE_NAMES[view.whereabouts(run).venue])
}

/** Slows the world down for a trick on something golden. */
function marvel(): void {
  if (!awed) return
  ultimate.begin()
  sounds.ultimate(ULTIMATE_HELD)
}

/** The points that a cue was worth, multiplied as they were when it happened. Some, like a shield save, carry none of their own. */
function worth(cue: Cue): string {
  const amount = (POINTS[cue] ?? 0) * run.multiplier
  return amount > 0 ? `+${amount.toLocaleString('en-US')}` : ''
}

function step(): void {
  // In slow motion a step gets shorter instead of rarer. What moves with the steps, like the camera in a loop, would stand still and jump otherwise.
  run.step(STEP * rate)
  const stage = comboStage(run.combo), says = commentary()
  vibration?.feel(run, awed)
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
    if (cue === 'combo') says.banner(`${run.combo} combo!`, 'combo', '', stage)
    else if (cue === 'ultimate') {
      says.banner('Ultimate!', 'ultimate', worth(cue))
      marvel()
    } else if (cue === 'faster') says.banner('Speed up!', 'pace', worth(cue))
    else if (cue === 'arrive') says.banner(VENUE_NAMES[view.whereabouts(run).venue], 'arrive', worth(cue))
    else if (cue === 'perfect' || cue === 'good') says.timed(view.style.name, cue, run.streak, view.linked)
    else if (cue === 'flip') says.trick(view.trickName, worth(cue))
    else if (cue === 'grind' || cue === 'ride') says.trick(WORDS[view.ride][cue], worth(cue))
    else if (tricks[cue]) says.trick((run.loop?.turns === 2 && doubles[cue]) || tricks[cue]!, worth(cue))
  }
  run.events.length = 0
  if (run.chill) return
  career.reach(run)
  if (!surpassedScore && previousBestScore > 0 && run.score > previousBestScore && run.score >= MIN_RECORD_SCORE) {
    surpassedScore = true
    says.banner('New best!', 'best')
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
  view.draw(run, clock, dt, onStage(), passed)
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
  const waitedFor = now - heldSince, long = now - askedAt > WAIT_LONG, resumed = run.elapsed > 0, dt = Math.min(0.075, passed)
  if (!resumed) clock += dt
  render(resumed ? 0 : dt)
  view.arrival.check(now, passed * 1000)
  if (waitedFor < WAIT_LIMIT && !(settled && view.arrival.here)) {
    if (waitedFor > WAIT_SHOWN) hud.ready()
    return true
  }
  letGo()
  hud.count(0)
  if (resumed || long) goesOn = now + BEATS * BEAT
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
  if (mode === 'crashed') rate = 0.3 + 0.7 * clamp((now - crashedAt - SLOW_MOTION) / 260)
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
      sounds.roll(run.grounded && view.glides(run) ? run.speed * rate : 0, run.grinding, run.sliding)
      if (view.footfall) sounds.step(run.grinding && !run.loop ? 'rail' : run.riding || view.footfall === 'hands' ? 'wall' : view.whereabouts(run).venue)
      hud.update(run)
      view.words.advised = hud.advising
      view.words.belowMeter = hud.belowMeter
      document.body.classList.toggle('lesson', coach.firstTime)
    }
  }
  if (mode === 'crashed' && now - crashedAt > REPLAYED) replay(Math.min(0.075, passed))
  else render(dt, Math.min(0.075, passed))
  if (mode !== 'playing') view.arrival.check(now, passed * 1000)
  const { venue: around, tunnel } = view.whereabouts(run)
  sounds.surround(around, tunnel)
  const loudness = !sounds.audible || !musical ? 0 : ultimate.active ? MUSIC_HELD : tunnel || mode === 'over' || mode === 'crashed' ? MUSIC_BEHIND : 1
  music.follow(around, loudness, tunnel ? VENUES[(VENUES.indexOf(around) + 1) % VENUES.length] : undefined)
}

function fail(reason: string): void {
  enter('failed')
  failure.textContent = reason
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
clothingRow.hidden = !unlockedClothing
cut.show(clothing)
lens.show(angle)
slowness.show(slow.strength)
updateBest()
updateSound()
watchLoading(share => play.style.setProperty('--share', String(share)))
for (const button of document.querySelectorAll('.go')) button.addEventListener('click', start)
chill.addEventListener('click', startChill)
// Until here the page itself has watched them.
element('#starts').onclick = null
if (play.classList.contains('eager')) start()
if (chill.classList.contains('eager')) startChill()
window.addEventListener('click', event => {
  if (event.target instanceof Element && event.target.closest('button')) sounds.tap()
  // After a click or a tap, the keys belong to the game again. A button that was pressed with a key keeps the focus.
  if (event.detail && isPressable(document.activeElement)) document.activeElement.blur()
})
const view = await arriving.catch((error: unknown) => {
  const supported = document.createElement('canvas').getContext('webgl2') !== null
  fail(supported ? 'The game did not load. Check your connection' : 'This game needs WebGL 2, which this browser lacks')
  throw error
})
// Its pictures would take their share of the line from what the start needs.
const wardrobe = new Wardrobe(career, change, changeRide, openWardrobe, () => {
  remember()
  sounds.fanfare()
})
if (!view.wears(career.worn)) void seek(career.worn)
tellRide(career.ride)
view.film(angle, true)
applyWrap()
wrap.addEventListener('click', () => {
  wrapOn = !wrapOn
  save('wrap', wrapOn ? 'on' : 'off')
  applyWrap()
})
view.timing = TIMINGS.find(name => name === recall('timing')) ?? view.timing
timing.show(view.timing)
trickTime.show(wantedTrickTime())
hips.show(oneSeat.value ? 'new' : 'classic')
begin(true)
await view.compile(run)
venues.mark(venue, 'ready')
for (const place of VENUES) if (place !== venue) venues.mark(place, 'loading')
element('#hold').addEventListener('click', pause)
element('#restart').addEventListener('click', restart)
element('#home').addEventListener('click', leave)
element('#games').addEventListener('click', event => { if (performance.now() - enteredAt < SHUT) event.preventDefault() })
element('#outfits').addEventListener('click', () => openWardrobe(null))
element('#back').addEventListener('click', back)
bestChip.addEventListener('click', () => openBoard(mode === 'over' ? 'over' : 'ready'))
tunes.setAttribute('aria-checked', String(musical))
tunes.addEventListener('click', switchMusic)
buzz.hidden = !vibration
buzz.setAttribute('aria-checked', String(!!vibration?.on))
buzz.addEventListener('click', switchVibration)
marvels.setAttribute('aria-checked', String(awed))
marvels.addEventListener('click', switchUltimates)
afloat.setAttribute('aria-checked', String(floating))
afloat.addEventListener('click', switchFloating)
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
mode = 'ready'
// The first picture takes longest. Drawn now, the wait still belongs to the loading, and the title never freezes.
render(0)
document.body.dataset.mode = mode
// Both also call back once right away. The second one covers the logo and the fonts, which can arrive late.
new ResizeObserver(resize).observe(canvas)
for (const part of [navigation, bestChip, logo, play, caption, shelf, venues.root]) new ResizeObserver(frameTitle).observe(part)
requestAnimationFrame(tick)
void openPlaces()
if (eager) {
  const wish = eager
  eager = null
  updateStart()
  wish()
}
