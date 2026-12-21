import { iconButton, eventText, metric, money, roomName, signed, totals } from './desk.ts'
import { icon, type Icon } from './icons.ts'
import {
  ENCORE,
  MATINEE,
  PURCHASE,
  HOLD_COST,
  WEEKENDS,
  TRADITION,
  type Title,
  type Program,
  type Price,
  type Room,
  type Upgrade,
  type Film,
  days,
  dayOf,
  delay,
  slots,
  films,
  titles,
  prices,
  conflict,
  showtime,
  eventFor,
  forecast,
  upgrades,
  isPair,
  companion,
  rooms,
  maxShortFeature,
} from './program.ts'
import { posterUrl } from './scene.ts'
import { type Game, type Report, type Performance, openDoors, tick, profit, orders } from './simulation.ts'

export interface Selection {
  index: number
  room: Room
  title: Title
  price: Price
}

export function sheet(kicker: string, name: string, body: string, footer = ''): string {
  return `<div class="sheet-head"><div><div class="eyebrow">${kicker}</div><h2 id="sheet-title">${name}</h2></div>${iconButton('dismiss', 'close', 'Close')}</div>
    <div class="sheet-body">${body}</div>${footer ? `<footer>${footer}</footer>` : ''}`
}

function bookingNote(program: Program, selection: Selection): string {
  const { index, title, room } = selection
  const film = films[title]
  const list = program.lists[index][film.audience]
  const notes: string[] = []
  if (isPair(index)) {
    if (title === 'velocity') notes.push('Prime deal: books Friday and Saturday together.')
    else if (program.bill[index][room]?.title === 'velocity')
      notes.push(`Replacing this film also clears ${days[dayOf(companion(index))]} prime.`)
  }
  if (index % slots.length === MATINEE) {
    if (film.length <= maxShortFeature) notes.push('Short feature. Leaves time for a 4 pm encore.')
    else if (program.bill[index + ENCORE][room]) notes.push('Long feature. This removes the 4 pm encore.')
  }
  if (list?.tradition) notes.push(`${film.audience} tradition · ${list.regulars} regulars on the list.`)
  else if (list?.film === title) notes.push(`${list.streak} of ${TRADITION} clean shows toward a tradition.`)
  if (film.audience === 'Family') notes.push('Families need four seats together.')
  return notes.join(' ')
}

function dealText(film: Film): string {
  return 'percent' in film.deal ? `${film.deal.percent}% of tickets` : `${money(film.deal.fee)} flat fee`
}

export function filmSheet(program: Program, selection: Selection): string {
  const { index, room, title, price } = selection
  const film = films[title]
  const current = program.bill[index][room]
  const estimate = forecast(program, index, room, { title, price })
  const options = titles
    .filter((key) => films[key].release <= program.weekend)
    .map((key) => {
      const reason = conflict(program, index, room, key)
      const guests = reason ? 0 : forecast(program, index, room, { title: key, price }).sold
      return `<button data-action="film" data-id="${key}" aria-pressed="${key === title}" ${reason ? 'disabled' : ''}>
      <img class="poster" alt="${films[key].title}" src="${posterUrl(key)}">
      <small>${reason ?? `${icon('guests')} ${guests}`}</small></button>`
    })
    .join('')
  const note = bookingNote(program, selection)
  const paired = isPair(index) && current?.title === 'velocity'
  const clear = paired
    ? 'Clear both nights'
    : index % slots.length === MATINEE && program.bill[index + ENCORE][room]
      ? 'Clear both shows'
      : 'Clear slot'
  const body = `<div class="rack">${options}</div>
    <div class="synopsis"><h3>${film.title}</h3><p>${film.line}</p>
    <div class="details">${film.audience} · ${film.length} min · ${dealText(film)}</div></div>
    <div class="price"><strong>Ticket price</strong><div class="tabs">${prices.map((cost) => `<button data-action="price" data-id="${cost}" aria-pressed="${cost === price}">${money(cost)}</button>`).join('')}</div></div>
    <div class="figures">${metric('Expected guests', `${estimate.sold} / ${estimate.capacity}`)}
    <div class="detail">${estimate.walkIns} walk-ins · ${estimate.regulars} regulars · ${estimate.friends} friends${estimate.turnedAway ? ` · ${estimate.turnedAway} turned away` : ''}</div>
    ${metric('Tickets after rental', money(estimate.tickets - estimate.rental))}
    ${metric('Potential snack margin', `Up to ${money(orders(estimate) * estimate.margin)}`)}</div>
    ${note ? `<p class="note">${note}</p>` : ''}`
  const actions = `${current ? `<button class="link" data-action="clear">${clear}</button>` : ''}<button class="primary" data-action="book">${icon('ticket')} Book show</button>`
  return sheet(
    roomName(program, room),
    `${days[dayOf(index)]} · ${showtime(index, delay(program, room))}`,
    body,
    actions,
  )
}

function receipt(show: Performance): string {
  const served = show.servedAt.length
  const missed = orders(show) - served
  return `<details><summary><span><small>${days[dayOf(show.index)]} · ${showtime(show.index, show.offset)} · ${rooms[show.room]}</small>${films[show.title].title}</span>
    <b class="${profit(show) < 0 ? 'bad' : 'good'}">${signed(profit(show))}</b>${icon('arrow')}</summary>
    ${metric(`${show.sold} tickets × ${money(show.price)}`, money(show.tickets))}${metric('Film rental', money(-show.rental))}
    ${metric(`${served} orders × ${money(show.margin)}`, money(served * show.margin))}${show.held ? metric('Overtime', money(-HOLD_COST)) : ''}
    <p class="detail">${show.turnedAway ? `${show.turnedAway} guests couldn’t find seats. ` : ''}${missed ? `${missed} orders missed when the feature began. ` : 'Everyone got snacks. '}${show.wrappers ? 'Messy room. Only half the crowd will return.' : 'Clean room.'}</p></details>`
}

export function booksSheet(game: Game, report: Report, preview: boolean): string {
  const strategy = game.onCounter && game.session ? 'packing orders' : 'sweeping'
  const intro = preview
    ? `Whole weekend with the usher ${strategy} and no additional holds.`
    : `Rent ${money(report.rent)} · Wages ${money(report.wages)} · ${report.guests} tickets sold`
  return sheet(
    `Weekend ${report.weekend} · ${preview ? 'Forecast' : 'Final accounts'}`,
    preview ? 'Weekend forecast' : 'The ledger',
    `${game.stage === 'booking' && game.last ? `<div class="tabs"><button data-action="books" aria-pressed="${preview}">Forecast</button><button data-action="last" aria-pressed="${!preview}">Last weekend</button></div>` : ''}
    <p>${intro}</p><div class="figures">${totals(report)}</div>
    ${preview ? metric('Cash after bills', money(game.program.cash + report.net)) : ''}
    <h3>By screening</h3>${report.receipts.map(receipt).join('') || '<p>No screenings this weekend.</p>'}`,
  )
}

export function previewReport(game: Game): Report {
  const estimate = structuredClone(game)
  if (estimate.stage === 'booking') openDoors(estimate)
  while (estimate.session) tick(estimate)
  return estimate.last!
}

export function shopSheet(game: Game): string {
  const { program } = game
  const icons: Record<Upgrade, Icon> = { register: 'popcorn', balcony: 'seat', studio: 'film' }
  const options = (Object.keys(upgrades) as Upgrade[])
    .map((key) => {
      const { cost, effect, name } = upgrades[key]
      const bought = program.improvements[key]
      const enabled = !bought && program.cash >= cost && game.stage === 'booking'
      return `<div class="improvement"><span>${icon(icons[key])}</span><div><h3>${name}</h3><p>${effect}</p></div>
      <button data-action="improve" data-id="${key}" aria-label="${name} · ${bought ? 'Installed' : money(cost)}" ${enabled ? '' : 'disabled'}>${bought ? icon('check') : money(cost)}</button></div>`
    })
    .join('')
  return sheet(
    `Available cash · ${money(program.cash)}`,
    'Renovate the Rialto',
    `<p>${game.stage === 'booking' ? 'Choose a price to buy. Renovations are permanent and come out of your cash.' : 'Renovations are available at the booking desk between weekends.'}</p>${options}`,
  )
}

export function bulletin(program: Program): string {
  const event = eventFor(program.weekend)
  const newTitle = titles.find((title) => films[title].release === program.weekend)
  const list = program.lists
    .flatMap((guestList, index) =>
      Object.values(guestList).map((crowd) =>
        metric(
          `${days[dayOf(index)]} ${slots[index % slots.length].toLowerCase()} · ${films[crowd.film].audience}`,
          `${crowd.regulars} ${crowd.tradition ? '★' : `(${crowd.streak}/${TRADITION})`}`,
        ),
      ),
    )
    .join('')
  return sheet(
    `Weekend ${program.weekend} · Around town`,
    event.name,
    `<p>${eventText(program)}</p>${newTitle ? `<div class="premiere"><img class="poster" src="${posterUrl(newTitle)}" alt=""><div><div class="eyebrow">New release</div><h3>${films[newTitle].title}</h3><p>${films[newTitle].line}</p></div></div>` : ''}
    <h3>Guest lists</h3><p>Three clean shows in a row make a tradition. Its regulars will follow a new film for the same audience in that slot.</p>
    ${list || '<p>No regulars yet.</p>'}`,
    '<button class="primary" data-action="dismiss">Plan the weekend</button>',
  )
}

export function helpSheet(): string {
  return sheet(
    'Manager’s handbook',
    'How to play',
    `
    <p>Save <strong>${money(PURCHASE)}</strong> in ${WEEKENDS} weekends to buy the Rialto. The till is your savings. Spend carefully. If bills put you below zero the cinema closes.</p>
    <h3>Book the weekend</h3><p>Select any show to compare films and prices. Check all three days, then open the doors to play the whole weekend. A short matinee unlocks an extra show. An action premiere can tie up two prime evenings.</p>
    <p>Rent is $900 per weekend. Budget $150 in wages each day you open. Check the ledger to see if ticket sales and snacks will cover both.</p>
    <h3>Run the floor</h3><p>Every party queues for popcorn. A pair earns $4 and a family of four earns $10. One cashier serves one party a minute. Send the usher to pack extra orders, then switch back to sweep before the film starts.</p>
    <p>Holding a film costs $25 and adds five minutes. When the film starts, anyone still in line leaves without snacks. Space pauses. Change speed to watch or fast-forward.</p>
    <h3>Build a following</h3><p>Up to 40 guests return next weekend and bring up to 20 friends for the same title and time. Leave a mess and only half the crowd returns. After three consecutive clean shows, regulars try other films for the same audience in that slot. Miss the tradition and half drift away.</p>
    <h3>Grow the house</h3><p>Rentals take a cut of ticket sales or a flat fee, even for empty rooms. Action films draw smaller crowds as they age. Try extra shows, raise prices on sellouts or renovate to earn more.</p>
    <p>Progress saves in this browser. Use + to zoom and drag to explore. Escape closes this guide.</p>`,
    '<button class="primary" data-action="dismiss">Back to the Rialto</button>',
  )
}
