import {
  calmPace, clamp, Course, METER, obstacleTop, openingAt, PACE_STEP, RAMP_HEIGHT, RAMP_LENGTH, rampRise, type Board, type Deck, type Exit, type Hazard, type Rail,
} from './course.ts'
import { legAt } from './route.ts'

export const STEP = 1 / 120
export const SHIELD_COST = 20
/** Stars since the last lost shield at which the skates light up, and light up more. Every one also adds to what points are worth. */
export const COMBO_STAGES = [100, 150, 200, 300, 400] as const
const LANE_TIME = 0.24
const GRAVITY = 1960
const COYOTE_TIME = 0.105
const BUFFER = 0.125
const LIP = 14
/** How far below the top of a deck she still gets onto it. A ramp rises almost this much in one step at the highest pace. */
const STEP_UP = 20
/** Speeds upward: a jump, the second one in the air, off a ramp, off a pad, off a pad that she slammed onto, over to the next rail, and off a stack. */
const PUSH = 835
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

/** Seconds by which a tap may miss its moment, and seconds between the beats of a grind or a ride. */
const PERFECT = 0.07
const GOOD = 0.15
export const BEAT = 0.5
/** Seconds before touching down from which a tap is meant for the landing. A second tap right after the top of a jump is not. */
const LANDING_AHEAD = 0.3
/** Seconds into a slide at which its trick is due. The shortest slide lasts a little longer than that and a late tap together. */
const SLIDE_BEAT = 0.34
/** Seconds from a perfect landing to the trick that it opens, and before that trick from which a tap is meant for it. */
const LINK_BEAT = 0.55
const LINK_AHEAD = 0.42
/** What a well-timed trick adds to the combo. */
const PERFECT_COMBO = 5
const GOOD_COMBO = 2
/** What every further hit in a row adds to its points, and up to how many count. */
const STREAK_POINTS = 50
const STREAK_LIMIT = 10
/** Seconds before the edge of a deck within which a jump was taken at the last moment. */
const LAST_MOMENT = 0.075

/** Where a tap can make an extra trick. The ground only after a perfect landing. */
export type Stage = 'air' | 'rail' | 'wall' | 'land' | 'slide' | 'ground'
/** A chance for an extra trick, and the seconds until it is due, negative right after that. */
type Opening = { stage: Stage; left: number }

export type Cue = 'pop' | 'flip' | 'land' | 'grind' | 'launch' | 'star' | 'shield' | 'save' | 'crash' | 'combo' | 'faster'
  | 'hop' | 'ride' | 'bounce' | 'slam' | 'smash' | 'edge' | 'perfect' | 'good' | 'miss' | 'arrive'
/** Points for what happens, before they are multiplied. */
export const POINTS: Readonly<Partial<Record<Cue, number>>> = {
  star: 25, shield: 100, flip: 150, grind: 100, launch: 50, faster: 500, hop: 200, ride: 200, bounce: 100, slam: 250, smash: 150, edge: 100, perfect: 200, good: 75, arrive: 1000,
}
const METRE_POINTS = 10
/** Per second on a rail or a wall. */
const HOLD_POINTS = 200
/** What ended a run. She fell between two decks, off a rail or beside a wall, or ran into something. */
export type Crash = 'gap' | 'rail' | 'board' | Hazard['kind']
const FALLS: Record<Exit, Crash> = { jump: 'gap', wide: 'gap', ramp: 'gap', pads: 'gap', rails: 'rail', board: 'board' }
/** Depth below the first deck at which a fall is final. */
const DEPTH = 146

/** How many stages of light a combo has reached. */
export function comboStage(combo: number): number {
  return COMBO_STAGES.filter(stage => combo >= stage).length
}

export class Run {
  course: Course
  x = 0
  y = 0
  speed = 0
  vy = 0
  elapsed = 0
  stars = 0
  charge = 0
  shield = false
  /** Stars and well-timed tricks since the last lost shield. */
  combo = 0
  /** Steps the pace has gone up since the last lost shield. */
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
  /** When the grind or ride began, and the beat of it that was tapped last. In the air 0 is the top, once for every push. */
  private heldFrom = 0
  private tapped = -1
  /** Where the last tap was made that had something to time. */
  struck: Stage = 'air'
  /** When she last touched down on a deck, and whether this landing had its tap already. */
  private landedAt = -Infinity
  private landingTapped = false
  /** When the slide on the ground began, and whether it had its tap already. */
  private slidFrom: number | null = null
  private slideTapped = false
  /** When the trick is due that a perfect landing opened. */
  private linkAt: number | null = null

  constructor(seed: number) {
    this.course = new Course(seed)
  }

  get distance(): number { return Math.floor(this.x / METER) }

  /** Whether the run ended in the water. */
  get fell(): boolean { return this.crash !== null && this.y > DEPTH }

  get score(): number { return Math.floor(this.points) }

  /** What points are worth. */
  get multiplier(): number { return 1 + comboStage(this.combo) }

  landingX(y: number): number {
    const remaining = Math.sqrt(Math.max(0, this.vy ** 2 + 2 * this.pull * (y - this.y)))
    return this.x + this.speed * Math.max(0, remaining - this.vy) / this.pull
  }

  /** Something happened that is worth something. */
  private mark(cue: Cue, extra = 0): void {
    this.events.push(cue)
    this.points += ((POINTS[cue] ?? 0) + extra) * this.multiplier
  }

  /** Raises the combo, one by one so that no stage is missed. */
  private gain(count: number): void {
    for (let i = 0; i < count; i++) {
      this.combo++
      if (COMBO_STAGES.some(stage => stage === this.combo)) this.mark('combo')
    }
    this.bestCombo = Math.max(this.bestCombo, this.combo)
  }

  steer(direction: -1 | 1): void {
    if (this.riding) return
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
    return this.course.rails.find(({ lane, start, end }) => lane === this.targetLane + direction && landing >= start - LIP && landing <= end)
  }

  private deckAt(x: number): Deck | undefined {
    return this.course.decks.find(deck => x >= deck.start - LIP && x <= deck.end + LIP)
  }

  private carve(): void {
    const span = this.targetLane - this.laneOrigin
    this.carveTime = Math.min(1, this.carveTime + STEP / (LANE_TIME * Math.max(1, Math.abs(span) * 0.75)))
    const t = this.carveTime
    this.lane = this.laneOrigin + span * t * t * (3 - 2 * t)
    const bank = clamp(4 * t * (1 - t) * span, -1, 1)
    this.lean += (bank - this.lean) * 0.17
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
    if (!held || this.riding) return
    this.slideTime = 0.65
    this.jumpBuffer = 0
    if (this.grounded) return
    this.vy = Math.max(this.vy, 700)
    this.slammed = true
  }

  /** Seconds until the next good moment for a tap, negative right after it, or null if there is none. */
  get moment(): number | null {
    return this.opening?.left ?? null
  }

  /** The next chance for an extra trick: every beat on a rail or a wall, the top of a flight and the landing after it, once in a slide, and once after a perfect landing. */
  get opening(): Opening | null {
    if (this.grinding || this.riding) {
      const beat = this.nextBeat
      return beat === this.tapped ? null : { stage: this.riding ? 'wall' : 'rail', left: this.heldFrom + beat * BEAT - this.elapsed }
    }
    if (this.rescue > 0) return null
    return this.grounded ? this.groundOpening : this.airOpening
  }

  private get airOpening(): Opening | null {
    const top = -this.vy / this.pull
    if (this.tapped !== 0 && top >= -GOOD) return { stage: 'air', left: top }
    if (this.landingTapped) return null
    const left = this.touchdown
    return left === null || left > LANDING_AHEAD ? null : { stage: 'land', left }
  }

  private get groundOpening(): Opening | null {
    const since = this.elapsed - this.landedAt
    if (!this.landingTapped && since <= GOOD) return { stage: 'land', left: -since }
    if (this.slidFrom !== null) {
      const left = this.slidFrom + SLIDE_BEAT - this.elapsed
      const lasts = this.slideHeld || this.slideTime > left || this.x < this.gateEnd
      return this.slideTapped || left < -GOOD || !lasts ? null : { stage: 'slide', left }
    }
    if (this.linkAt === null) return null
    const left = this.linkAt - this.elapsed
    return left < -GOOD || left > LINK_AHEAD ? null : { stage: 'ground', left }
  }

  /** Seconds until she touches down on a deck, or null if something else comes first: a rail, a pad, a ramp, or nothing at all. */
  private get touchdown(): number | null {
    const { course, targetLane } = this
    for (const deck of course.decks) {
      const x = this.landingX(deck.y)
      // Below its top she can only run into it.
      if (deck.y < this.y || x < deck.start - LIP || x > deck.end || rampRise(deck, x) > 0) continue
      if (course.rails.some(rail => rail.lane === targetLane && rail.y >= this.y && rail.y < deck.y && this.landingX(rail.y) >= rail.start - LIP && this.landingX(rail.y) <= rail.end)) return null
      if (course.pads.some(pad => Math.abs(pad.x - x) < PAD_REACH && Math.abs(pad.lane - targetLane) < PAD_WIDTH)) return null
      return (x - this.x) / this.speed
    }
    return null
  }

  private get nextBeat(): number {
    return Math.max(1, Math.round((this.elapsed - this.heldFrom) / BEAT))
  }

  /** An extra trick. It takes no skill to survive without it, and good timing to make it count. */
  tap(): void {
    const { opening } = this
    if (!opening || this.crash) return
    const { stage, left } = opening, off = Math.abs(left)
    this.struck = stage
    this.linkAt = null
    if (stage === 'land') this.landingTapped = true
    else if (stage === 'slide') this.slideTapped = true
    else if (stage !== 'ground') this.tapped = stage === 'air' ? 0 : this.nextBeat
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
    if (stage === 'land' && off <= PERFECT) this.linkAt = this.elapsed + left + LINK_BEAT
  }

  step(): void {
    if (this.crash) return
    this.elapsed += STEP
    this.hurry()
    this.speed = calmPace(this.x) * this.boost * Math.min(1, 0.36 + this.elapsed * 1.1)
    this.topSpeed = Math.max(this.topSpeed, this.speed)
    this.protection -= STEP
    this.impact = Math.max(0, this.impact - STEP * 4.6)
    this.rescue = Math.max(0, this.rescue - STEP * 1.8)
    this.slideTime -= STEP
    this.grace -= STEP
    this.reachTime -= STEP
    if (this.spin > 0) this.spin = Math.max(0, this.spin - STEP / 0.51)
    this.sliding = !this.riding && (this.slideHeld || this.slideTime > 0 || this.x < this.gateEnd)
    this.crouch = clamp(this.crouch + (this.sliding ? 17 : -8) * STEP)
    this.balance = clamp(this.balance + (this.grinding ? 8 : -6) * STEP)
    this.tilt = clamp(this.tilt + (this.riding ? 6 : -5) * STEP)
    if (this.jumpBuffer > 0 && this.jumps < 2 && this.x >= this.gateEnd) this.spring()
    this.jumpBuffer -= STEP
    if (this.reachTime > 0) this.mount()
    this.x += this.speed * STEP
    this.course.extend(this.x)
    if (this.riding) this.ride(this.riding)
    else {
      this.carve()
      const oldY = this.y
      this.vy += this.pull * STEP
      this.y += this.vy * STEP
      this.moveOverGround(oldY)
    }
    this.airborne = this.grounded || this.riding ? 0 : this.airborne + STEP
    this.keepLow()
    this.collide()
    this.points += (this.speed / METER * METRE_POINTS + (this.grinding || this.riding ? HOLD_POINTS : 0)) * STEP * this.multiplier
    const leg = legAt(this.x / METER)
    if (leg > this.leg) this.mark('arrive')
    this.leg = leg
  }

  /** Notes when a slide begins on the ground. It takes the place of a trick that a landing opened. */
  private keepLow(): void {
    if (!this.sliding || !this.grounded || this.grinding) this.slidFrom = null
    else if (this.slidFrom === null) {
      this.slidFrom = this.elapsed
      this.slideTapped = false
      this.linkAt = null
    }
  }

  private hurry(): void {
    const pace = this.course.paceAt(this.x)
    if (pace > this.pace) this.mark('faster')
    this.pace = pace
    const wanted = PACE_STEP ** pace
    // Speeds up over a second or two, and drops back at once.
    this.boost += (wanted - this.boost) * STEP * (wanted > this.boost ? 1.6 : 4)
  }

  /** A jump from the ground, a rail or a wall, or the one more that she has in the air. */
  private spring(): void {
    this.slideTime = 0
    this.slideHeld = false
    const double = this.jumps === 1 && !this.riding
    const edge = !double && !this.riding && this.atTheEdge()
    if (this.riding) this.dismount()
    this.takeoff(double ? DOUBLE_PUSH : PUSH)
    if (double) this.spin = 1
    this.mark(double ? 'flip' : 'pop')
    if (edge) this.mark('edge')
  }

  /** Whether she leaves a deck at the last moment, or even a little later. */
  private atTheEdge(): boolean {
    if (this.grinding) return false
    if (!this.grounded) return this.grace > 0
    const deck = this.deckAt(this.x)
    return deck !== undefined && deck.exit !== 'ramp' && deck.exit !== 'pads' && deck.end - this.x < this.speed * LAST_MOMENT
  }

  private takeoff(force: number): void {
    this.vy = -force
    this.pull = GRAVITY
    this.grounded = false
    this.grinding = false
    this.slammed = false
    this.tapped = -1
    this.landingTapped = false
    this.linkAt = null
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

  private ride(board: Board): void {
    const along = clamp((this.x - board.start) / (board.end - board.start)), high = WALL_LOW + (WALL_HIGH - WALL_LOW) * Math.sin(Math.PI * along)
    // Glides up to where a ride belongs, however she got onto the wall.
    const settle = Math.min(1, STEP * 13)
    this.y += (this.wallLine(board) - high - this.y) * settle
    const out = board.side * (WALL_LANE + (this.wallLine(board) - this.y) * WALL_LEAN)
    this.lane += (out - this.lane) * settle
    this.lean += (-0.35 * board.side - this.lean) * 0.1
    if (this.x < board.end) return
    this.dismount()
    this.vy = -260
    this.pull = GRAVITY
    this.tapped = 0
    this.landingTapped = false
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
      this.land(roof, false, !wasOnGround)
      // Nothing that breaks can carry her.
      if (h.kind === 'stack') {
        this.smash(h)
        this.takeoff(SMASH_PUSH)
      }
      return
    }
    for (const bar of this.course.rails) {
      if (Math.abs(this.lane - bar.lane) > 0.29 || this.x < bar.start - LIP || this.x > bar.end || oldY > bar.y + 8 || this.y < bar.y) continue
      this.land(bar.y, true, !wasGrinding)
      return
    }
    for (const deck of this.course.decks) {
      if (this.x < deck.start - LIP || this.x > deck.end + LIP) continue
      const rise = rampRise(deck, this.x)
      const top = deck.y - rise
      if (oldY > top + STEP_UP || this.y < top) continue
      const { slammed } = this
      this.angle = -Math.atan(2 * Math.sqrt(rise * RAMP_HEIGHT) / RAMP_LENGTH)
      this.land(top, false, !wasOnGround)
      // A little before its end, because at the highest pace one step can be longer than the lip.
      if (deck.exit === 'ramp' && this.x >= deck.end - LIP) {
        this.takeoff(RAMP_PUSH)
        this.mark('launch')
      } else if (this.course.pads.some(pad => Math.abs(pad.x - this.x) < PAD_REACH && Math.abs(pad.lane - this.lane) < PAD_WIDTH)) {
        this.slideTime = 0
        this.takeoff(slammed ? SLAM_PUSH : BOUNCE_PUSH)
        this.mark(slammed ? 'slam' : 'bounce')
      }
      return
    }
    if (wasOnGround) {
      this.grace = COYOTE_TIME
      this.landingTapped = false
      this.linkAt = null
    }
    if (this.grace <= 0 && this.jumps === 0) this.jumps = 1
  }

  private land(top: number, rail: boolean, fresh: boolean): void {
    if (fresh) {
      if (rail) {
        this.heldFrom = this.elapsed
        this.tapped = -1
        this.mark('grind')
      } else {
        this.landedAt = this.elapsed
        this.events.push('land')
      }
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
    if (this.y > DEPTH && this.vy > 0) this.hit(FALLS[this.course.decks.findLast(deck => deck.end < this.x)?.exit ?? 'jump'])
  }

  private hit(reason: Crash, x = this.x): void {
    this.streak = 0
    if (!this.shield) {
      this.crash = reason
      this.events.push('crash')
      return
    }
    this.shield = false
    this.charge = 0
    this.combo = 0
    // A stage reached in this very step is lost again.
    this.events = this.events.filter(cue => cue !== 'combo')
    this.course.cleanFrom = this.x
    this.protection = 0.85
    this.rescue = 1
    if (reason === 'wall') this.shift(openingAt(this.course.hazards, x))
    else if (reason === 'gate') this.slideTime = 0.6
    else {
      this.jumps = 0
      this.slideTime = 0
      if (this.y > DEPTH) this.float()
      else this.takeoff(PUSH)
    }
    this.events.push('save')
  }

  /** The shield carries her over to the next deck. It always lifts her equally high, so a wide gap only takes longer. */
  private float(): void {
    const next = this.course.decks.find(deck => deck.end > this.x)!
    const time = Math.max(RESCUE_TIME, (next.start - this.x) / calmPace(this.x) + 0.25)
    this.takeoff(4 * RESCUE_HEIGHT / time)
    this.pull = 8 * RESCUE_HEIGHT / time ** 2
    // Down to the middle, where something can carry her from.
    this.shift(clamp(this.targetLane, -1, 1))
  }
}
