import { clamp, dockedAt, market, randomStream, sites, spire } from './basin.ts'
import type { Device, Point } from './basin.ts'

export const devices = ['motor', 'lens', 'cell', 'relay'] as const
export const catalog = {
  motor: { name: 'Winch motor', upgrade: 'Drive train', effect: '+25% top speed', price: 46 },
  lens: { name: 'Prism lens', upgrade: 'Pulse array', effect: '+1 damage per shot', price: 54 },
  cell: { name: 'Flux cell', upgrade: 'Arc shield', effect: '−25% incoming damage', price: 50 },
  relay: { name: 'Signal relay', upgrade: 'Survey drone', effect: '+2 plates per haul', price: 42 },
}
export type Unit = { kind: Device; fixed: boolean; id: number }
export type Logbook = Point & {
  heading: number
  hull: number
  credits: number
  plates: number
  cargo: Unit[]
  mods: Record<Device, number>
  found: number[]
  cleared: number[]
  beacon: boolean
  odometer: number
  contract: number
  nextId: number
}

export function newRun(): Logbook {
  return {
    x: 0, z: 0, heading: -.06, hull: 100, credits: 64, plates: 4, cargo: [],
    mods: { motor: 0, lens: 0, cell: 0, relay: 0 }, found: [market, spire],
    cleared: [], beacon: false, odometer: 0, contract: 1, nextId: 1,
  }
}

export const maxTier = 2
export const expeditionGoal = 3
export const hullPatch = 30
export const topSpeed = (book: Logbook): number => 14 * (1 + book.mods.motor * .25)
export const inPort = (book: Logbook): boolean => dockedAt(book) === market
export const salePrice = (book: Logbook, item: Unit): number => Math.round(catalog[item.kind].price * (item.fixed ? 2.5 : 1) * (inPort(book) ? 1.25 : 1))
export const upgradePrice = (book: Logbook, kind: Device): number => 145 + 95*book.mods[kind]
export const platePrice = (book: Logbook): number => inPort(book) ? 10 : 8

export function collect(book: Logbook, index: number, deep: boolean): void {
  const kind = sites[index].loot
  if (!kind || book.cleared.includes(index)) return
  book.cleared.push(index)
  book.plates += (deep ? 6 : 3) + book.mods.relay * 2
  book.cargo.push({ kind, id: book.nextId++, fixed: false })
  if (deep) {
    const extra = devices[(index + book.contract) % devices.length]
    book.cargo.push({ kind: extra, id: book.nextId++, fixed: false })
  }
}

export function patch(book: Logbook): boolean {
  if (book.hull >= 100 || (!inPort(book) && book.plates < 2)) return false
  if (inPort(book)) book.hull = 100
  else {
    book.plates -= 2
    book.hull = Math.min(100, book.hull + hullPatch)
  }
  return true
}

export function sell(book: Logbook, id: number): boolean {
  const index = book.cargo.findIndex(item => item.id === id)
  if (index < 0) return false
  book.credits += salePrice(book, book.cargo[index])
  book.cargo.splice(index, 1)
  return true
}

export function install(book: Logbook, kind: Device, barter: boolean): boolean {
  const price = upgradePrice(book, kind)
  if (book.mods[kind] >= maxTier) return false
  if (barter) {
    const index = book.cargo.findIndex(item => item.kind === kind && item.fixed)
    if (index < 0) return false
    book.cargo.splice(index, 1)
  } else {
    if (book.credits < price) return false
    book.credits -= price
  }
  book.mods[kind]++
  return true
}

// Pipe exits are four clockwise bits, starting at north. Power enters from the west.
const ends = [1, 2, 4, 8]
const steps = [-3, 1, 3, -1]
export const turn = (tile: number): number => ((tile << 1) & 15) | (tile >> 3)
export const solved = (board: number[]): boolean => Boolean(board[8] & 2) && powered(board).has(8)

export function powered(board: number[]): Set<number> {
  const connected = new Set<number>()
  if (!(board[0] & 8)) return connected
  connected.add(0)
  for (const cell of connected) {
    for (let i = 0; i < 4; i++) {
      if (!(board[cell] & ends[i])) continue
      if ((i === 1 && cell % 3 === 2) || (i === 3 && cell % 3 === 0)) continue
      const next = cell + steps[i]
      if (board[next] & ends[(i+2)%4]) connected.add(next)
    }
  }
  return connected
}

export function circuit(id: number): number[] {
  const random = randomStream(id * 717)
  const paths = [
    [0,1,2,5,4,3,6,7,8], [0,3,6,7,4,1,2,5,8], [0,1,4,7,8],
    [0,3,4,5,8], [0,3,4,1,2,5,8], [0,1,4,3,6,7,8],
  ]
  const path = paths[id % paths.length]
  const board: number[] = Array.from({length: 9}, () => random() > .5 ? 3 : 5)
  for (let i = 0; i < path.length; i++) {
    const here = path[i]
    const before = i ? path[i-1] : -1
    const after = path[i+1] ?? 9
    board[here] = ends[steps.indexOf(before-here)] | ends[steps.indexOf(after-here)]
  }
  for (let cell = 0; cell < 9; cell++) {
    const count = 1 + Math.floor(random()*3)
    for (let j = 0; j < count; j++) board[cell] = turn(board[cell])
  }
  if (solved(board)) board[0] = turn(board[0])
  return board
}

const saveKey = 'dustwake:log:1'

export function loadBook(): Logbook {
  try {
    const stored = localStorage.getItem(saveKey)
    if (!stored) return newRun()
    const book: Logbook = JSON.parse(stored)
    if (book.found.includes(market) && book.cleared.every(i => sites[i]?.loot) &&
        Number.isFinite(book.x + book.z + book.heading) && Array.isArray(book.cargo) &&
        devices.every(kind => Number.isInteger(book.mods[kind]))) {
      book.hull = clamp(book.hull, 1, 100)
      return book
    }
  } catch (error) {
    console.warn('Could not read the crawler log', error)
  }
  return newRun()
}

export function saveBook(book: Logbook): boolean {
  try {
    localStorage.setItem(saveKey, JSON.stringify(book))
    return true
  } catch (error) {
    console.warn('Could not save the crawler log', error)
    return false
  }
}
