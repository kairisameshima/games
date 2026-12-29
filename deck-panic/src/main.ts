import './style.css'
import { Sound } from './audio'
import { Demo } from './demo'
import { digits, element, Hud, write } from './hud'
import { openBoard, resetRun } from './leaderboard'
import { chapters, route, type Kind } from './route'
import { grade, grades, Shift, type Enemy, type Review, type ShiftEvent } from './shift'
import { stages } from './stages'
import { Story } from './story'
import { World } from './world'

const bestKey = 'deck-panic-best'
const reviewSeconds = 3.4
const meetSeconds = {boss:2.1,other:1.9}
const metKey = 'deck-panic-met'
const chapterKey = 'deck-panic-chapter'
const idleSeconds = 14
const longestFrame = .05
/** Seconds an area's name stays up once the camera is in it. */
const bannerSeconds = 2.6

const introductions: Record<Exclude<Kind,'boss'>,readonly [name: string,advice: string]> = {
  associate:['The Associate','Wants it by end of day. One slide will do.'],
  consultant:['The Consultant','Never stands still. Bills by the hour.'],
  vp:['The VP','Hides behind a binder. Only a pitch deck gets through.'],
  md:['The MD','Throws three at a time. Hit the raised hand.'],
  intern:['The Intern','Unpaid. Do not shoot.'],
}

const title = element('title')
const game = element('game')
const overlay = element('overlay')
const banner = element('banner')
const hint = element('hint')
const hazard = element('hazard')
const reviewCard = element('review')
const touch = matchMedia('(pointer: coarse)')

const sound = new Sound()
const story = new Story()
const pointer = {x:innerWidth/2,y:innerHeight/2}
const calls = new Set<string>()
/** What the player has already shown they can do, so hints stop repeating it. */
const learned = new Set<'fire' | 'duck' | 'reject' | 'reply'>()

let best = Number(localStorage.getItem(bestKey))
let world: World | undefined
let hud: Hud | undefined
let shift = new Shift(hear)
let frameId = 0
let lastFrame = 0
let coverPointer: number | undefined
let reviewLeft = 0
/** Who still needs introducing, and how long the current introduction has left. */
let stranger: Enemy | undefined
let meetLeft = 0
const met = new Set<string>(JSON.parse(localStorage.getItem(metKey) ?? '[]'))
let nextCall = 0
let pendingCall = ''
let enteredAt = 0
let demo: Demo | undefined
let idleTimer = 0
/** Furthest chapter reached, and the one the next shift starts from. */
let reached = Math.max(1,Number(localStorage.getItem(chapterKey)))
let chosen = 1

function hear(event: ShiftEvent): void {
  if (!world || !hud) return
  if (event.type==='travel') world.enter(shift.beat,event.onward)
  world.hear(event,shift)
  // One shot lands where it was aimed; set pieces and mass emails hit everyone where they stand.
  const struck = 'enemy' in event && (shift.special || event.type==='out') ? world.locate(event.enemy) : undefined
  const {x,y} = struck ?? pointer
  const ui = hud
  // Words and impact sounds land with the page, not with the click.
  const wait = event.type==='shot' || !('zone' in event || event.type==='blocked' || event.type==='rejected') ? 0 : world.travelTime
  if (wait) window.setTimeout(()=>{
    ui.hear(event,x,y)
    sound.hear(event,x)
  },wait*1000)
  else {
    ui.hear(event,x,y)
    sound.hear(event,x)
  }
  switch (event.type) {
    case 'travel': travel(event.onward); break
    case 'clear': world.load(); break
    case 'enter':
      if (event.enemy.kind==='boss') sound.score(shift.beat.id,true)
      if (event.enemy.kind==='boss' || !met.has(event.enemy.kind)) stranger ??= event.enemy
      break
    case 'out': learned.add('fire'); break
    case 'rejected': learned.add('reject'); break
    case 'dodged': learned.add('duck'); react('dodge'); break
    case 'special': learned.add('reply'); break
    case 'miss': react('miss'); break
    case 'loaded': react('reload'); break
    case 'hurt': react('damage'); break
    case 'review': showReview(event.review,event.bonus); break
    case 'won': finish(true); break
    case 'lost': finish(false); break
  }
  if (shift.combo>=8) react('accurate')
}

function travel(onward: boolean): void {
  const {beat} = shift
  if (beat.chapter>reached) {
    reached = beat.chapter
    localStorage.setItem(chapterKey,String(reached))
  }
  write(element('location'),`${beat.chapter} / 5   ${beat.name}`)
  banner.innerHTML = `<small>${beat.note ?? `${chapters[beat.chapter-1]} · Project Atlas`}</small>${beat.name}`
  banner.classList.toggle('onward',onward)
  enteredAt = shift.time
  hazard.textContent = beat.hazard ? `▼ ${beat.hazard} · Duck! ▼` : ''
  pendingCall = beat.id==='chase' ? 'chase' : beat.id==='bullpen' ? 'office' : beat.scene && beat.chapter>=3 ? beat.scene : ''
  nextCall = shift.time+(beat.id==='chase' ? 7 : 4)
  sound.score(beat.id)
  if (beat.scene) cutscene(beat.scene,()=>undefined)
}

/** Plays in the current set; the rules wait until it is over. */
function cutscene(scene: string,after: () => void): void {
  release()
  sound.duck(true)
  story.scene(scene,()=>{
    sound.duck(false)
    world?.resume()
    after()
  })
  beginFrames()
}

/** Freezes the fight to introduce someone new. Bosses always get one. */
function meet(enemy: Enemy): void {
  const {boss} = shift.beat
  const [name,advice] = enemy.kind==='boss' ? [boss!.name,boss!.title] : introductions[enemy.kind]
  stranger = undefined
  met.add(enemy.kind)
  localStorage.setItem(metKey,JSON.stringify([...met]))
  meetLeft = enemy.kind==='boss' ? meetSeconds.boss : meetSeconds.other
  world!.spotlight(enemy)
  sound.sting(enemy.kind==='boss')
  const card = element('meet')
  card.innerHTML = `<h3>${name}</h3><p>${advice}</p>`
  card.dataset.kind = enemy.kind
  card.hidden = false
}

function dismiss(): void {
  meetLeft = 0
  world?.spotlight()
  element('meet').hidden = true
}

function react(id: string): void {
  if (shift.time<nextCall || pendingCall || calls.has(id)) return
  calls.add(id)
  story.call(id)
  nextCall = shift.time+14
}

function finish(won: boolean): void {
  if (shift.score>best) {
    best = shift.score
    localStorage.setItem(bestKey,String(best))
  }
  story.reset()
  sound.score(won ? 'ending' : undefined)
  if (won) cutscene('ending',showScreen)
  else showScreen()
}

function showReview(review: Review,bonus: number): void {
  const level = grade(review)
  const accuracy = review.shots ? Math.round(review.hits/review.shots*100) : 100
  const minutes = Math.floor(review.seconds/60), seconds = Math.floor(review.seconds%60)
  reviewCard.innerHTML = `<small>Performance review · ${chapters[shift.beat.chapter-1]}</small>
    <h3>${grades[level]}</h3>
    <dl><dt>Accuracy</dt><dd>${accuracy}%</dd><dt>Headlines</dt><dd>${review.headlines}</dd><dt>Rejected</dt><dd>${review.rejected}</dd>
    <dt>Escalations</dt><dd>${review.hurt}</dd><dt>Best streak</dt><dd>${review.best}</dd><dt>Billable time</dt><dd>${minutes}:${String(seconds).padStart(2,'0')}</dd></dl>
    <b>Bonus ${bonus ? `+${bonus}` : 'deferred'}</b>`
  reviewCard.dataset.grade = String(level)
  reviewCard.hidden = false
  reviewLeft = reviewSeconds
}

/** Appears once there is somewhere further on to start from. */
function chapterPicker(): void {
  const picker = element('chapters')
  picker.hidden = reached===1
  picker.replaceChildren(...chapters.map((name,index)=>{
    const button = document.createElement('button')
    button.textContent = String(index+1)
    button.title = name
    button.setAttribute('aria-label',`Start from ${name}`)
    button.setAttribute('aria-pressed',String(chosen===index+1))
    button.disabled = index>=reached
    button.onclick = () => {
      chosen = index+1
      chapterPicker()
    }
    return button
  }))
  element('chapter-name').textContent = reached===1 ? '' : chapters[chosen-1]
}

function showScreen(): void {
  const {mode} = shift
  document.body.dataset.mode = mode
  document.body.classList.remove('filming')
  title.hidden = mode!=='title'
  game.hidden = mode==='title'
  overlay.hidden = mode==='play' || mode==='title'
  element('best').textContent = `Best ${digits(best)}`
  chapterPicker()
  if (overlay.hidden) return
  const paused = mode==='pause', won = mode==='won'
  const canResume = mode==='lost' && shift.vacation>0
  // Only a full run from the first chapter counts for the board.
  element('post-score').hidden = paused || canResume || chosen!==1
  element('post-score').textContent = shift.score ? 'Post score / Top 10' : 'Global top 10'
  element('over').hidden = !canResume
  element('reason').textContent = paused ? 'Out of office' : canResume ? 'Too many escalations' : 'Bull & Bear · Human Resources'
  overlay.querySelector('h2')!.textContent = paused ? 'Shift paused' : won ? 'Promoted!' : canResume ? 'Burned out!' : 'You’re fired!'
  element('summary').textContent = paused ? 'Shoot bankers, or the page in their raised hand.\nShoot down whatever they throw, or hold cover to dodge and reload.'
    : canResume ? `Use a vacation day to carry on from here.\n${shift.vacation} left. Costs a fifth of your score.`
    : `${won ? 'New title: Analyst II. Same salary.' : 'Please return your badge and your stapler.'}\n${shift.cleared} bankers handled  /  ${digits(shift.score)} points`
  element('again').textContent = paused ? 'Resume' : canResume ? 'Take a vacation day' : 'New shift'
}

function open(): { view: World; ui: Hud } {
  world ??= new World(element('office') as HTMLCanvasElement,stages)
  hud ??= new Hud()
  return {view:world,ui:hud}
}

/** Left alone on the title screen, the game shows itself off. */
function attract(): void {
  if (shift.mode!=='title' || document.querySelector('dialog[open]') || document.hidden) return
  const {view,ui} = open()
  title.hidden = true
  game.hidden = false
  document.body.classList.add('demo')
  view.resize()
  ui.resize()
  demo = new Demo(view,ui)
  beginFrames()
}

function wake(): void {
  window.clearTimeout(idleTimer)
  if (demo) {
    demo = undefined
    stopFrames()
    document.body.classList.remove('demo')
    showScreen()
  }
  if (shift.mode==='title') idleTimer = window.setTimeout(attract,idleSeconds*1000)
}

function start(): void {
  const {view,ui} = open()
  ui.reset()
  story.reset()
  calls.clear()
  release()
  reviewLeft = 0
  reviewCard.hidden = true
  stranger = undefined
  dismiss()
  resetRun()
  sound.enable()
  shift = new Shift(hear)
  window.clearTimeout(idleTimer)
  title.hidden = true
  game.hidden = false
  view.resize()
  ui.resize()
  shift.start(route.findIndex(({chapter})=>chapter===chosen))
  showScreen()
  if (chosen===1) cutscene('intro',()=>undefined)
}

function pause(): void {
  if (shift.mode!=='play' && shift.mode!=='pause') return
  release()
  shift.mode = shift.mode==='play' ? 'pause' : 'play'
  sound.pause(shift.mode==='pause')
  story.pause(shift.mode==='pause')
  showScreen()
  if (shift.mode==='play') beginFrames()
}

function again(): void {
  if (shift.mode==='pause') pause()
  else if (shift.mode==='lost' && shift.vacation>0) {
    shift.resume()
    sound.score(shift.beat.id,shift.boss!==undefined)
    showScreen()
    beginFrames()
  } else start()
}

function release(): void {
  shift.hiding = false
  coverPointer = undefined
}

function stopFrames(): void {
  cancelAnimationFrame(frameId)
}

function beginFrames(): void {
  stopFrames()
  lastFrame = performance.now()
  frameId = requestAnimationFrame(frame)
}

function frame(now: number): void {
  if (!world || !hud || (shift.mode!=='play' && !story.active && !demo)) return
  // A frame's timestamp can predate the call that asked for it, so the first step could be negative.
  const elapsed = Math.max(0,(now-lastFrame)/1000)
  const dt = Math.min(longestFrame,elapsed)
  world.renderer.adapt(elapsed)
  lastFrame = now
  if (demo) {
    demo.frame(dt)
    frameId = requestAnimationFrame(frame)
    return
  }
  document.body.classList.toggle('filming',story.active)
  if (story.active) {
    world.film(story.panel!,shift,dt)
    hud.clear()
    frameId = requestAnimationFrame(frame)
    return
  }
  const step = world.tempo(dt)
  if (reviewLeft>0) {
    reviewLeft -= dt
    if (reviewLeft<=0) reviewCard.hidden = true
  } else if (meetLeft>0) {
    meetLeft -= dt
    if (meetLeft<=0) dismiss()
  } else {
    shift.update(step)
    if (stranger && (!stranger.exposed || shift.mode!=='play')) stranger = shift.enemies.includes(stranger) && stranger.state==='enter' ? stranger : undefined
    else if (stranger && stranger.state!=='enter') meet(stranger)
  }
  if (story.active) {
    frameId = requestAnimationFrame(frame)
    return
  }
  if (shift.mode!=='play') return
  if (pendingCall && shift.time>=nextCall) {
    story.call(pendingCall)
    pendingCall = ''
    nextCall = shift.time+16
  }
  world.draw(shift,meetLeft>0 ? step*.08 : step,pointer)
  if (meetLeft>0) hud.clear()
  else hud.draw(shift,world.markers,pointer,dt)
  sound.follow(shift,world.dragging)
  for (const cue of world.cues) sound.cue(cue)
  prompt()
  frameId = requestAnimationFrame(frame)
}

function prompt(): void {
  const inside = shift.time-enteredAt
  banner.hidden = inside<.06 || inside>bannerSeconds || meetLeft>0
  hazard.hidden = !shift.warning
  const coverKey = touch.matches ? 'Cover' : 'Space'
  let text = ''
  if (shift.intro<1 || reviewLeft>0 || meetLeft>0) text = ''
  else if (shift.cover>.3) text = shift.ammo===6 ? `Deck ready · Release ${coverKey} to fire` : ''
  else if (!shift.ammo) text = `Empty! Hold ${coverKey} to reload`
  else if (shift.flights.length && !learned.has('duck') && !learned.has('reject')) text = `Shoot it down, or hold ${coverKey} to duck`
  else if (!learned.has('fire')) text = `${touch.matches ? 'Tap' : 'Click'} bankers to send them a slide`
  else if (shift.synergy===1 && !learned.has('reply')) text = touch.matches ? 'Tap Reply all' : 'Press E to reply all'
  write(hint,text)
}

element('start').onclick = start
element('leaders').onclick = () => openBoard()
element('post-score').onclick = () => openBoard(shift.score)
element('pause').onclick = pause
element('again').onclick = again
element('over').onclick = () => {
  shift.vacation = 0
  showScreen()
}
element('menu').onclick = () => {
  story.reset()
  sound.score()
  stopFrames()
  shift.mode = 'title'
  showScreen()
  wake()
}
element('audio').onclick = () => {
  const button = element('audio')
  sound.toggle()
  button.classList.toggle('off',sound.muted)
  button.setAttribute('aria-label',sound.muted ? 'Enable sound' : 'Mute sound')
}
element('synergy').onpointerdown = event => {
  event.stopPropagation()
  shift.replyAll()
}
game.oncontextmenu = event => event.preventDefault()
game.onpointermove = event => {
  if (event.pointerId===coverPointer) return
  pointer.x = event.clientX
  pointer.y = event.clientY
}
game.onpointerdown = event => {
  if (story.active || shift.mode!=='play' || element('pause').contains(event.target as Node)) return
  if (reviewLeft>0) {
    reviewLeft = Math.min(reviewLeft,.05)
    return
  }
  if (meetLeft>0) {
    dismiss()
    return
  }
  if (event.button===2 || event.target===element('duck')) {
    shift.hiding = true
    coverPointer = event.pointerId
  } else if (event.button===0 && world) {
    pointer.x = event.clientX
    pointer.y = event.clientY
    if (shift.canFire) shift.fire(shift.ammo ? world.pick(pointer.x,pointer.y,shift) : undefined)
  }
}
function lift(event: PointerEvent): void {
  if (event.pointerId===coverPointer) release()
}
window.onpointerup = lift
window.onpointercancel = lift
window.onkeydown = event => {
  if (story.active || event.repeat || document.querySelector('dialog[open]')) return
  if (event.code==='KeyP' || event.code==='Escape') pause()
  else if (event.code==='KeyE' || event.code==='KeyF') shift.replyAll()
  else if (event.code==='Space' && shift.mode==='play') {
    event.preventDefault()
    if (reviewLeft>0) reviewLeft = Math.min(reviewLeft,.05)
    else if (meetLeft>0) dismiss()
    else shift.hiding = true
  } else if (event.code==='Enter' && !(event.target instanceof HTMLButtonElement) && shift.mode!=='play') again()
}
window.onkeyup = event => { if (event.code==='Space') shift.hiding = false }
window.onblur = () => { if (shift.mode==='play' && !story.active) pause() }
window.onresize = () => {
  world?.resize()
  hud?.resize()
}
for (const type of ['pointerdown','pointermove','keydown'] as const) window.addEventListener(type,event=>{
  const watching = demo!==undefined
  wake()
  // Waking the machine should not also press whatever was under the finger.
  if (watching && type!=='pointermove') event.stopImmediatePropagation()
},true)
showScreen()
wake()

