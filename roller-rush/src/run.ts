export const STEP = 1 / 120
export const SHIELD_COST = 20
/** Metres without a lost shield after which the pace goes up a step. */
export const PACE_STRETCH = 500
const PACE_STEP = 1.12
/** Beyond this many steps nobody can react any more. */
export const PACE_LIMIT = 8
/** Stars since the last lost shield at which the skates light up, and light up more. */
export const COMBO_STAGES = [100, 150, 200, 300, 400] as const
export const METER = 42
export const HEIGHT = 94
export const LANE_WIDTH = 2.25
export const HALF_TRACK = 3.6
export const LANES = [-1, 0, 1] as const
const LANE_TIME = 0.24
const GRAVITY = 1960
const PUSH = 835
const DOUBLE_PUSH = 728
const COYOTE_TIME = 0.105
const BUFFER = 0.125
const LIP = 14
export const RAMP_LENGTH = 165
const RAMP_HEIGHT = 64
export const GATE_HEIGHT = 238
export const BARRIER_HEIGHT = 86

/** `boost` is how much faster than the calm pace she is expected to reach its end. */
export type Deck = { start: number; end: number; y: number; ramp: boolean; wide: boolean; id: number; boost: number }
export type Rail = { start: number; end: number; y: number; lane: number }
export type Hazard = { kind: 'barrier' | 'gate' | 'wall'; x: number; y: number; half: number; lane: number; span: number }
export type Pickup = { x: number; y: number; lane: number; taken: boolean }
export type Cue = 'pop' | 'flip' | 'land' | 'grind' | 'launch' | 'star' | 'shield' | 'save' | 'crash' | 'combo' | 'faster'
export type Crash = 'gap' | Hazard['kind']

export function openingAt(hazards: readonly Hazard[], x: number): number {
  return LANES.find(lane => !hazards.some(h => h.x === x && h.lane === lane))!
}

export function obstacleTop(h: Hazard): number {
  if (h.kind === 'wall') return h.y - HEIGHT * 3.8
  return h.y - (h.kind === 'gate' ? GATE_HEIGHT : BARRIER_HEIGHT)
}

/** How many stages of light a combo has reached. */
export function comboStage(combo: number): number {
  return COMBO_STAGES.filter(stage => combo >= stage).length
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

export function rampRise(deck: Deck, x: number): number {
  if (!deck.ramp) return 0
  return RAMP_HEIGHT * clamp((x - deck.end + RAMP_LENGTH) / RAMP_LENGTH) ** 2
}

export function seeded(seed: number): () => number {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function pace(x: number): number {
  return 410 + 345 * (1 - Math.exp(-x / 20600))
}

class Course {
  decks: Deck[] = [{ start: -2200, end: 580, y: 0, ramp: false, wide: false, id: 0, boost: 1 }]
  rails: Rail[] = []
  hazards: Hazard[] = []
  stars: Pickup[] = []
  /** Where the current stretch without a lost shield began. */
  cleanFrom = 0
  private random: () => number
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
    while (this.decks[0].end < behind) this.decks.shift()
    while (this.rails.length && this.rails[0].end < behind) this.rails.shift()
    while (this.hazards.length && this.hazards[0].x < behind) this.hazards.shift()
    while (this.stars.length && this.stars[0].x < behind) this.stars.shift()
  }

  private trail(start: number, end: number, from: number, to: number, lift: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      this.stars.push({ x: start + (end - start) * t, y: from + (to - from) * t - lift * 4 * t * (1 - t), lane: this.line, taken: false })
    }
  }

  private append(): void {
    const last = this.decks[this.decks.length - 1]
    const id = last.id + 1
    // Gaps stay as wide as the calm pace can jump, because a lost shield brings it back at any moment. Everything else is laid out
    // for the speed she will have here, and half of what the pace adds to it is taken from the time between obstacles.
    const calm = pace(last.end), boost = PACE_STEP ** this.paceAt(last.end), speed = calm * boost, stride = calm * Math.sqrt(boost)
    const difficulty = clamp(last.end / 33000)
    const rail = !last.ramp && !last.wide && (id === 2 || (id > 3 && this.random() < 0.28))
    const wide = !last.wide && (id === 5 || (id > 6 && this.random() < 0.16 + difficulty * 0.15))
    const ramp = !wide && (id === 3 || (id > 3 && this.random() < 0.21))
    const gapTime = rail ? 1.29 : last.wide ? 1.01 : last.ramp ? 0.76 : 0.42 + this.random() * (0.09 + difficulty * 0.08)
    const start = last.end + (rail ? speed : calm) * gapTime
    const landing = last.end + speed * gapTime
    const y = id < 3 ? 0 : clamp(last.y + (Math.floor(this.random() * 3) - 1) * 55, -55, 55)
    if (rail) {
      const top = Math.min(last.y, y) - 52
      const bar = { start: last.end + speed * 0.21, end: start + 48, y: top, lane: this.line }
      this.rails.push(bar)
      if (id === 2) this.rails.push({ ...bar, lane: -1 }, { ...bar, lane: 1 })
      this.trail(last.end - speed * 0.1, bar.start + speed * 0.29, last.y - 140, top - 103, 86, 5)
      this.trail(bar.start + speed * 0.55, bar.end - 22, top - 63, top - 63, 0, 4)
    } else if (last.wide) {
      this.trail(last.end - speed * 0.13, last.end + speed * 0.27, last.y - 129, last.y - 236, 32, 4)
      this.trail(last.end + speed * 0.4, landing + speed * 0.04, last.y - 314, y - 224, 98, 6)
    } else if (last.ramp) {
      this.trail(last.end, landing, last.y - 126, y - 200, 167, 6)
    } else {
      this.trail(last.end - speed * 0.13, landing + speed * 0.11, last.y - 133, y - 136, 106, 5)
    }

    const count = id <= 3 ? 1 : Math.floor(this.random() * (2.5 + difficulty + this.paceAt(last.end) * 0.35))
    // Never sooner than she can have landed and looked up.
    const clear = rail ? start + speed * 0.8 : last.end + speed * (last.wide ? 1.7 : last.ramp ? 1.36 : 1.2)
    let cursor = Math.max(clear, start + stride * (1.12 - difficulty * 0.32))
    for (let i = 0; i < count; i++) {
      if (id === 3 || (id > 3 && this.random() < 0.29)) {
        // The clear line always moves by one lane, even on successive walls.
        this.line = this.line === 0 ? (this.random() < 0.5 ? -1 : 1) : 0
        for (const lane of LANES) {
          if (lane !== this.line) this.hazards.push({ kind: 'wall', lane, span: 1, x: cursor, half: 27, y })
        }
        this.trail(cursor - speed * 0.38, cursor + speed * 0.14, y - 68, y - 68, 0, 4)
      } else {
        const gate = id === 1 || (id !== 2 && this.random() < 0.48)
        const span = id === 1 || (id > 3 && this.random() < 0.48) ? 3 : 1
        const half = gate ? 50 : 27
        this.hazards.push({ kind: gate ? 'gate' : 'barrier', x: cursor, half, y, span, lane: span === 3 ? 0 : this.line })
        if (gate) this.trail(cursor - 75, cursor + 75, y - 39, y - 39, 0, 3)
        else this.trail(cursor - 133 * boost, cursor + 133 * boost, y - 134, y - 134, 98, 5)
      }
      cursor += stride * (1.43 - difficulty * 0.44 + this.random() * 0.32)
    }
    const end = cursor + stride * (0.28 + this.random() * 0.48) + (ramp ? RAMP_LENGTH : 0)
    this.decks.push({ start, end, y, ramp, wide, id, boost: PACE_STEP ** this.paceAt(end) })
  }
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
  /** Stars since the last lost shield. */
  combo = 0
  /** Steps the pace has gone up since the last lost shield. */
  pace = 0
  /** How much faster than the calm pace she is right now. */
  boost = 1
  bestCombo = 0
  topSpeed = 0
  sliding = false
  crouch = 0
  grinding = false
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
  private laneOrigin = 0
  private carveTime = 1
  crash: Crash | null = null
  events: Cue[] = []
  private grace = 0
  private jumpBuffer = 0
  private jumps = 0
  private protection = 0
  private slideHeld = false
  private slideTime = 0
  private gateEnd = 0

  constructor(seed: number) {
    this.course = new Course(seed)
  }

  get distance(): number { return Math.floor(this.x / METER) }

  landingX(y: number): number {
    const remaining = Math.sqrt(Math.max(0, this.vy ** 2 + 2 * GRAVITY * (y - this.y)))
    return this.x + this.speed * Math.max(0, remaining - this.vy) / GRAVITY
  }

  steer(direction: -1 | 1): void {
    const next = clamp(this.targetLane + direction, -1, 1)
    if (next === this.targetLane) return
    this.laneOrigin = this.lane
    this.targetLane = next
    this.carveTime = 0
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
    return Math.abs(h.x - this.x) <= h.half + 12 && Math.abs(this.lane - h.lane) < h.span / 2 + 0.06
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
    if (!held) return
    this.slideTime = 0.65
    this.jumpBuffer = 0
    if (!this.grounded) this.vy = Math.max(this.vy, 700)
  }

  step(): void {
    if (this.crash) return
    this.elapsed += STEP
    this.hurry()
    this.speed = pace(this.x) * this.boost * Math.min(1, 0.36 + this.elapsed * 1.1)
    this.topSpeed = Math.max(this.topSpeed, this.speed)
    this.protection -= STEP
    this.impact = Math.max(0, this.impact - STEP * 4.6)
    this.rescue = Math.max(0, this.rescue - STEP * 1.8)
    this.slideTime -= STEP
    this.grace -= STEP
    if (this.spin > 0) this.spin = Math.max(0, this.spin - STEP / 0.51)
    this.sliding = this.slideHeld || this.slideTime > 0 || this.x < this.gateEnd
    this.crouch = clamp(this.crouch + (this.sliding ? 17 : -8) * STEP)
    this.balance = clamp(this.balance + (this.grinding ? 8 : -6) * STEP)
    if (this.jumpBuffer > 0 && this.jumps < 2 && this.x >= this.gateEnd) {
      this.slideTime = 0
      this.slideHeld = false
      const double = this.jumps === 1
      this.takeoff(double ? DOUBLE_PUSH : PUSH)
      if (double) this.spin = 1
      this.events.push(double ? 'flip' : 'pop')
    }
    this.jumpBuffer -= STEP
    this.carve()
    this.x += this.speed * STEP
    this.course.extend(this.x)
    const oldY = this.y
    this.vy += GRAVITY * STEP
    this.y += this.vy * STEP
    this.moveOverGround(oldY)
    this.airborne = this.grounded ? 0 : this.airborne + STEP
    this.collide()
  }

  private hurry(): void {
    const pace = this.course.paceAt(this.x)
    if (pace > this.pace) this.events.push('faster')
    this.pace = pace
    const wanted = PACE_STEP ** pace
    // Speeds up over a second or two, and drops back at once.
    this.boost += (wanted - this.boost) * STEP * (wanted > this.boost ? 1.6 : 4)
  }

  private takeoff(force: number): void {
    this.vy = -force
    this.grounded = false
    this.grinding = false
    this.jumps++
    this.grace = 0
    this.jumpBuffer = 0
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
      if (oldY <= roof + 5 && this.y >= roof) {
        this.land(roof, false, !wasOnGround)
        return
      }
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
      if (oldY > top + 10 || this.y < top) continue
      this.angle = -Math.atan(2 * Math.sqrt(rise * RAMP_HEIGHT) / RAMP_LENGTH)
      this.land(top, false, !wasOnGround)
      if (deck.ramp && this.x >= deck.end) {
        this.takeoff(PUSH + 64)
        this.events.push('launch')
      }
      return
    }
    if (wasOnGround) this.grace = COYOTE_TIME
    if (this.grace <= 0 && this.jumps === 0) this.jumps = 1
  }

  private land(top: number, rail: boolean, fresh: boolean): void {
    if (fresh) {
      this.events.push(rail ? 'grind' : 'land')
      this.impact = clamp(this.vy / 800)
    }
    this.grounded = true
    this.grinding = rail
    this.jumps = 0
    this.y = top
    this.vy = 0
    this.spin = 0
  }

  private collide(): void {
    for (const star of this.course.stars) {
      if (star.taken || Math.abs(star.x - this.x) > 37 || Math.abs(this.lane - star.lane) > 0.46) continue
      if (Math.abs(star.y - (this.y - (this.sliding ? 38 : 71))) > (this.grounded ? 78 : 94)) continue
      star.taken = true
      this.stars++
      this.combo++
      this.bestCombo = Math.max(this.bestCombo, this.combo)
      if (!this.shield && ++this.charge === SHIELD_COST) {
        this.shield = true
        this.events.push('shield')
      } else this.events.push('star')
      if (COMBO_STAGES.some(stage => stage === this.combo)) this.events.push('combo')
    }
    for (const hazard of this.course.hazards) {
      if (!this.overlaps(hazard)) continue
      if (hazard.kind === 'gate' && this.sliding && this.y >= hazard.y - 16) {
        // A tap that clears the leading edge keeps the skater low through the exit.
        this.gateEnd = hazard.x + hazard.half + 39
        continue
      }
      if (this.y <= obstacleTop(hazard)) continue
      if (this.protection <= 0) this.hit(hazard.kind, hazard.x)
    }
    if (this.y > 146) this.hit('gap')
  }

  private hit(reason: Crash, x = this.x): void {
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
    if (reason === 'wall') {
      this.laneOrigin = this.lane
      this.targetLane = openingAt(this.course.hazards, x)
      this.carveTime = 0
    } else if (reason === 'gate') {
      this.slideTime = 0.6
    } else {
      this.jumps = 0
      this.slideTime = 0
      this.takeoff(reason === 'gap' ? 1120 : PUSH)
    }
    this.events.push('save')
  }
}
