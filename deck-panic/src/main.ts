import './style.css'
import { Office, floors } from './office'
import { Shift, documents, magazine, reputation, type Cue, type Target } from './shift'
import { Sound } from './audio'
import { Journey } from './journey'
import { Story } from './story'
import { animateReload } from './reload'
import { openBoard, resetRun } from './leaderboard'
import slide from './slide.svg'
import memo from './memo.svg'
import deck from './deck.svg'
import revenue from './revenue.svg'
import valuation from './valuation.svg'
import timeline from './timeline.svg'

function element(id: string): HTMLElement {
  return document.getElementById(id)!
}

function text(node: HTMLElement, value: string): void {
  if (node.textContent !== value) node.textContent = value
}

const sound = new Sound()
const story = new Story()
const journey = new Journey()
const reactions = new Set<string>()
let nextCall = 0
let pendingCall = ''
const canvas = element('office') as HTMLCanvasElement
const game = element('game')
const title = element('title')
const overlay = element('overlay')
const reticle = element('aim')
const hand = element('files')
const file = element('file') as HTMLImageElement
const effects = element('fx')
const banner = element('banner')
const hint = element('hint')
const cover = element('cover')
const score = element('score')
const locationLabel = element('location')
const streak = element('streak')
const type = element('type')
const ammo = element('ammo')
const images = [slide,memo,deck]
const sidebarImages = [images,[revenue,valuation,timeline]]
const pointer = { x: innerWidth/2, y: innerHeight/2 }
const touch = matchMedia('(pointer: coarse)')
const bestKey = 'deck-panic-best'
let best = Number(localStorage.getItem(bestKey))
let office: Office
let shift = new Shift(feedback)
let lastFrame = 0
let lastDocument = -1
let firedDocument = ''
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let coverPointer: number | undefined

const lives = Array.from({length:reputation}, () => element('life').appendChild(document.createElement('i')))
const rounds = Array.from({length:magazine}, (_, index) => {
  const row = element('rounds').appendChild(document.createElement('li'))
  row.textContent = String(index+1)
  const thumbnail = row.appendChild(new Image())
  thumbnail.alt = ''
  return row
})
let shownAmmo = -1
const labels = shift.targets.map(() => {
  const label = element('targets').appendChild(document.createElement('div'))
  label.className = 'request'
  const role = label.appendChild(document.createElement('b'))
  const demand = label.appendChild(document.createElement('span'))
  const bar = label.appendChild(document.createElement('i'))
  return { label, role, demand, bar }
})

function points(value: number): string {
  return value.toString().padStart(6,'0')
}

function stamp(x: number,y: number,message: string): void {
  const pop = document.createElement('div')
  pop.className = 'impact'
  pop.textContent = message
  pop.style.left = `${x}px`
  pop.style.top = `${y}px`
  effects.append(pop)
  const animation = pop.animate([
    {transform:'scale(.3)'}, {transform:'translateY(-12px) scale(1.16)',offset:.18},
    {transform:'translateY(-29px)',opacity:1,offset:.72}, {transform:'translateY(-48px)',opacity:0},
  ],550)
  animation.onfinish = () => pop.remove()
}

function firePaper(): void {
  const paper = new Image()
  paper.className = 'projectile'
  firedDocument = images[shift.document]
  paper.src = firedDocument
  paper.style.left = `${pointer.x}px`
  paper.style.top = `${pointer.y}px`
  effects.append(paper)
  const dx = innerWidth*.59-pointer.x
  const dy = innerHeight*.94-pointer.y
  const animation = paper.animate([
    { transform:`translate(${dx}px,${dy}px) rotate(-25deg) scale(1.6)` },
    { transform:'rotate(35deg) scale(.66)',offset:.7 },
    { transform:'rotate(45deg) scale(.25)',opacity:0 },
  ],175)
  animation.onfinish = () => paper.remove()
}

function deckImpact(x: number, y: number, size: number): void {
  const burst = document.createElement('div')
  burst.className = 'deck-burst'
  burst.style.left = `${x}px`
  burst.style.top = `${y}px`
  burst.style.width = `${size}px`
  burst.textContent = 'WHAM!'
  effects.append(burst)
  const flash = burst.animate(reducedMotion.matches ? [{opacity:1},{opacity:0}] : [
    {transform:'scale(.2) rotate(-20deg)'},
    {transform:'scale(1.12) rotate(4deg)',offset:.24},
    {transform:'scale(.96)',opacity:1,offset:.7},
    {transform:'scale(1.2)',opacity:0},
  ], {duration:380,delay:80,fill:'both'})
  flash.onfinish = () => burst.remove()
  if (reducedMotion.matches) return

  for (let i=0;i<8;i++) {
    const page = new Image()
    page.className = 'loose-slide'
    page.src = i%3===0 ? deck : slide
    page.style.left = burst.style.left
    page.style.top = burst.style.top
    effects.prepend(page)
    const angle = Math.PI*(i+.5)/4
    const distance = size*(.68+.14*(i%3))
    const dx = Math.cos(angle)*distance
    const dy = Math.sin(angle)*distance
    const spin = i%2 ? 250 : -200
    const flight = page.animate([
      {transform:'scale(.25)'},
      {transform:`translate(${dx*.74}px,${dy*.74-size*.18}px) rotate(${spin*.6}deg)`,offset:.48,opacity:1},
      {transform:`translate(${dx}px,${dy+size*.24}px) rotate(${spin}deg) scale(.6)`,opacity:0},
    ],{duration:540+i*19,delay:85,fill:'both'})
    flight.onfinish = () => page.remove()
  }
}

function beginEncounter(): void {
  const beat = shift.beat
  if (beat && 'scene' in beat) {
    if (beat.id==='checkin' || beat.id==='dining' || beat.id==='chase') {
      sound.stopMusic()
      void sound.startMusic(beat.id==='chase' ? 2 : 1)
    }
  }
  beginFrames()
}

function travel(): void {
  const beat = shift.beat
  const name = beat?.name ?? floors[shift.stop]
  const chapters = ['The Bullpen','The Roadshow','The Client Dinner','The Offsite','The Closing']
  locationLabel.textContent = `${beat?.chapter ?? 1} / 5   ${name}`
  const chapter = chapters[(beat?.chapter ?? 1)-1]
  const subtitle = beat?.duration ? `${chapter} · Clear the bankers to advance` : `${chapter} · Project Atlas`
  banner.innerHTML = `<small>${subtitle}</small>${name}`
  banner.hidden = false
  journey.enter(beat)
  pendingCall = shift.stop===2 ? 'office' : beat?.id==='chase' ? 'chase' : beat && 'scene' in beat && beat.chapter>=3 ? beat.scene : ''
  nextCall = shift.time+(beat?.id==='chase' ? 7 : 3)
  if (beat && 'scene' in beat) {
    shift.hiding = false
    coverPointer = undefined
    if (beat.id==='cabin') sound.stopMusic()
    story.scene(beat.scene,beginEncounter)
  }
}

function react(id: string): void {
  if (shift.time<nextCall || pendingCall || reactions.has(id)) return
  reactions.add(id)
  story.call(id)
  nextCall = shift.time+12
}

function feedback(cue: Cue, target?: Target, bonus?: number): void {
  if (cue==='travel' && (shift.stop===floors.length-1 || shift.beat?.id==='helipad')) sound.enterSuite()
  if (cue==='won' || cue==='lost') sound.stopMusic()
  if (cue==='miss') {
    react('miss')
    return
  }
  sound.play(cue)
  if (cue==='shot') firePaper()
  if (cue==='reload') react('reload')
  if (cue==='sent' && shift.combo>=6) react('accurate')
  if (cue==='damage') react('damage')
  if (cue==='dodged') react('dodge')
  if (cue==='slam') stamp(shift.propAim.x,shift.propAim.y,'DELAYED! +3s')
  if (!target && cue==='dodged') stamp(innerWidth/2,innerHeight*.4,'DODGED!')
  if (cue==='empty') stamp(pointer.x,pointer.y,'EMPTY!')
  if (cue==='damage') element('damage').animate([{opacity:1},{opacity:0}],550)
  if (target) {
    const {x,y} = target.aim
    if (cue==='hit' || cue==='sent') {
      const deckHit = firedDocument===deck
      if (deckHit) {
        deckImpact(x,y,target.aim.height*.86)
        sound.play('slam')
      }
      stamp(x,y+(deckHit ? target.aim.height*.32 : 0),`${cue==='sent' ? 'SENT! ' : ''}+${bonus}`)
    }
    if (cue==='damage') stamp(x,y,'ESCALATED!')
    if (cue==='dodged') stamp(x,innerHeight*.41,'DODGED!')
  }
  if (cue==='travel') travel()
  if (cue==='won' || cue==='lost') {
    if (shift.score>best) {
      best = shift.score
      localStorage.setItem(bestKey,String(best))
    }
    story.reset()
    if (cue==='won') story.scene('ending',showScreen)
    else showScreen()
  }
}

function showScreen(): void {
  const mode = shift.mode
  document.body.dataset.mode = mode
  title.hidden = mode!=='title'
  game.hidden = mode==='title'
  overlay.hidden = mode==='play' || mode==='title'
  element('best').textContent = `Best ${points(best)}`
  if (overlay.hidden) return
  const paused = mode==='pause'
  element('post-score').hidden = paused
  element('post-score').textContent = shift.score ? 'Post score / Top 10' : 'Global top 10'
  const won = mode==='won'
  element('reason').textContent = paused ? 'Out of office' : 'Bull & Bear · Performance review'
  overlay.querySelector('h2')!.textContent = paused ? 'Shift paused' : won ? 'Promoted!' : 'You’re fired!'
  const result = won ? 'New title: Analyst II. Same salary.' : 'Too many escalations. Please return your badge.'
  element('summary').textContent = paused ? 'Fire at bankers before their timers run out.\nHold cover to dodge and reload. Release to fire.' : `${result}\n${shift.sent} requests cleared  /  ${points(shift.score)} points`
  element('again').textContent = paused ? 'Resume' : 'New shift'
}

function start(): void {
  story.reset()
  reactions.clear()
  coverPointer = undefined
  void sound.startMusic()
  office ??= new Office(canvas)
  shift = new Shift(feedback)
  resetRun()
  effects.replaceChildren()
  shift.start()
  showScreen()
  story.scene('intro',beginEncounter)
}

function pause(): void {
  if (shift.mode!=='play' && shift.mode!=='pause') return
  shift.hiding = false
  coverPointer = undefined
  shift.mode = shift.mode==='play' ? 'pause' : 'play'
  sound.pause(shift.mode==='pause')
  story.pause(shift.mode==='pause')
  showScreen()
  if (shift.mode==='play') beginFrames()
}

function projectRequest(target: Target): void {
  const { label,role,demand,bar } = labels[target.slot]
  const {slot,face,rise,flash,aim} = target
  if (!shift.beat) office.pose(slot,face,rise,flash,shift.time,aim)
  label.hidden = !target.hits || rise<.45 || shift.cover>.35
  if (label.hidden) return
  const fraction = target.remaining/target.deadline
  const hits = target.hits>1 ? `  ×${target.hits}` : ''
  text(role,target.stalled>0 ? `Delayed · ${Math.ceil(target.stalled)}s` : target.role+hits)
  text(demand,target.text)
  label.classList.toggle('urgent',fraction<.28)
  label.style.transform = `translate3d(${aim.x}px,${Math.max(innerHeight*.205,aim.y-aim.height*.45)}px,0)`
  bar.style.transform = `scaleX(${fraction})`
}

function updateHud(): void {
  text(score,points(shift.score))
  text(streak,shift.combo>1 ? `${shift.combo} hits` : '')
  for (let i=0;i<lives.length;i++) lives[i].classList.toggle('full',i<shift.life)
  if (shownAmmo!==shift.ammo || shift.document!==lastDocument) {
    shownAmmo = shift.ammo
    text(ammo,`${shownAmmo}/${magazine}`)
    const current = magazine-shownAmmo
    for (const [index,row] of rounds.entries()) {
      row.classList.toggle('spent',index<current)
      row.classList.toggle('current',index===current)
      if (index>=current) {
        const preview = row.querySelector('img')!
        const variants = sidebarImages[Math.floor(index/images.length)]
        const src = variants[(shift.document+index-current)%images.length]
        if (preview.getAttribute('src')!==src) preview.src = src
      }
    }
    type.textContent = shownAmmo ? documents[shift.document] : 'Empty'
  }
  if (shift.document!==lastDocument) {
    lastDocument = shift.document
    file.src = images[lastDocument]
  }
  const coverControl = touch.matches ? 'Cover' : 'Space'
  let instruction = ''
  if (shift.moving) {
    if (shift.travel===1) text(banner,shift.beat?.duration ? 'Made it!' : 'Inbox zero!')
    banner.hidden = shift.travel>.83 && shift.travel<1
    if (shift.stop===0) instruction = `${touch.matches ? 'Tap' : 'Click'} bankers to fire  /  Hold ${coverControl} to reload`
  } else {
    banner.hidden = true
    if (shift.hiding) instruction = shift.ammo===magazine ? 'Deck ready · Release to fire' : `Building slide ${shift.ammo+1} of ${magazine}`
    else if (!shift.ammo) instruction = `Empty! Hold ${coverControl} to reload`
    else if (shift.stop===0 && shift.sent===0) instruction = 'Clear requests before they escalate!'
  }
  text(hint,instruction)
  cover.style.transform = `translateY(${100-55*shift.cover}%)`
  animateReload(shift)
  const sway = (pointer.x/innerWidth-.5)*11
  hand.style.transform = `translate(${sway}vw,${shift.kick*10+shift.cover*90+(shift.moving?65:0)}%) rotate(${sway+shift.kick*17}deg)`
  hand.hidden = shift.ammo===0 || shift.cover>.12
  reticle.hidden = shift.cover>.2 || shift.moving
  reticle.style.transform = `translate(${pointer.x}px,${pointer.y}px) scale(${1+.26*shift.kick})`
}

let frameId = 0
function beginFrames(): void {
  cancelAnimationFrame(frameId)
  lastFrame = performance.now()
  frameId = requestAnimationFrame(frame)
}

function frame(now: number): void {
  if (shift.mode!=='play') return
  const dt = Math.min(.1,(now-lastFrame)/1000)
  lastFrame = now
  shift.update(dt)
  if (story.active || shift.mode!=='play') return
  if (pendingCall && shift.time>=nextCall) {
    story.call(pendingCall)
    pendingCall = ''
    nextCall = shift.time+16
  }
  if (shift.beat) journey.draw(office,shift,shift.beat)
  else office.move(shift.stop,shift.travel,shift.cover,shift.time,shift.kick)
  for (const target of shift.targets) projectRequest(target)
  if (!shift.beat) office.draw()
  updateHud()
  if (shift.mode==='play') frameId = requestAnimationFrame(frame)
}

function move(event: PointerEvent): void {
  pointer.x = event.clientX
  pointer.y = event.clientY
}

function release(event: PointerEvent): void {
  if (event.pointerId===coverPointer) {
    shift.hiding = false
    coverPointer = undefined
  }
}

element('start').onclick = start
element('leaders').onclick = () => openBoard()
element('post-score').onclick = () => openBoard(shift.score)
element('pause').onclick = pause
element('again').onclick = () => shift.mode==='pause' ? pause() : start()
element('menu').onclick = () => {
  story.reset()
  journey.enter()
  sound.stopMusic()
  shift.mode = 'title'
  showScreen()
}
element('audio').onclick = () => {
  sound.toggle()
  element('audio').classList.toggle('off',sound.muted)
  element('audio').setAttribute('aria-label',sound.muted ? 'Enable sound' : 'Mute sound')
}
game.oncontextmenu = event => event.preventDefault()
game.onpointermove = move
game.onpointerdown = event => {
  if (story.active || shift.mode!=='play' || element('pause').contains(event.target as Node)) return
  if (event.button===2 || event.target===element('duck')) {
    shift.hiding = true
    coverPointer = event.pointerId
  } else if (event.button===0) {
    move(event)
    shift.shoot(pointer.x,pointer.y,shift.beat ? journey.pick : undefined)
  }
}
window.onpointerup = release
window.onpointercancel = release
window.onkeydown = event => {
  if (story.active || event.repeat || document.querySelector('dialog[open]')) return
  if (event.code==='KeyP' || event.code==='Escape') pause()
  if (event.code==='Space' && shift.mode==='play') {
    event.preventDefault()
    shift.hiding = true
  }
  if (event.code==='Enter' && !(event.target instanceof HTMLButtonElement)) {
    if (shift.mode==='pause') pause()
    else if (shift.mode!=='play') start()
  }
}
window.onkeyup = event => {
  if (event.code==='Space') shift.hiding = false
}
window.onblur = () => { if (shift.mode==='play' && !story.active) pause() }
window.onresize = () => office?.resize()
showScreen()
