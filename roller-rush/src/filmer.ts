import * as T from 'three'
import { center } from './path.ts'
import { clamp, HEIGHT, LANE_WIDTH, METER, groundAt, openingAt } from './course.ts'
import { Hills } from './hills.ts'
import type { Run } from './run.ts'

const { damp, lerp, smoothstep, DEG2RAD } = T.MathUtils

/** Where the lens is, what it looks at, how wide it sees and how far it leans. */
export type Shot = { readonly eye: T.Vector3; readonly look: T.Vector3; fov: number; roll: number }

/**
 * Distance and height of the lens in metres, its angle of view, and how far it goes around her: over the shoulder, and further in grinds and flips.
 * `aside` is how far she may be from the middle of the screen, as a share of half its width, and `yield` the same while something comes toward her. `duck` is how far the lens goes down with her in a slide. All angles are in degrees.
 */
const WIDE = { distance: 2.15, eye: 1.2, fov: 58, shoulder: 17, grind: 30, flip: 20, aside: 0.36, yield: 0.36, duck: 0.6 }
/** Upright phones see little of what is beside her, so the camera stays nearly behind and leaves her at the edge instead. */
const UPRIGHT: typeof WIDE = { distance: 2.3, eye: 1.6, fov: 74, shoulder: 9, grind: 12, flip: 11, aside: 0.52, yield: 0.52, duck: 0.6 }
/** The same with the lens at the height of her knees, and so near that only a wide angle holds all of her. It stands further to her side, or she would hide what comes toward her. */
const LOW_WIDE: typeof WIDE = { distance: 1.45, eye: 0.45, fov: 74, shoulder: 28, grind: 34, flip: 28, aside: 0.42, yield: 0.5, duck: 0.1 }
const LOW_UPRIGHT: typeof WIDE = { distance: 1.6, eye: 0.45, fov: 80, shoulder: 20, grind: 20, flip: 20, aside: 0.36, yield: 0.6, duck: 0.1 }
/** She may be this far aside while the camera catches up. */
const ASIDE_LIMIT = 0.64
/** Radians to her side from which on she is the subject, and no longer the road. */
const SHOW = 0.18
/** Share of the height that her head and her skates stay inside, and the share they never leave. */
const FRAMED = 0.8
const FRAMED_LIMIT = 0.915
/** Seconds by which the crane is ahead of her. More on the way up, so that it rises beside her and never films her from below. */
const LEAD = { up: 0.14, down: 0.07 }
/** Seconds ahead in which a pair of walls decides over which shoulder the camera looks. */
const FORESIGHT = 1.7
/** Metres by which the lens comes closer to her in a slide. */
const SLIDE_CLOSER = 0.3
/** From her skates to the top of her helmet, in metres, and how much of that a slide takes away. */
const TALL = 1.72
const DUCK = 0.55
/** Metres that her arms reach above that on a flight off a huge ramp, and by which the lens stays further away in any jump and in such a flight, where her tricks are wide. */
const ARMS = 0.45
const AIR_FURTHER = { jump: 0.35, flight: 0.85 }
/** On a wall she lies in the air beside her skates: metres that she is less tall, and further in. */
const LAID = 1.1
const INWARD = 0.8
/** How far down the camera goes with her when she falls between the decks. From there on it looks after her. */
const DEEPEST = -0.75
/** Seconds before an obstacle in her lane from which on she makes room for it in the picture. */
const NOTICE = 1.5
/** Metres ahead of her at which the camera looks. */
const AHEAD = 13
/** Metres. What stands in the way, how far the lens may be from the middle of an opening, and the space it keeps to everything else. */
const SIGN = { bottom: 1.37, top: 2.53 }
const BARRIER_TOP = 0.94
const STACK_TOP = 1.2
const OPENING = 0.72
const SPARE = 0.3
/** Metres before an obstacle at which the lens begins to move out of its way, and at which it is done, at the calm pace. */
const EVADE = { from: 2.4, until: 0.4 }

/** Follows a value like a weight on a spring: late, a little too far, and back. Exact for any frame rate. */
class Spring {
  value = 0
  private rate = 0
  private readonly pace: number
  private readonly damping: number

  /** `pace` in radians per second. `damping` 1 stops without swinging past. */
  constructor(pace: number, damping: number) {
    this.pace = pace
    this.damping = damping
  }

  jump(value: number): void {
    this.value = value
    this.rate = 0
  }

  follow(target: number, dt: number): number {
    const { pace, damping } = this
    const swing = pace * Math.sqrt(1 - damping ** 2)
    const a = this.value - target, b = (this.rate + damping * pace * a) / swing
    const fade = Math.exp(-damping * pace * dt), cos = Math.cos(swing * dt), sin = Math.sin(swing * dt)
    this.value = target + fade * (a * cos + b * sin)
    this.rate = fade * ((b * swing - damping * pace * a) * cos - (a * swing + damping * pace * b) * sin)
    return this.value
  }
}

/** Keeps a value between two limits, or right in the middle if they cross. */
function between(value: number, low: number, high: number): number {
  return low < high ? clamp(value, low, high) : (low + high) / 2
}

/** Height of her skates in metres. */
function heightOf(run: Run): number {
  return -run.y / HEIGHT
}

/** Height of the deck under a point of the course, or null over a gap. */
function deckAt(run: Run, x: number): number | null {
  const deck = run.course.decks.find(({ start, end }) => x >= start && x <= end)
  return deck ? -groundAt(deck, x) / HEIGHT : null
}

/**
 * A friend with a camera who skates right behind her: low, close and over one shoulder.
 * It swings up with her in jumps, around her in flips and grinds, and down with her in slides.
 */
export class Filmer {
  private readonly shot: Shot = { eye: new T.Vector3(), look: new T.Vector3(), fov: 60, roll: 0 }
  private readonly crane = new Spring(8.5, 0.62)
  private readonly hills = new Hills(6, 0.3)
  /** Around her: from shoulder to shoulder, and further to the side for a show. */
  private readonly orbit = new Spring(5.5, 0.8)
  private readonly swing = new Spring(7, 0.85)
  private readonly reach = new Spring(6, 0.85)
  /** 1 films over her right shoulder, -1 over her left. */
  private side = 1
  private across = 0
  private pan = 0
  private tilt = 0
  private grind = 0
  /** How much room she makes for what comes toward her, from 0 to 1. */
  private room = 0
  private air = 0
  private fresh = true
  private readonly sway: number

  /** `calm` leaves out the trips around her side and the leaning, for players who want less motion. */
  constructor(calm: boolean) {
    this.sway = calm ? 0 : 1
  }

  /** Starts over from where it belongs, without swinging there. */
  reset(): void {
    this.fresh = true
    this.hills.reset()
  }

  /**
   * `portrait` is 1 on upright phones and 0 on wide screens, `low` 1 at the height of her knees, `speed` runs from 0 to 1 and beyond at a raised pace, and `surge` is a burst of speed.
   * `lifted` are the metres that a trick throws her above her path.
   */
  film(run: Run, aspect: number, portrait: number, low: number, speed: number, surge: number, dt: number, lifted = 0): Shot {
    const { shot } = this
    const setup = (key: keyof typeof WIDE): number => lerp(lerp(WIDE[key], UPRIGHT[key], portrait), lerp(LOW_WIDE[key], LOW_UPRIGHT[key], portrait), low)
    this.move(run, setup, portrait, 0.15 * speed + 0.3 * surge, dt, lifted)
    shot.fov = setup('fov') + 6 * speed + 7 * surge + 5 * run.crouch
    shot.roll = -0.05 * (this.sway * run.lean + this.swing.value)
    // Flips and grinds bring her to the middle. On an upright phone every jump does, or a trick would throw her head out of the narrow picture.
    const centred = 1 - 0.5 * Math.max(clamp(Math.abs(this.swing.value) / SHOW), portrait * this.air)
    const coming = run.course.hazards.some(({ kind, x, lane, span }) => x > run.x && x < run.x + run.speed * NOTICE && (kind === 'wall' || Math.abs(lane - run.lane) < (span + 1) / 2)) ? 1 : 0
    this.room = this.fresh ? coming : damp(this.room, coming, 4, dt)
    this.aim(run, aspect, centred * lerp(setup('aside'), setup('yield'), this.room), centred * ASIDE_LIMIT, dt, lifted)
    this.fresh = false
    return shot
  }

  /** Brings the lens to its place. `further` is added to its distance, in metres. */
  private move(run: Run, setup: (key: keyof typeof WIDE) => number, portrait: number, further: number, dt: number, lifted: number): void {
    const { crane, orbit, swing, reach } = this
    const s = run.x / METER + run.ahead, lane = run.lane * LANE_WIDTH
    this.chooseSide(run)
    const grind = run.grinding ? 1 : 0, air = run.grounded ? 0 : 1
    this.grind = this.fresh ? grind : damp(this.grind, grind, 5, dt)
    this.air = this.fresh ? air : damp(this.air, air, 6, dt)
    const shoulder = this.side * setup('shoulder') * DEG2RAD
    // On its way back before she is upright again.
    const show = this.sway * this.side * Math.max(run.spin > 0.3 ? setup('flip') : 0, this.grind * setup('grind')) * DEG2RAD
    const distance = setup('distance') + further + AIR_FURTHER[run.flight ? 'flight' : 'jump'] * this.air - SLIDE_CLOSER * run.crouch
    // She falls faster than the camera, which leaves it above her with the landing in view.
    const lead = (run.vy < 0 ? LEAD.up : LEAD.down) * run.vy / HEIGHT
    const level = Math.max(heightOf(run), DEEPEST) + lifted - lead + this.hills.follow(run, dt) + setup('eye') - setup('duck') * run.crouch - 0.3 * this.grind
    if (this.fresh) {
      crane.jump(level)
      orbit.jump(shoulder)
      swing.jump(show)
      reach.jump(distance)
      this.across = lane
    }
    this.across = damp(this.across, lane, 9, dt)
    const around = orbit.follow(shoulder, dt) + swing.follow(show, dt), far = reach.follow(distance, dt)
    const at = s - far * Math.cos(around)
    const { across, height } = this.avoid(run, at, lerp(this.across, lane, 0.5 * portrait) + far * Math.sin(around), crane.follow(level, dt))
    this.shot.eye.set(center(at) + across, height, -at)
  }

  /** Looks down the road for as long as that keeps all of her in the picture. `aside` and `asideLimit` are shares of half the width. */
  private aim(run: Run, aspect: number, aside: number, asideLimit: number, dt: number, lifted: number): void {
    const { shot } = this, { eye, look } = shot
    const s = run.x / METER + run.ahead, lane = run.lane * LANE_WIDTH - Math.sign(run.lane) * INWARD * run.tilt, height = heightOf(run) + lifted
    let half = Math.tan(shot.fov / 2 * DEG2RAD)
    const width = (share: number): number => Math.atan(share * half * aspect), tall = (share: number): number => Math.atan(share * half)
    // The outer limits hold even while it catches up.
    const across = eye.x - center(s) - lane, along = eye.z + s, her = Math.atan2(across, along)
    const pan = between(Math.atan2(eye.x - center(s + AHEAD) - lane * 0.4, along + AHEAD), her - width(aside), her + width(aside))
    this.pan = this.fresh ? pan : damp(this.pan, pan, 11, dt)
    const yaw = between(this.pan, her - width(asideLimit), her + width(asideLimit))
    const depth = Math.hypot(across, along) * Math.cos(her - yaw)
    const head = Math.atan2(height + TALL + (run.flight ? ARMS * this.air : 0) - DUCK * run.crouch - LAID * run.tilt - eye.y, depth), skates = Math.atan2(height - eye.y, depth)
    // Right in front of the lens she would not fit, so it widens for as long as that takes.
    half = Math.max(half, Math.tan((head - skates) / 2) / FRAMED_LIMIT)
    shot.fov = 2 * Math.atan(half) / DEG2RAD
    const tilt = between(Math.atan2((height + this.hills.offset) * 0.6 + 0.5 - eye.y, along + AHEAD), head - tall(FRAMED), skates + tall(FRAMED))
    this.tilt = this.fresh ? tilt : damp(this.tilt, tilt, 11, dt)
    const pitch = between(this.tilt, head - tall(FRAMED_LIMIT), skates + tall(FRAMED_LIMIT))
    look.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(AHEAD).add(eye)
  }

  /** Films over the shoulder that leaves the most of the road in view. */
  private chooseSide(run: Run): void {
    if (run.targetLane) {
      this.side = -run.targetLane
      return
    }
    const wall = run.course.hazards.find(({ kind, x }) => kind === 'wall' && x > run.x && x < run.x + run.speed * FORESIGHT)
    if (wall) this.side = openingAt(run.course.hazards, wall.x) || this.side
  }

  /** Slips through walls, under or over signs, and over barriers and decks that pass the camera. */
  private avoid(run: Run, at: number, across: number, height: number): { across: number; height: number } {
    for (const hazard of run.course.hazards) {
      const { kind, x, y, half, lane, span } = hazard
      const near = 1 - smoothstep(Math.abs(x / METER - at) - half / METER, EVADE.until * run.boost, EVADE.from * run.boost)
      if (!near || run.smashed.includes(hazard)) continue
      const base = -y / HEIGHT
      if (kind === 'wall') {
        const middle = openingAt(run.course.hazards, x) * LANE_WIDTH
        across = lerp(across, clamp(across, middle - OPENING, middle + OPENING), near)
      } else if (Math.abs(across - lane * LANE_WIDTH) < span * LANE_WIDTH / 2 + SPARE) {
        const over = kind === 'barrier' ? BARRIER_TOP : kind === 'stack' ? STACK_TOP : SIGN.top
        const under = kind === 'gate' && height - base < (SIGN.bottom + SIGN.top) / 2
        height = lerp(height, under ? Math.min(height, base + SIGN.bottom - SPARE) : Math.max(height, base + over + SPARE), near)
      }
    }
    const deck = deckAt(run, at * METER)
    return { across, height: deck === null ? height : Math.max(height, deck + SPARE) }
  }
}
