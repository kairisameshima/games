import {
  clamp, Course, flightAt, flightBend, gradeAt, GRAVITY, groundAt, loopAt, loopLength, loopPace, METER, obstacleTop, openingAt, PACE_STEP, PUSH, type Board, type Deck, type Exit, type Flight, type Hazard, type Loop, type Rail, type Shape,
} from './course.ts'
import { legAt, type Venue } from './route.ts'

export const STEP = 1 / 120
export const SHIELD_COST = 20
/** Combos at which the skates light up, and light up more. Every one also adds to what points are worth. */
export const COMBO_STAGES = [100, 150, 200, 300, 400] as const
const LANE_TIME = 0.24
const COYOTE_TIME = 0.105
const BUFFER = 0.125
const LIP = 14
/** How far below the top of a deck she still gets onto it. A ramp rises almost this much in one step at the highest pace. */
const STEP_UP = 20
/** How far it may fall away under her in one step without her skates losing it, as on the way down a hill. */
const STEP_DOWN = 24
/** Speeds upward: a jump, the second one in the air, off a ramp, off a pad, off a pad that she slammed onto, over to the next rail, and off a stack. */
const DOUBLE_PUSH = 728
const RAMP_PUSH = PUSH + 64
const BOUNCE_PUSH = 1090
const SLAM_PUSH = 1330
const HOP_PUSH = 430
const SMASH_PUSH = 480
/** Seconds that a hop takes. */
const HOP_TIME = 2 * HOP_PUSH / GRAVITY
/** Height to which the shield lifts her over a gap, and seconds it takes at the least. */
const RESCUE_HEIGHT = 320
const RESCUE_TIME = 1.14
/** Lanes to each side of a rail from where she still gets onto it. */
const RAIL_REACH = 0.29
/** Reach of a pad along the track, and to each side in lanes. */
const PAD_REACH = 40
const PAD_WIDTH = 0.44

/** A ride along a wall: lanes from the middle to its foot, how much further out it is at every unit of height, and the heights at which she starts and passes the middle. */
const WALL_LANE = 1.711
const WALL_LEAN = 0.00105
const WALL_LOW = 30
const WALL_HIGH = 118
/** Lanes from her own within which she can reach the wall, and seconds that a swipe toward it stays good. */
const WALL_REACH = 0.62
const WALL_BUFFER = 0.3

/** Seconds that a turn of curved track takes at the least, so that there is time for tricks, and at the most. */
const TURN_TIME: Readonly<Record<Shape, { min: number; max: number }>> = { loop: { min: 2.1, max: 3.4 }, helix: { min: 1.7, max: 3.6 }, corkscrew: { min: 1.9, max: 3 } }
/** Share of a loop or a flight after which she is on its line, wherever she came from. */
const CATCH = 0.2
/** Radians of a loop in which that happens. */
const LOOP_CATCH = 1.25
/** What is left of the slope of a huge ramp in her body after a step in the air. */
const RIGHTS = 0.965

/** Seconds by which a tap may miss its moment, and seconds between the beats of a grind or a ride. */
const PERFECT = 0.07
const GOOD = 0.15
export const BEAT = 0.9
/** Seconds for which a trick is announced before its moment. None comes sooner than that after a landing or the beginning of a slide. In the air it is due at the top, and announced for as long as she rises if that takes less. */
export const NOTICE = 0.5
/** Seconds from the beginning of a grind, a ride or curved track to its first beat. */
const FIRST_BEAT = 0.6
/** Seconds before a trick from which on a tap is meant for it. A push that takes her up for less than that has none, because nobody could get ready for it. */
const MEANT = 0.36
/** Seconds after a push in which a tap was still meant for what came before it, and changes nothing. */
const AFTER_PUSH = 0.14
/** When the extra trick of a jump is due: at its top, or early, which leaves the rest of the jump for it. */
export const TRICK_TIMES = ['top', 'early'] as const
export type TrickTime = typeof TRICK_TIMES[number]
/** Seconds after a push at which an early trick is due. */
const EARLY = 0.25
/** Seconds of the flip in a double jump. With early tricks it lasts until so long before she lands, and never less than this share of its time. */
const FLIP_TIME = 0.51
const FLIP_ENDS = 0.05
const FLIP_HASTE = 0.8
/** The shortest slide. It lasts until a late tap for its trick has passed. */
const SLIDE_TIME = 0.75
/** What a well-timed trick adds to the combo. */
const PERFECT_COMBO = 5
const GOOD_COMBO = 2
/** What every further hit in a row adds to its points, and up to how many count. */
const STREAK_POINTS = 50
const STREAK_LIMIT = 10
/** Seconds before the edge of a deck within which a jump was taken at the last moment. */
const LAST_MOMENT = 0.075
/** Seconds before and behind something golden in which a trick counts as one on it. */
const GOLD_REACH = 0.55

/** Where a tap can make an extra trick. */
export type Stage = 'air' | 'rail' | 'wall' | 'slide' | 'loop'
/** A chance for an extra trick, and the seconds until it is due, negative right after that. */
type Opening = { stage: Stage; left: number }

export type Cue = 'pop' | 'flip' | 'land' | 'grind' | 'launch' | 'star' | 'shield' | 'save' | 'crash' | 'combo' | 'faster'
  | 'hop' | 'ride' | 'bounce' | 'slam' | 'smash' | 'mega' | Shape | 'edge' | 'perfect' | 'good' | 'miss' | 'arrive' | 'ultimate'
/** Points for what happens, before they are multiplied. */
export const POINTS: Readonly<Partial<Record<Cue, number>>> = {
  star: 25, shield: 100, flip: 150, grind: 100, launch: 50, faster: 500, hop: 200, ride: 200, bounce: 100, slam: 250, smash: 150, mega: 300, loop: 500, helix: 400, corkscrew: 450, edge: 100, perfect: 200, good: 75, arrive: 1000, ultimate: 1000,
}
const METRE_POINTS = 10
/** Per second on a rail or a wall. */
const HOLD_POINTS = 200
/** What ended a run. She fell between two decks, off a rail or beside a wall, or ran into something. */
export type Crash = 'gap' | 'rail' | 'board' | Hazard['kind']
const FALLS: Record<Exit, Crash> = { jump: 'gap', wide: 'gap', ramp: 'gap', pads: 'gap', rails: 'rail', board: 'board', mega: 'gap', loop: 'gap', helix: 'gap', corkscrew: 'gap' }
/** Depth below the lower one of two decks at which a fall between them is final. */
const DEPTH = 91

function smooth(t: number): number {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}

/** Speeds up over a second or two, and drops back at once. */
function nextBoost(boost: number, wanted: number, seconds: number): number {
  return boost + (wanted - boost) * seconds * (wanted > boost ? 1.6 : 4)
}

/** What a lost shield leaves of a combo: she falls to the middle of the stage below, and before the first stage she keeps half. */
function comboAfterHit(combo: number): number {
  const stage = comboStage(combo)
  if (!stage) return Math.floor(combo / 2)
  return ((COMBO_STAGES[stage - 2] ?? 0) + COMBO_STAGES[stage - 1]) / 2
}

/** How many stages of light a combo has reached. */
export function comboStage(combo: number): number {
  return COMBO_STAGES.filter(stage => combo >= stage).length
}

export class Run {
  course: Course
  /** An endless ride: nothing counts, the pace stays as it began, and whatever goes wrong only lifts her over it. */
  readonly chill: boolean
  x = 0
  y = 0
  speed = 0
  vy = 0
  elapsed = 0
  stars = 0
  charge = 0
  shield = false
  /** Stars and well-timed tricks. A lost shield takes a part of them. */
  combo = 0
  /** Steps by which the pace has gone up. */
  pace = 0
  /** How much faster than the calm pace she is right now. */
  boost = 1
  bestCombo = 0
  topSpeed = 0
  /** Well-timed tricks in a row. */
  streak = 0
  bestStreak = 0
  /** Tricks that were timed perfectly. */
  perfects = 0
  sliding = false
  crouch = 0
  grinding = false
  /** The wall she is on. */
  riding: Board | null = null
  /** The flight off a huge ramp, or the loop, that she is on. Both carry her along a fixed line. */
  flight: Flight | null = null
  loop: Loop | null = null
  /** Radians that she has gone around the loop. */
  around = 0
  /** Where that began, and how far from its line she was. */
  private caught = { x: 0, lift: 0, lane: 0 }
  /** She had her flip in this flight. */
  private flipped = false
  /** She fell between two decks. */
  private sunk = false
  /** 1 while she stands on a wall instead of the track. */
  tilt = 0
  grounded = true
  spin = 0
  impact = 0
  airborne = 0
  balance = 0
  rescue = 0
  angle = 0
  lane = 0
  targetLane = 0
  lean = 0
  /** The leg of the route she is on. */
  leg = 0
  crash: Crash | null = null
  /** Stacks that she broke. Replaced and never changed, so that copies of a run stay apart. */
  smashed: readonly Hazard[] = []
  events: Cue[] = []
  private points = 0
  private laneOrigin = 0
  private carveTime = 1
  private grace = 0
  private jumpBuffer = 0
  private jumps = 0
  private protection = 0
  private slideHeld = false
  private slideTime = 0
  private gateEnd = 0
  /** Gravity of this flight. The shield carries her more gently. */
  private pull = GRAVITY
  /** She swiped down in this flight. */
  private slammed = false
  /** The side of a swipe outward, and how long it stays good. */
  private reach: -1 | 1 = 1
  private reachTime = 0
  /** When the grind, ride or curved track began, and the last beat of it, or of a flight, that had its tap. */
  private heldFrom = 0
  private tapped = -1
  /** What carries her, or what threw her into the air, is golden. */
  private gilded = false
  /** When the trick of this jump is due, which is at its top. There is one for every push that lasts long enough. */
  private airDue = -Infinity
  /** Counts from the next push on. */
  trickTime: TrickTime = 'top'
  /** When she pushed off last. */
  private pushed = -Infinity
  /** Where the last tap was made that had something to time. */
  struck: Stage = 'air'
  /** When the slide on the ground began, and whether it had its tap already. */
  private slidFrom: number | null = null
  private slideTapped = false

  /** `first` is the place where the run begins. */
  constructor(seed: number, first: Venue = 'pier', chill = false) {
    this.chill = chill
    this.course = new Course(seed, first, chill)
  }

  /** This moment of the run. It shares the course, so it is only good to look at. */
  still(): Run {
    return Object.assign(Object.create(Run.prototype) as Run, this)
  }

  /** The same for a point between this moment and a `next` one. */
  toward(next: Run, between: number): Run {
    const out = this.still()
    // Around a loop both of them have to be on it.
    if (this.loop !== next.loop) return out
    for (const key of ['x', 'y', 'lane', 'around', 'speed', 'crouch', 'tilt', 'angle', 'lean'] as const) out[key] += (next[key] - out[key]) * between
    return out
  }

  get distance(): number { return Math.floor(this.x / METER) }

  /** Whether the run ended in the water. */
  get fell(): boolean { return this.crash !== null && this.sunk }

  get score(): number { return Math.floor(this.points) }

  /** What points are worth. */
  get multiplier(): number { return 1 + comboStage(this.combo) }

  /** Metres by which she is further along than `x`, because a loop carries her forward and back. */
  get ahead(): number { return this.loop ? loopAt(this.loop, this.around).ahead : 0 }

  /** What pulls her down right now, in units per second squared. */
  get gravity(): number { return this.pull }

  landingX(y: number): number {
    const remaining = Math.sqrt(Math.max(0, this.vy ** 2 + 2 * this.pull * (y - this.y)))
    return this.x + this.speed * Math.max(0, remaining - this.vy) / this.pull
  }

  /** Where she would touch down on a deck, as a place along the course. */
  landing(deck: Deck): number {
    let x = this.landingX(deck.y)
    // On a hill the height depends on the place, and a few rounds bring the two together.
    for (let i = 0; i < 4; i++) x = this.landingX(groundAt(deck, clamp(x, deck.start, deck.end)))
    return x
  }

  /** Seconds until she touches whatever is below, one at the most. */
  get airLeft(): number {
    let best = 1
    for (const deck of this.course.decks) {
      const x = this.landing(deck)
      if (x >= deck.start - 40 && x <= deck.end) best = Math.min(best, (x - this.x) / Math.max(this.speed, 1))
    }
    for (const rail of this.course.rails) {
      const x = this.landingX(rail.y)
      if (x >= rail.start && x <= rail.end && Math.abs(rail.lane - this.targetLane) < 0.3) best = Math.min(best, (x - this.x) / Math.max(this.speed, 1))
    }
    return best
  }

  /** Seconds until the flip of a double jump is over. */
  get flipLeft(): number {
    const plain = FLIP_TIME * this.spin
    return this.trickTime === 'top' || this.flight ? plain : Math.max(plain * FLIP_HASTE, this.airLeft - FLIP_ENDS)
  }

  /** Something happened that is worth something. */
  private mark(cue: Cue, extra = 0): void {
    this.events.push(cue)
    if (!this.chill) this.points += ((POINTS[cue] ?? 0) + extra) * this.multiplier
  }

  /** Raises the combo, one by one so that no stage is missed. */
  private gain(count: number): void {
    if (this.chill) return
    for (let i = 0; i < count; i++) {
      this.combo++
      if (COMBO_STAGES.some(stage => stage === this.combo)) this.mark('combo')
    }
    this.bestCombo = Math.max(this.bestCombo, this.combo)
  }

  steer(direction: -1 | 1): void {
    if (this.riding || this.loop) return
    const next = this.targetLane + direction
    if (this.grinding) {
      // Above a gap there is only the next rail to go to.
      if (this.railBeside(direction)) {
        this.shift(next)
        this.takeoff(HOP_PUSH)
        this.mark('hop')
      } else if (Math.abs(next) <= 1 && this.deckAt(this.x)) this.shift(next)
      return
    }
    if (Math.abs(next) <= 1) return this.shift(next)
    if (this.flight) return
    this.reach = direction
    this.reachTime = WALL_BUFFER
  }

  private shift(lane: number): void {
    this.laneOrigin = this.lane
    this.targetLane = lane
    this.carveTime = 0
  }

  /** The rail that a hop to that side would reach. */
  railBeside(direction: -1 | 1): Rail | undefined {
    const landing = this.x + this.speed * HOP_TIME
    return this.course.rails.find(({ lane, start, end, joins }) => joins !== 'start' && lane === this.targetLane + direction && landing >= start - LIP && landing <= end)
  }

  private deckAt(x: number): Deck | undefined {
    return this.course.decks.find(deck => x >= deck.start - LIP && x <= deck.end + LIP)
  }

  /** Goes on to the lane that she steers to while the rest of the world is slower than she is, `seconds` further than it. */
  sidestep(seconds: number): void {
    if (seconds > 0 && !this.loop && !this.riding && !this.crash) this.carve(seconds)
  }

  private carve(seconds: number): void {
    const span = this.targetLane - this.laneOrigin
    this.carveTime = Math.min(1, this.carveTime + seconds / (LANE_TIME * Math.max(1, Math.abs(span) * 0.75)))
    const t = this.carveTime
    this.lane = this.laneOrigin + span * t * t * (3 - 2 * t)
    const bank = clamp(4 * t * (1 - t) * span, -1, 1)
    this.lean += (bank - this.lean) * (1 - 0.83 ** (seconds / STEP))
  }

  private overlaps(h: Hazard): boolean {
    return !this.smashed.includes(h) && Math.abs(h.x - this.x) <= h.half + 12 && Math.abs(this.lane - h.lane) < h.span / 2 + 0.06
  }

  jump(): void {
    this.jumpBuffer = BUFFER
    if (this.x >= this.gateEnd) {
      this.slideTime = 0
      this.slideHeld = false
    }
  }

  slide(held: boolean): void {
    this.slideHeld = held
    if (!held || this.riding || this.flight || this.loop) return
    this.slideTime = SLIDE_TIME
    this.jumpBuffer = 0
    if (this.grounded) return
    this.vy = Math.max(this.vy, 700)
    this.slammed = true
  }

  /** Seconds until the next good moment for a tap, negative right after it, or null if there is none. */
  get moment(): number | null {
    return this.opening?.left ?? null
  }

  /** The next chance for an extra trick: every beat on a rail, a wall or curved track, at the top of a jump, a few times in a flight, and once in a slide. */
  get opening(): Opening | null {
    if (this.flight) {
      const trick = this.nextTrick
      return trick < 0 ? null : { stage: 'air', left: (this.flight.beats[trick] - this.x) / this.speed }
    }
    if (this.loop || this.grinding || this.riding) {
      const left = this.heldFrom + FIRST_BEAT + this.nextBeat * BEAT - this.elapsed
      // Not where she would have left before a late tap.
      return left + GOOD > this.holdsFor ? null : { stage: this.loop ? 'loop' : this.riding ? 'wall' : 'rail', left }
    }
    if (!this.grounded) {
      const left = this.airDue - this.elapsed
      return left < -GOOD ? null : { stage: 'air', left }
    }
    if (this.slidFrom === null || this.slideTapped) return null
    const left = this.slidFrom + NOTICE - this.elapsed
    const lasts = this.slideHeld || this.slideTime > left || this.x < this.gateEnd
    return left < -GOOD || !lasts ? null : { stage: 'slide', left }
  }

  /** The next trick of a flight that had no tap yet, or -1. */
  private get nextTrick(): number {
    return this.flight!.beats.findIndex((x, i) => i > this.tapped && (x - this.x) / this.speed >= -GOOD)
  }

  /** The next beat of a grind, a ride or curved track that had no tap yet. */
  private get nextBeat(): number {
    return Math.max(this.tapped + 1, Math.ceil((this.elapsed - this.heldFrom - FIRST_BEAT - GOOD) / BEAT))
  }

  /** Seconds until the rail, the wall or the curved track that she is on ends, or until she has to hop to the next rail. */
  get holdsFor(): number {
    if (this.loop) return (1 - this.around / loopLength(this.loop)) * this.turnTime(this.loop)
    if (this.riding) return (this.riding.end - this.x) / this.speed
    const { rails } = this.course, under = rails.find(({ lane, start, end }) => lane === this.targetLane && this.x >= start - LIP && this.x <= end)
    if (!under) return 0
    const next = rails.find(({ start }) => start > under.start && start < under.end)
    return next ? (next.start - this.x) / this.speed - HOP_TIME : (under.end - this.x) / this.speed
  }

  /** An extra trick. It takes no skill to survive without it, and good timing to make it count. */
  tap(): void {
    const { opening } = this
    if (!opening || this.crash) return
    const { stage, left } = opening, off = Math.abs(left)
    if (left > MEANT || this.elapsed - this.pushed < AFTER_PUSH) return
    this.struck = stage
    if (stage === 'slide') this.slideTapped = true
    else if (this.flight) this.tapped = this.nextTrick
    else if (stage === 'air') this.airDue = -Infinity
    else this.tapped = this.nextBeat
    if (off > GOOD) {
      this.streak = 0
      this.events.push('miss')
      return
    }
    this.streak++
    this.bestStreak = Math.max(this.bestStreak, this.streak)
    if (off <= PERFECT) this.perfects++
    this.mark(off <= PERFECT ? 'perfect' : 'good', STREAK_POINTS * Math.min(this.streak - 1, STREAK_LIMIT))
    this.gain(off <= PERFECT ? PERFECT_COMBO : GOOD_COMBO)
    if (this.onGold) this.mark('ultimate')
  }

  /** Whether a trick right now is one on something golden: on what carries her or threw her up, or over or under an obstacle in her lane. */
  private get onGold(): boolean {
    return this.gilded || this.course.hazards.some(({ golden, x, half, lane, span }) => golden && Math.abs(x - this.x) < half + this.speed * GOLD_REACH && Math.abs(this.targetLane - lane) < span / 2 + 0.06)
  }

  /** Goes on by one step. `seconds` are fewer in slow motion, where longer steps at a lower rate would show as a stutter. */
  step(seconds = STEP): void {
    if (this.crash) return
    this.elapsed += seconds
    this.hurry(seconds)
    this.speed = this.course.calmAt(this.x) * this.boost * Math.min(1, 0.36 + this.elapsed * 1.1)
    this.topSpeed = Math.max(this.topSpeed, this.speed)
    this.protection -= seconds
    this.impact = Math.max(0, this.impact - seconds * 4.6)
    this.rescue = Math.max(0, this.rescue - seconds * 1.8)
    this.slideTime -= seconds
    this.grace -= seconds
    this.reachTime -= seconds
    if (this.spin > 0) this.spin = Math.max(0, this.spin * (1 - seconds / this.flipLeft))
    if (!this.flight && !this.loop) this.board()
    this.sliding = !this.riding && !this.flight && !this.loop && (this.slideHeld || this.slideTime > 0 || this.x < this.gateEnd)
    this.crouch = clamp(this.crouch + (this.sliding ? 17 : -8) * seconds)
    this.balance = clamp(this.balance + (this.grinding ? 8 : -6) * seconds)
    this.tilt = clamp(this.tilt + (this.riding ? 6 : -5) * seconds)
    if (this.flight) this.twist()
    else if (this.jumpBuffer > 0 && this.jumps < 2 && this.x >= this.gateEnd && !this.loop) this.spring()
    this.jumpBuffer -= seconds
    if (this.reachTime > 0) this.mount()
    if (this.loop) this.circle(this.loop, seconds)
    else this.x += this.speed * seconds
    this.course.multiplier = this.multiplier
    this.course.extend(this.x)
    if (this.loop) this.lean *= 0.9 ** (seconds / STEP)
    else if (this.flight) this.fly(this.flight, seconds)
    else if (this.riding) this.ride(this.riding, seconds)
    else {
      this.carve(seconds)
      const oldY = this.y
      this.vy += this.pull * seconds
      this.y += this.vy * seconds
      this.moveOverGround(oldY)
    }
    this.airborne = this.grounded || this.riding ? 0 : this.airborne + seconds
    this.keepLow()
    if (!this.loop) this.collide()
    if (!this.chill) this.points += (this.speed / METER * METRE_POINTS + (this.grinding || this.riding || this.loop ? HOLD_POINTS : 0)) * seconds * this.multiplier
    const leg = legAt(this.x / METER)
    if (leg > this.leg) this.mark('arrive')
    this.leg = leg
  }

  /** A huge ramp and a loop take her along however she gets there, on her skates or in the air. */
  private board(): void {
    const here = ({ start, end }: Flight | Loop): boolean => this.x >= start && this.x < end
    const flight = this.course.flights.find(here), loop = this.course.loops.find(loop => here(loop) && this.reaches(loop))
    if (!flight && !loop) return
    this.flight = flight ?? null
    this.loop = loop ?? null
    this.around = 0
    const line = flight ? flightAt(flight, this.x).y : loop!.from
    this.caught = { x: this.x, lift: this.y - line, lane: this.lane }
    this.flipped = false
    this.grounded = this.loop !== null
    this.grinding = this.loop?.shape === 'loop'
    this.riding = null
    this.slideTime = this.jumpBuffer = this.reachTime = this.spin = 0
    if (loop) this.angle = 0
    this.vy = 0
    this.heldFrom = this.elapsed
    this.tapped = -1
    this.gilded = (flight ?? loop!).golden
    if (this.loop) this.shift(loopAt(this.loop, loopLength(this.loop)).lane)
    this.mark(this.loop?.shape ?? 'mega')
  }

  /** A loop is a rail, so she has to be on it or above it where it begins. Other curved track is as wide as a deck there. */
  private reaches({ shape, start, from, lane }: Loop): boolean {
    return shape !== 'loop' || (this.x < start + this.speed * STEP * 2 && Math.abs(this.lane - lane) <= RAIL_REACH && this.y <= from + LIP)
  }

  /** The flip of a huge jump changes nothing about where it leads. */
  private twist(): void {
    if (this.jumpBuffer <= 0 || this.flipped) return
    this.flipped = true
    this.jumpBuffer = 0
    this.spin = 1
    this.mark('flip')
    if (this.onGold) this.mark('ultimate')
  }

  private fly(flight: Flight, seconds: number): void {
    this.carve(seconds)
    const { y, slope } = flightAt(flight, this.x), length = flight.end - flight.start
    this.y = y + this.caught.lift * (1 - smooth((this.x - this.caught.x) / (length * CATCH)))
    this.vy = slope * this.speed
    this.pull = flightBend(flight) * this.speed ** 2
    // Off the lip she still leans back as far as on the ramp.
    this.angle *= RIGHTS ** (seconds / STEP)
    if (this.x < flight.end) return
    this.flight = null
    this.pull = GRAVITY
    this.jumps = 0
    this.airDue = -Infinity
    this.moveOverGround(this.y - 1)
  }

  /** Seconds that curved track takes at the present speed. */
  private turnTime(loop: Loop): number {
    const { min, max } = TURN_TIME[loop.shape]
    return clamp(loopLength(loop) * loopPace(loop) * METER / this.speed, min * loop.turns, max * loop.turns)
  }

  private circle(loop: Loop, seconds: number): void {
    const full = loopLength(loop), time = this.turnTime(loop)
    this.around = Math.min(full, this.around + full * seconds / time)
    const { x, y, lane } = loopAt(loop, this.around), share = smooth(this.around / LOOP_CATCH)
    this.x = x
    this.y = y + this.caught.lift * (1 - share)
    this.lane = this.caught.lane + (lane - this.caught.lane) * share
    this.vy = this.jumpBuffer = this.jumps = 0
    this.grounded = true
    if (this.around < full) return
    this.loop = null
    this.around = 0
    this.slidFrom = null
    // The rail behind a loop has beats of its own.
    this.heldFrom = this.elapsed
    this.tapped = -1
    this.shift(this.targetLane)
  }

  /** Notes when a slide begins on the ground, for its trick. */
  private keepLow(): void {
    if (!this.sliding || !this.grounded || this.grinding) this.slidFrom = null
    else if (this.slidFrom === null) {
      this.slidFrom = this.elapsed
      this.slideTapped = false
      // One that began in the air is as long on the ground as any other.
      this.slideTime = SLIDE_TIME
    }
  }

  private hurry(seconds: number): void {
    const pace = this.course.paceAt(this.x)
    if (pace > this.pace) this.mark('faster')
    this.pace = pace
    // Right after a lost shield she is as slow as at the start, so that there is time to find a way on.
    const wanted = this.protection > 0 ? 1 : PACE_STEP ** pace
    this.boost = nextBoost(this.boost, wanted, seconds)
  }

  /** A jump from the ground, a rail or a wall, or the one more that she has in the air. */
  private spring(): void {
    this.slideTime = 0
    this.slideHeld = false
    const double = this.jumps === 1 && !this.riding
    const edge = !double && !this.riding && this.atTheEdge(), golden = double && this.onGold
    if (this.riding) this.dismount()
    // The timed trick of the same flight is golden as well then.
    this.takeoff(double ? DOUBLE_PUSH : PUSH, golden)
    if (double) this.spin = 1
    this.mark(double ? 'flip' : 'pop')
    if (golden) this.mark('ultimate')
    if (edge) this.mark('edge')
  }

  /** Whether she leaves a deck at the last moment, or even a little later. */
  private atTheEdge(): boolean {
    if (this.grinding) return false
    if (!this.grounded) return this.grace > 0
    const deck = this.deckAt(this.x)
    return deck !== undefined && !['ramp', 'pads', 'mega', 'helix', 'corkscrew'].includes(deck.exit) && deck.end - this.x < this.speed * LAST_MOMENT
  }

  private takeoff(force: number, golden = false): void {
    this.gilded = golden
    this.vy = -force
    this.pull = GRAVITY
    this.grounded = false
    this.grinding = false
    this.slammed = false
    const rise = force / GRAVITY
    this.pushed = this.elapsed
    this.airDue = rise < MEANT ? -Infinity : this.elapsed + (this.trickTime === 'early' ? EARLY : rise)
    this.jumps++
    this.grace = 0
    this.jumpBuffer = 0
  }

  /** Steps onto the wall that she swiped toward, as soon as she is beside it. */
  private mount(): void {
    const { reach, speed } = this
    if (this.targetLane !== reach || Math.abs(this.lane - reach) > WALL_REACH) return
    const board = this.course.boards.find(({ side, start, end }) => side === reach && this.x >= start && this.x < end - speed * 0.35)
    if (!board) return
    const above = this.wallLine(board) - this.y
    if (above < -60 || above > 290) return
    this.reachTime = 0
    this.riding = board
    this.gilded = board.golden
    this.heldFrom = this.elapsed
    this.tapped = -1
    this.jumps = 0
    this.vy = 0
    this.grounded = this.grinding = false
    this.slideTime = this.spin = 0
    this.slideHeld = false
    this.mark('ride')
  }

  /** Height of the track beside a wall. */
  private wallLine({ start, end, from, to }: Board): number {
    return from + (to - from) * clamp((this.x - start) / (end - start))
  }

  private ride(board: Board, seconds: number): void {
    const along = clamp((this.x - board.start) / (board.end - board.start)), high = WALL_LOW + (WALL_HIGH - WALL_LOW) * Math.sin(Math.PI * along)
    // Glides up to where a ride belongs, however she got onto the wall.
    const settle = Math.min(1, seconds * 13)
    this.y += (this.wallLine(board) - high - this.y) * settle
    const out = board.side * (WALL_LANE + (this.wallLine(board) - this.y) * WALL_LEAN)
    this.lane += (out - this.lane) * settle
    this.lean += (-0.35 * board.side - this.lean) * (1 - 0.9 ** (seconds / STEP))
    if (this.x < board.end) return
    this.dismount()
    this.vy = -260
    this.pull = GRAVITY
    this.airDue = -Infinity
  }

  private dismount(): void {
    const { side } = this.riding!
    this.riding = null
    this.jumps = 0
    this.shift(side)
  }

  private moveOverGround(oldY: number): void {
    const wasOnGround = this.grounded
    const wasGrinding = this.grinding
    this.grounded = false
    this.grinding = false
    this.angle *= 0.91
    if (this.vy < 0) return
    for (const h of this.course.hazards) {
      if (!this.overlaps(h)) continue
      const roof = obstacleTop(h)
      if (oldY > roof + 5 || this.y < roof) continue
      this.land(roof, false, !wasOnGround, h.golden)
      // Nothing that breaks can carry her.
      if (h.kind === 'stack') {
        this.smash(h)
        this.takeoff(SMASH_PUSH, h.golden)
      }
      return
    }
    for (const bar of this.course.rails) {
      if (Math.abs(this.lane - bar.lane) > RAIL_REACH || this.x < bar.start - LIP || this.x > bar.end + (bar.joins === 'end' ? this.speed * STEP : 0) || oldY > bar.y + 8 || this.y < bar.y) continue
      this.land(bar.y, true, !wasGrinding, bar.golden)
      return
    }
    for (const deck of this.course.decks) {
      if (this.x < deck.start - LIP || this.x > deck.end + LIP) continue
      const top = groundAt(deck, this.x), rolls = wasOnGround && !wasGrinding && top - oldY < STEP_DOWN
      if (oldY > top + STEP_UP || (this.y < top && !rolls)) continue
      const { slammed } = this
      this.angle = -Math.atan(gradeAt(deck, this.x))
      this.land(top, false, !wasOnGround, false)
      // A little before its end, because at the highest pace one step can be longer than the lip.
      if (deck.exit === 'ramp' && this.x >= deck.end - LIP) {
        this.takeoff(RAMP_PUSH, deck.golden)
        this.mark('launch')
      } else if (this.course.pads.some(pad => Math.abs(pad.x - this.x) < PAD_REACH && Math.abs(pad.lane - this.lane) < PAD_WIDTH)) {
        this.slideTime = 0
        this.takeoff(slammed ? SLAM_PUSH : BOUNCE_PUSH, deck.golden)
        this.mark(slammed ? 'slam' : 'bounce')
      }
      return
    }
    if (wasOnGround) this.grace = COYOTE_TIME
    if (this.grace <= 0 && this.jumps === 0) this.jumps = 1
  }

  private land(top: number, rail: boolean, fresh: boolean, golden: boolean): void {
    this.gilded = golden
    if (fresh) {
      if (rail) {
        this.heldFrom = this.elapsed
        this.tapped = -1
        this.mark('grind')
      } else this.events.push('land')
      this.impact = clamp(this.vy / 800)
    }
    this.grounded = true
    this.grinding = rail
    this.slammed = false
    this.jumps = 0
    this.pull = GRAVITY
    this.y = top
    this.vy = 0
    this.spin = 0
  }

  private smash(stack: Hazard): void {
    this.smashed = [...this.smashed.filter(({ x }) => x > this.x - 30 * METER), stack]
    this.mark('smash')
  }

  private collide(): void {
    for (const star of this.course.stars) {
      if (star.taken || Math.abs(star.x - this.x) > 37 || Math.abs(this.lane - star.lane) > 0.46) continue
      if (Math.abs(star.y - (this.y - (this.sliding ? 38 : 71))) > (this.grounded ? 78 : 94)) continue
      star.taken = true
      this.stars++
      if (!this.shield && ++this.charge === SHIELD_COST) {
        this.shield = true
        this.mark('shield')
      } else this.mark('star')
      this.gain(1)
    }
    if (this.flight) return
    for (const hazard of this.course.hazards) {
      if (!this.overlaps(hazard)) continue
      if (this.sliding && hazard.kind === 'gate' && this.y >= hazard.y - 16) {
        // A tap that clears the leading edge keeps the skater low through the exit.
        this.gateEnd = hazard.x + hazard.half + 39
        continue
      }
      if (this.y <= obstacleTop(hazard)) continue
      if (this.sliding && hazard.kind === 'stack') this.smash(hazard)
      else if (this.protection <= 0) this.hit(hazard.kind, hazard.x)
    }
    if (this.sinks) this.hit(FALLS[this.course.decks.findLast(deck => deck.end < this.x)?.exit ?? 'jump'])
  }

  /** Whether she is too deep between two decks to be saved by anything but the shield. */
  private get sinks(): boolean {
    if (this.vy <= 0) return false
    const here = this.deckAt(this.x)
    if (here) return this.y > DEPTH + groundAt(here, clamp(this.x, here.start, here.end))
    const { decks } = this.course, before = decks.findLast(deck => deck.end < this.x), next = decks.find(deck => deck.end > this.x)!
    return this.y > DEPTH + Math.max(before ? groundAt(before, before.end) : -Infinity, next.y)
  }

  private hit(reason: Crash, x = this.x): void {
    this.streak = 0
    this.sunk = this.sinks
    if (!this.shield && !this.chill) {
      this.crash = reason
      this.events.push('crash')
      return
    }
    this.shield = false
    this.charge = 0
    this.combo = comboAfterHit(this.combo)
    // A stage reached in this very step is lost again.
    this.events = this.events.filter(cue => cue !== 'combo')
    this.course.slowDown(this.x)
    this.protection = 0.85
    if (!this.chill) this.rescue = 1
    if (reason === 'wall') this.shift(openingAt(this.course.hazards, x))
    else if (reason === 'gate') this.slideTime = 0.6
    else {
      this.jumps = 0
      this.slideTime = 0
      if (this.sunk) this.float()
      else this.takeoff(PUSH)
    }
    // The shield did that, and not she.
    this.airDue = -Infinity
    this.events.push('save')
  }

  /** Carries her over to the next deck, by the shield or in a chill ride without one. It always lifts her equally high, so a wide gap only takes longer. */
  private float(): void {
    const next = this.course.decks.find(deck => deck.end > this.x)!
    // She slows down first and then regains her pace, so how long it takes to get there has to be tried out.
    const calm = this.course.calmAt(this.x), kept = PACE_STEP ** this.course.paceAt(this.x)
    let time = 0, boost = this.boost
    for (let x = this.x; x < next.start; x += calm * boost * STEP) {
      boost = nextBoost(boost, time < this.protection ? 1 : kept, STEP)
      time += STEP
    }
    // The share of the flight after which she is down at the height of that deck, which may be far below.
    const lands = 0.5 + 0.5 * Math.sqrt(1 - Math.min(0.9, (this.y - next.y) / RESCUE_HEIGHT))
    time = Math.max(RESCUE_TIME, (time + 0.2) / lands)
    this.takeoff(4 * RESCUE_HEIGHT / time)
    this.pull = 8 * RESCUE_HEIGHT / time ** 2
    // Down to the middle, where something can carry her from.
    this.shift(clamp(this.targetLane, -1, 1))
  }
}
