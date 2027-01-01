import * as T from 'three'
import { clamp, HEIGHT, LANE_WIDTH, METER, type Hazard } from './course.ts'
import { BALL, LEAPS, MEETING, RAIL_SLIDES, READY, SIDE_LEAP, SLIDES, SPRING, STANDING } from './feet.ts'
import { holdAt, type Grip } from './grip.ts'
import type { Chain } from './chain.ts'
import type { Body } from './motion.ts'
import { mirror, mix, slideInto, smooth, waver, type Pose, type Style } from './moves.ts'
import { center, heading } from './path.ts'
import { SIDES, sideSign, type Side } from './rig.ts'
import { STEP, type Run } from './run.ts'
import { cadence, sprint, trail } from './sprint.ts'
import { fitting, VAULTS, vaultShape, type Vault } from './vaults.ts'

/** Metres that she falls before she takes the landing with a roll, seconds for a roll, and for what is left of one when she has to go on at once. A roll that begins a slide is over when its trick is due. */
const ROLLS_FROM = 2.4
const ROLL_TIME = 0.5
const ROLL_CUT = 0.2
/** Seconds to open out of a tuck in the air, even when the turn finishes sooner. */
const OPEN_TUCK = 0.09
/** The middle of her when she is rolled up, and when she is long, in metres above her feet. */
const BALL_CENTRE = new T.Vector3(0, 0.74, -0.1)
const CENTRE = new T.Vector3(0, 0.92, 0)
/** Seconds between two times that she warms up while she waits, for how long she does, and how often she bounces in that time. */
const WARMING_UP = { every: 9, lasts: 2.4, bounces: 5 }
/** Speeds in metres per second between which an easy run becomes a sprint. */
const SPRINTS = { from: 4, until: 13 }
/** How she gets past each kind of thing. */
const WAYS: Readonly<Record<Hazard['kind'], 'over' | 'under' | 'through' | 'beside'>> = { barrier: 'over', gate: 'under', stack: 'through', wall: 'beside' }
/** Seconds ahead in which she looks for boxes when she begins to slide. */
const SLIDE_SIGHT = 0.8
/** Seconds in which she leaves the path of a vault that comes to nothing. */
const LETS_GO = 0.12
/** Metres from a shoulder within which a hand is on its hold, and the seconds in which it gets there before and comes away after. */
const REACHES = { there: 0.46, seconds: 0.075 }
/** Radians as far as a wrist bends back. Once her arm is past that, the heel of the hand comes up. */
const WRIST_BENDS = 1.38
/** Seconds in which a hand gets to the floor in a slide. */
const REACHES_FLOOR = 0.13
/** Metres from a hold up to her shoulder when she is right above it. */
export const ABOVE_HOLD = 0.32
/** Least seconds for one more turn on the way down, and the share of that way after which it is over. */
const FINISH_TIME = 0.24
const FINISHED = 0.92
/** How softly her path bends where her hands push off, as a share of the way to there. */
const PUSH_ROUND = 0.16

/** A leap that leads over something on her hands. Places are along the course: where she took off, where her hands are down, and where she lands. */
type Vaulting = {
  vault: Vault
  side: 1 | -1
  from: number
  at: number
  until: number
  /** Metres by which she passes lower over it than the leap alone would take her. */
  sinks: number
  /** Where her hands go, in the world. */
  holds: Partial<Record<Side, T.Vector3>>
  /** Falls to 0 once something else comes up. */
  share: number
  dropped: boolean
  /** Her hands have been on it. */
  touched: boolean
  /** How far she was on the way down when she began to turn once more, if she does. */
  turns: number | null
}

/** Where a point of her body is while her hands are on the thing, seen from below her and ahead, after whatever turn the vault takes there. */
export function halfway(point: T.Vector3, { turn }: Vault): T.Vector3 {
  if (turn) point.z = 2 * CENTRE.z - point.z
  if (turn === 'over') point.y = 2 * CENTRE.y - point.y
  return point
}

/** What she does on foot, wherever that takes more than a pose: steps that grip, vaults and rolls that leave the path of the run, and hands that hold on to things. */
export class Runner {
  /** Steps so far, the foot that made the last one, 0 for the left, and whether it was not a foot but her hands on something. */
  steps = 0
  foot = 0
  handed = false
  /** Where her body is turned besides the way she runs, about a point above her feet. */
  readonly turn = new T.Quaternion()
  pivot = CENTRE
  /** Metres by which she is lower than her path. */
  sinks = 0
  /** How much of her weight lies on the floor instead of on her feet, from 0 to 1. */
  floored = 0
  /** In a roll on the ground. */
  tumbles = false
  /** Finds the holds of what stands in her way, where she passes it so many metres to the right of its middle. */
  gripOf: (hazard: Hazard, x: number) => Grip | null = () => null
  private phase = 0.1
  /** The leg that goes first: 1 is the right one. */
  side: 1 | -1 = 1
  private leaps = 0
  private slides = 0
  /** Rails so far, and whether she slides along this one on her soles. */
  private rails = 0
  private railed = false
  scrapes = false
  private slid = false
  /** Seconds since she began to crouch. */
  private ducked = 0
  private touched = false
  private ran = true
  private vaulted: Vaulting | null = null
  /** Vaults in the order in which they come next. One that does not fit keeps its place. */
  private readonly queue = [...VAULTS]
  /** How far she is in a roll, from 0 to 1, and how many seconds all of it takes. */
  private rolled = 1
  private rollTime = ROLL_TIME
  private jumpRoll: { curl: number; opensAt: number } | null = null
  /** The highest point of this leap, as the run counts it. */
  private peak = 0

  reset(): void {
    this.phase = 0.1
    this.ran = true
    this.vaulted = null
    this.jumpRoll = null
    this.rolled = 1
    this.sinks = this.floored = 0
    this.turn.identity()
  }

  /** `pace` is how many metres per second go by below her, `left` the seconds until she lands, and `row` the tricks that she does one after the other. */
  update(run: Run, dt: number, pace: number, left: number, body: Body, row: Chain): void {
    const runs = run.grounded || run.riding !== null
    if (row.figure?.air) this.touch(row)
    else if (runs) this.step(dt, pace, run)
    else this.peak = this.ran ? run.y : Math.min(this.peak, run.y)
    if (!runs && this.ran) this.leap(run, left, body)
    else if (runs && !this.ran) this.land(run)
    this.ran = runs
    this.ducked = run.crouch > 0 ? this.ducked + dt : 0
    const slides = run.crouch > 0 && run.grounded && !run.grinding
    if (slides && !this.slid) this.slideOn(run)
    this.slid = slides
    // How she gets along a rail is settled when she lands on it.
    const rail = run.grinding && !run.loop
    if (!rail) this.scrapes = false
    else if (!this.railed) this.scrapes = !row.active && ++this.rails % 2 === 0
    this.railed = rail
    if (this.rolled < 1) this.rolled = Math.min(1, this.rolled + dt / (run.grounded ? this.rollTime : ROLL_CUT))
    this.sinks = this.follow(run, dt)
    this.lie(run, row.touching)
  }

  /** The next way to slide. Into boxes she goes feet first. */
  private slideOn({ course, x, speed, targetLane }: Run): void {
    const boxes = course.hazards.some(h => WAYS[h.kind] === 'through' && h.x > x && h.x < x + speed * SLIDE_SIGHT && Math.abs(h.lane - targetLane) < (h.span + 1) / 2)
    do this.slides++
    while (boxes && !this.slide.kicks)
    if (this.rolls) this.hurry()
    else if (this.slide.rolls) this.roll()
  }

  private roll(): void {
    this.rolled = 0
    this.rollTime = ROLL_TIME
    this.count(this.foot, true)
  }

  /** Whether she is in a roll. */
  get rolls(): boolean {
    return this.rolled < 1
  }

  /** Something else is due, and she is done with a roll as fast as she can. */
  hurry(): void {
    this.rollTime = ROLL_CUT
  }

  /** Between two tricks in the air she comes down on her hands or on a foot, which counts as a step. */
  private touch({ touching, inverted }: Chain): void {
    const touches = touching > 0.5
    if (touches && !this.touched) this.count(this.foot, inverted)
    this.touched = touches
  }

  private step(dt: number, pace: number, run: Run): void {
    const before = Math.floor(this.phase * 2)
    this.phase += dt * cadence(pace) / 2
    const now = Math.floor(this.phase * 2)
    if (now === before || run.sliding || this.scrapes || this.rolls) return
    this.count(now % 2 ? 0 : 1)
  }

  private count(foot: number, handed = false): void {
    this.steps++
    this.foot = foot
    this.handed = handed
  }

  /** Off the foot whose step is the nearest, whether it is just coming down or has just pushed off. The other one leads. */
  private leap(run: Run, left: number, body: Body): void {
    const q = this.phase - Math.floor(this.phase)
    this.side = q >= 0.25 && q < 0.75 ? 1 : -1
    this.leaps++
    // Keep the turn on its own clock. A late jump must neither tuck her again nor pull her arms straight in a single frame.
    this.jumpRoll = this.rolls && run.vy < 0 ? { curl: this.curled, opensAt: Math.max(0, (1 - this.rolled) * ROLL_CUT - OPEN_TUCK) } : null
    this.vaulted = run.vy < 0 && run.spin === 0 ? this.over(run, left, body) : null
  }

  /** Down onto the foot that leads, or over a shoulder if it was a long way down. */
  private land(run: Run): void {
    this.phase = Math.ceil(this.phase) + (this.side > 0 ? 0 : 0.5)
    this.count(this.side > 0 ? 1 : 0)
    this.vaulted = null
    if (run.grounded && !run.grinding && !run.loop && !run.sliding && (run.y - this.peak) / HEIGHT > ROLLS_FROM) this.roll()
  }

  /** The vault for this leap, if there is something in the way that one of them fits. */
  private over(run: Run, left: number, body: Body): Vaulting | null {
    const { speed, x, y, vy, targetLane } = run, end = x + left * speed
    const hazard = run.course.hazards.find(h => WAYS[h.kind] === 'over' && h.x > x && h.x < end && Math.abs(targetLane - h.lane) < h.span / 2 + 0.06)
    if (!hazard) return null
    // It stands square to the track, and where that bends, one side of something wide is nearer than the other.
    const s = hazard.x / METER, bend = heading(s), aside = hazard.span === 1 ? 0 : (targetLane - hazard.lane) * LANE_WIDTH, passed = aside * Math.cos(bend)
    const grip = this.gripOf(hazard, passed)
    if (!grip) return null
    // Straight out of a roll one more turn would be a mess.
    const seconds = (hazard.x - x) / speed, able = fitting(grip, seconds, left - seconds).filter(({ turn }) => !turn || !this.rolls)
    if (!able.length) return null
    const vault = this.following(able), { side } = this, holds: Vaulting['holds'] = {}
    // Where her shoulders are in that pose decides where the rest of her passes.
    body.solve(vault.over, 0, 0)
    let height = 0, deep = 0, hands = 0
    for (const hand of SIDES) {
      // Mirrored, the left hand does what the right one would.
      const reach = vault.hands[side > 0 ? hand : hand === 'L' ? 'R' : 'L']
      if (reach === undefined) continue
      const hold = holdAt(grip, side * reach)
      holds[hand] = new T.Vector3(passed + hold.x, hold.y, hold.z).applyAxisAngle(UP, bend).add(along.set(center(s) + hazard.lane * LANE_WIDTH, -hazard.y / HEIGHT, -s))
      const shoulder = halfway(spot.copy(body.rig.position(`arm${side > 0 ? hand : hand === 'L' ? 'R' : 'L'}`)), vault)
      height += hold.y + ABOVE_HOLD - shoulder.y
      deep += hold.z - shoulder.z
      hands++
    }
    if (!hands && grip.step) {
      height = grip.step.y
      deep = grip.step.z - vault.over.footZR
      hands = 1
    }
    const at = hazard.x - (deep / hands - aside * Math.sin(bend)) * Math.cos(bend) * METER, time = (at - x) / speed
    // The run pulls her down before it moves her, in every step.
    const flies = -(y + vy * time + run.gravity / 2 * time * (time + STEP)) / HEIGHT, passes = -hazard.y / HEIGHT + height / hands
    return { vault, side, from: x, at, until: end, sinks: flies - passes, holds, share: 1, dropped: false, touched: false, turns: null }
  }

  /** A well-timed tap makes the vault that she is in the trick, and after a perfect one she turns once more on the way down. */
  flaunt(run: Run, perfect: boolean): Style | null {
    const { vaulted } = this
    if (!vaulted || vaulted.dropped) return null
    const { vault, until, at } = vaulted, { behind } = this.progress(run, vaulted)
    if (perfect && (until - Math.max(run.x, at)) / run.speed > FINISH_TIME) vaulted.turns = behind
    return { name: vaulted.turns === null ? vault.name : vault.finish.name, pose: vault.over }
  }

  /** Something bigger comes up, and she lets go of the thing. */
  letGo(): void {
    if (!this.vaulted) return
    this.vaulted.dropped = true
    this.vaulted.turns = null
  }

  /** How far the turn is that she added, from 0 to 1. */
  private finishing({ turns }: Vaulting, behind: number): number {
    return turns === null ? 0 : clamp((behind - turns) / (FINISHED - turns))
  }

  private following(able: readonly Vault[]): Vault {
    const [vault] = this.queue.splice(this.queue.findIndex(vault => able.includes(vault)), 1)
    this.queue.push(vault)
    return vault
  }

  /** How far she is in a vault: from 0 at the takeoff to 1 where her hands are down, and from there to 1 where she lands. */
  private progress({ x }: Run, { from, at, until }: Vaulting): { before: number; behind: number } {
    return { before: clamp((x - from) / Math.max(at - from, 1)), behind: clamp((x - at) / Math.max(until - at, 1)) }
  }

  /** How much lower than her leap a vault takes her right now: least where she takes off and lands, most where her hands push her on. */
  private follow(run: Run, dt: number): number {
    const { vaulted } = this
    if (!vaulted) return 0
    // A flip of its own, a dive to the ground or anything else that was not planned ends it.
    if (run.spin > 0 || run.flight || run.loop) vaulted.dropped = true
    if (vaulted.dropped) vaulted.share = Math.max(0, vaulted.share - dt / LETS_GO)
    if (vaulted.share === 0) this.vaulted = null
    const { before, behind } = this.progress(run, vaulted), away = behind > 0 ? behind : 1 - before
    if (behind > 0 && !vaulted.touched) {
      vaulted.touched = true
      if (!vaulted.dropped) this.count(vaulted.side > 0 ? 1 : 0, Object.keys(vaulted.holds).length > 0)
    }
    const tent = 1 - (Math.hypot(away, PUSH_ROUND) - PUSH_ROUND) / (Math.hypot(1, PUSH_ROUND) - PUSH_ROUND)
    return vaulted.sinks * tent * vaulted.share
  }

  /** Sets how her body is turned, and how much of it is on the floor. */
  private lie(run: Run, touching: number): void {
    const { turn, vaulted, rolled } = this
    turn.identity()
    this.pivot = CENTRE
    this.tumbles = rolled < 1 && run.grounded && !run.grinding && !run.loop
    this.floored = run.grounded && !run.grinding && !run.loop ? smooth(0.1, 0.8, run.crouch) : touching
    if (rolled < 1) {
      this.pivot = BALL_CENTRE
      this.floored = Math.max(this.floored, this.curled * (run.grounded ? 1 : 0))
      turn.setFromAxisAngle(ACROSS, -FULL_TURN * (0.3 * rolled + 0.7 * smooth(0, 1, rolled)))
    } else if (vaulted) {
      const { before, behind } = this.progress(run, vaulted), { vault, side } = vaulted
      if (vault.turn) turn.setFromAxisAngle(vault.turn === 'over' ? ACROSS : ALONG, (vault.turn === 'over' ? -1 : side) * Math.PI * (behind > 0 ? 1 + rounded(behind) : before))
      const more = FULL_TURN * smooth(0, 1, this.finishing(vaulted, behind)), way = vault.finish.turn
      if (more > 0) turn.multiply(added.setFromAxisAngle(way === 'twist' ? ALONG : ACROSS, more * (way === 'front' ? -1 : way === 'back' ? 1 : side)))
      if (vaulted.share < 1) turn.slerp(UPRIGHT, 1 - vaulted.share)
    }
  }

  /** How much she is rolled up. */
  private get curled(): number {
    return smooth(0, 0.18, this.rolled) * (1 - smooth(0.74, 1, this.rolled))
  }

  standing(time: number): Pose {
    const breath = Math.sin(time * 1.9), out = { ...STANDING }
    out.hipX += 0.012 * Math.sin(time * 0.7)
    out.hipY += 0.004 * breath
    out.hipRoll += 1.2 * Math.sin(time * 0.7 + 0.4)
    out.spinePitch += 1.3 * breath
    out.spineYaw += 2.4 * Math.sin(time * 0.53)
    out.headRoll += 2.2 * Math.sin(time * 0.61 + 1)
    out.swingL += 3 * Math.sin(time * 1.35 - 0.6)
    out.elbowL += 4 * Math.sin(time * 1.35 - 0.9)
    out.shrugL += 1.2 * breath
    out.shrugR += 1.2 * breath
    const { every, lasts, bounces } = WARMING_UP, at = time % every, share = smooth(0, 0.35, at) * (1 - smooth(lasts - 0.4, lasts, at))
    if (share === 0) return out
    // Up on her toes and down again, shaking out both arms.
    const ready = { ...READY }, bounce = Math.sin(Math.PI * bounces * at / lasts) ** 2, shake = Math.sin(at * 31)
    ready.hipY += 0.07 * bounce
    for (const side of SIDES) {
      ready[`footPitch${side}`] += 30 * bounce
      ready[`swing${side}`] += 5 * shake * sideSign(side)
      ready[`elbow${side}`] += 9 * shake
      ready[`wrist${side}`] += 26 * Math.sin(at * 31 - 0.9)
      ready[`shrug${side}`] += 5 * bounce
    }
    return mix(out, ready, share)
  }

  private stride(pace: number, time: number): Pose {
    return trail(sprint(this.phase, pace, smooth(SPRINTS.from, SPRINTS.until, pace)), pace, time)
  }

  /** On the ground. `sunk` is how deep she is in her knees after a landing, from 0 to 1. */
  ground(run: Run, pace: number, sunk: number, time: number): Pose {
    let out = this.stride(pace, time)
    const aside = smooth(0.12, 0.7, Math.abs(run.lean))
    if (aside > 0) out = mix(out, run.lean > 0 ? SIDE_LEAP : mirror(SIDE_LEAP), aside)
    if (sunk > 0) {
      out.hipY -= 0.11 * sunk
      out.hipPitch += 12 * sunk
      out.outL += 26 * sunk
      out.outR += 26 * sunk
    }
    if (run.crouch > 0) {
      const { pose, far } = this.slide
      out = slideInto(out, this.side > 0 ? pose : mirror(pose), this.side > 0 ? far : mirror(far), run.crouch, this.ducked)
    }
    return this.rolls ? mix(out, BALL, this.curled) : out
  }

  private get slide(): (typeof SLIDES)[number] {
    return SLIDES[this.slides % SLIDES.length]
  }

  /** In the air. `held` is how much of her leap she shows, which comes and goes after the turn of a double jump. */
  air(run: Run, left: number, time: number, held = 1): Pose {
    const { vaulted, side } = this
    let out: Pose
    if (vaulted) {
      const { before, behind } = this.progress(run, vaulted)
      const { vault, side } = vaulted, t = this.finishing(vaulted, behind), { pose } = vault.finish
      out = vaultShape(vault, before, behind, side)
      if (t > 0) out = mix(out, side > 0 ? pose : mirror(pose), smooth(0, 0.28, t) * (1 - smooth(0.7, 1, t)))
    } else {
      const leap = LEAPS[this.leaps % LEAPS.length](run.airborne), opened = smooth(0.06, 0.24, run.airborne), meets = Math.max(1 - held, smooth(0.28, 0.07, left))
      out = mix(mix(SPRING, leap, opened), MEETING, meets)
      if (side < 0) out = mirror(out)
      waver(out, time, 0.6 * opened * (1 - meets))
    }
    if (this.jumpRoll) {
      const { curl, opensAt } = this.jumpRoll
      if (run.airborne < opensAt + OPEN_TUCK) out = mix(out, BALL, curl * (1 - smooth(opensAt, opensAt + OPEN_TUCK, run.airborne)))
    } else if (this.rolls) out = mix(out, BALL, this.curled)
    return run.crouch > 0 ? mix(out, side > 0 ? this.slide.pose : mirror(this.slide.pose), 0.7 * smooth(0, 1, run.crouch)) : out
  }

  /** Along a rail: one foot in front of the other and her arms out like wings, or on both soles without a step. */
  balance(pace: number, time: number): Pose {
    if (this.scrapes) {
      const way = RAIL_SLIDES[this.rails / 2 % RAIL_SLIDES.length]
      return waver(this.side > 0 ? { ...way } : mirror(way), time, 0.8)
    }
    const out = sprint(this.phase, pace, 0.3)
    for (const side of SIDES) {
      out[`footX${side}`] = 0.012
      out[`swing${side}`] *= 0.32
      out[`out${side}`] = 82
      out[`elbow${side}`] = 14
      out[`twist${side}`] = 0
      out[`fist${side}`] = 6
      out[`wrist${side}`] = -14
    }
    return waver(out, time, 0.8)
  }

  /** Along a wall or curved track, `aside` toward the right wall, the left one, or 0. */
  round(pace: number, aside: number, time: number): Pose {
    const out = this.stride(pace, time)
    for (const side of SIDES) out[`out${side}`] += 20
    out.headRoll -= 24 * aside
    out.headYaw -= 10 * aside
    return out
  }

  /** Puts her hands where they hold on to something, once everything else of her is in its place. `ground` is a point of the ground, and `into` leads from the world to her own space. */
  hold(run: Run, pose: Pose, body: Body, ground: T.Vector3, into: T.Matrix4): void {
    const { vaulted } = this
    if (vaulted) {
      const away = REACHES.there + run.speed / METER * REACHES.seconds
      const up = normal.set(0, 1, 0).transformDirection(into), ahead = along.set(0, 0, vaulted.vault.turn === 'around' ? 1 : -1).transformDirection(into)
      for (const side of SIDES) {
        const hold = vaulted.holds[side]
        if (!hold) continue
        const shoulder = body.rig.position(`arm${side}`), at = spot.copy(hold).applyMatrix4(into), far = at.distanceTo(shoulder)
        const palm = facing.copy(up), fingers = pointing.copy(ahead), reach = floor.subVectors(at, shoulder), past = fingers.angleTo(reach) - WRIST_BENDS
        if (past > 0) {
          const hinge = reach.crossVectors(fingers, reach).normalize()
          palm.applyAxisAngle(hinge, past)
          fingers.applyAxisAngle(hinge, past)
        }
        body.press(pose, side, at, palm, fingers, vaulted.share * (1 - smooth(REACHES.there, away, far)), true)
      }
    } else if (run.crouch > 0 && this.floored > 0 && !this.rolls && this.slide.handed) {
      // On the ground beside her, wherever the slide has that hand.
      const side = this.side > 0 ? 'L' : 'R', up = normal.set(0, 1, 0).transformDirection(into)
      const palm = spot.copy(body.rig.position(`middle${side}`)), high = up.dot(palm) - up.dot(floor.copy(ground).applyMatrix4(into))
      body.press(pose, side, palm.addScaledVector(up, -high), up, along.set(this.side > 0 ? -0.5 : 0.5, 0, 0.86), this.floored * smooth(0, REACHES_FLOOR, this.ducked))
    }
  }
}

/** The second half of a turn over her hands. It goes on as fast as the first one, and is over a little before she lands. */
function rounded(behind: number): number {
  const t = clamp(behind / 0.9)
  return t + t * t * (1 - t)
}

const FULL_TURN = Math.PI * 2
const ACROSS = new T.Vector3(1, 0, 0)
const ALONG = new T.Vector3(0, 1, 0)
const UP = new T.Vector3(0, 1, 0)
const UPRIGHT = new T.Quaternion()
const added = new T.Quaternion()
const normal = new T.Vector3()
const along = new T.Vector3()
const spot = new T.Vector3()
const floor = new T.Vector3()
const facing = new T.Vector3()
const pointing = new T.Vector3()
