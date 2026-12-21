import './style.css'
import { CinemaAudio, type Mode } from './audio.ts'
import { account, bookingDesk, dock, updateService, reportDesk, toolbar } from './desk.ts'
import { icon } from './icons.ts'
import {
  conflict,
  days,
  dayOf,
  schedule,
  slots,
  titles,
  upgrades,
  type Price,
  type Room,
  type Title,
  type Upgrade,
} from './program.ts'
import { Scene } from './scene.ts'
import {
  booksSheet,
  bulletin,
  filmSheet,
  helpSheet,
  previewReport,
  sheet,
  shopSheet,
  type Selection,
} from './sheets.ts'
import {
  TICK_MS,
  cutoff,
  hold,
  improve,
  isPlaying,
  newGame,
  nextWeekend,
  openDoors,
  tick,
  type Game,
} from './simulation.ts'

const saveKey = 'held-over:campaign:2'
const desk = document.querySelector<HTMLElement>('#desk')!
const funds = document.querySelector<HTMLElement>('#funds')!
const tools = document.querySelector<HTMLElement>('#tools')!
const actions = document.querySelector<HTMLElement>('#dock')!
const dialog = document.querySelector<HTMLDialogElement>('#sheet')!
const notice = document.querySelector<HTMLElement>('#notice')!
const scene = new Scene(document.querySelector('canvas')!, document.querySelector('#view')!)
const audio = new CinemaAudio()
let saved = true
let game = load()
let day = 0
let room: Room = 0
let selection: Selection | null = null
let sound = false
let paused = game.stage === 'service'
let speed = 1
let clock = 0
let lastFrame = 0
let lastDraw = 0
let toastTimer = 0

function notify(text: string): void {
  notice.textContent = text
  notice.classList.add('visible')
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => notice.classList.remove('visible'), 3200)
}

function load(): Game {
  try {
    const raw = localStorage.getItem(saveKey)
    if (raw) return JSON.parse(raw) as Game
  } catch (error) {
    console.warn('Cannot load the Rialto campaign', error)
    saved = false
  }
  return newGame()
}

function save(): void {
  if (!saved) return
  try {
    localStorage.setItem(saveKey, JSON.stringify(game))
  } catch (error) {
    console.warn('Cannot save the Rialto campaign', error)
    notify('Browser storage unavailable. Progress is temporary.')
    saved = false
  }
}

function present(html: string, kind = ''): void {
  const position = dialog.querySelector('.sheet-body')?.scrollTop ?? 0
  const active = document.activeElement as HTMLElement | null
  const focus = active?.closest('dialog') ? active.dataset : undefined
  dialog.className = kind
  dialog.innerHTML = html
  if (!dialog.open) dialog.showModal()
  else if (kind === 'editor') {
    if (focus)
      dialog
        .querySelector<HTMLElement>(`[data-action="${focus.action}"][data-id="${focus.id}"]`)
        ?.focus({ preventScroll: true })
    dialog.querySelector('.sheet-body')!.scrollTop = position
  } else dialog.scrollTop = 0
}

function dismiss(): void {
  dialog.close()
  selection = null
}

function showMenu(): void {
  present(
    sheet(
      'The Rialto Cinema',
      'Game menu',
      `<p>${saved ? 'Progress saves automatically in this browser.' : 'Browser storage unavailable. This session will not be saved.'}</p>
    <button class="menu-item" data-action="help">${icon('help')} How to play</button>
    <button class="menu-item" data-action="restart">${icon('calendar')} New game</button>
    <button class="menu-item" data-action="dismiss">${icon('arrow')} Return to game</button>`,
      '',
    ),
    'compact',
  )
}

function confirmAction(title: string, text: string, action: string, label: string): void {
  present(
    sheet(
      'The Rialto Cinema',
      title,
      `<p>${text}</p>`,
      `<button class="link" data-action="dismiss">Cancel</button><button class="primary" data-action="${action}">${label}</button>`,
    ),
    'compact',
  )
}

function drawDesk(): void {
  if (game.session) {
    updateService(desk, game, game.session, paused, speed)
  } else {
    desk.innerHTML = game.stage === 'booking' ? bookingDesk(game.program, day, room) : reportDesk(game, game.last!)
  }
}

function soundtrack(): Mode {
  const session = game.session
  if (session) return session.shows.some((show) => isPlaying(show, session.minute)) ? 'film' : 'rush'
  return game.stage === 'booking' ? 'lobby' : 'report'
}

function render(): void {
  funds.innerHTML = account(game.program)
  tools.innerHTML = toolbar(sound)
  actions.innerHTML = dock(game)
  drawDesk()
  audio.setMode(soundtrack())
}

function publish(): void {
  clock = 0
  paused = false
  openDoors(game)
  audio.play('doors')
  save()
  render()
}

function edit(index: number): void {
  const booking = game.program.bill[index][room]
  const title = booking?.title ?? titles.find((key) => !conflict(game.program, index, room, key))!
  selection = { index, room, title, price: booking?.price ?? 10 }
  present(filmSheet(game.program, selection), 'editor')
}

function changeBooking(clear: boolean): void {
  if (!selection) return
  const { index, room: target, title, price } = selection
  schedule(game.program, index, target, clear ? null : { title, price })
  dismiss()
  audio.play('ticket')
  save()
  render()
}

function act(action: string, value: string): void {
  const program = game.program
  const id = Number(value)
  if (action !== 'sound') audio.play('tap')
  switch (action) {
    case 'sound':
      sound = !sound
      audio.setEnabled(sound)
      tools.innerHTML = toolbar(sound)
      return
    case 'dismiss':
      dismiss()
      return
    case 'menu':
      showMenu()
      return
    case 'help':
      present(helpSheet())
      return
    case 'books':
    case 'last': {
      const preview = action === 'books' && (game.stage === 'booking' || game.stage === 'service')
      present(booksSheet(game, preview ? previewReport(game) : game.last!, preview))
      return
    }
    case 'shop':
      present(shopSheet(game))
      return
    case 'improve': {
      const key = value as Upgrade
      improve(game, key)
      if (key === 'studio') room = 1
      dismiss()
      audio.play('upgrade')
      notify(`${upgrades[key].name} · Installed`)
      break
    }
    case 'in':
    case 'out':
      scene.magnify(action === 'in' ? 1 : -1)
      return
    case 'event':
      present(bulletin(program))
      return
    case 'day':
      day = id
      drawDesk()
      return
    case 'room':
      room = id as Room
      drawDesk()
      return
    case 'stagger':
      program.stagger = !program.stagger
      break
    case 'edit':
      edit(id)
      return
    case 'price':
    case 'film':
      if (selection) {
        if (action === 'film') selection.title = value as Title
        else selection.price = id as Price
        present(filmSheet(program, selection), 'editor')
      }
      return
    case 'book':
    case 'clear':
      changeBooking(action === 'clear')
      return
    case 'open': {
      const dark = days.filter(
        (_, index) =>
          !program.bill.slice(index * slots.length, (index + 1) * slots.length).some((pair) => pair[0] || pair[1]),
      )
      if (dark.length)
        confirmAction(
          'Leave the lights off?',
          `No shows on ${dark.join(', ')}. You’ll save wages on those days.${program.owned ? '' : ' Weekend rent is still due.'}`,
          'confirm-open',
          'Continue',
        )
      else publish()
      return
    }
    case 'confirm-open':
      dismiss()
      publish()
      return
    case 'pause':
      paused = !paused
      drawDesk()
      return
    case 'speed':
      speed = id
      drawDesk()
      return
    case 'duty-choice':
      game.onCounter = id === 1
      break
    case 'hold':
      hold(game, id as Room)
      break
    case 'next':
      nextWeekend(game)
      day = 0
      room = 0
      present(bulletin(program))
      break
    case 'restart':
      confirmAction(
        'Start over?',
        'Replace this campaign with a fresh opening weekend. Your existing progress will be lost.',
        'reset',
        'New game',
      )
      return
    case 'reset':
      dismiss()
      game = newGame()
      day = 0
      room = 0
      speed = 1
      clock = 0
      scene.magnify(-2)
      break
    default:
      return
  }
  save()
  render()
}

function advance(): void {
  const session = game.session!
  tick(game)
  if (game.session !== session) {
    if (game.stage === 'owner') audio.play('win')
    else if (game.stage === 'sold' || game.stage === 'closed') audio.play('loss')
    else if (game.session) audio.play('doors')
    save()
    render()
    return
  }
  if (session.shows.some((show) => session.minute === cutoff(show))) audio.play('projector')
  else if (session.shows.some((show) => session.minute === cutoff(show) + 5 && show.sold > 0))
    audio.play('applause')
  else if (session.shows.some((show) => show.servedAt.at(-1) === session.minute)) audio.play('snack')
  if (session.minute % 5 === 0) save()
  audio.setMode(soundtrack())
  drawDesk()
}

function frame(now: number): void {
  const delta = Math.min(250, now - lastFrame)
  lastFrame = now
  const frozen = paused || dialog.open || document.hidden
  if (game.session && !frozen) {
    clock += delta * speed
    while (game.session && clock >= TICK_MS) {
      clock -= TICK_MS
      advance()
    }
  }
  if (now - lastDraw >= 1000 / 31) {
    scene.draw(
      game,
      game.session ? dayOf(game.session.index) : day,
      frozen ? 0 : Math.min(100, now - lastDraw),
      clock / TICK_MS,
    )
    lastDraw = now
  }
  requestAnimationFrame(frame)
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return
  const button = event.target.closest('button')
  if (button?.dataset.action && !button.disabled) act(button.dataset.action, button.dataset.id ?? '')
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect()
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dismiss()
  }
})
document.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && game.session && !dialog.open && !event.repeat) {
    event.preventDefault()
    act('pause', '')
  }
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.session) {
    paused = true
    save()
    drawDesk()
  }
})
window.addEventListener('pagehide', save)
render()
if (!saved) notify('Browser storage unavailable. Progress is temporary.')
scene
  .prepare()
  .then(() => requestAnimationFrame(frame))
  .catch((error: unknown) => {
    console.error('Could not open the Rialto', error)
    notify('The theater could not load. Please refresh.')
  })
