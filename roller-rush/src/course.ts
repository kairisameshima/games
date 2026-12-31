import { BOARDWALK_CHUNK, jettyAt, legAt, tunnelAfter, venueOf, type Venue } from './route.ts'

export const METER = 42
export const HEIGHT = 94
export const LANE_WIDTH = 2.25
export const HALF_TRACK = 3.6
/** Metres of golden floor before the edge to a golden way across, as long as a ramp. */
export const GOLDEN_EDGE = 3.9
/** Metres from the middle of the track to the foot of a wall that she can ride. */
export const BOARD_FOOT = 3.85
const LANES = [-1, 0, 1] as const
/** Metres after which the pace goes up a step. A lost shield takes one step back. */
export const PACE_STRETCH = 500
export const PACE_STEP = 1.12
/** Beyond this many steps nobody can react any more. */
export const PACE_LIMIT = 8
/** The end of a deck that rises like a parabola, over this length and to this height. */
type Ramp = { length: number; height: number }
const RAMP: Ramp = { length: 165, height: 64 }
export const GATE_HEIGHT = 238
const BARRIER_HEIGHT = 86
const STACK_HEIGHT = 108
/** Half the length of a sign, of a barrier, wall or stack, and from where on a sign is a tunnel to crawl through. */
const SIGN_HALF = 50
const BLOCK_HALF = 27
export const CRAWL_HALF = 100
/** How much longer than a plain sign such a tunnel can be. */
const CRAWL_LONGEST = 2 * (CRAWL_HALF + 2 * 0.75 * METER + 22 - SIGN_HALF)
/** How far before the end of a deck the pads lie. */
const PAD_INSET = 62
/** Lane in which stars float along a wall. */
const WALL_LINE = 1.5

/** Track that leads over a gap in a curve: upright, lying flat and winding out over the water, or rolling over sideways on its way ahead. */
export type Shape = 'loop' | 'helix' | 'corkscrew'
/** How she gets across the gap behind a deck. A ramp and pads throw her over, a wide gap takes a double jump, and at a board she rides the wall. A huge ramp sends her up for a row of tricks, and a loop or a corkscrew takes her upside down. */
export type Exit = 'jump' | 'wide' | 'ramp' | 'rails' | 'pads' | 'board' | 'mega' | Shape
/** Part of a deck that leads up or, with a negative `rise`, down. */
export type Slope = { start: number; length: number; rise: number }
/** Every trick on something golden is an ultimate one. */
type Gilded = { golden: boolean }
/** `y` is the height at which it starts. `boost` is how much faster than the calm pace she is expected to reach its end. It is golden if the way across the gap behind it is. */
export type Deck = Gilded & { start: number; end: number; y: number; slopes: readonly Slope[]; ramp?: Ramp; id: number; exit: Exit; boost: number }
/** `joins` names the end at which a rail goes on into a loop, or comes out of one. */
export type Rail = Gilded & { start: number; end: number; y: number; lane: number; joins?: 'start' | 'end' }
/** A stack breaks when she slides into it or lands on it. A mover walks in from the lane `from` and stands still in its own before she arrives. */
export type Hazard = Gilded & { kind: 'barrier' | 'gate' | 'wall' | 'stack'; x: number; y: number; half: number; lane: number; span: number; from?: number }
/** A wall beside the track. `from` and `to` are the heights of the decks that it joins. */
export type Board = Gilded & { start: number; end: number; side: -1 | 1; from: number; to: number }
/** The flight off a huge ramp. It leads from height to height along a fixed curve, so that it is the same at any pace. `climb` is how far up she would get until its end if she went on as steeply as the ramp. `beats` are the places along the course where a trick is due. */
export type Flight = Gilded & { start: number; end: number; from: number; to: number; climb: number; beats: readonly number[] }
/** Curved track between two decks. `radius` is in metres. A loop is a rail that comes down one lane beside where it went up, toward `side`, and a corkscrew turns that way. A helix comes back on another level. `lane` is where it begins. */
export type Loop = Gilded & { start: number; end: number; from: number; to: number; radius: number; side: -1 | 1; shape: Shape; turns: number; lane: number }
export type Pad = Gilded & { x: number; y: number; lane: number }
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
const RAIL_GAP = 1.95
const RAIL_LENGTH = 1.7
const RAIL_OVERLAP = 0.5
const RAIL_MORE = RAIL_LENGTH - RAIL_OVERLAP
/** Seconds behind an edge at which a rail begins, how far it reaches over the next deck, and its height above the lower one of the two. */
const RAIL_START = 0.21
const RAIL_OVER = 48
const RAIL_TOP = 52
/** Most rails in a row. */
const RAIL_SERIES = 3
/** Seconds that a huge ramp takes, and the flight off it. */
const MEGA_RAMP = 0.5
const MEGA_TIME = 2.9
/** How steep its lip is, as height by length, unless she is so fast that it would send her further up than this. She gets about a quarter as high as she would without anything that pulls her down. */
const MEGA_SLOPE = 0.9 * HEIGHT / METER
const MEGA_CLIMB = 56 * HEIGHT
/** Shares of the way at which the first trick is due at the soonest, so that there is time to announce it, and from one to the next. */
const MEGA_BEATS = { first: 0.173, step: 0.28 }
/** Share of the loops, helixes and corkscrews that go round twice, where there is room for it. */
const TWICE = 0.75
/** Seconds that a turn of a loop should take, its least and largest radius in metres, and how far a turn leads ahead, in radii. */
const LOOP_TIME = 2.9
const LOOP_RADIUS = { min: 6.2, max: 9 }
const LOOP_SPAN = 1.7
/** Seconds of the rail before a loop, measured from the edge that she jumps off, and of the one behind it. She lands on the flat and has a moment there before it goes up. */
const LOOP_LEAD = 1.35
const LOOP_TAIL = 0.3
/** A helix: its radius in metres, height of a turn, metres between its ends, and the speed in metres per second from which on a single turn would be over too soon. */
const HELIX = { radius: 8, height: 350, span: 2.2, twice: 24 }
/** A corkscrew: its radius in metres, the seconds that a turn should take, and the most metres that it may take. */
const CORKSCREW = { radius: 3.4, time: 2.3, longest: 66 }
/** How high above the ground the track may climb in each place. In the aquarium a glass roof has to rise along with it. */
const CEILING: Readonly<Record<Venue, number>> = { pier: 950, school: 450, aquarium: 330, brooklyn: 450 }
/** What needs height above the track, and room for it in the plan of a stretch. */
const TOWERING: ReadonlySet<Exit> = new Set(['mega', 'loop', 'helix', 'corkscrew'])
/** Stretches from one with a huge ramp in its plan to the next. The second one is the first of them. */
const MEGA_EVERY = 3
/** Seconds that a climb takes and how steep it is on average, and the least seconds of a dive and what it takes for every unit of height. */
const CLIMB = { time: 1.6, grade: 0.52 }
const DIVE = { time: 1.1, stretch: 1.6 }
/** Seconds before a tunnel by which the track has to be down on the ground, on top of what the way down takes. */
const LANDFALL = 4
/** Share of the places between obstacles that have a hill, and of the gaps on high ground that end far below. */
const HILLY = 0.75
const DROPS = 0.8
/** Metres by which a deck may grow until there is room for a helix beside it, which is as much as a jetty and the helix itself take. */
const HELIX_WAIT = 56
/** Speeds upward of a jump, and gravity. */
export const PUSH = 835
export const GRAVITY = 1960
/** Metres of deck before and behind a tunnel, which lie on one deck without obstacles. */
const TUNNEL_APPROACH = 10
/** Obstacles from one golden one to the next, by what points are worth when they are laid, from the least to the most. */
const GOLDEN_EVERY = [10, 8.5, 7.5, 6.5, 5.5, 4.5] as const
/** How much sooner or later than that a golden one may come, as a share of it. */
const GOLDEN_SPREAD = 0.4
/** Seconds of the calm pace that another deck takes at the least, with the gap before it. */
const DECK_ROOM = 3.4
/** The first deck on which each thing turns up, one at a time so that it can be learned. */
const FIRST = { wall: 3, ramp: 3, loop: 4, hill: 5, helix: 5, corkscrew: 6, stack: 6, wide: 7, board: 8, hop: 9, mover: 10, pads: 11, crawl: 11 }
/** From here on anything can come. */
const FREE = 12

/** Seconds of flat track where a place begins behind a tunnel. */
const FLAT_START = 4.5

/** What comes instead where nothing may rise. */
const FLAT_EXITS: readonly Exit[] = ['rails', 'board', 'wide', 'pads']

/** The deck that ends in each kind of gap for the first time. */
const INTRODUCED: Readonly<Partial<Record<number, Exit>>> = {
  1: 'rails', [FIRST.ramp]: 'ramp', [FIRST.loop]: 'loop', [FIRST.helix]: 'helix', [FIRST.corkscrew]: 'corkscrew', [FIRST.wide]: 'wide', [FIRST.board]: 'board', [FIRST.hop]: 'rails', [FIRST.pads]: 'pads',
}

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

/** Length of the ramp at the end of a deck, or 0 if there is none. */
export function rampLength({ ramp }: Deck): number {
  return ramp?.length ?? 0
}

function smooth(t: number): number {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}

function rampRise({ ramp, end }: Deck, x: number): number {
  return ramp ? ramp.height * clamp((x - end + ramp.length) / ramp.length) ** 2 : 0
}

/** How steep a ramp is at a point, as height by length. */
function rampSlope({ ramp, end }: Deck, x: number): number {
  return ramp ? 2 * ramp.height / ramp.length * clamp((x - end + ramp.length) / ramp.length) : 0
}

/** Height of a deck with its hills, but without a ramp at its end. Heights count downward. */
function deckTop({ y, slopes }: Pick<Deck, 'y' | 'slopes'>, x: number): number {
  return slopes.reduce((top, { start, length, rise }) => top - rise * smooth((x - start) / length), y)
}

/** Height of what she skates on. */
export function groundAt(deck: Deck, x: number): number {
  return deckTop(deck, x) - rampRise(deck, x)
}

/** How steep that is, as height by length. Uphill is positive. */
export function gradeAt(deck: Deck, x: number): number {
  return deck.slopes.reduce((grade, { start, length, rise }) => {
    const t = clamp((x - start) / length)
    return grade + rise / length * 6 * t * (1 - t)
  }, rampSlope(deck, x))
}

/** Height of a flight, and how fast it changes along the course. Heights count downward. */
export function flightAt({ start, end, from, to, climb }: Flight, x: number): { y: number; slope: number } {
  const t = clamp((x - start) / (end - start)), fall = to - from + climb
  return { y: from - climb * t + fall * t * t, slope: (2 * fall * t - climb) / (end - start) }
}

/** How much a flight bends, for whoever wants to know where it leads. */
export function flightBend({ start, end, from, to, climb }: Flight): number {
  return 2 * (to - from + climb) / (end - start) ** 2
}

/** Shares of a flight at which its three tricks are due: at the top, and before and behind that. */
function flightBeats({ from, to, climb }: Pick<Flight, 'from' | 'to' | 'climb'>): number[] {
  const { first, step } = MEGA_BEATS, top = climb / (2 * (to - from + climb))
  return [Math.max(first, top - step), top, top + step]
}

/** Radians from the beginning of a loop, helix or corkscrew to its end. */
export function loopLength({ turns }: Loop): number {
  return 2 * Math.PI * turns
}

/** Metres of the way for every radian. */
export function loopPace(loop: Loop): number {
  return loop.shape === 'corkscrew' ? (loop.end - loop.start) / METER / loopLength(loop) : loop.radius
}

function corkscrewLength(speed: number, turns: number): number {
  return Math.min(speed * CORKSCREW.time, CORKSCREW.longest * METER) * turns
}

/** How far a corkscrew has rolled over, in radians. It begins and ends gently. */
export function corkscrewRoll(loop: Loop, angle: number): number {
  const full = loopLength(loop)
  return full * smooth(angle / full)
}

/** A point of a loop, `angle` radians after its beginning: along the course, metres ahead of that and to the side, height, lanes from the middle. */
export function loopAt(loop: Loop, angle: number): { x: number; ahead: number; aside: number; y: number; lane: number } {
  const { start, end, from, to, radius, side } = loop, t = angle / loopLength(loop), x = start + (end - start) * t
  // It lies on the side of the sea.
  if (loop.shape === 'helix') return { x, ahead: radius * Math.sin(angle), aside: -radius * (1 - Math.cos(angle)), y: from + (to - from) * t, lane: 0 }
  if (loop.shape === 'corkscrew') {
    const roll = corkscrewRoll(loop, angle)
    return { x, ahead: 0, aside: side * radius * Math.sin(roll), y: from + (to - from) * t - radius * (1 - Math.cos(roll)) * HEIGHT, lane: 0 }
  }
  // Every turn leads as far over as the others, so that the rail keeps clear of itself where it comes down.
  const turn = t * loop.turns, whole = Math.floor(turn)
  return {
    x, ahead: radius * Math.sin(angle), aside: 0, y: from + (to - from) * t - radius * (1 - Math.cos(angle)) * HEIGHT,
    lane: loop.lane + side * (whole + smooth(turn - whole)) / loop.turns,
  }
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
  decks: Deck[] = [{ start: -2200, end: 580, y: 0, slopes: [], id: 0, exit: 'jump', boost: 1, golden: false }]
  rails: Rail[] = []
  boards: Board[] = []
  flights: Flight[] = []
  loops: Loop[] = []
  pads: Pad[] = []
  hazards: Hazard[] = []
  stars: Pickup[] = []
  /** Where she would have started to reach the present pace without losing a shield. */
  cleanFrom = 0
  /** What points are worth to her right now. */
  multiplier = 1
  private random: () => number
  /** Decides what is golden. It has numbers of its own, so that the course does not depend on the multiplier. */
  private readonly fortune: () => number
  /** Share of the way to the next golden obstacle, and at which share it comes. The first one comes sooner. */
  private gilding = 0
  private gildsAt = 0.5
  /** The lane that the stars lead along. It is always open. */
  private line = 0
  /** What had to turn up on an earlier deck, but found no room before a tunnel. */
  private readonly late: Exit[] = []
  private readonly shown = new Set<Exit>()
  /** The leg whose big pieces are chosen, the last ones with a huge ramp and with curved track, and how often that was planned. */
  private planned = 0
  private readonly raised = { ramp: -1, curve: -1 }
  private bigs = 0
  /** She has been shown how to hop from rail to rail. */
  private hopped = false
  /** Height of the track where it is being built, and its hills so far. */
  private y = 0
  private slopes: Slope[] = []
  /** What a leg shows. The world knows better than the plan, because it leaves out a place that has not arrived in time. */
  placeAt: (leg: number) => Venue
  /** The pace never goes up, and there are no stars. */
  private readonly chill: boolean
  /** The turns of the loop, helix or corkscrew behind the last deck, and by how much a helix there leads up or down. */
  private winding = { turns: 1, rise: 0 }

  /** `first` is the place where the course begins. */
  constructor(seed: number, first: Venue, chill = false) {
    this.placeAt = leg => venueOf(leg, first)
    this.chill = chill
    this.random = seeded(seed)
    this.fortune = seeded(seed ^ 0x2f6e2b1)
    this.extend(0)
  }

  /** Steps the pace has gone up at a point of the course, if no shield is lost before. */
  paceAt(x: number): number {
    return this.chill ? 0 : clamp(Math.floor((x - this.cleanFrom) / (PACE_STRETCH * METER)), 0, PACE_LIMIT)
  }

  /** The calm pace at a point of this course. */
  calmAt(x: number): number {
    return calmPace(this.chill ? 0 : x)
  }

  /** A shield was lost: one step less, and what she has covered of the next one stays. */
  slowDown(x: number): void {
    const steps = Math.min((x - this.cleanFrom) / (PACE_STRETCH * METER), PACE_LIMIT)
    this.cleanFrom = x - Math.max(0, steps - 1) * PACE_STRETCH * METER
  }

  extend(x: number): void {
    while (this.decks[this.decks.length - 1].end < x + 148 * METER) this.append()
    if (this.chill) this.stars.length = 0
    const behind = x - 1300
    for (const list of [this.decks, this.rails, this.boards, this.flights, this.loops]) while (list.length && list[0].end < behind) list.shift()
    for (const list of [this.pads, this.hazards, this.stars]) while (list.length && list[0].x < behind) list.shift()
  }

  private tempoAt(x: number): Tempo {
    // Gaps stay as wide as the calm pace can jump, because a lost shield brings it back for a moment. Everything else is laid out
    // for the speed she will have here, and half of what the pace adds to it is taken from the time between obstacles.
    const calm = this.calmAt(x), boost = PACE_STEP ** this.paceAt(x)
    return { calm, speed: calm * boost, stride: calm * Math.sqrt(boost), boost, difficulty: this.chill ? 0 : clamp(x / 33000) }
  }

  /** Whether the obstacle that is being laid is golden. Call it once for each. */
  private gilds(): boolean {
    this.gilding += 1 / GOLDEN_EVERY[Math.min(this.multiplier, GOLDEN_EVERY.length) - 1]
    if (this.gilding < this.gildsAt) return false
    this.gilding = 0
    this.gildsAt = 1 + (this.fortune() * 2 - 1) * GOLDEN_SPREAD
    return true
  }

  private trail(start: number, end: number, from: number, to: number, lift: number, count: number, lane = this.line): void {
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      this.stars.push({ x: start + (end - start) * t, y: from + (to - from) * t - lift * 4 * t * (1 - t), lane, taken: false })
    }
  }

  private append(): void {
    const last = this.decks[this.decks.length - 1], id = last.id + 1, tempo = this.tempoAt(last.end)
    const y = this.level(last, id, tempo), { start, clear } = this.cross(last, y, tempo)
    const tunnel = tunnelDeck(legAt(last.end / METER))
    this.y = y
    this.slopes = []
    if (start === tunnel.start) {
      const due = INTRODUCED[id]
      if (due) this.late.push(due)
      this.trail(start + tempo.speed * 0.9, tunnel.end - tempo.speed * 0.6, y - 68, y - 68, 0, 12)
      this.decks.push({ ...tunnel, y, slopes: [], id, exit: 'jump', boost: PACE_STEP ** this.paceAt(tunnel.end), golden: false })
      return
    }
    this.plan(legAt(last.end / METER))
    // The last deck of a leg ends exactly one jump before the tunnel.
    const limit = tunnel.start - this.calmAt(tunnel.start) * TUNNEL_GAP
    const cursor = this.obstruct(id, Math.max(clear, start + tempo.stride * (1.12 - tempo.difficulty * 0.32)), limit, tempo)
    const often = this.random() < TWICE ? [2, 1] : [1]
    // What leads across the gap has to fit in, and the way down to the tunnel behind it.
    const fits = (exit: Exit, end: number, { turns, rise }: { turns: number; rise: number }): boolean => {
      const level = exit === 'helix' ? rise - this.y : 0, down = level > HELIX.height * 2 ? tempo.speed * 1.1 + level * DIVE.stretch : tempo.speed * 1.6
      return end + this.crossing(exit, tempo, turns) + down <= limit && limit - end >= tempo.calm * DECK_ROOM
    }
    let exit = this.choose(id, last.exit)
    let end = cursor + this.runUp(exit, tempo)
    let winding = exit === 'helix' ? undefined : often.map(turns => ({ turns, rise: 0 })).find(it => fits(exit, end, it))
    if (exit === 'helix') {
      for (let wait = 0; wait < HELIX_WAIT * METER && !(winding = this.helixes(end, tempo, often).find(it => fits(exit, end, it))); wait += 4 * METER) end += 4 * METER
    }
    if (!winding) {
      const wanted = exit
      if ((!this.shown.has(exit) || TOWERING.has(exit) || (exit === 'rails' && !this.hopped)) && exit !== 'jump' && !this.late.includes(exit)) this.late.push(exit)
      // A loop or a corkscrew takes the least room of all, so a stretch does not have to do without anything big.
      const spare: Exit = last.exit !== 'corkscrew' && this.bigs % 2 ? 'corkscrew' : 'loop', short = cursor + this.runUp(spare, tempo)
      if (wanted !== spare && TOWERING.has(wanted) && this.suits(spare)) winding = often.map(turns => ({ turns, rise: 0 })).find(it => fits(spare, short, it))
      exit = winding ? spare : 'jump'
      if (winding) end = short
    }
    this.winding = winding ?? { turns: 1, rise: 0 }
    if (exit === 'jump') end = cursor + this.runUp(exit, tempo)
    if (limit - end < tempo.calm * DECK_ROOM) end = limit
    this.shown.add(exit)
    if (TOWERING.has(exit)) this.raised[exit === 'mega' ? 'ramp' : 'curve'] = legAt(end / METER)
    this.decks.push({ start, end, y, slopes: this.slopes, ramp: this.rampTo(exit, end), id, exit, boost: PACE_STEP ** this.paceAt(end), golden: exit !== 'jump' && exit !== 'wide' && this.gilds() })
  }

  /** Height at which the next deck starts. On high ground a gap may end far below. */
  private level({ end, exit }: Deck, id: number, { calm }: Tempo): number {
    if (id < 3 || this.begins(end)) return 0
    if (exit === 'helix') return this.y - this.winding.rise
    // Tunnels lie on the ground, and so does what follows them.
    if (tunnelDeck(legAt(end / METER)).start - end < calm * DECK_ROOM) return 0
    const step = (Math.floor(this.random() * 3) - 1) * 55, drop = this.random() < DROPS ? 200 + this.random() * 350 : 0
    const y = -this.y > 220 && (exit === 'jump' || exit === 'mega') && drop ? this.y + Math.min(drop, -this.y) : this.y + step
    return clamp(y, -this.ceiling(end), 55)
  }

  private venueAt(x: number): Venue {
    return this.placeAt(legAt(x / METER))
  }

  private ceiling(x: number): number {
    return CEILING[this.venueAt(x)]
  }

  /** The helixes that there is height for at a point, the best one first: their turns, and by how much they lead up or down. None where there is no room beside the track. */
  private helixes(x: number, { speed }: Tempo, often: readonly number[]): { turns: number; rise: number }[] {
    const chunk = (metres: number): number => Math.floor((x / METER + metres) / BOARDWALK_CHUNK)
    if (this.venueAt(x) !== 'pier' || jettyAt(chunk(-HELIX.radius - 3)) || jettyAt(chunk(HELIX.radius + 5))) return []
    return (speed / METER > HELIX.twice ? [2, 1] : often).flatMap(turns => {
      const rise = HELIX.height * turns
      return -this.y >= rise ? [{ turns, rise: -rise }] : this.ceiling(x) + this.y >= rise ? [{ turns, rise }] : []
    })
  }

  /** Whether a leg may have something that needs height from its plan: one huge ramp, and one piece of curved track. */
  private lacks(exit: Exit, x: number): boolean {
    return TOWERING.has(exit) && this.raised[exit === 'mega' ? 'ramp' : 'curve'] !== legAt(x / METER)
  }

  /** The most obstacles on a deck while something waits for room, or null if nothing does. */
  private waiting(x: number): number | null {
    const late = this.late.filter(exit => !TOWERING.has(exit) || this.lacks(exit, x))
    if (late.some(exit => this.suits(exit))) return 0
    return late.some(exit => TOWERING.has(exit)) ? 1 : null
  }

  /** Every stretch gets a loop, helix or corkscrew, and some a huge ramp before it, or fast runs would have none: all of it needs more track the faster she is. The first one shows all kinds of curved track anyway. */
  private plan(leg: number): void {
    if (leg === this.planned) return
    this.planned = leg
    const kinds: Exit[] = this.placeAt(leg) === 'pier' ? ['helix', 'loop', 'corkscrew'] : ['corkscrew', 'loop']
    if (leg % MEGA_EVERY === 1 && !this.late.includes('mega')) this.late.push('mega')
    if (!this.late.some(exit => kinds.includes(exit))) this.late.push(kinds[this.bigs++ % kinds.length])
  }

  /** Whether a place has only just begun here. */
  private begins(x: number): boolean {
    const leg = legAt(x / METER), from = leg ? tunnelDeck(leg - 1).end : -Infinity
    return x < from + this.tempoAt(x).stride * FLAT_START
  }

  /** Whether there is a place for it here at all. */
  private suits(exit: Exit): boolean {
    const x = this.decks.at(-1)!.end, venue = this.venueAt(x)
    if (this.begins(x) && (exit === 'ramp' || TOWERING.has(exit))) return false
    return exit !== 'helix' || venue === 'pier'
  }

  private choose(id: number, before: Exit): Exit {
    const due = INTRODUCED[id]
    // What needs height has the fewest places, so it goes first where it fits.
    const tall = this.late.findIndex(exit => this.lacks(exit, this.decks.at(-1)!.end) && exit !== before && this.suits(exit))
    if (tall >= 0) {
      if (due) this.late.push(due)
      return this.late.splice(tall, 1)[0]
    }
    if (due && this.suits(due)) return due
    if (due) this.late.push(due)
    if (id < FIRST.loop) return 'jump'
    const late = id > FIRST.pads ? this.late.findIndex(exit => exit !== before && this.suits(exit)) : -1
    if (late >= 0) return this.late.splice(late, 1)[0]
    const roll = this.random()
    const wanted: Exit = roll < 0.15 ? 'wide' : roll < 0.29 ? 'ramp' : roll < 0.47 ? 'rails' : id < FREE ? 'jump' : roll < 0.58 ? 'pads' : roll < 0.69 ? 'board' : roll < 0.75 ? 'mega' : roll < 0.81 ? 'loop' : roll < 0.89 ? 'corkscrew' : roll < 0.97 ? 'helix' : 'jump'
    const exit = this.suits(wanted) ? wanted : this.suits('loop') ? 'loop' : FLAT_EXITS[Math.floor(this.random() * FLAT_EXITS.length)]
    // Two of a kind in a row would be a rhythm of their own.
    return exit === before ? 'jump' : exit
  }

  /** Deck between the last obstacle and the edge. */
  private runUp(exit: Exit, { stride, speed }: Tempo): number {
    const room = stride * (0.28 + this.random() * 0.48)
    if (exit === 'ramp') return room + RAMP.length
    if (exit === 'mega') return room + speed * MEGA_RAMP
    if (exit === 'helix' || exit === 'corkscrew') return speed * 0.6
    if (exit === 'pads') return room + speed * 0.35
    // Time to change lanes twice before the wall.
    return exit === 'board' ? speed * 1.75 : room
  }

  /** The ramp at the end of a deck. A huge one is steeper for slower runs, because she always flies for the same time. */
  private rampTo(exit: Exit, end: number): Ramp | undefined {
    if (exit !== 'mega') return exit === 'ramp' ? RAMP : undefined
    const { speed } = this.tempoAt(end), length = speed * MEGA_RAMP
    return { length, height: Math.min(MEGA_SLOPE, MEGA_CLIMB / (speed * MEGA_TIME)) * length / 2 }
  }

  /** The most that a gap can take. */
  private crossing(exit: Exit, { calm, speed }: Tempo, turns: number): number {
    if (exit === 'rails') return speed * (RAIL_GAP + RAIL_MORE * (RAIL_SERIES - 1))
    if (exit === 'mega') return speed * MEGA_TIME
    if (exit === 'helix') return HELIX.span * METER
    if (exit === 'corkscrew') return corkscrewLength(speed, turns)
    if (exit === 'loop') return LOOP_RADIUS.max * LOOP_SPAN * turns * METER + speed * (LOOP_LEAD + LOOP_TAIL)
    return calm * (exit === 'board' ? BOARD_GAP : WIDE_GAP)
  }

  /** Lays what leads across the gap behind a deck. Returns where the next one starts, and from where on something may stand in the way. */
  private cross(last: Deck, y: number, tempo: Tempo): { start: number; clear: number } {
    const { calm, speed, difficulty } = tempo, { end, exit, golden } = last, from = this.y
    const over = (seconds: number): { start: number; landing: number } => ({ start: end + calm * seconds, landing: end + speed * seconds })
    if (exit === 'rails') return this.layRails(last, y, tempo)
    if (exit === 'board') return this.layBoard(last, y, tempo)
    if (exit === 'mega') return this.layFlight(last, y, tempo)
    if (exit === 'loop') return this.layLoop(last, y, tempo)
    if (exit === 'corkscrew') return this.layCorkscrew(last, y, tempo)
    if (exit === 'helix') return this.layHelix(last, y, tempo)
    if (exit === 'pads') {
      const { start, landing } = over(PAD_GAP)
      for (const lane of LANES) this.pads.push({ x: end - PAD_INSET, y: this.y, lane, golden })
      this.trail(end - speed * 0.02, landing, this.y - 128, y - 140, 208, 7)
      // Out of reach, unless she slams onto the pad or adds a flip.
      this.trail(end + speed * 0.34, end + speed * 0.8, this.y - 500, this.y - 500, 34, 4)
      return { start, clear: end + speed * 1.85 }
    }
    if (exit === 'wide') {
      const { start, landing } = over(WIDE_GAP)
      this.trail(end - speed * 0.13, end + speed * 0.27, this.y - 129, this.y - 236, 32, 4)
      this.trail(end + speed * 0.4, landing + speed * 0.04, this.y - 314, y - 224, 98, 6)
      return { start, clear: end + speed * 1.7 }
    }
    if (exit === 'ramp') {
      const { start, landing } = over(RAMP_GAP)
      this.trail(end, landing, this.y - 126, y - 200, 167, 6)
      return { start, clear: end + speed * 1.36 }
    }
    const tunnel = tunnelDeck(legAt(end / METER)).start, natural = over(0.42 + this.random() * (0.09 + difficulty * 0.08))
    // Seconds that a drop adds to the flight.
    const longer = Math.max(0, (Math.sqrt(PUSH ** 2 + 2 * GRAVITY * (y - from)) - PUSH) / GRAVITY)
    const start = tunnel - end < calm * DECK_ROOM / 2 ? tunnel : natural.start + calm * longer * 0.5
    if (y - from > 110) {
      const flight = 2 * PUSH / GRAVITY + longer
      for (let i = 1; i <= 8; i++) {
        const t = flight * i / 9
        this.stars.push({ x: end + speed * (t - 0.1), y: from - 71 - PUSH * t + GRAVITY / 2 * t * t, lane: this.line, taken: false })
      }
      return { start, clear: end + speed * (1.3 + longer) }
    }
    this.trail(end - speed * 0.13, natural.landing + speed * 0.11, this.y - 133, y - 136, 106, 5)
    return { start, clear: end + speed * 1.2 }
  }

  /** One rail, three side by side the first time, or a row of them in changing lanes that she hops along. */
  private layRails(last: Deck, y: number, { speed, difficulty }: Tempo): { start: number; clear: number } {
    const { end, id, golden } = last, top = Math.min(this.y, y) - RAIL_TOP
    const row = id === 1 ? 1 : !this.hopped ? 2 : 1 + Math.floor(this.random() * (1.2 + difficulty * (RAIL_SERIES - 1.2)))
    const start = end + speed * (RAIL_GAP + RAIL_MORE * (row - 1))
    this.hopped ||= row > 1
    let from = end + speed * RAIL_START
    this.trail(end - speed * 0.1, from + speed * 0.29, this.y - 140, top - 103, 86, 5)
    for (let i = 0; i < row; i++) {
      const final = i === row - 1, to = final ? start + RAIL_OVER : from + speed * RAIL_LENGTH
      this.rails.push({ start: from, end: to, y: top, lane: this.line, golden })
      if (id === 1) for (const lane of [-1, 1]) this.rails.push({ start: from, end: to, y: top, lane, golden })
      this.trail(from + speed * 0.55, to - (final ? 22 : speed * 0.2), top - 63, top - 63, 0, 7)
      if (final) break
      this.shiftLine()
      from = to - speed * RAIL_OVERLAP
    }
    return { start, clear: start + speed * 0.8 }
  }

  /** A gap that is too wide for any jump, with a wall beside it. */
  private layBoard(last: Deck, y: number, { calm, speed }: Tempo): { start: number; clear: number } {
    const { end, golden } = last, start = end + calm * BOARD_GAP
    const side = this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : this.line as -1 | 1
    this.line = side
    this.boards.push({ start: end - speed * 0.7, end: start + speed * 0.28, side, from: this.y, to: y, golden })
    this.trail(end - speed * 1.2, end - speed * 0.7, this.y - 68, this.y - 68, 0, 4)
    this.trail(end - speed * 0.2, start - speed * 0.05, this.y - 150, y - 150, 74, 8, side * WALL_LINE)
    // She comes off the wall a little later than from a jump.
    return { start, clear: start + speed * 1.5 }
  }

  /** A flight over a gap that nothing else could cross. */
  private layFlight(last: Deck, y: number, { speed }: Tempo): { start: number; clear: number } {
    const ramp = last.ramp!, start = last.end, end = start + speed * MEGA_TIME
    // She leaves the lip exactly as steeply as it points.
    const line = { from: this.y - ramp.height, to: y, climb: 2 * ramp.height / ramp.length * (end - start) }
    const flight: Flight = { ...line, start, end, beats: flightBeats(line).map(t => start + (end - start) * t), golden: last.golden }
    this.flights.push(flight)
    for (let i = 1; i <= 14; i++) {
      const x = start + (end - start) * i / 15
      this.stars.push({ x, y: flightAt(flight, x).y - 71, lane: this.line, taken: false })
    }
    return { start: end - speed * 0.4, clear: end + speed * 0.75 }
  }

  /** A rail that she jumps onto, flat at first and then around. */
  private layLoop(last: Deck, y: number, { speed }: Tempo): { start: number; clear: number } {
    const from = last.end + speed * RAIL_START, start = last.end + speed * LOOP_LEAD, top = Math.min(this.y, y) - RAIL_TOP, lane = this.line, { golden } = last, { turns } = this.winding
    const radius = clamp(speed / METER * LOOP_TIME / (2 * Math.PI), LOOP_RADIUS.min, LOOP_RADIUS.max), end = start + radius * LOOP_SPAN * turns * METER
    this.shiftLine()
    const side = this.line > lane ? 1 : -1, next = end + speed * LOOP_TAIL
    this.loops.push({ start, end, from: top, to: top, radius, side, shape: 'loop', turns, lane, golden })
    this.rails.push({ start: from, end: start, y: top, lane, joins: 'end', golden }, { start: end, end: next + RAIL_OVER, y: top, lane: this.line, joins: 'start', golden })
    this.trail(last.end - speed * 0.1, from + speed * 0.29, this.y - 140, top - 103, 86, 5, lane)
    this.trail(from + speed * 0.55, start - speed * 0.1, top - 63, top - 63, 0, 4, lane)
    return { start: next, clear: next + speed * 0.8 }
  }

  /** Winds out over the water, up or down. */
  private layHelix(last: Deck, y: number, { speed }: Tempo): { start: number; clear: number } {
    const start = last.end, end = start + HELIX.span * METER
    this.loops.push({ start, end, from: this.y, to: y, radius: HELIX.radius, side: -1, shape: 'helix', turns: this.winding.turns, lane: 0, golden: last.golden })
    return this.comeOut(end, y, speed)
  }

  private layCorkscrew(last: Deck, y: number, tempo: Tempo): { start: number; clear: number } {
    const start = last.end, { turns } = this.winding, end = start + corkscrewLength(tempo.speed, turns)
    this.loops.push({ start, end, from: this.y, to: y, radius: CORKSCREW.radius, side: this.random() < 0.5 ? -1 : 1, shape: 'corkscrew', turns, lane: 0, golden: last.golden })
    return this.comeOut(end, y, tempo.speed)
  }

  /** Curved track always lets her go in the middle. */
  private comeOut(end: number, y: number, speed: number): { start: number; clear: number } {
    this.line = 0
    this.trail(end + speed * 0.3, end + speed * 0.8, y - 68, y - 68, 0, 5)
    return { start: end, clear: end + speed * 1.1 }
  }

  /** A stretch without obstacles that leads up or down. Returns where it ends. */
  private slope(start: number, length: number, rise: number): number {
    const before = { y: this.y, slopes: [{ start, length, rise }] }
    this.slopes.push(...before.slopes)
    this.y -= rise
    const count = Math.max(2, Math.round(length / 210))
    for (let i = 0; i < count; i++) {
      const x = start + length * (i + 0.5) / count
      this.stars.push({ x, y: deckTop(before, x) - 68, lane: this.line, taken: false })
    }
    return start + length
  }

  /** Lays a hill where one fits. Returns where the next obstacle could stand. */
  private roll(id: number, cursor: number, limit: number, { speed, stride }: Tempo): number {
    const level = -this.y, room = limit - cursor, dive = Math.max(speed * DIVE.time, level * DIVE.stretch), rest = stride * 0.7
    // Down in good time, or she would come over the top of the tunnel.
    if (level > 55 && room < dive + speed * LANDFALL) return this.slope(cursor, dive, -level) + rest
    if (this.begins(cursor)) return cursor
    // A hill before a helix leaves it the height for two turns.
    const climbs = (INTRODUCED[id] === 'helix' || this.late.includes('helix')) && this.venueAt(cursor) === 'pier'
    const above = this.ceiling(cursor) - (climbs ? HELIX.height * 2 : 0) - level, first = id === FIRST.hill
    // One hill for every deck, because up and down in quick succession only throws the camera about.
    if (id < FIRST.hill || this.slopes.length > 0 || (!first && this.random() > HILLY)) return cursor
    const climb = speed * CLIMB.time, kind = this.random()
    // What goes up here has to come down before the tunnel as well.
    const roomy = room > climb + (level + climb * CLIMB.grade) * DIVE.stretch + speed * (LANDFALL + 1)
    // The lower she is, the more likely it goes up.
    if (roomy && above > 150 && (first || kind < 0.25 + 0.4 * above / (above + level))) return this.slope(cursor, climb, Math.min(climb * CLIMB.grade, above)) + rest
    if (level > 200 && kind < 0.55) return this.slope(cursor, dive, -level * (0.5 + this.random() * 0.5)) + rest
    return cursor
  }

  /** The clear line always moves by one lane, even on successive walls. */
  private shiftLine(): void {
    this.line = this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : 0
  }

  /** Puts obstacles on a deck, from `cursor` on. Returns where the next one could stand. */
  private obstruct(id: number, cursor: number, limit: number, tempo: Tempo): number {
    const { stride, calm, difficulty } = tempo
    // Something that waits for room gets it.
    const count = id <= FREE ? 1 : this.waiting(cursor) ?? Math.floor(this.random() * (2.5 + difficulty + this.paceAt(cursor) * 0.35))
    // Where no other deck fits in any more before the tunnel, obstacles fill the rest.
    const last = limit - stride * 0.8
    for (let i = 0; cursor < last && (i < count || limit - cursor < calm * DECK_ROOM); i++) {
      cursor = this.roll(id, cursor, limit, tempo)
      if (cursor >= last) break
      cursor += this.place(id, cursor, last, tempo)
      cursor += stride * (1.43 - difficulty * 0.44 + this.random() * 0.32)
    }
    return this.roll(id, cursor, limit, tempo)
  }

  /** One obstacle with its stars, none of it beyond `last` if it is longer than others. Returns the length by which it is. */
  private place(id: number, x: number, last: number, { speed, boost }: Tempo): number {
    const roll = this.random(), { y } = this
    if (id === FIRST.wall || (id >= FREE && roll < 0.25)) {
      this.shiftLine()
      for (const lane of LANES) if (lane !== this.line) this.hazards.push({ kind: 'wall', lane, span: 1, x, half: BLOCK_HALF, y, golden: false })
      this.trail(x - speed * 0.38, x + speed * 0.14, y - 68, y - 68, 0, 4)
      return 0
    }
    // There is no trick on a plain wall.
    const golden = this.gilds()
    if (id === FIRST.stack || (id >= FREE && roll < 0.41)) {
      const wide = id === FIRST.stack || this.random() < 0.4
      for (const lane of wide ? LANES : [this.line]) this.hazards.push({ kind: 'stack', lane, span: 1, x, half: BLOCK_HALF, y, golden })
      this.trail(x + 40, x + 40 + speed * 0.3, y - 39, y - 39, 0, 4)
      return 0
    }
    // Right after a crawl she has to jump, so it needs room before the edge.
    if ((id === FIRST.crawl || (id >= FREE && roll < 0.49)) && x + CRAWL_LONGEST < last) {
      const half = CRAWL_HALF + Math.floor(this.random() * 3) * 0.75 * METER + 22
      this.hazards.push({ kind: 'gate', x: x + half - SIGN_HALF, half, y, span: 3, lane: 0, golden })
      this.trail(x, x + half * 2 - SIGN_HALF * 2, y - 39, y - 39, 0, 5)
      return (half - SIGN_HALF) * 2
    }
    if (id === FIRST.mover || (id >= FREE && roll < 0.58)) {
      const from = this.line + (this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : -this.line) * (1.6 + this.random() * 0.8)
      this.hazards.push({ kind: 'barrier', x, half: BLOCK_HALF, y, span: 1, lane: this.line, from, golden })
    } else {
      const gate = id === 1 || (id !== 2 && this.random() < 0.48)
      const span = id === 1 || (id > FIRST.wall && this.random() < 0.48) ? 3 : 1
      this.hazards.push({ kind: gate ? 'gate' : 'barrier', x, half: gate ? SIGN_HALF : BLOCK_HALF, y, span, lane: span === 3 ? 0 : this.line, golden })
      if (gate) {
        this.trail(x - 75, x + 75, y - 39, y - 39, 0, 3)
        return 0
      }
    }
    this.trail(x - 133 * boost, x + 133 * boost, y - 134, y - 134, 98, 5)
    return 0
  }
}
