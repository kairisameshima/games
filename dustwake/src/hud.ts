import { angleDelta, bearing, clamp, degrees, distance, dockedAt, market, radians, routeLength, sites, spire } from './basin.ts'
import { factions, siteName } from './chart.ts'
import { beaconSeconds, fieldSeconds, pulseInterval, shieldInterval, shieldSeconds } from './expedition.ts'
import type { Expedition } from './expedition.ts'
import { icon, type Icon } from './icons.ts'
import { expeditionGoal, topSpeed } from './workshop.ts'
import type { World } from './world.ts'

const headings = ['N','NE','E','SE','S','SW','W','NW']
const compass = document.querySelector<HTMLCanvasElement>('#compass canvas')!.getContext('2d')!
const hud = document.querySelector<HTMLElement>('#hud')!
const actions = document.querySelector<HTMLElement>('#actions')!
const markers = document.querySelector<HTMLElement>('#markers')!
const hint = document.querySelector<HTMLElement>('#hint')!
const status = document.querySelector<HTMLElement>('#status')!
const notification = document.querySelector<HTMLElement>('#toast')!
const objective = document.querySelector<HTMLElement>('#objective')!
const scope = document.querySelector<HTMLElement>('#scope')!
const indicator = document.querySelector<SVGCircleElement>('#lock')!
const signal = document.querySelector<HTMLElement>('#signal')!
const speed = document.querySelector<SVGCircleElement>('#needle')!
const life = document.querySelector<HTMLElement>('#life')!
const markerPool = Array.from({length:sites.length},() => {
  const el = document.createElement('button')
  el.className = 'marker'
  el.hidden = true
  markers.appendChild(el)
  return el
})
let previousLayout = ''
let previousStatus = ''
let previousObjective = ''
let previousYaw = -1
let previousSignal = ''

export function writeText(id: string, text: string): void {
  const el = document.getElementById(id)!
  if (el.textContent !== text) el.textContent = text
}

export function showSymbols(): void {
  for (const item of document.querySelectorAll<HTMLElement>('[data-icon]')) item.innerHTML = icon(item.dataset.icon as Icon)
}

function compassTape(yaw: number): void {
  const value = Math.round(yaw/radians*5)*.2
  if (value === previousYaw) return
  previousYaw = value
  const ctx = compass
  ctx.clearRect(0,0,840,123)
  ctx.fillStyle = '#fff9e9'
  ctx.textAlign = 'center'
  const origin = Math.floor(value/5)*5
  for (let a = origin-60; a <= origin+60; a += 5) {
    const x = Math.round(420+(a-value)*7.45)
    const major = a % 45 === 0
    ctx.globalAlpha = clamp(1-Math.max(0,Math.abs(x-420)-225)/185,0,1)
    ctx.fillRect(x-1,44,major ? 3 : 2,major ? 20 : a%15 === 0 ? 14 : 8)
    if (major) {
      ctx.font = 'bold 30px Barlow, sans-serif'
      ctx.fillText(headings[(a/45%8+8)%8],x,33)
    } else if (a%15 === 0) {
      ctx.font = '500 19px "IBM Plex Mono",monospace'
      ctx.fillText(String((a%360+360)%360),x,32)
    }
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = '#ffcf79'
  ctx.beginPath()
  ctx.moveTo(420,54); ctx.lineTo(411,70); ctx.lineTo(429,70); ctx.fill()
  writeText('course',degrees(yaw))
}

function control(act: string, glyph: Icon, label: string, key: string, primary = false): string {
  return `<button data-act="${act}" class="deck ${primary ? 'primary' : ''}">${icon(glyph)}<span>${label}</span><kbd>${key}</kbd></button>`
}

function instruments(game: Expedition): void {
  const {phase,book,destination} = game
  const nearby = dockedAt(book)
  const locked = game.contact >= 0 && game.focus >= 1
  const hasSite = nearby >= 0 && !book.cleared.includes(nearby) && nearby !== market && nearby !== spire
  const beacon = nearby === spire && !book.beacon && book.cleared.length >= expeditionGoal
  const layout = `${phase}:${nearby}:${hasSite}:${beacon}:${locked}:${destination}`
  if (layout === previousLayout) return
  previousLayout = layout
  hud.dataset.phase = phase
  scope.hidden = phase !== 'scope'
  let buttons = '', cues = ''
  if (phase === 'drive') {
    const scan = control('scan','scan','Scan horizon','Space',true)
    if (destination >= 0) buttons = control('stop','brake','Stop pilot','X',true)
    else if (hasSite) buttons = control('site','crew','Send crew','E',true)
    else if (beacon) buttons = control('ignite','beacon','Light spire','E',true)
    else if (nearby === market) buttons = control('trade','market','Dock trade','E',true)
    else buttons = scan
    if (buttons !== scan && destination < 0) buttons += control('scan','scan','Scan','Space')
    buttons += control('chart','map','Chart','M') + control('bench','bench','Workshop','R')
    if (nearby !== market) buttons += control('trade','trade','Trade','T')
    cues = destination >= 0 ? '<kbd>WASD</kbd> Override pilot' : '<kbd>WASD</kbd> Drive'
    cues += '<span>Drag to orbit</span><span><kbd>C</kbd> Camera</span>'
  } else if (phase === 'scope') {
    buttons = (locked ? control('plot','map','Plot course','E',true) : control('next','scan','Next signal','E',true)) + control('close','close','Exit','Esc')
    cues = '<kbd>A D</kbd> Sweep<span>Drag to aim</span><span>Center a signal to identify it</span>'
  } else if (phase === 'defend') {
    buttons = control('protect','hull','Shield','Space',true)+control('withdraw','left','Withdraw','F')
    cues = 'Tap a target or press <kbd>1–4</kbd> to fire'
  }
  hint.innerHTML = cues
  actions.innerHTML = buttons
}

function updateScope(game: Expedition): void {
  const site = sites[game.contact]
  indicator.style.strokeDasharray = `${game.focus*100} 100`
  const name = game.focus >= 1 ? site.name : site ? 'Reading signal' : 'Sweep for signals'
  const detail = site ? `${game.focus >= 1 ? siteName[site.kind] : 'Unidentified'} · ${Math.round(distance(game.book,site))} m` : 'Drag or use the arrows'
  if (previousSignal === name+detail) return
  previousSignal = name+detail
  signal.innerHTML = `<b>${name}</b><small>${detail}</small>`
}

function place(el: HTMLElement, x: number, y: number, html: string, action: string, index: number): void {
  el.hidden = false
  el.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0) translate(-50%,-50%)`
  if (el.dataset.content !== html) {
    el.innerHTML = html
    el.dataset.content = html
  }
  if (el.dataset.act !== action) el.dataset.act = action
  if (el.dataset.index !== String(index)) el.dataset.index = String(index)
}

function mapMarkers(game: Expedition, world: World): void {
  const { book, phase } = game
  let count = 0
  if (phase === 'defend') {
    for (const enemy of game.opponents) {
      if (enemy.health <= 0) continue
      const skiff = enemy.kind === 'raider'
      const p = world.project(enemy,skiff ? 2.4 : 1.4)
      const x = clamp(p.x,39,innerWidth-39), y = clamp(p.y,98,innerHeight-113)
      const halfHeight = Math.abs(world.project(enemy,0).y-y)
      const size = clamp(Math.round(halfHeight*2.5),48,Math.min(innerWidth*.19,176))
      const target = markerPool[count++]
      target.className = `marker target ${enemy.reload < 1.7 ? 'armed' : ''}`
      target.style.setProperty('--diameter',`${size}px`)
      const pips = '<i></i>'.repeat(enemy.health)
      place(target,x,y,`<div>${pips}</div><b>${enemy.index+1}</b><small></small>`,'shoot',enemy.index)
      const timer = target.querySelector('small')!
      const remaining = `${enemy.reload.toFixed(1)}s`
      if (timer.textContent !== remaining) timer.textContent = remaining
      target.setAttribute('aria-label',`Fire at ${skiff ? 'skiff' : 'patrol'} ${enemy.index+1}, ${enemy.health} hits left`)
    }
  } else if (phase === 'drive' || phase === 'scope') {
    for (let i = 0; i < sites.length; i++) {
      const active = game.destination === i
      const site = sites[i]
      const known = book.found.includes(i)
      const range = distance(site,book)
      if (book.cleared.includes(i) || range < 39) continue
      if (phase !== 'scope' && !active && (!known || range > 370 || game.destination >= 0)) continue
      const diff = angleDelta(world.yaw,bearing(book,site))
      const p = world.project(site,phase === 'scope' ? 8 : 22)
      const onScreen = p.z < 1 && p.z > 0 && p.x > 32 && p.x < innerWidth-32
      if (!onScreen && !active) continue
      if (phase === 'scope' && Math.abs(diff) < .056) continue
      const x = onScreen ? p.x : diff < 0 ? 38 : innerWidth-38
      const y = onScreen ? clamp(p.y,124,innerHeight-150) : innerHeight*.5
      const el = markerPool[count++]
      el.className = `marker ${active ? 'current' : ''} ${known ? '' : 'unknown'}`
      const label = active && onScreen ? `<strong>${site.name} · ${Math.round(range)} m</strong>` : ''
      const graphic = onScreen ? known ? site.kind : 'chart' : diff < 0 ? 'left' : 'right'
      el.setAttribute('aria-label',known ? site.name : 'Aim at signal')
      place(el,x,y,`${label}${icon(graphic)}`,phase === 'scope' ? 'aim' : 'pin',i)
    }
  }
  for (let i = count; i < markerPool.length; i++) markerPool[i].hidden = true
}

function fieldStatus(game: Expedition): void {
  const { phase, book, destination, elapsed } = game
  let text = ''
  if (phase === 'drive' && destination >= 0) {
    const length = routeLength(book,game.waypoints)
    text = `<small>Auto pilot · ${Math.ceil(length/topSpeed(book))} s</small><b>${sites[destination].name}</b>`
  } else if (phase === 'defend') {
    const threat = sites[game.field].threat!
    text = `<small>Defend the crew</small><b>${factions[threat]}</b><div class="meter"><div></div></div>`
    status.style.setProperty('--charge',String(1-game.cooldown/pulseInterval))
    const shield = actions.querySelector<HTMLButtonElement>('[data-act=protect]')!
    shield.disabled = game.shield > 0
    const timer = game.protected ? `Guard ${(game.shield-shieldInterval+shieldSeconds).toFixed(1)}` : `Wait ${game.shield.toFixed(1)}`
    const label = game.shield > 0 ? timer : 'Shield'
    if (shield.querySelector('span')!.textContent !== label) shield.querySelector('span')!.textContent = label
    hud.style.setProperty('--hit',`${game.hit*1.6}`)
  } else if (phase !== 'drive' && phase !== 'scope') {
    const name = phase === 'ignite' ? 'Lantern Spire' : sites[game.field].name
    const label = {outbound:'Crew deployed',excavate:'Cutting salvage',return:'Hauling parts',ignite:'Relaying sky charts'}[phase]
    const duration = phase === 'excavate' ? 3.5 : phase === 'ignite' ? beaconSeconds : fieldSeconds
    text = `<small>${name}</small><b>${label}</b><div class="meter"><div style="width:${Math.round(elapsed/duration*100)}%"></div></div>`
  }
  if (text !== previousStatus) {
    status.hidden = !text
    status.innerHTML = text
    previousStatus = text
  }
}

export function renderHud(game: Expedition, world: World): void {
  instruments(game)
  compassTape(world.yaw)
  if (game.phase === 'scope') updateScope(game)
  mapMarkers(game,world)
  fieldStatus(game)
  const { book } = game
  const charts = book.cleared.length
  const goal = book.beacon ? 'Basin log' : charts >= expeditionGoal ? 'Light Lantern Spire' : `Recover sky charts <b>${charts} / ${expeditionGoal}</b>`
  if (goal !== previousObjective) {
    objective.innerHTML = `${icon('chart')}${goal}`
    previousObjective = goal
  }
  writeText('credits',String(book.credits))
  writeText('plates',String(book.plates))
  writeText('kph',String(Math.round(Math.abs(game.speed)*3.6)))
  writeText('health',`${book.hull}%`)
  writeText('motion',game.destination >= 0 ? 'Auto pilot' : game.speed < 0 ? 'Reverse' : 'Morrow · 07')
  speed.style.strokeDasharray = `${Math.abs(game.speed)/topSpeed(book)*74} 100`
  life.style.width = `${book.hull}%`
  life.style.backgroundColor = book.hull < 35 ? '#ff7656' : ''
  notification.hidden = game.time >= game.messageUntil || game.phase !== 'drive'
  if (!notification.hidden) writeText('toast',game.message)
}
