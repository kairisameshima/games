import * as T from 'three'
import type { Pose } from './moves.ts'
import { Rig, SIDES, sideSign, type Side } from './rig.ts'
import { DECK_HEIGHT, plantedPose } from './skateboard.ts'

const X = new T.Vector3(1, 0, 0)
const Y = new T.Vector3(0, 1, 0)
const Z = new T.Vector3(0, 0, 1)
const DOWN = new T.Vector3(0, -1, 0)
const DEGREES = Math.PI / 180
const FINGERS = ['index', 'middle', 'ring', 'pinky'] as const
// Skate geometry around the ankle: axle offsets in the boot's own frame, and the wheel radius.
const AXLE_FRONT = -0.116
const AXLE_BACK = 0.028
const AXLE_HALF_WIDTH = 0.0475
const WHEEL_RADIUS = 0.031
const FOOT_CENTRE = (AXLE_FRONT + AXLE_BACK) / 2
/** Where the sole of a sneaker can touch the ground, seen from the ankle: at the heel, the ball and the tip. `half` is how far it reaches to each side there, and `rise` how much higher it lies. */
const SOLE = [{ z: 0.06, half: 0.03, rise: 0 }, { z: -0.133, half: 0.047, rise: 0 }, { z: -0.177, half: 0.018, rise: 0.007 }] as const
/** A flat sole spans the shallow concave of the grip. */
const CUP = 0.003
/** Degrees by which a boot gives sideways at the ankle, by which its trucks tilt before the outer wheels lift, and by which an ankle gives in a sneaker. */
const ANKLE_GIVE = 6
const TRUCK_GIVE = 8
const BARE_GIVE = 24
/** How much of the way that a foot moves along when it tilts is taken back, so that what touches the ground stays where it is. A skate may roll a little. */
const STAYS = { skate: 0.75, shoe: 1 }
/** From a surface up to the wrist of a hand that lies flat on it, and from the wrist to the middle of the palm. */
const WRIST = 0.035
const PALM = 0.06
/** Rounds in which boot and shin settle on a common angle. */
const SETTLE_ROUNDS = 4
const TOE_OUT_AT_REST = Math.atan2(0.029, 0.108)

const q1 = new T.Quaternion()
const q2 = new T.Quaternion()
const held = new T.Quaternion()
/** What of her can touch the floor when she lies or rolls on it: a joint, how far from it the middle of that part is, and its radius. */
const PARTS: readonly { joint: string; at: readonly [number, number, number]; radius: number }[] = [
  { joint: 'head', at: [0, 0.085, -0.01], radius: 0.14 }, { joint: 'chest', at: [0, 0.06, 0.05], radius: 0.1 }, { joint: 'spine', at: [0, 0, 0.04], radius: 0.09 }, { joint: 'hips', at: [0, -0.04, 0.05], radius: 0.105 },
  ...SIDES.flatMap(side => [
    { joint: `arm${side}`, at: [0, 0, 0], radius: 0.06 }, { joint: `fore${side}`, at: [0, 0, 0], radius: 0.045 }, { joint: `hand${side}`, at: [0, 0, 0], radius: 0.03 }, { joint: `shin${side}`, at: [0, 0, 0], radius: 0.058 },
    { joint: `foot${side}`, at: [0, -0.09, 0.06], radius: 0.006 }, { joint: `foot${side}`, at: [0, -0.083, -0.177], radius: 0.006 }, { joint: `foot${side}`, at: [0, -0.03, -0.12], radius: 0.045 },
  ] as const),
]

const v1 = new T.Vector3()
const v2 = new T.Vector3()
const v3 = new T.Vector3()
const v4 = new T.Vector3()
const matrix = new T.Matrix4()

/** Yaw is positive to the left, pitch positive forward, roll positive to the left. */
function turn(out: T.Quaternion, pitch: number, yaw: number, roll: number): T.Quaternion {
  return out.setFromAxisAngle(Y, yaw * DEGREES).multiply(q1.setFromAxisAngle(X, -pitch * DEGREES)).multiply(q1.setFromAxisAngle(Z, roll * DEGREES))
}

/** Where a knee points straight ahead of a `leg`, wherever that leg is, and `outward` radians beside that. `facing` is where her hips face. */
function ahead(leg: T.Vector3, facing: number, outward: number): T.Vector3 {
  const along = v1.copy(leg).applyAxisAngle(Y, -facing), out = v3.set(0, -along.z, along.y).normalize(), beside = v2.crossVectors(along, out)
  return out.multiplyScalar(Math.cos(outward)).addScaledVector(beside, Math.sin(outward)).applyAxisAngle(Y, facing)
}

/** What is left of an angle once a joint has given way by up to `give` degrees. */
function stiff(angle: number, give: number): number {
  return angle - give * Math.tanh(angle / give)
}

type ArmParts = { upper: T.Quaternion; fore: T.Quaternion; hand: T.Quaternion; alignHand: T.Quaternion }
type Deck = Pick<T.Object3D, 'position' | 'quaternion'>

function legParts() {
  return { knee: new T.Vector3(), sole: new T.Vector3(), foot: new T.Quaternion(), axle: new T.Quaternion() }
}

/** Turns a set of channels into joint rotations, with skates or shoes kept exactly on the ground. */
export class Body {
  readonly rig: Rig
  /** She stands on her own soles, and so much lower than on wheels. */
  private readonly shod: boolean
  private readonly lower: number
  private readonly hips: T.Vector3
  private readonly torso = new T.Quaternion()
  private readonly arms: Record<Side, ArmParts>
  private readonly legs = { L: legParts(), R: legParts() }
  private readonly normal = new T.Vector3()
  /** From the axles, or from the sole. */
  private readonly ankleHeight: number
  /** The part of a foot that touches the ground first, seen from the ankle. */
  private readonly anchor = new T.Vector3()
  /** From the hip to the ankle, just short of straight. */
  private readonly legLength: number
  /** Clearance of the lower skate, used for dust and shadows. */
  readonly clearance: Record<Side, number> = { L: 0, R: 0 }
  readonly ankles: Record<Side, T.Vector3> = { L: new T.Vector3(), R: new T.Vector3() }
  wheelSpin = 0

  constructor(rig: Rig, shod = false) {
    this.rig = rig
    this.shod = shod
    this.lower = shod ? DECK_HEIGHT : 0
    this.hips = rig.rest('hips').clone()
    this.ankleHeight = rig.rest('footL').y - (shod ? DECK_HEIGHT : WHEEL_RADIUS)
    this.legLength = 0.998 * (rig.rest('thighL').distanceTo(rig.rest('shinL')) + rig.rest('shinL').distanceTo(rig.rest('footL')))
    const parts = (side: Side): ArmParts => {
      const hand = new T.Vector3().subVectors(rig.rest(`middle${side}`), rig.rest(`hand${side}`)).normalize()
      return { upper: new T.Quaternion(), fore: new T.Quaternion(), hand: new T.Quaternion(), alignHand: new T.Quaternion().setFromUnitVectors(hand, DOWN) }
    }
    this.arms = { L: parts('L'), R: parts('R') }
  }

  /** `lean` tips the whole body into a turn while the skates stay flat. Positive leans left. */
  solve(p: Pose, lean: number, bounce: number, deck?: Deck, stepped = 0, free = 0): void {
    const { rig } = this
    const tilt = lean * DEGREES
    const height = this.hips.y + p.hipY + bounce - this.lower
    const hips = new T.Vector3(p.hipX * Math.cos(tilt) - height * Math.sin(tilt), p.hipX * Math.sin(tilt) + height * Math.cos(tilt), this.hips.z + p.hipZ)
    const pelvis = new T.Quaternion().setFromAxisAngle(Z, tilt).multiply(turn(q2, p.hipPitch, p.hipYaw, p.hipRoll))
    rig.begin(hips, pelvis)
    rig.bend('spine', turn(q2, p.spinePitch * 0.42, p.spineYaw * 0.4, p.spineRoll * 0.45))
    rig.bend('chest', turn(q2, p.spinePitch * 0.58, p.spineYaw * 0.6, p.spineRoll * 0.55))
    rig.bend('neck', turn(q2, p.headPitch * 0.42, p.headYaw * 0.4, p.headRoll * 0.4))
    rig.bend('head', turn(q2, p.headPitch * 0.58, p.headYaw * 0.6, p.headRoll * 0.6 - lean * 0.35))
    this.torso.copy(rig.turn('chest'))
    for (const side of SIDES) this.leg(p, side, pelvis)
    if (deck) this.plant(deck, stepped, free)
    for (const side of SIDES) {
      const { knee, foot, axle } = this.legs[side], sign = sideSign(side)
      rig.reach(`thigh${side}`, `shin${side}`, `foot${side}`, this.ankles[side], knee)
      const straight = q1.setFromAxisAngle(Y, sign * TOE_OUT_AT_REST)
      rig.orient(`foot${side}`, foot.multiply(straight))
      const spin = axle.multiply(straight).multiply(q1.setFromAxisAngle(v1.set(1, 0, 0).applyAxisAngle(Y, -sign * TOE_OUT_AT_REST), -this.wheelSpin))
      rig.orient(`wheelF${side}`, spin)
      rig.orient(`wheelB${side}`, spin)
      this.arm(p, side)
    }
  }

  /** How far she reaches in a direction of her own space, measured from its origin. The least of it is where she touches a floor that `up` points away from. */
  lowest(up: T.Vector3): number {
    let least = Infinity
    for (const { joint, at, radius } of PARTS) least = Math.min(least, v1.set(...at).applyQuaternion(this.rig.turn(joint)).add(this.rig.position(joint)).dot(up) - radius)
    return least
  }

  /** Below the middle of a sneaker, in her own space. */
  sole(side: Side, out: T.Vector3): T.Vector3 {
    return out.set(0, -this.ankleHeight, FOOT_CENTRE).applyQuaternion(this.legs[side].foot).add(this.ankles[side])
  }

  /** How much lower than the ankle a foot reaches, as a negative number. Notes the part of it that does. */
  private lowestOf(foot: T.Quaternion, axle: T.Quaternion): number {
    const { anchor, ankleHeight, shod } = this, slant = Math.abs(v1.set(1, 0, 0).applyQuaternion(shod ? foot : axle).y)
    let lowest = Infinity
    if (shod) {
      for (const { z, half, rise } of SOLE) {
        const y = v1.set(0, rise - ankleHeight, z).applyQuaternion(foot).y - slant * half
        if (y >= lowest) continue
        lowest = y
        anchor.set(0, rise - ankleHeight, z)
      }
      return lowest
    }
    for (const z of [AXLE_FRONT, AXLE_BACK]) {
      const y = v1.set(0, -ankleHeight, z).applyQuaternion(foot).y - slant * AXLE_HALF_WIDTH - WHEEL_RADIUS * Math.sqrt(1 - slant ** 2)
      if (y >= lowest) continue
      lowest = y
      anchor.set(0, -ankleHeight, z)
    }
    return lowest
  }

  private leg(p: Pose, side: Side, pelvis: T.Quaternion): void {
    const { rig, ankleHeight, anchor, shod } = this
    const sign = sideSign(side), give = shod ? BARE_GIVE : ANKLE_GIVE, stays = shod ? STAYS.shoe : STAYS.skate
    const pitch = p[`footPitch${side}`], yaw = -sign * p[`footYaw${side}`]
    const heading = new T.Quaternion().setFromAxisAngle(Y, yaw * DEGREES), level = turn(new T.Quaternion(), pitch, yaw, 0)
    const { foot, axle, knee } = this.legs[side], outward = (p[`knee${side}`] + p[`footYaw${side}`] * 0.5) * DEGREES, facing = Math.atan2(pelvis.y, pelvis.w) * 2
    knee.set(sign * Math.sin(outward), 0, -1)
    knee.applyQuaternion(q2.setFromAxisAngle(Y, facing)).normalize()
    // Close to a straight-forward leg the pole and the leg line up, so lift the pole.
    knee.y += 0.35
    const target = this.ankles[side], hip = rig.position(`thigh${side}`)
    // A straight blend to a skate behind the head goes through the hip and
    // reverses the knee. Swing low and out first, then follow the lifted boot.
    const hoist = p[`hoist${side}`]
    const sweep = T.MathUtils.smoothstep(hoist, 0, 0.38) * (1 - T.MathUtils.smoothstep(hoist, 0.48, 1))
    const drop = T.MathUtils.smoothstep(hoist, 0, 0.19) * (1 - T.MathUtils.smoothstep(hoist, 0.33, 0.77))
    const behind = T.MathUtils.smoothstep(p[`footY${side}`] + ankleHeight - hip.y, -0.3, 0.05) * T.MathUtils.smoothstep(p[`footZ${side}`] - hip.z, 0.2, 0.5)
    const raised = Math.max(behind, T.MathUtils.smoothstep(hoist, 0.18, 0.48))
    if (raised > 0) knee.lerp(v1.set(0, 0, -1).applyQuaternion(level), raised)
    if (shod) {
      // The pole nearly lines up with a leg that is folded behind her, and what is left of it would throw the knee far out to the side.
      const leg = v4.set(sign * p[`footX${side}`], p[`footY${side}`] + ankleHeight, p[`footZ${side}`]).sub(hip).normalize(), lined = T.MathUtils.smoothstep(-leg.dot(knee.normalize()), 0.5, 0.8)
      if (lined > 0) knee.lerp(ahead(leg, facing, sign * outward), lined)
    }
    // The boot leans with the shin, and where the shin goes depends on how the boot leans.
    let roll = 0
    for (let round = 0; round < SETTLE_ROUNDS; round++) {
      foot.copy(level).multiply(q1.setFromAxisAngle(Z, roll * DEGREES))
      axle.copy(level).multiply(q1.setFromAxisAngle(Z, stiff(roll, TRUCK_GIVE) * DEGREES))
      // Keep the lowest wheel, or the sole, at the requested clearance whatever the boot is doing.
      const lowest = this.lowestOf(foot, axle)
      // Pitch about what carries the weight, not about the ankle. Only what the pitch moves counts, or a boot that points sideways would jump.
      const drift = v1.set(0, 0, anchor.z).applyQuaternion(heading).z - v1.copy(anchor).applyQuaternion(level).z
      target.set(sign * p[`footX${side}`], p[`footY${side}`] - lowest, p[`footZ${side}`] + 0.044 + drift * stays)
      // The wheels stay on their line, and the ankle leans in over them.
      target.sub(v1.set(ankleHeight * Math.sin(roll * DEGREES), 0, 0).applyQuaternion(heading))
      if (sweep) {
        target.y += drop * (Math.max(ankleHeight + 0.05, hip.y - 0.36) - target.y)
        target.z += sweep * (hip.z + 0.52 - target.z)
        target.x += sweep * (hip.x + sign * 0.14 - target.x)
      }
      // A push that is too long for the leg ends sooner, and does not lift the skate off the road.
      const away = v1.set(target.x - hip.x, 0, target.z - hip.z), longest = Math.sqrt(Math.max(0, this.legLength ** 2 - (hip.y - target.y) ** 2))
      if (away.length() > longest) {
        away.setLength(longest)
        target.set(hip.x + away.x, target.y, hip.z + away.z)
      }
      if (round === SETTLE_ROUNDS - 1) {
        this.clearance[side] = target.y + lowest
        break
      }
      const { second } = rig.bow(`thigh${side}`, `shin${side}`, `foot${side}`, target, knee)
      roll = stiff(Math.asin(v1.copy(second).applyQuaternion(q1.copy(level).invert()).x) / DEGREES, give) - sign * p[`footRoll${side}`]
    }
  }

  /** Keep the authored contact points, but align each sneaker to their common plane before solving the knees. */
  private plant(deck: Deck, stepped: number, free: number): void {
    const { legs, ankles, ankleHeight, normal } = this
    for (const side of SIDES) {
      const { sole, foot } = legs[side]
      sole.set(0, -ankleHeight, FOOT_CENTRE).applyQuaternion(foot).add(ankles[side])
      sole.y -= WHEEL_RADIUS + Math.abs(v1.copy(Z).applyQuaternion(foot).y) * (AXLE_BACK - AXLE_FRONT) / 2
    }
    plantedPose(legs.L.sole, legs.R.sole, stepped, deck.position, deck.quaternion)
    normal.copy(Y).applyQuaternion(deck.quaternion)
    const height = ankleHeight + WHEEL_RADIUS - DECK_HEIGHT
    for (const side of SIDES) {
      const { sole, foot } = legs[side], target = ankles[side]
      const onGrip = (1 - free) * (side === 'L' ? 1 : 1 - stepped)
      const flat = q1.setFromUnitVectors(v1.copy(Y).applyQuaternion(foot), normal).multiply(foot)
      foot.slerp(flat, onGrip)
      sole.y += DECK_HEIGHT
      sole.addScaledVector(normal, CUP).sub(v1.set(0, -height, FOOT_CENTRE).applyQuaternion(flat))
      target.lerp(sole, onGrip)
      if (side === 'R' && stepped > 0) {
        // The end of a sneaker reaches beyond the old axle. Rock from heel to toe without sinking into the road.
        const slope = v1.copy(Z).applyQuaternion(foot).y, width = Math.abs(v1.copy(X).applyQuaternion(foot).y)
        const up = v1.copy(Y).applyQuaternion(foot).y
        const lowest = Math.min(0.06 * slope - 0.03 * width, -0.133 * slope - 0.047 * width, -0.177 * slope + 0.007 * up - 0.018 * width)
        // Allow for the rounded rubber between the three support points.
        target.y = Math.max(target.y, height * up - lowest + 0.002)
      }
    }
  }

  private arm(p: Pose, side: Side): void {
    const { rig } = this
    const sign = sideSign(side)
    const parts = this.arms[side]
    const out = p[`out${side}`]
    // The shoulder girdle travels with the arm, otherwise raised arms look dislocated.
    const lift = Math.max(0, out - 30) * 0.2 + Math.max(0, p[`swing${side}`] - 60) * 0.14 + p[`shrug${side}`]
    const forward = p[`swing${side}`] * 0.13
    rig.bend(`clav${side}`, turn(q2, 0, -sign * -forward, sign * lift))
    const shoulder = new T.Quaternion().copy(this.torso)
    parts.upper.copy(shoulder)
      .multiply(q1.setFromAxisAngle(X, p[`swing${side}`] * DEGREES))
      .multiply(q1.setFromAxisAngle(Z, sign * out * DEGREES))
      .multiply(q1.setFromAxisAngle(Y, sign * p[`twist${side}`] * DEGREES))
    parts.fore.copy(parts.upper).multiply(q1.setFromAxisAngle(X, p[`elbow${side}`] * DEGREES))
    this.point(`arm${side}`, `fore${side}`, parts.upper)
    this.point(`fore${side}`, `hand${side}`, parts.fore)
    parts.hand.copy(parts.fore)
      .multiply(q1.setFromAxisAngle(Y, sign * p[`palm${side}`] * DEGREES))
      .multiply(q1.setFromAxisAngle(X, p[`wrist${side}`] * DEGREES))
    const half = new T.Quaternion().copy(rig.turn(`fore${side}`))
    rig.orient(`foreTwist${side}`, half.multiply(q1.setFromAxisAngle(v1.subVectors(rig.rest(`fore${side}`), rig.rest(`hand${side}`)).normalize(), sign * p[`palm${side}`] * 0.5 * DEGREES)))
    rig.orient(`hand${side}`, parts.hand.multiply(parts.alignHand))
    this.fingers(side, p[`fist${side}`])
  }

  /**
   * Puts a hand flat onto something after the rest of her is posed. All in her own space: `at` is the place below her palm, `normal` points away from the surface, and
   * `along` is where her fingers point. `share` is how much of that she does already.
   */
  press(p: Pose, side: Side, at: T.Vector3, normal: T.Vector3, along: T.Vector3, share: number): void {
    if (share <= 0) return
    const { rig } = this, sign = sideSign(side), [arm, fore, hand] = [`arm${side}`, `fore${side}`, `hand${side}`]
    const target = v2.copy(rig.position(hand)).lerp(v1.copy(at).addScaledVector(normal, WRIST).addScaledVector(along, -PALM), share)
    // The elbow stays in the plane that the pose has it in, and points out and back where that plane is not clear.
    const pole = v3.subVectors(rig.position(fore), rig.position(arm)).add(v1.set(sign * 0.05, 0, 0.05))
    held.copy(rig.turn(hand))
    rig.release(arm)
    const { axis, first, second } = rig.bow(arm, fore, hand, target, pole)
    // An elbow bends the other way than a knee.
    const hinge = v3.copy(axis).negate(), reach = v1.copy(second)
    rig.aim(arm, fore, v2.copy(first), hinge)
    rig.aim(fore, hand, reach, hinge)
    v1.copy(along).addScaledVector(normal, -normal.dot(along)).normalize().negate()
    v2.copy(normal).multiplyScalar(sign)
    rig.orient(hand, held.slerp(q1.setFromRotationMatrix(matrix.makeBasis(v2, v1, v3.crossVectors(v2, v1))).multiply(this.arms[side].alignHand), share))
    // Half of what the hand turns about the length of the forearm shows in the middle of it.
    const turned = q1.copy(rig.turn(fore)).invert().multiply(held), length = v1.subVectors(rig.rest(fore), rig.rest(hand)).normalize()
    const twist = 2 * Math.atan2(turned.x * length.x + turned.y * length.y + turned.z * length.z, turned.w)
    rig.orient(`foreTwist${side}`, held.copy(rig.turn(fore)).multiply(q2.setFromAxisAngle(length, Math.atan2(Math.sin(twist), Math.cos(twist)) / 2)))
    this.fingers(side, p[`fist${side}`] * (1 - share))
  }

  private point(upper: string, lower: string, frame: T.Quaternion): void {
    this.rig.aim(upper, lower, new T.Vector3(0, -1, 0).applyQuaternion(frame), new T.Vector3(1, 0, 0).applyQuaternion(frame))
  }

  private fingers(side: Side, curl: number): void {
    const sign = sideSign(side)
    for (const [i, finger] of FINGERS.entries()) {
      // Little finger leads the curl, which reads as a relaxed hand rather than a mitten.
      const amount = curl * (0.8 + i * 0.12) + 5
      this.rig.bend(`${finger}${side}`, q2.setFromAxisAngle(Z, -sign * amount * DEGREES))
      this.rig.bend(`${finger}Tip${side}`, q2.setFromAxisAngle(Z, -sign * amount * 1.15 * DEGREES))
    }
    this.rig.bend(`thumb${side}`, turn(q2, 0, sign * curl * 0.25, -sign * curl * 0.3))
    this.rig.bend(`thumbTip${side}`, q2.setFromAxisAngle(Z, -sign * curl * 0.5 * DEGREES))
  }
}
