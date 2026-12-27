import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-700.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import { Soundscape, type Cue } from './audio.ts'
import { bearing, clamp, dockedAt, market, sites, spire, type Device } from './basin.ts'
import { Expedition, type Controls } from './expedition.ts'
import { renderHud, showSymbols, writeText } from './hud.ts'
import { icon } from './icons.ts'
import { modal, showPanel, type Panel, type Selection } from './panels.ts'
import { catalog, circuit, expeditionGoal, install, loadBook, newRun, patch, platePrice, salePrice, saveBook, sell, solved, topSpeed, turn } from './workshop.ts'
import { World } from './world.ts'

const canvas = document.querySelector<HTMLCanvasElement>('#world')!
const hud = document.getElementById('hud')!
const sound = new Soundscape()
const game = new Expedition(loadBook())
const book = game.book
let world: World
let panel: Panel | null = null
const selection: Selection = {site:market,item:-1,board:[],saved:true}
const input: Controls = {steer:0,throttle:0,brake:false}
const held = new Set<string>()
const pointers = new Map<number,string>()
let look: { x:number; y:number; id:number } | null = null
let muted = false
let lastSave = 0
let previousTime = 0
let feedbackTimer = 0

function save(): void {
  const saved = saveBook(book)
  if (!saved && selection.saved) game.notify('Storage unavailable · session only',5)
  selection.saved = saved
  game.dirty = false
  lastSave = game.time
}

function clearHeld(): void {
  held.clear()
  pointers.clear()
  look = null
  for (const el of document.querySelectorAll('.held')) el.classList.remove('held')
}

function open(name: Panel): void {
  clearHeld()
  panel = name
  hud.inert = true
  if (game.dirty) save()
  showPanel(name,game,selection)
  sound.update(game.time,0,false,false)
}

function close(): void {
  if (panel) {
    panel = null
    modal.hidden = true
    hud.inert = false
  } else game.leaveScope()
  clearHeld()
}

function feedback(label: string, cue: Cue): void {
  sound.play(cue)
  save()
  if (!panel) return
  showPanel(panel,game,selection)
  const message = document.getElementById('feedback')!
  message.textContent = label
  message.hidden = false
  clearTimeout(feedbackTimer)
  feedbackTimer = window.setTimeout(() => {message.hidden=true},2200)
}

function chart(index: number): void {
  game.leaveScope()
  if (book.found.includes(index)) selection.site = index
  else if (game.destination >= 0) selection.site = game.destination
  else if (book.cleared.length >= expeditionGoal && !book.beacon) selection.site = spire
  else selection.site = book.found.find(i => sites[i].loot && !book.cleared.includes(i)) ?? market
  open('chart')
}

function activate(action: string, index = -1, kind?: Device): void {
  if (action !== 'sound' && action !== 'shoot' && action !== 'turn') sound.play('tap')
  switch (action) {
    case 'close': close(); break
    case 'pause': case 'reset': case 'journal': case 'trade': case 'mods': case 'bench': open(action); break
    case 'restart': {
      const fresh = newRun()
      if (saveBook(fresh)) {
        // pagehide and visibilitychange both checkpoint the current book.
        Object.assign(book,fresh)
        location.reload()
      } else feedback('Browser storage unavailable','warning')
      break
    }
    case 'cab': {
      world.inside = !world.inside
      const button = document.querySelector<HTMLButtonElement>('[data-act=cab]')!
      button.setAttribute('aria-pressed',String(world.inside))
      button.title = world.inside ? 'Exterior view (C)' : 'Cab view (C)'
      hud.classList.toggle('inside',world.inside)
      world.recenter()
      break
    }
    case 'photo':
      close()
      world.photo = !world.photo
      hud.hidden = world.photo
      document.getElementById('restore')!.hidden = !world.photo
      break
    case 'sound': {
      muted = !muted
      sound.setMuted(muted)
      const button = document.getElementById('sound')!
      button.innerHTML = icon(muted ? 'mute' : 'sound')
      button.setAttribute('aria-label',muted ? 'Unmute sound' : 'Mute sound')
      break
    }
    case 'port': chart(market); break
    case 'spire': chart(spire); break
    case 'pin': case 'chart': chart(index); break
    case 'scan': close(); game.scan(); break
    case 'next': game.seek(1); break
    case 'prev': game.seek(-1); break
    case 'aim': game.scopeGoal = bearing(book,sites[index]); break
    case 'plot':
      if (game.contact >= 0 && game.focus >= 1) {
        chart(game.contact)
        sound.play('plot')
      }
      break
    case 'depart':
      close()
      game.sail(selection.site)
      world.recenter()
      break
    case 'stop': close(); game.stop(); break
    case 'site':
      if (sites[dockedAt(book)]?.loot && !book.cleared.includes(dockedAt(book))) {
        game.stop()
        open('site')
      }
      break
    case 'deep': case 'light': close(); game.deploy(action === 'deep'); break
    case 'protect': game.protect(); break
    case 'shoot': game.shoot(index); break
    case 'withdraw': game.withdraw(); break
    case 'ignite': close(); game.ignite(); break
    case 'patch': if (patch(book)) feedback(`Hull restored to ${book.hull}%`,'repair'); break
    case 'fix':
      selection.item = index
      selection.board = circuit(index)
      open('circuit')
      break
    case 'turn': {
      const unit = book.cargo.find(item => item.id === selection.item)
      if (!unit || unit.fixed) break
      selection.board[index] = turn(selection.board[index])
      sound.play('turn')
      if (solved(selection.board)) {
        unit.fixed = true
        feedback(`${catalog[unit.kind].name} restored`,'repair')
      } else open('circuit')
      break
    }
    case 'sell': {
      const unit = book.cargo.find(item => item.id === index)
      if (!unit) break
      const amount = salePrice(book,unit)
      if (sell(book,index)) feedback(`Sold ${catalog[unit.kind].name} · +${amount} cr`,'sell')
      break
    }
    case 'sell-plate':
      if (book.plates > 0) {
        book.plates--
        book.credits += platePrice(book)
        feedback(`Plate sold · +${platePrice(book)} cr`,'sell')
      }
      break
    case 'buy': case 'swap':
      if (kind && install(book,kind,action === 'swap')) feedback(`${catalog[kind].upgrade} · tier ${book.mods[kind]} installed`,'upgrade')
      break
  }
}

function onKey(event: KeyboardEvent): void {
  if (event.ctrlKey || event.altKey || event.metaKey) return
  const key = event.code
  if (key === 'Space' || key.startsWith('Arrow')) event.preventDefault()
  if (event.repeat) return
  sound.unlock()
  if (world.photo) {
    if (key === 'Escape' || key === 'KeyH') activate('photo')
    return
  }
  if (key === 'Escape') {
    activate(panel || game.phase === 'scope' ? 'close' : 'pause')
    return
  }
  if (key === 'KeyV') { activate('sound'); return }
  if (panel) {
    if ((panel === 'chart' && key === 'KeyM') || (panel === 'bench' && key === 'KeyR') || (panel === 'trade' && key === 'KeyT')) close()
    return
  }
  if (game.phase === 'defend') {
    if (key.startsWith('Digit')) game.shoot(Number(key.slice(-1))-1)
    if (key === 'Space') game.protect()
    if (key === 'KeyF') game.withdraw()
    return
  }
  held.add(key)
  if (game.phase === 'scope') {
    if (key === 'KeyE' || key === 'Space') activate(game.focus >= 1 ? 'plot' : 'next')
    if (key === 'ArrowRight') game.seek(1)
    if (key === 'ArrowLeft') game.seek(-1)
    return
  }
  if (game.phase !== 'drive') return
  if (key === 'KeyE') {
    const primary = document.querySelector<HTMLButtonElement>('#actions button')
    if (primary) activate(primary.dataset.act!)
  }
  if (key === 'Space') activate('scan')
  if (key === 'KeyM') activate('chart')
  if (key === 'KeyT') activate('trade')
  if (key === 'KeyR') activate('bench')
  if (key === 'KeyJ') activate('journal')
  if (key === 'KeyH') activate('photo')
  if (key === 'KeyC') activate('cab')
}

function pointerStart(event: PointerEvent): void {
  sound.unlock()
  const target = event.target as HTMLElement
  const drive = target.closest<HTMLElement>('[data-hold]')
  if (drive) {
    pointers.set(event.pointerId,drive.dataset.hold!)
    drive.setPointerCapture(event.pointerId)
    drive.classList.add('held')
  } else if (target === canvas) {
    look = { x:event.clientX,y:event.clientY,id:event.pointerId }
    canvas.setPointerCapture(event.pointerId)
  }
}

function pointerEnd(event: PointerEvent): void {
  if (event.pointerId === look?.id) look = null
  const hold = pointers.get(event.pointerId)
  if (hold) {
    document.querySelector(`[data-hold="${hold}"]`)?.classList.remove('held')
    pointers.delete(event.pointerId)
  }
}

function controls(): void {
  const arrows = game.phase === 'drive'
  let left = held.has('KeyA') || (arrows && held.has('ArrowLeft'))
  let right = held.has('KeyD') || (arrows && held.has('ArrowRight'))
  let forward = held.has('KeyW') || held.has('ArrowUp')
  let reverse = held.has('KeyS') || held.has('ArrowDown')
  for (const direction of pointers.values()) {
    left ||= direction === 'left'
    right ||= direction === 'right'
    forward ||= direction === 'forward'
    reverse ||= direction === 'reverse'
  }
  input.brake = held.has('KeyX')
  input.throttle = input.brake ? 0 : Number(forward)-Number(reverse)
  input.steer = Number(right)-Number(left)
}

function frame(now: number): void {
  const elapsed = previousTime ? (now-previousTime)/1000 : 0
  previousTime = now
  if (!panel && !document.hidden) {
    const dt = Math.min(elapsed,.1)
    controls()
    const steps = Math.ceil(dt*60)
    for (let i = 0; i < steps; i++) game.step(dt/steps,input)
    for (const signal of game.signals) {
      sound.play(signal.cue,signal.point ? Math.sin(bearing(book,signal.point)-world.yaw) : 0)
      world.field.fire(game,signal)
    }
    game.signals.length = 0
    sound.update(game.time,Math.abs(game.speed)/topSpeed(book),game.phase === 'scope',game.phase === 'defend')
    world.adapt(elapsed)
    world.draw(game,dt)
    if (!world.photo) renderHud(game,world)
    if (game.dirty && game.time-lastSave > 2) save()
    if (game.receipt || game.celebration) {
      open(game.receipt ? 'haul' : 'finish')
      game.receipt = game.celebration = false
    }
  }
  requestAnimationFrame(frame)
}

async function start(): Promise<void> {
  showSymbols()
  world = new World(canvas)
  await world.load()
  window.addEventListener('keydown',onKey)
  window.addEventListener('keyup',event => held.delete(event.code))
  window.addEventListener('blur',clearHeld)
  window.addEventListener('pagehide',save)
  document.addEventListener('visibilitychange',() => {
    previousTime = 0
    if (document.hidden) {
      clearHeld()
      save()
      if (game.phase === 'defend' && !panel) open('pause')
    }
  })
  window.addEventListener('pointerdown',pointerStart)
  window.addEventListener('pointerup',pointerEnd)
  window.addEventListener('pointercancel',pointerEnd)
  canvas.addEventListener('pointermove',event => {
    if (!look || event.pointerId !== look.id) return
    world.drag(game,event.clientX-look.x,event.clientY-look.y)
    look.x = event.clientX
    look.y = event.clientY
  })
  canvas.addEventListener('wheel',event => {
    event.preventDefault()
    world.zoom = clamp(world.zoom*Math.exp(event.deltaY*.00085),.57,2.35)
  },{passive:false})
  document.addEventListener('click',event => {
    const target = event.target as HTMLElement
    if (target === modal) {close();return}
    const button = target.closest<HTMLButtonElement>('button[data-act]')
    if (!button || button.disabled) return
    activate(button.dataset.act!,Number(button.dataset.index ?? -1),button.dataset.kind as Device | undefined)
  })
  window.addEventListener('resize',() => {
    world.resize()
    if (panel) world.draw(game,0)
  })
  frame(performance.now())
  document.getElementById('loading')!.remove()
}

start().catch(error => {
  console.error(error)
  writeText('loading','Dustwake could not start. Enable WebGL 2 and reload the game.')
})
