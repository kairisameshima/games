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
/** A flat sole spans the shallow concave of the grip. */
const CUP = 0.003
/** Degrees by which a boot gives sideways at the ankle, and by which its trucks tilt before the outer wheels lift. */
const ANKLE_GIVE = 6
const TRUCK_GIVE = 8
/** Rounds in which boot and shin settle on a common angle. */
const SETTLE_ROUNDS = 4
const TOE_OUT_AT_REST = Math.atan2(0.029, 0.108)

const q1 = new T.Quaternion()
const q2 = new T.Quaternion()
const v1 = new T.Vector3()

/** Yaw is positive to the left, pitch positive forward, roll positive to the left. */
function turn(out: T.Quaternion, pitch: number, yaw: number, roll: number): T.Quaternion {
  return out.setFromAxisAngle(Y, yaw * DEGREES).multiply(q1.setFromAxisAngle(X, -pitch * DEGREES)).multiply(q1.setFromAxisAngle(Z, roll * DEGREES))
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

/** Turns a set of channels into joint rotations, with skates kept exactly on the ground. */
export class Body {
  readonly rig: Rig
  private readonly hips: T.Vector3
  private readonly torso = new T.Quaternion()
  private readonly arms: Record<Side, ArmParts>
  private readonly legs = { L: legParts(), R: legParts() }
  private readonly normal = new T.Vector3()
  private readonly ankleHeight: number
  /** From the hip to the ankle, just short of straight. */
  private readonly legLength: number
  /** Clearance of the lower skate, used for dust and shadows. */
  readonly clearance: Record<Side, number> = { L: 0, R: 0 }
  readonly ankles: Record<Side, T.Vector3> = { L: new T.Vector3(), R: new T.Vector3() }
  wheelSpin = 0

  constructor(rig: Rig) {
    this.rig = rig
    this.hips = rig.rest('hips').clone()
    this.ankleHeight = rig.rest('footL').y - WHEEL_RADIUS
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
    const height = this.hips.y + p.hipY + bounce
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

  private leg(p: Pose, side: Side, pelvis: T.Quaternion): void {
    const { rig, ankleHeight } = this
    const sign = sideSign(side)
    const pitch = p[`footPitch${side}`], yaw = -sign * p[`footYaw${side}`]
    const heading = new T.Quaternion().setFromAxisAngle(Y, yaw * DEGREES), level = turn(new T.Quaternion(), pitch, yaw, 0)
    const { foot, axle, knee } = this.legs[side]
    knee.set(sign * Math.sin((p[`knee${side}`] + p[`footYaw${side}`] * 0.5) * DEGREES), 0, -1)
    knee.applyQuaternion(q2.setFromAxisAngle(Y, Math.atan2(pelvis.y, pelvis.w) * 2)).normalize()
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
    // The boot leans with the shin, and where the shin goes depends on how the boot leans.
    let roll = 0
    for (let round = 0; round < SETTLE_ROUNDS; round++) {
      foot.copy(level).multiply(q1.setFromAxisAngle(Z, roll * DEGREES))
      axle.copy(level).multiply(q1.setFromAxisAngle(Z, stiff(roll, TRUCK_GIVE) * DEGREES))
      // Keep the lowest wheel at the requested clearance whatever the boot is doing.
      const slant = Math.abs(v1.set(1, 0, 0).applyQuaternion(axle).y)
      let lowest = Infinity
      let anchor = 0
      for (const z of [AXLE_FRONT, AXLE_BACK]) {
        const y = v1.set(0, -ankleHeight, z).applyQuaternion(foot).y - slant * AXLE_HALF_WIDTH - WHEEL_RADIUS * Math.sqrt(1 - slant ** 2)
        if (y < lowest) {
          lowest = y
          anchor = z
        }
      }
      // Pitch about the wheel that carries the weight, not about the ankle. Only what the pitch moves counts, or a boot that points sideways would jump.
      const drift = v1.set(0, 0, anchor).applyQuaternion(heading).z - v1.set(0, -ankleHeight, anchor).applyQuaternion(level).z
      target.set(sign * p[`footX${side}`], p[`footY${side}`] - lowest, p[`footZ${side}`] + 0.044 + drift * 0.75)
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
      roll = stiff(Math.asin(v1.copy(second).applyQuaternion(q1.copy(level).invert()).x) / DEGREES, ANKLE_GIVE) - sign * p[`footRoll${side}`]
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
