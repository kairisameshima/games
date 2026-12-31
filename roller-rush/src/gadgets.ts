import * as T from 'three'
import { BOARD_FOOT, CRAWL_HALF, groundAt, HEIGHT, laneOf, LANE_WIDTH, METER, type Board, type Course, type Hazard } from './course.ts'
import { Debris } from './debris.ts'
import { measure, type Grip } from './grip.ts'
import { GOLDEN, Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { legAt, type Venue } from './route.ts'
import type { Cue, Run } from './run.ts'

/** Most copies that can be in sight, by role. Every place has its own model for each. */
const LIMITS = {
  barrier_wide: 16, gate_wide: 16, stack: 24,
  arch: 1, crawl: 32, crawl_front: 8, pad_rim: 12, pad_skin: 12, board: 40, board_end: 8, mover: 8, mover_left: 8, mover_right: 8,
} as const
/**
 * Things of which a place has as many different ones as it likes, and the most copies of each. Their models are named after the kind and a letter, like `school_barrier_a`.
 * To add one, add such a model to the file of the place. It is found by its name, stands on the track from then on, and on foot she knows how to get over it.
 */
const KINDS = { barrier: 16, gate: 16, wall: 24 } as const
type Piece = keyof typeof LIMITS
type Kind = keyof typeof KINDS
/** What a place puts on the track. */
type Set = Readonly<Record<Piece, Stamp> & Record<Kind, readonly Stamp[]>>
/** Those that move are placed in every frame, all others only when the course changes. */
const MOVING: readonly Piece[] = ['pad_skin', 'mover', 'mover_left', 'mover_right']
/** Files of every place. The first obstacles of the boardwalk are older and have no prefix. */
const SIGNS: Readonly<Record<Venue, readonly string[]>> = { pier: ['gadgets_pier_signs'], school: ['gadgets_school_signs'], aquarium: ['gadgets_aquarium_signs'], brooklyn: ['gadgets_brooklyn_signs'] }
const OLD: ReadonlySet<Piece> = new Set(['arch', 'barrier_wide', 'gate_wide'])

/** Metres from the start to the gate over it. */
const ARCH = 23
/** Metres that one module of a wall and of a crawl tunnel is long. */
const BOARD_LENGTH = 3.5
const CRAWL_LENGTH = 1.5
/** Units by which an obstacle reaches further than what can be seen of it. */
const BODY = 28
/** How a pad swings after she landed on it: seconds, metres and swings per second. */
const SWING_TIME = 0.7
const SWING_DEPTH = 0.09
const SWING_RATE = 5.5
/** Pieces that fly when a stack breaks. */
const PIECES = 14
/** Radians that the legs of a mover swing, and steps per metre. */
const STEP_ANGLE = 0.6
const STEP_RATE = 3.2
/** Distance ahead up to which shadows are cast, and between refreshes of that. */
const SHADOW_RANGE = 80
const REFRESH = 20

const UP = new T.Vector3(0, 1, 0)
const SIDE = new T.Vector3(1, 0, 0)

/** What a hazard looks like in a place. Which one of its kind it is follows from where it stands. */
function stampOf({ kind, span, x, lane, from }: Hazard, set: Set): Stamp {
  if (from !== undefined) return set.mover
  if (kind === 'stack') return set.stack
  if (span === 3) return kind === 'gate' ? set.gate_wide : set.barrier_wide
  // Two walls that stand side by side never look the same.
  const all = set[kind], at = Math.floor(x) + 1 + (kind === 'wall' ? lane : 0)
  return all[(at % all.length + all.length) % all.length]
}

/** Radians by which a mover is turned toward its lane. */
function facing({ lane, from }: Hazard): number {
  return from === undefined ? 0 : Math.sign(lane - from) * Math.PI / 2
}

/** Everything that stands on the track or beside it: what is in her way, and what throws or carries her. */
export class Gadgets {
  readonly root = new T.Group()
  private readonly kit: Kit
  private readonly sets = new Map<Venue, Set>()
  /** All stamps of all places: those that stay where they are until the course changes, and those that are placed in every frame. */
  private readonly standing: Stamp[] = []
  private readonly moving: Stamp[] = []
  private readonly debris = new Map<Venue, Debris>()
  /** What her hands find on the models, measured when it is needed first. */
  private readonly grips = new Map<string, Grip>()
  private layout = ''
  /** The pads that she landed on last, by their place on the course, and when. */
  private swung = { x: 0, lane: 0, at: -SWING_TIME }
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly at = new T.Vector3()
  private readonly size = new T.Vector3()

  constructor(kit: Kit) {
    this.kit = kit
  }

  /** Fetches the models of a place. */
  async equip(venue: Venue): Promise<void> {
    await this.kit.add([`gadgets_${venue}`], SIGNS[venue])
    // A place that failed to load is asked for again, and its gadgets may be here already.
    if (this.sets.has(venue)) return
    const set = {} as Record<Piece, Stamp> & Record<Kind, readonly Stamp[]>, stamp = (model: string, limit: number): Stamp => new Stamp(this.kit.asset(model), limit, this.root, { tinted: true })
    for (const piece of Object.keys(LIMITS) as Piece[]) {
      set[piece] = stamp(venue === 'pier' && OLD.has(piece) ? piece : `${venue}_${piece}`, LIMITS[piece])
      ;(MOVING.includes(piece) ? this.moving : this.standing).push(set[piece])
    }
    for (const kind of Object.keys(KINDS) as Kind[]) {
      set[kind] = this.kit.named(new RegExp(`^${venue === 'pier' ? '(pier_)?' : `${venue}_`}${kind}_[a-z]$`)).map(model => stamp(model, KINDS[kind]))
      this.standing.push(...set[kind])
    }
    this.sets.set(venue, set)
    this.debris.set(venue, new Debris(this.kit, ['a', 'b', 'c'].map(piece => `${venue}_stack_piece_${piece}`), this.root))
    this.layout = ''
  }

  /** Where her hands find hold on something that stands in her way in a place. */
  gripOf(hazard: Hazard, venue: Venue): Grip {
    const { name, parts } = stampOf(hazard, this.sets.get(venue)!).asset, yaw = facing(hazard), key = `${name} ${yaw}`
    let grip = this.grips.get(key)
    if (!grip) this.grips.set(key, grip = measure(parts.map(({ geometry }) => geometry), yaw))
    return grip
  }

  /** A pad swings after it threw her, and a stack falls apart. */
  react(run: Run, cue: Cue, time: number, travel: T.Vector3, venue: Venue): void {
    if (cue === 'bounce' || cue === 'slam') this.swung = { x: run.x, lane: Math.round(run.lane), at: time }
    if (cue !== 'smash') return
    const { x, y, lane } = run.smashed.at(-1)!, s = x / METER
    this.debris.get(venue)!.scatter(new T.Vector3(center(s) + lane * LANE_WIDTH, -y / HEIGHT, -s), travel, PIECES)
  }

  /** Forgets what happened in the last run. */
  reset(): void {
    this.swung.at = -SWING_TIME
    for (const debris of this.debris.values()) debris.clear()
  }

  /** `venueAt` says what a leg of the route shows. */
  update(run: Run, time: number, dt: number, venueAt: (leg: number) => Venue): void {
    const { course, smashed } = run
    const setAt = (x: number): Set => this.sets.get(venueAt(legAt(x / METER)))!
    const layout = [Math.floor(run.x / METER / REFRESH), course.decks[0].id, course.decks.length, course.hazards[0]?.x, course.hazards.length, course.boards.length, smashed.length, smashed.at(-1)?.x].join()
    if (layout !== this.layout) {
      this.layout = layout
      for (const stamp of this.standing) stamp.clear()
      this.arrange(run, setAt)
      for (const stamp of this.standing) stamp.commit()
    }
    for (const stamp of this.moving) stamp.clear()
    this.swing(course, time, setAt)
    this.walk(run, time, setAt)
    for (const stamp of this.moving) stamp.commit()
    const floor = -groundAt(course.decks.find(({ end }) => end > run.x)!, run.x) / HEIGHT
    for (const debris of this.debris.values()) debris.update(dt, floor)
  }

  /** Stands a model on the course. All angles are in radians. */
  private put(stamp: Stamp, x: number, across: number, height: number, distant: boolean, golden = false, yaw = 0, pitch = 0, stretch = 1): void {
    const s = x / METER
    this.turn.setFromAxisAngle(UP, heading(s) + yaw)
    if (pitch) this.turn.multiply(new T.Quaternion().setFromAxisAngle(SIDE, pitch))
    stamp.add(this.matrix.compose(this.at.set(center(s) + across, height, -s), this.turn, this.size.set(1, 1, stretch)), distant, golden ? GOLDEN : undefined)
  }

  private arrange({ x: here, course, smashed }: Run, setAt: (x: number) => Set): void {
    const far = here + SHADOW_RANGE * METER
    if (course.decks[0].id === 0) this.put(setAt(0).arch, ARCH * METER, 0, -course.decks[0].y / HEIGHT, false)
    for (const h of course.hazards) {
      if (h.from !== undefined || smashed.includes(h)) continue
      const stamps = setAt(h.x), height = -h.y / HEIGHT
      if (h.kind === 'gate' && h.half > CRAWL_HALF) this.crawl(h, stamps, height, h.x > far)
      else this.put(stampOf(h, stamps), h.x, h.lane * LANE_WIDTH, height, h.x > far, h.golden)
    }
    for (const pad of course.pads) this.put(setAt(pad.x).pad_rim, pad.x, pad.lane * LANE_WIDTH, -pad.y / HEIGHT, pad.x > far, pad.golden)
    for (const board of course.boards) this.wall(board, setAt(board.start), board.start > far)
  }

  private crawl({ x, half, golden }: Hazard, stamps: Set, height: number, distant: boolean): void {
    const length = (half - BODY) * 2, count = Math.round(length / METER / CRAWL_LENGTH), step = length / count
    this.put(stamps.crawl_front, x - length / 2, 0, height, distant, golden)
    for (let i = 0; i < count; i++) this.put(stamps.crawl, x - length / 2 + step * (i + 0.5), 0, height, distant, golden, 0, 0, step / METER / CRAWL_LENGTH)
  }

  /** The riding face leans away from the track. Its modules look the same from both ends, so they are turned around for the left side. */
  private wall({ start, end, side, from, to, golden }: Board, stamps: Set, distant: boolean): void {
    const count = Math.round((end - start) / METER / BOARD_LENGTH), step = (end - start) / count, yaw = side > 0 ? 0 : Math.PI
    const slope = Math.atan((from - to) / HEIGHT / ((end - start) / METER))
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count
      this.put(stamps.board, start + step * (i + 0.5), side * BOARD_FOOT, -(from + (to - from) * t) / HEIGHT, distant, golden, yaw, slope * side, step / METER / BOARD_LENGTH)
    }
    this.put(stamps.board_end, start, side * BOARD_FOOT, -from / HEIGHT, distant, golden, yaw)
    this.put(stamps.board_end, end, side * BOARD_FOOT, -to / HEIGHT, distant, golden, yaw)
  }

  private swing(course: Course, time: number, setAt: (x: number) => Set): void {
    const since = time - this.swung.at
    for (const pad of course.pads) {
      const skin = setAt(pad.x).pad_skin, hit = since < SWING_TIME && pad.lane === this.swung.lane && Math.abs(pad.x - this.swung.x) < METER * 3
      const dip = hit ? SWING_DEPTH * (1 - since / SWING_TIME) * Math.cos(since * SWING_RATE * Math.PI * 2) : 0
      const s = pad.x / METER
      this.turn.setFromAxisAngle(UP, heading(s))
      this.at.copy(skin.origin).applyQuaternion(this.turn).add(new T.Vector3(center(s) + pad.lane * LANE_WIDTH, -pad.y / HEIGHT - dip, -s))
      skin.add(this.matrix.compose(this.at, this.turn, this.size.set(1, 1, 1)), false, pad.golden ? GOLDEN : undefined)
    }
  }

  /** Movers walk into their lane in time and wait there. */
  private walk(run: Run, time: number, setAt: (x: number) => Set): void {
    const body = new T.Matrix4(), limb = new T.Matrix4(), one = new T.Vector3(1, 1, 1)
    for (const h of run.course.hazards) {
      if (h.from === undefined) continue
      const { mover, mover_left, mover_right } = setAt(h.x)
      const seconds = (h.x - run.x) / Math.max(run.speed, 1), lane = laneOf(h, seconds), s = h.x / METER
      const walked = Math.abs(lane - h.from) * LANE_WIDTH, walking = lane !== h.lane && lane !== h.from ? 1 : 0
      const stride = Math.sin(walked * STEP_RATE * Math.PI), idle = 0.02 * Math.sin(time * 3 + h.x)
      this.turn.setFromAxisAngle(UP, heading(s) + facing(h))
      this.turn.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), walking * stride * 0.08 + idle))
      body.compose(this.at.set(center(s) + lane * LANE_WIDTH, -h.y / HEIGHT + walking * Math.abs(stride) * 0.05, -s), this.turn, one)
      const tint = h.golden ? GOLDEN : undefined
      mover.add(body, false, tint)
      for (const [stamp, side] of [[mover_left, 1], [mover_right, -1]] as const) {
        limb.compose(stamp.origin, this.turn.setFromAxisAngle(SIDE, side * STEP_ANGLE * stride * walking), one)
        stamp.add(limb.premultiply(body), false, tint)
      }
    }
  }
}
