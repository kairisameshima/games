import {
  TRADITION,
  WEEKENDS,
  PURCHASE,
  HOLD_COST,
  audiences,
  bills,
  films,
  getsList,
  lineup,
  newProgram,
  upgrades,
  type Following,
  type GuestList,
  type Program,
  type Showing,
  type Upgrade,
  type Room,
} from './program.ts'

export const DOORS = -20
export const TRAILERS = 5
export const HOLD = 5
export const FEATURE = 7
export const EXIT = 4
export const TICK_MS = 640
export const SPEEDS = [1, 3, 10] as const
const arrivalMinutes = [-20, -16, -12, -8, -4]
const maxRegulars = 40
const wrapperFrequency = 5

export interface Performance extends Showing {
  admitted: number
  servedAt: number[]
  wrappers: number
  held: boolean
}
export interface Session {
  index: number
  minute: number
  shows: Performance[]
  line: Room[]
}
export interface Report {
  weekend: number
  receipts: Performance[]
  tickets: number
  rentals: number
  snacks: number
  overtime: number
  wages: number
  rent: number
  net: number
  guests: number
  missed: number
  refused: number
  dirty: number
  traditions: number
}
export type Stage = 'booking' | 'service' | 'report' | 'closed' | 'sold' | 'owner'
export interface Game {
  program: Program
  stage: Stage
  session: Session | null
  onCounter: boolean
  finished: Performance[]
  last: Report | null
}

export function newGame(): Game {
  return { program: newProgram(), stage: 'booking', session: null, onCounter: false, finished: [], last: null }
}

export function improve(game: Game, upgrade: Upgrade): void {
  const { program } = game
  if (game.stage !== 'booking' || program.improvements[upgrade] || program.cash < upgrades[upgrade].cost) return
  program.cash -= upgrades[upgrade].cost
  program.improvements[upgrade] = true
}

export function cutoff(show: Performance): number {
  return show.offset + TRAILERS + (show.held ? HOLD : 0)
}

export function canHold(show: Performance, minute: number): boolean {
  return !show.held && minute >= DOORS + show.offset && minute < cutoff(show)
}

export function hold(game: Game, room: Room): void {
  const session = game.session
  const show = session?.shows.find((item) => item.room === room)
  if (session && show && canHold(show, session.minute)) show.held = true
}

export function orders(show: Showing): number {
  return show.sold / show.party
}

export function profit(show: Performance): number {
  return show.tickets - show.rental + show.servedAt.length * show.margin - (show.held ? HOLD_COST : 0)
}

export function isPlaying(show: Performance, minute: number): boolean {
  return minute >= cutoff(show) && minute < cutoff(show) + FEATURE
}

export function entryMinute(show: Showing, partyIndex: number): number {
  return show.offset + arrivalMinutes[Math.floor((partyIndex * arrivalMinutes.length) / orders(show))]
}

function admit(session: Session): void {
  for (const show of session.shows) {
    while (show.admitted < orders(show) && entryMinute(show, show.admitted) === session.minute) {
      session.line.push(show.room)
      show.admitted++
    }
  }
}

function startNext(game: Game, from: number): void {
  for (let index = from; index < game.program.bill.length; index++) {
    const shows = lineup(game.program, index).map((show) => ({
      ...show,
      admitted: 0,
      servedAt: [],
      wrappers: 0,
      held: false,
    }))
    if (!shows.length) continue
    game.session = { index, shows, minute: DOORS + shows[0].offset, line: [] }
    admit(game.session)
    return
  }
  settle(game)
}

export function openDoors(game: Game): void {
  if (game.stage !== 'booking') return
  game.stage = 'service'
  game.onCounter = false
  startNext(game, 0)
}

function serve(session: Session, count: number): void {
  for (let order = 0; order < count && session.line.length; order++) {
    const room = session.line.shift()
    const show = session.shows.find((item) => item.room === room)!
    show.servedAt.push(session.minute + 1)
    if (show.servedAt.length % wrapperFrequency === 0) show.wrappers++
  }
}

function sweep(session: Session): void {
  let next: Performance | undefined
  for (const show of session.shows) {
    if (!show.wrappers || session.minute >= cutoff(show)) continue
    if (!next || cutoff(show) < cutoff(next)) next = show
  }
  if (next) next.wrappers--
}

export function tick(game: Game): void {
  const session = game.session
  if (!session) return
  const cashiers = game.program.improvements.register ? 2 : 1
  serve(session, cashiers + (game.onCounter && session.minute % 2 === 0 ? 1 : 0))
  if (!game.onCounter) sweep(session)
  session.minute++
  let finished = true
  for (const show of session.shows) {
    if (session.minute === cutoff(show)) session.line = session.line.filter((room) => room !== show.room)
    if (session.minute < cutoff(show) + FEATURE + EXIT) finished = false
  }
  if (!finished) {
    admit(session)
    return
  }
  game.finished.push(...session.shows)
  startNext(game, session.index + 1)
}

function attendance(show: Performance, previous?: Following): Following {
  const clean = !show.wrappers
  const streak = clean ? (previous?.streak ?? 0) + 1 : 0
  const returning = clean ? show.sold : Math.floor(orders(show) / 2) * show.party
  return {
    film: show.title,
    regulars: Math.min(maxRegulars, returning),
    streak,
    tradition: !!previous?.tradition || streak >= TRADITION,
  }
}

function nextList(previous: GuestList, shows: Performance[]): GuestList {
  const next: GuestList = {}
  for (const audience of audiences) {
    const list = previous[audience]
    const matching = shows.filter((show) => films[show.title].audience === audience && show.sold > 0)
    const chosen = matching.find((show) => show.title === list?.film) ?? matching[0]
    if (chosen) {
      const other = matching.find((show) => show.room !== chosen.room)
      const carries = list && getsList(list, chosen.title, chosen.room, other?.title)
      const following = attendance(chosen, carries ? list : undefined)
      if (following.regulars) next[audience] = following
    } else if (list?.tradition) {
      const size = audience === 'Family' ? 4 : 2
      const regulars = size * Math.floor(list.regulars / (2 * size))
      if (regulars) next[audience] = { ...list, regulars, streak: 0 }
    }
  }
  return next
}

function settle(game: Game): void {
  const { program, finished } = game
  const costs = bills(program)
  const report: Report = {
    ...costs,
    weekend: program.weekend,
    receipts: finished,
    tickets: 0,
    rentals: 0,
    snacks: 0,
    overtime: 0,
    net: -costs.rent - costs.wages,
    guests: 0,
    missed: 0,
    refused: 0,
    dirty: 0,
    traditions: 0,
  }
  for (const show of finished) {
    report.tickets += show.tickets
    report.rentals += show.rental
    report.snacks += show.servedAt.length * show.margin
    report.overtime += show.held ? HOLD_COST : 0
    report.net += profit(show)
    report.guests += show.sold
    report.missed += orders(show) - show.servedAt.length
    report.refused += show.turnedAway
    if (show.wrappers) report.dirty++
  }
  program.lists = program.lists.map((list, index) =>
    nextList(
      list,
      finished.filter((show) => show.index === index),
    ),
  )
  for (const list of program.lists) {
    for (const crowd of Object.values(list)) if (crowd.tradition) report.traditions++
  }
  game.session = null
  game.last = report
  game.finished = []
  program.cash += report.net
  if (program.cash < 0) game.stage = 'closed'
  else if (!program.owned && program.weekend === WEEKENDS) {
    if (program.cash >= PURCHASE) {
      program.cash -= PURCHASE
      program.owned = true
      game.stage = 'owner'
    } else game.stage = 'sold'
  } else game.stage = 'report'
}

export function nextWeekend(game: Game): void {
  if (game.stage !== 'report' && game.stage !== 'owner') return
  game.stage = 'booking'
  game.program.weekend++
}
