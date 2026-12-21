export const days = ['Friday', 'Saturday', 'Sunday'] as const
export const slots = ['Matinee', 'Encore', 'Prime', 'Late'] as const
export const rooms = ['Main house', 'Screen Two'] as const
export const audiences = ['Family', 'Action', 'Horror'] as const
export const prices = [8, 10, 12] as const
export type Price = (typeof prices)[number]
export type Audience = (typeof audiences)[number]
export type Room = 0 | 1
export const MATINEE = 0
export const ENCORE = 1
export const PRIME = 2
export const WEEKENDS = 12
export const PURCHASE = 45_000
export const HOLD_COST = 25
export const STAGGER = 10
export const TRADITION = 3
const startTimes = [14 * 60, 16 * 60, 19 * 60, 23 * 60 + 45]
const dayDemand = [90, 100, 80]
const priceDemand = { 8: 125, 10: 100, 12: 75 }
export const maxShortFeature = 95
const rent = 900
const wages = 150
const cashierWage = 40

export const upgrades = {
  register: {
    name: 'Second register',
    cost: 800,
    effect: 'Serve two orders a minute instead of one. Adds $40 in wages per open day.',
  },
  balcony: {
    name: 'Restore the balcony',
    cost: 1200,
    effect: 'Add two rows of ten seats to the main house. No extra wages.',
  },
  studio: {
    name: 'Reopen Screen Two',
    cost: 3200,
    effect: 'Book a second film in every slot. Its 30 seats share your lobby and staff.',
  },
}
export type Upgrade = keyof typeof upgrades

export interface Film {
  title: string
  audience: Audience
  length: number
  demand: [number, number, number, number]
  deal: { percent: number } | { fee: number }
  release: number
  line: string
}
export const films = {
  pigeon: {
    title: 'Pigeon for Mayor',
    audience: 'Family',
    length: 85,
    demand: [48, 24, 24, 4],
    deal: { percent: 45 },
    release: 1,
    line: 'One bird. Two wings. A whole city to win over.',
  },
  velocity: {
    title: 'Exit Velocity 6',
    audience: 'Action',
    length: 130,
    demand: [24, 16, 88, 28],
    deal: { percent: 65 },
    release: 1,
    line: 'The last car out of town is heading back in.',
  },
  lobster: {
    title: 'The Lobster Wore Black',
    audience: 'Horror',
    length: 92,
    demand: [2, 2, 12, 6],
    deal: { fee: 100 },
    release: 1,
    line: 'At midnight the tide comes in wearing a tux.',
  },
  ghost: {
    title: 'Ghost Light',
    audience: 'Horror',
    length: 105,
    demand: [4, 4, 30, 24],
    deal: { percent: 50 },
    release: 4,
    line: 'The theater is empty. Someone takes a bow.',
  },
  orchard: {
    title: 'The Last Orchard',
    audience: 'Family',
    length: 90,
    demand: [40, 24, 36, 4],
    deal: { fee: 180 },
    release: 6,
    line: 'A summer to save the trees her grandma planted.',
  },
  comet: {
    title: 'Comet Express',
    audience: 'Action',
    length: 115,
    demand: [24, 16, 72, 36],
    deal: { percent: 55 },
    release: 8,
    line: 'Next stop, the far side of the moon.',
  },
} satisfies Record<string, Film>
export type Title = keyof typeof films
export const titles = Object.keys(films) as Title[]

interface Event {
  name: string
  audience: Audience | 'All'
  bonus: number
}
const calendar: Event[] = [
  { name: 'Opening weekend', audience: 'All', bonus: 0 },
  { name: 'School break', audience: 'Family', bonus: 25 },
  { name: 'Road rally', audience: 'Action', bonus: 25 },
  { name: 'Fright festival', audience: 'Horror', bonus: 50 },
  { name: 'Rainy weekend', audience: 'All', bonus: 20 },
  { name: 'Harvest fair', audience: 'Family', bonus: 25 },
  { name: 'Beach weather', audience: 'All', bonus: -25 },
  { name: 'Meteor shower', audience: 'Action', bonus: 30 },
  { name: 'Full moon', audience: 'Horror', bonus: 50 },
  { name: 'School concerts', audience: 'Family', bonus: -25 },
  { name: 'Classic car meet', audience: 'Action', bonus: 25 },
  { name: 'Founders’ weekend', audience: 'All', bonus: 25 },
]

export interface Booking {
  title: Title
  price: Price
}
export interface Following {
  film: Title
  regulars: number
  streak: number
  tradition: boolean
}
export type GuestList = Partial<Record<Audience, Following>>
export interface Program {
  weekend: number
  cash: number
  owned: boolean
  improvements: Record<Upgrade, boolean>
  stagger: boolean
  bill: [Booking | null, Booking | null][]
  lists: GuestList[]
}
export interface Showing extends Booking {
  index: number
  room: Room
  capacity: number
  regulars: number
  friends: number
  walkIns: number
  sold: number
  turnedAway: number
  party: number
  margin: number
  rental: number
  tickets: number
  offset: number
}

export function newProgram(): Program {
  const opening: (Title | null)[] = ['pigeon', null, 'velocity', 'lobster']
  return {
    weekend: 1,
    cash: 1200,
    owned: false,
    improvements: { register: false, balcony: false, studio: false },
    stagger: true,
    bill: Array.from({ length: days.length * slots.length }, (_, index) => {
      const title = opening[index % slots.length]
      return [title ? { title, price: 10 } : null, null]
    }),
    lists: Array.from({ length: days.length * slots.length }, () => ({})),
  }
}

export function eventFor(weekend: number): Event {
  return calendar[(weekend - 1) % calendar.length]
}

export function dayOf(index: number): number {
  return Math.floor(index / slots.length)
}

export function showtime(index: number, offset = 0): string {
  const minutes = startTimes[index % slots.length] + offset
  const hour = Math.floor(minutes / 60) % 24
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

export function hasEncore(program: Program, index: number, room: Room): boolean {
  const first = program.bill[index - ENCORE][room]
  return !!first && films[first.title].length <= maxShortFeature
}

export function isPair(index: number): boolean {
  return index % slots.length === PRIME && dayOf(index) < 2
}

export function companion(index: number): number {
  return index === PRIME ? index + slots.length : index - slots.length
}

export function conflict(program: Program, index: number, room: Room, title: Title): string | null {
  if (films[title].release > program.weekend) return `Arrives weekend ${films[title].release}`
  const other = room === 0 ? 1 : 0
  if (
    program.bill[index][other]?.title === title ||
    (title === 'velocity' && isPair(index) && program.bill[companion(index)][other]?.title === title)
  ) {
    return `Only print in ${rooms[other]}`
  }
  return null
}

export function schedule(program: Program, index: number, room: Room, booking: Booking | null): void {
  if (room === 1 && !program.improvements.studio) return
  if (index % slots.length === ENCORE && !hasEncore(program, index, room)) return
  if (booking && conflict(program, index, room, booking.title)) return
  if (isPair(index)) {
    const linked = program.bill[companion(index)]
    if (booking?.title === 'velocity' && linked[room]?.title !== 'velocity') linked[room] = { ...booking }
    if (booking?.title !== 'velocity' && program.bill[index][room]?.title === 'velocity') linked[room] = null
  }
  program.bill[index][room] = booking
  if (index % slots.length === MATINEE && !hasEncore(program, index + ENCORE, room)) {
    program.bill[index + ENCORE][room] = null
  }
}

export function capacity(program: Program, room: Room): number {
  if (room === 1) return 30
  return program.improvements.balcony ? 100 : 80
}

export function delay(program: Program, room: Room): number {
  return room === 1 && program.stagger ? STAGGER : 0
}

// A guest list can follow a print across rooms, but can only fill one room per slot.
export function getsList(following: Following, title: Title, room: Room, other?: Title): boolean {
  if (following.film === title) return true
  if (!following.tradition || following.film === other) return false
  return room === 0 || !other || films[other].audience !== films[title].audience
}

export function forecast(program: Program, index: number, room: Room, booking: Booking): Showing {
  const { title, price } = booking
  const film: Film = films[title]
  const family = film.audience === 'Family'
  const party = family ? 4 : 2
  const seats = capacity(program, room)
  const rowWidth = room === 0 ? 10 : 6
  const fit = (seats / rowWidth) * Math.floor(rowWidth / party) * party
  const list = program.lists[index][film.audience]
  const other = program.bill[index][room === 0 ? 1 : 0]?.title
  const regulars = list && getsList(list, title, room, other) ? list.regulars : 0
  const friends = list?.film === title ? Math.min(regulars, 20) : 0
  const event = eventFor(program.weekend)
  const bonus = event.audience === 'All' || event.audience === film.audience ? event.bonus : 0
  const buzz = film.audience === 'Action' ? Math.max(40, 100 - 15 * (program.weekend - film.release)) : 100
  const interest = film.demand[index % slots.length] * dayDemand[dayOf(index)] * (100 + bonus) * buzz
  const walkIns = Math.floor((interest * priceDemand[price]) / (100 ** 4 * party)) * party
  const requests = regulars + friends + walkIns
  const sold = Math.min(fit, requests)
  const tickets = price * sold
  const rental = 'fee' in film.deal ? film.deal.fee : Math.round((tickets * film.deal.percent) / 100)
  return {
    ...booking,
    index,
    room,
    capacity: seats,
    regulars,
    friends,
    walkIns,
    sold,
    turnedAway: requests - sold,
    tickets,
    rental,
    party,
    margin: family ? 10 : 4,
    offset: delay(program, room),
  }
}

export function lineup(program: Program, index: number): Showing[] {
  const pair = program.bill[index]
  const shows: Showing[] = []
  if (pair[0]) shows.push(forecast(program, index, 0, pair[0]))
  if (pair[1]) shows.push(forecast(program, index, 1, pair[1]))
  return shows
}

export function bills(program: Program): { rent: number; wages: number } {
  let openDays = 0
  for (let day = 0; day < days.length; day++) {
    const first = day * slots.length
    if (program.bill.slice(first, first + slots.length).some((pair) => pair[0] || pair[1])) openDays++
  }
  return {
    rent: program.owned ? 0 : rent,
    wages: openDays * (wages + (program.improvements.register ? cashierWage : 0)),
  }
}
