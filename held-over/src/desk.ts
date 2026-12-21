import { icon, type Icon } from './icons.ts'
import {
  days,
  slots,
  rooms,
  WEEKENDS,
  PURCHASE,
  TRADITION,
  STAGGER,
  ENCORE,
  HOLD_COST,
  capacity,
  type Room,
  type Program,
  type Showing,
  dayOf,
  delay,
  eventFor,
  films,
  forecast,
  hasEncore,
  showtime,
} from './program.ts'
import { posterUrl } from './scene.ts'
import {
  cutoff,
  canHold,
  isPlaying,
  orders,
  SPEEDS,
  FEATURE,
  DOORS,
  type Game,
  type Report,
  type Session,
  type Performance,
} from './simulation.ts'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export function money(amount: number): string {
  return currency.format(amount)
}

export function signed(amount: number): string {
  return (amount > 0 ? '+' : '') + money(amount)
}

export function iconButton(action: string, shape: Icon, label: string): string {
  return `<button class="icon-button" data-action="${action}" title="${label}" aria-label="${label}">${icon(shape)}</button>`
}

export function heading(label: string): string {
  return `<div class="deck-title">${icon('star')}<h2>${label}</h2>${icon('star')}</div>`
}

function tabs(labels: readonly string[], selected: number, action: string): string {
  return `<div class="tabs ${action}">${labels.map((label, i) => `<button data-action="${action}" data-id="${i}" aria-pressed="${selected === i}">${label}</button>`).join('')}</div>`
}

export function account(program: Program): string {
  return `<button class="funds glass" data-action="books" title="Open the ledger">
    <span class="calendar">${icon('calendar')} Weekend ${program.weekend}${program.owned ? '' : `<small>/ ${WEEKENDS}</small>`}</span>
    <span class="balance">${icon('cash')} ${money(program.cash)}</span>
    <span class="target">${program.owned ? 'Rialto owner' : `Buy the Rialto · ${money(PURCHASE)}`}
      <span class="bar"><b style="width:${program.owned ? 100 : Math.min(100, Math.max(0, (program.cash * 100) / PURCHASE))}%"></b></span>
    </span></button>`
}

export function toolbar(sound: boolean): string {
  return `${iconButton('sound', sound ? 'sound' : 'mute', sound ? 'Mute sound' : 'Enable sound')}
    ${iconButton('help', 'help', 'How to play')}${iconButton('menu', 'menu', 'Game menu')}`
}

export function dock(game: Game): string {
  const { stage, program } = game
  return `<div class="glass"><button data-action="shop">${icon('shop')}<span>Renovate</span></button>
    <button data-action="books">${icon('ledger')}<span>Ledger</span></button></div>
    <div class="glass zoom">${iconButton('out', 'minus', 'Zoom out')}${iconButton('in', 'plus', 'Zoom in')}</div>
    ${stage === 'booking' && program.weekend > 1 ? `<button class="glass bulletin" data-action="event">${icon('calendar')}${eventFor(program.weekend).name}</button>` : ''}`
}

export function eventText(program: Program): string {
  const event = eventFor(program.weekend)
  if (!event.bonus) return 'Your first bill is ready. Select any show to change its film or ticket price.'
  const crowd = event.audience === 'All' ? 'all films' : `${event.audience.toLowerCase()} films`
  return `${Math.abs(event.bonus)}% ${event.bonus < 0 ? 'fewer' : 'more'} walk-ins for ${crowd} this weekend.`
}

function following(program: Program, show: Showing): string {
  const list = program.lists[show.index][films[show.title].audience]
  if (!list || !show.regulars) return ''
  const suffix = list.tradition ? 'Tradition' : `${list.streak}/${TRADITION}`
  return `<span class="streak">${icon('star')}${suffix}</span>`
}

function bookingRow(program: Program, index: number, room: Room): string {
  const booking = program.bill[index][room]
  const label = slots[index % slots.length]
  const time = showtime(index, delay(program, room))
  const button = `data-action="edit" data-id="${index}"`
  if (!booking)
    return `<button ${button} class="empty-show">${icon('plus')} Add ${label.toLowerCase()} <span>${time}</span></button>`
  const show = forecast(program, index, room, booking)
  return `<button ${button} class="show">
    <img class="poster" src="${posterUrl(booking.title)}" alt="">
    <span class="show-title"><span class="time">${time} ${following(program, show)}</span>
    <strong>${films[booking.title].title}</strong>
    <span class="facts">${icon('guests')} ${show.sold} / ${show.capacity} <i></i> ${money(show.price)} ticket</span></span>${icon('arrow')}</button>`
}

export function bookingDesk(program: Program, day: number, room: Room): string {
  const studio = program.improvements.studio
  let rows = ''
  let count = 0
  for (let slot = 0; slot < slots.length; slot++) {
    const index = day * slots.length + slot
    if (slot === ENCORE && !hasEncore(program, index, room)) continue
    rows += bookingRow(program, index, room)
  }
  for (const pair of program.bill) count += Number(!!pair[0]) + Number(!!pair[1])
  return `<div class="paper ${studio ? 'expanded' : ''}">
    ${heading('Showtimes')}
    ${tabs(days, day, 'day')}
    ${studio ? tabs(rooms, room, 'room') : ''}
    <div class="scroll rows">${rows}
    ${room ? `<button class="stagger" data-action="stagger" aria-pressed="${program.stagger}">${icon(program.stagger ? 'check' : 'clock')} Stagger by ${STAGGER} min</button>` : ''}
    </div>
    <footer><div class="caption">${count ? `${count} shows this weekend` : 'No shows booked'}<button data-action="books">Forecast ${icon('arrow')}</button></div>
    <button class="primary" data-action="open">${count ? 'Open doors' : 'Stay closed'} ${icon('play')}</button></footer></div>`
}

function liveRow(show: Performance): string {
  return `<section class="live-show"><div class="show"><img class="poster" src="${posterUrl(show.title)}" alt="">
    <div class="show-title"><span class="time">${rooms[show.room]} · ${showtime(show.index, show.offset)}</span>
    <strong>${films[show.title].title}</strong><span class="facts">${icon('ticket')}<span class="tickets"></span></span></div></div>
    <div class="meter"><span class="remaining"></span><span class="filled"></span></div>
    <div class="bar"><b></b></div>
    <div class="meter"><span class="wrappers"></span>
    <button class="hold" data-action="hold" data-id="${show.room}" title="Delay this film five minutes for $25"></button></div></section>`
}

function liveDesk(game: Game, session: Session): string {
  const total = game.program.bill.filter((pair) => pair[0] || pair[1]).length
  const slot = game.program.bill.slice(0, session.index + 1).filter((pair) => pair[0] || pair[1]).length
  return `<div class="paper service ${session.shows.length === 2 ? 'expanded' : ''}" data-session="${session.index}">
    ${heading(`${days[dayOf(session.index)]} ${slots[session.index % slots.length].toLowerCase()}`)}
    <div class="ribbon"><span>Session ${slot} of ${total}</span><strong></strong></div>
    <div class="scroll">${session.shows.map(liveRow).join('')}</div>
    <div class="duty"><div class="meter"><span>${icon('popcorn')} <span class="line"></span></span><span>${game.program.improvements.register ? '2 registers' : '1 register'}</span></div>
    <span class="eyebrow">Usher duty</span>
    ${tabs([`${icon('broom')} Sweep`, `${icon('popcorn')} Pack`], Number(game.onCounter), 'duty-choice')}
    <div class="advice"></div></div>
    <footer><div class="speeds"><button class="primary" data-action="pause"></button>
    ${SPEEDS.map((rate) => `<button data-action="speed" data-id="${rate}">${rate}×</button>`).join('')}</div></footer></div>`
}

function updateRow(row: HTMLElement, show: Performance, minute: number): void {
  const remaining = cutoff(show) - minute
  const waiting = minute < DOORS + show.offset
  const served = show.servedAt.length
  const finished = remaining <= 0
  const state = waiting
    ? 'Doors soon'
    : isPlaying(show, minute)
      ? 'Now playing'
      : finished
        ? 'Credits'
        : `${remaining} min to film`
  row.querySelector('.tickets')!.textContent = `${show.admitted * show.party} / ${show.capacity} tickets`
  row.querySelector('.remaining')!.textContent = state
  row.querySelector('.filled')!.textContent = `${served} filled · ${money(served * show.margin)}`
  const progress = (minute - show.offset - DOORS) / (cutoff(show) - show.offset - DOORS)
  row.querySelector<HTMLElement>('.bar b')!.style.width = `${Math.max(0, Math.min(1, progress)) * 100}%`
  const floor = row.querySelector('.wrappers')!
  floor.className = show.wrappers ? 'wrappers bad' : 'wrappers good'
  floor.textContent = show.wrappers ? (finished ? 'Left untidy' : `${show.wrappers} to sweep`) : 'Clean floor'
  const hold = row.querySelector<HTMLButtonElement>('.hold')!
  hold.disabled = !canHold(show, minute)
  hold.textContent = finished
    ? `${orders(show) - served} missed`
    : show.held
      ? 'Held 5 min'
      : `+5 min · ${money(HOLD_COST)}`
}

// Keep the controls mounted through every tick, including at 10× while a finger is down.
export function updateService(
  desk: HTMLElement,
  game: Game,
  session: Session,
  paused: boolean,
  speed: number,
): void {
  if (desk.firstElementChild?.getAttribute('data-session') !== String(session.index))
    desk.innerHTML = liveDesk(game, session)
  const rush = session.shows.some((show) => session.minute < cutoff(show))
  const status = session.shows.every((show) => session.minute >= cutoff(show) + FEATURE)
    ? 'House clearing'
    : 'Enjoy the show'
  desk.querySelector('.ribbon strong')!.textContent = paused ? 'Paused' : rush ? 'Doors open' : status
  const rows = desk.querySelectorAll<HTMLElement>('.live-show')
  session.shows.forEach((show, i) => updateRow(rows[i], show, session.minute))
  desk.querySelector('.line')!.textContent = `${session.line.length} in line`
  const messy = session.shows.some((show) => show.wrappers && session.minute < cutoff(show))
  const tip = game.onCounter
    ? messy
      ? 'Sweep before the film to keep regulars.'
      : 'Packing an extra order every 2 min.'
    : 'Sweep keeps floors clean. Pack to serve faster.'
  desk.querySelector('.advice')!.textContent = rush ? tip : 'Usher duty carries into the next show.'
  for (const button of desk.querySelectorAll<HTMLButtonElement>(
    '[data-action="duty-choice"], [data-action="speed"]',
  )) {
    const selected = button.dataset.action === 'speed' ? speed : Number(game.onCounter)
    button.setAttribute('aria-pressed', String(button.dataset.id === String(selected)))
  }
  const pause = desk.querySelector<HTMLButtonElement>('[data-action="pause"]')!
  if (pause.dataset.paused !== String(paused)) {
    pause.dataset.paused = String(paused)
    pause.innerHTML = `${icon(paused ? 'play' : 'pause')}${paused ? 'Resume' : 'Pause'}`
  }
}

export function metric(label: string, value: string, style = ''): string {
  return `<div class="metric ${style}"><span>${label}</span><strong>${value}</strong></div>`
}

export function totals(report: Report): string {
  return (
    metric('Ticket sales', money(report.tickets)) +
    metric('Film rentals', money(-report.rentals)) +
    metric('Snack margin', money(report.snacks)) +
    metric('Rent & wages', money(-report.rent - report.wages)) +
    (report.overtime ? metric('Overtime', money(-report.overtime)) : '') +
    metric('Weekend profit', signed(report.net), `sum ${report.net < 0 ? 'bad' : 'good'}`)
  )
}

export function reportDesk(game: Game, report: Report): string {
  const won = game.stage === 'owner'
  const lost = game.stage === 'closed' || game.stage === 'sold'
  const name = won ? 'The Rialto is yours' : lost ? 'Last picture show' : 'Sunday night'
  const action = lost ? 'New game' : won ? 'Keep playing' : `Book weekend ${report.weekend + 1}`
  const note = won
    ? `You paid ${money(PURCHASE)} for the building. No more rent.`
    : game.stage === 'closed'
      ? 'The till ran dry after paying the bills. The Rialto has closed.'
      : game.stage === 'sold'
        ? `The landlord sold the theater. You were ${money(PURCHASE - game.program.cash)} short.`
        : `${report.guests} guests · ${report.traditions} traditions`
  const remaining = WEEKENDS - report.weekend
  const pace =
    !lost && !game.program.owned && remaining > 0 ? Math.ceil((PURCHASE - game.program.cash) / remaining) : null
  return `<div class="paper report">${heading(name)}<div class="scroll"><p class="center">Weekend ${report.weekend} · The Rialto</p>
    <div class="figures">${totals(report)}</div><p class="center note">${note}</p>
    ${metric('Missed orders', String(report.missed))}${metric('Guests turned away', String(report.refused))}${metric('Untidy shows', String(report.dirty))}
    ${pace === null ? '' : `<p class="note center">${pace > 0 ? `Save ${money(pace)} per weekend to buy the Rialto.` : `Keep at least ${money(PURCHASE)} through weekend ${WEEKENDS}.`}</p>`}</div>
    <footer><button class="link" data-action="books">View receipts ${icon('arrow')}</button>
    <button class="primary" data-action="${lost ? 'restart' : 'next'}">${action} ${icon('arrow')}</button></footer></div>`
}

export function roomName(program: Program, room: Room): string {
  return `${rooms[room]} · ${capacity(program, room)} seats`
}
