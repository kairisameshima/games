import { legAt, tunnelAfter } from './route.ts'

export const METER = 42
export const HEIGHT = 94
export const LANE_WIDTH = 2.25
export const HALF_TRACK = 3.6
const LANES = [-1, 0, 1] as const
/** Metres without a lost shield after which the pace goes up a step. */
export const PACE_STRETCH = 500
export const PACE_STEP = 1.12
/** Beyond this many steps nobody can react any more. */
export const PACE_LIMIT = 8
export const RAMP_LENGTH = 165
export const RAMP_HEIGHT = 64
export const GATE_HEIGHT = 238
const BARRIER_HEIGHT = 86
const STACK_HEIGHT = 108
/** Half the length of a sign, of a barrier, wall or stack, and from where on a sign is a tunnel to crawl through. */
const SIGN_HALF = 50
const BLOCK_HALF = 27
export const CRAWL_HALF = 100
/** How far before the end of a deck the pads lie. */
const PAD_INSET = 62
/** Lane in which stars float along a wall. */
const WALL_LINE = 1.5

/** How she gets across the gap behind a deck. A ramp and pads throw her over, a wide gap takes a double jump, and at a board she rides the wall. */
export type Exit = 'jump' | 'wide' | 'ramp' | 'rails' | 'pads' | 'board'
/** `boost` is how much faster than the calm pace she is expected to reach its end. */
export type Deck = { start: number; end: number; y: number; id: number; exit: Exit; boost: number }
export type Rail = { start: number; end: number; y: number; lane: number }
/** A stack breaks when she slides into it or lands on it. A mover walks in from the lane `from` and stands still in its own before she arrives. */
export type Hazard = { kind: 'barrier' | 'gate' | 'wall' | 'stack'; x: number; y: number; half: number; lane: number; span: number; from?: number }
/** A wall beside the track. `from` and `to` are the heights of the decks that it joins. */
export type Board = { start: number; end: number; side: -1 | 1; from: number; to: number }
export type Pad = { x: number; y: number; lane: number }
export type Pickup = { x: number; y: number; lane: number; taken: boolean }

/** Speeds in units per second: the calm pace, the one she is expected to have here, and the one that sets the time between obstacles. */
type Tempo = { calm: number; speed: number; stride: number; boost: number; difficulty: number }

/** Seconds of the calm pace that a gap may take. */
const WIDE_GAP = 1.01
const RAMP_GAP = 0.76
const PAD_GAP = 0.83
const BOARD_GAP = 1.72
const TUNNEL_GAP = 0.46
/** Seconds: the first rail, what every further one adds, how long each is, and how long two lie side by side. */
const RAIL_GAP = 1.29
const RAIL_MORE = 0.54
const RAIL_LENGTH = 1.04
const RAIL_OVERLAP = 0.5
/** Most rails in a row. */
const RAIL_SERIES = 3
/** Metres of deck before and behind a tunnel, which lie on one deck without obstacles. */
const TUNNEL_APPROACH = 10
/** Seconds of the calm pace that another deck takes at the least, with the gap before it. */
const DECK_ROOM = 3.4
/** The first deck on which each thing turns up, one at a time so that it can be learned. */
const FIRST = { wall: 3, ramp: 3, wide: 5, stack: 6, pads: 7, hop: 8, board: 9, mover: 10, crawl: 11 }
/** From here on anything can come. */
const FREE = 12

export function openingAt(hazards: readonly Hazard[], x: number): number {
  return LANES.find(lane => !hazards.some(h => h.x === x && h.lane === lane))!
}

/** Seconds before she arrives at which a mover sets off, and at which it stands still. */
const MOVES = { from: 2.6, until: 1 }

/** Where an obstacle stands `seconds` before she reaches it. */
export function laneOf({ lane, from }: Hazard, seconds: number): number {
  if (from === undefined) return lane
  return from + (lane - from) * clamp((MOVES.from - seconds) / (MOVES.from - MOVES.until))
}

export function obstacleTop({ kind, y }: Hazard): number {
  if (kind === 'wall') return y - HEIGHT * 3.8
  return y - (kind === 'gate' ? GATE_HEIGHT : kind === 'stack' ? STACK_HEIGHT : BARRIER_HEIGHT)
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

export function rampRise(deck: Deck, x: number): number {
  if (deck.exit !== 'ramp') return 0
  return RAMP_HEIGHT * clamp((x - deck.end + RAMP_LENGTH) / RAMP_LENGTH) ** 2
}

export function seeded(seed: number): () => number {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

/** The calm pace at a point of the course. */
export function calmPace(x: number): number {
  return 410 + 345 * (1 - Math.exp(-x / 20600))
}

/** The deck that carries the tunnel after a leg. */
export function tunnelDeck(leg: number): { start: number; end: number } {
  const { from, to } = tunnelAfter(leg)
  return { start: (from - TUNNEL_APPROACH) * METER, end: (to + TUNNEL_APPROACH) * METER }
}

export class Course {
  decks: Deck[] = [{ start: -2200, end: 580, y: 0, id: 0, exit: 'jump', boost: 1 }]
  rails: Rail[] = []
  boards: Board[] = []
  pads: Pad[] = []
  hazards: Hazard[] = []
  stars: Pickup[] = []
  /** Where the current stretch without a lost shield began. */
  cleanFrom = 0
  private random: () => number
  /** The lane that the stars lead along. It is always open. */
  private line = 0

  constructor(seed: number) {
    this.random = seeded(seed)
    this.extend(0)
  }

  /** Steps the pace has gone up at a point of the course, if no shield is lost before. */
  paceAt(x: number): number {
    return clamp(Math.floor((x - this.cleanFrom) / (PACE_STRETCH * METER)), 0, PACE_LIMIT)
  }

  extend(x: number): void {
    while (this.decks[this.decks.length - 1].end < x + 148 * METER) this.append()
    const behind = x - 1300
    for (const list of [this.decks, this.rails, this.boards]) while (list.length && list[0].end < behind) list.shift()
    for (const list of [this.pads, this.hazards, this.stars]) while (list.length && list[0].x < behind) list.shift()
  }

  private tempoAt(x: number): Tempo {
    // Gaps stay as wide as the calm pace can jump, because a lost shield brings it back at any moment. Everything else is laid out
    // for the speed she will have here, and half of what the pace adds to it is taken from the time between obstacles.
    const calm = calmPace(x), boost = PACE_STEP ** this.paceAt(x)
    return { calm, speed: calm * boost, stride: calm * Math.sqrt(boost), boost, difficulty: clamp(x / 33000) }
  }

  private trail(start: number, end: number, from: number, to: number, lift: number, count: number, lane = this.line): void {
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      this.stars.push({ x: start + (end - start) * t, y: from + (to - from) * t - lift * 4 * t * (1 - t), lane, taken: false })
    }
  }

  private append(): void {
    const last = this.decks[this.decks.length - 1], id = last.id + 1, tempo = this.tempoAt(last.end)
    const y = id < 3 ? 0 : clamp(last.y + (Math.floor(this.random() * 3) - 1) * 55, -55, 55)
    const { start, clear } = this.cross(last, y, tempo)
    const tunnel = tunnelDeck(legAt(last.end / METER))
    if (start === tunnel.start) {
      this.trail(start + tempo.speed * 0.9, tunnel.end - tempo.speed * 0.6, y - 68, y - 68, 0, 12)
      this.decks.push({ ...tunnel, y, id, exit: 'jump', boost: PACE_STEP ** this.paceAt(tunnel.end) })
      return
    }
    // The last deck of a leg ends exactly one jump before the tunnel.
    const limit = tunnel.start - calmPace(tunnel.start) * TUNNEL_GAP
    const cursor = this.obstruct(id, y, Math.max(clear, start + tempo.stride * (1.12 - tempo.difficulty * 0.32)), limit, tempo)
    let exit = this.choose(id, last.exit)
    let end = cursor + this.runUp(exit, tempo)
    if (end + this.crossing(exit, tempo) + tempo.speed * 1.6 > limit) exit = 'jump'
    if (exit === 'jump') end = cursor + this.runUp(exit, tempo)
    if (limit - end < tempo.calm * DECK_ROOM) end = limit
    this.decks.push({ start, end, y, id, exit, boost: PACE_STEP ** this.paceAt(end) })
  }

  private choose(id: number, before: Exit): Exit {
    if (id === 1 || id === FIRST.hop) return 'rails'
    if (id === FIRST.ramp) return 'ramp'
    if (id === FIRST.wide) return 'wide'
    if (id === FIRST.pads) return 'pads'
    if (id === FIRST.board) return 'board'
    if (id < FIRST.wide) return 'jump'
    const roll = this.random()
    const exit: Exit = roll < 0.17 ? 'wide' : roll < 0.33 ? 'ramp' : roll < 0.52 ? 'rails' : id < FREE ? 'jump' : roll < 0.64 ? 'pads' : roll < 0.77 ? 'board' : 'jump'
    // Two of a kind in a row would be a rhythm of their own.
    return exit === before ? 'jump' : exit
  }

  /** Deck between the last obstacle and the edge. */
  private runUp(exit: Exit, { stride, speed }: Tempo): number {
    const room = stride * (0.28 + this.random() * 0.48)
    if (exit === 'ramp') return room + RAMP_LENGTH
    if (exit === 'pads') return room + speed * 0.35
    // Time to change lanes twice before the wall.
    return exit === 'board' ? speed * 1.75 : room
  }

  /** The most that a gap can take. */
  private crossing(exit: Exit, { calm, speed }: Tempo): number {
    if (exit === 'rails') return speed * (RAIL_GAP + RAIL_MORE * (RAIL_SERIES - 1))
    return calm * (exit === 'board' ? BOARD_GAP : WIDE_GAP)
  }

  /** Lays what leads across the gap behind a deck. Returns where the next one starts, and from where on something may stand in the way. */
  private cross(last: Deck, y: number, tempo: Tempo): { start: number; clear: number } {
    const { calm, speed, difficulty } = tempo, { end, exit } = last
    const over = (seconds: number): { start: number; landing: number } => ({ start: end + calm * seconds, landing: end + speed * seconds })
    if (exit === 'rails') return this.layRails(last, y, tempo)
    if (exit === 'board') return this.layBoard(last, y, tempo)
    if (exit === 'pads') {
      const { start, landing } = over(PAD_GAP)
      for (const lane of LANES) this.pads.push({ x: end - PAD_INSET, y: last.y, lane })
      this.trail(end - speed * 0.02, landing, last.y - 128, y - 140, 208, 7)
      // Out of reach, unless she slams onto the pad or adds a flip.
      this.trail(end + speed * 0.34, end + speed * 0.8, last.y - 500, last.y - 500, 34, 4)
      return { start, clear: end + speed * 1.85 }
    }
    if (exit === 'wide') {
      const { start, landing } = over(WIDE_GAP)
      this.trail(end - speed * 0.13, end + speed * 0.27, last.y - 129, last.y - 236, 32, 4)
      this.trail(end + speed * 0.4, landing + speed * 0.04, last.y - 314, y - 224, 98, 6)
      return { start, clear: end + speed * 1.7 }
    }
    if (exit === 'ramp') {
      const { start, landing } = over(RAMP_GAP)
      this.trail(end, landing, last.y - 126, y - 200, 167, 6)
      return { start, clear: end + speed * 1.36 }
    }
    const tunnel = tunnelDeck(legAt(end / METER)).start, natural = over(0.42 + this.random() * (0.09 + difficulty * 0.08))
    const start = tunnel - end < calm * DECK_ROOM / 2 ? tunnel : natural.start
    this.trail(end - speed * 0.13, natural.landing + speed * 0.11, last.y - 133, y - 136, 106, 5)
    return { start, clear: end + speed * 1.2 }
  }

  /** One rail, three side by side the first time, or a row of them in changing lanes that she hops along. */
  private layRails(last: Deck, y: number, { speed, difficulty }: Tempo): { start: number; clear: number } {
    const { end, id } = last, top = Math.min(last.y, y) - 52
    const row = id === FIRST.hop ? 2 : id < FIRST.hop ? 1 : 1 + Math.floor(this.random() * (1.2 + difficulty * (RAIL_SERIES - 1.2)))
    const start = end + speed * (RAIL_GAP + RAIL_MORE * (row - 1))
    let from = end + speed * 0.21
    this.trail(end - speed * 0.1, from + speed * 0.29, last.y - 140, top - 103, 86, 5)
    for (let i = 0; i < row; i++) {
      const final = i === row - 1, to = final ? start + 48 : from + speed * RAIL_LENGTH
      this.rails.push({ start: from, end: to, y: top, lane: this.line })
      if (id === 1) for (const lane of [-1, 1]) this.rails.push({ start: from, end: to, y: top, lane })
      this.trail(from + speed * 0.55, to - (final ? 22 : speed * 0.2), top - 63, top - 63, 0, 4)
      if (final) break
      this.shiftLine()
      from = to - speed * RAIL_OVERLAP
    }
    return { start, clear: start + speed * 0.8 }
  }

  /** A gap that is too wide for any jump, with a wall beside it. */
  private layBoard(last: Deck, y: number, { calm, speed }: Tempo): { start: number; clear: number } {
    const { end } = last, start = end + calm * BOARD_GAP
    const side = this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : this.line as -1 | 1
    this.line = side
    this.boards.push({ start: end - speed * 0.7, end: start + speed * 0.28, side, from: last.y, to: y })
    this.trail(end - speed * 1.2, end - speed * 0.7, last.y - 68, last.y - 68, 0, 4)
    this.trail(end - speed * 0.2, start - speed * 0.05, last.y - 150, y - 150, 74, 8, side * WALL_LINE)
    // She comes off the wall a little later than from a jump.
    return { start, clear: start + speed * 1.5 }
  }

  /** The clear line always moves by one lane, even on successive walls. */
  private shiftLine(): void {
    this.line = this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : 0
  }

  /** Puts obstacles on a deck, from `cursor` on. Returns where the next one could stand. */
  private obstruct(id: number, y: number, cursor: number, limit: number, tempo: Tempo): number {
    const { stride, calm, difficulty } = tempo
    const count = id <= FREE ? 1 : Math.floor(this.random() * (2.5 + difficulty + this.paceAt(cursor) * 0.35))
    // Where no other deck fits in any more before the tunnel, obstacles fill the rest.
    for (let i = 0; cursor < limit - stride * 0.8 && (i < count || limit - cursor < calm * DECK_ROOM); i++) {
      cursor += this.place(id, cursor, y, tempo)
      cursor += stride * (1.43 - difficulty * 0.44 + this.random() * 0.32)
    }
    return cursor
  }

  /** One obstacle with its stars. Returns the length by which it is longer than others. */
  private place(id: number, x: number, y: number, { speed, boost }: Tempo): number {
    const roll = this.random()
    if (id === FIRST.wall || (id >= FREE && roll < 0.25)) {
      this.shiftLine()
      for (const lane of LANES) if (lane !== this.line) this.hazards.push({ kind: 'wall', lane, span: 1, x, half: BLOCK_HALF, y })
      this.trail(x - speed * 0.38, x + speed * 0.14, y - 68, y - 68, 0, 4)
      return 0
    }
    if (id === FIRST.stack || (id >= FREE && roll < 0.41)) {
      const wide = id === FIRST.stack || this.random() < 0.4
      for (const lane of wide ? LANES : [this.line]) this.hazards.push({ kind: 'stack', lane, span: 1, x, half: BLOCK_HALF, y })
      this.trail(x + 40, x + 40 + speed * 0.3, y - 39, y - 39, 0, 4)
      return 0
    }
    if (id === FIRST.crawl || (id >= FREE && roll < 0.49)) {
      const half = CRAWL_HALF + Math.floor(this.random() * 3) * 0.75 * METER + 22
      this.hazards.push({ kind: 'gate', x: x + half - SIGN_HALF, half, y, span: 3, lane: 0 })
      this.trail(x, x + half * 2 - SIGN_HALF * 2, y - 39, y - 39, 0, 5)
      return (half - SIGN_HALF) * 2
    }
    if (id === FIRST.mover || (id >= FREE && roll < 0.58)) {
      const from = this.line + (this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : -this.line) * (1.6 + this.random() * 0.8)
      this.hazards.push({ kind: 'barrier', x, half: BLOCK_HALF, y, span: 1, lane: this.line, from })
    } else {
      const gate = id === 1 || (id !== 2 && this.random() < 0.48)
      const span = id === 1 || (id > FIRST.wall && this.random() < 0.48) ? 3 : 1
      this.hazards.push({ kind: gate ? 'gate' : 'barrier', x, half: gate ? SIGN_HALF : BLOCK_HALF, y, span, lane: span === 3 ? 0 : this.line })
      if (gate) {
        this.trail(x - 75, x + 75, y - 39, y - 39, 0, 3)
        return 0
      }
    }
    this.trail(x - 133 * boost, x + 133 * boost, y - 134, y - 134, 98, 5)
    return 0
  }
}
