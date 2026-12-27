import * as T from 'three'
import type { Pose } from './moves.ts'
import { Rig, SIDES, sideSign, type Side } from './rig.ts'

const X = new T.Vector3(1, 0, 0)
const Y = new T.Vector3(0, 1, 0)
const Z = new T.Vector3(0, 0, 1)
const DOWN = new T.Vector3(0, -1, 0)
const DEGREES = Math.PI / 180
const FINGERS = ['index', 'middle', 'ring', 'pinky'] as const
// Skate geometry around the ankle: axle offsets in the boot's own frame, and the wheel radius.
const AXLE_FRONT = -0.116
const AXLE_BACK = 0.028
const AXLE_HALF_WIDTH = 0.052
const WHEEL_RADIUS = 0.031
const TOE_OUT_AT_REST = Math.atan2(0.029, 0.108)

const q1 = new T.Quaternion()
const q2 = new T.Quaternion()
const v1 = new T.Vector3()

/** Yaw is positive to the left, pitch positive forward, roll positive to the left. */
function turn(out: T.Quaternion, pitch: number, yaw: number, roll: number): T.Quaternion {
  return out.setFromAxisAngle(Y, yaw * DEGREES).multiply(q1.setFromAxisAngle(X, -pitch * DEGREES)).multiply(q1.setFromAxisAngle(Z, roll * DEGREES))
}

type ArmParts = { upper: T.Quaternion; fore: T.Quaternion; hand: T.Quaternion; alignHand: T.Quaternion }

/** Turns a set of channels into joint rotations, with skates kept exactly on the ground. */
export class Body {
  readonly rig: Rig
  private readonly hips: T.Vector3
  private readonly torso = new T.Quaternion()
  private readonly arms: Record<Side, ArmParts>
  private readonly ankleHeight: number
  /** Clearance of the lower skate, used for dust and shadows. */
  readonly clearance: Record<Side, number> = { L: 0, R: 0 }
  readonly ankles: Record<Side, T.Vector3> = { L: new T.Vector3(), R: new T.Vector3() }
  wheelSpin = 0

  constructor(rig: Rig) {
    this.rig = rig
    this.hips = rig.rest('hips').clone()
    this.ankleHeight = rig.rest('footL').y - WHEEL_RADIUS
    const parts = (side: Side): ArmParts => {
      const hand = new T.Vector3().subVectors(rig.rest(`middle${side}`), rig.rest(`hand${side}`)).normalize()
      return { upper: new T.Quaternion(), fore: new T.Quaternion(), hand: new T.Quaternion(), alignHand: new T.Quaternion().setFromUnitVectors(hand, DOWN) }
    }
    this.arms = { L: parts('L'), R: parts('R') }
  }

  /** `lean` tips the whole body into a turn while the skates stay flat. Positive leans left. */
  solve(p: Pose, lean: number, bounce: number): void {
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
    for (const side of SIDES) {
      this.leg(p, side, pelvis)
      this.arm(p, side)
    }
  }

  private leg(p: Pose, side: Side, pelvis: T.Quaternion): void {
    const { rig } = this
    const sign = sideSign(side)
    const yaw = -sign * p[`footYaw${side}`]
    const foot = turn(new T.Quaternion(), p[`footPitch${side}`], yaw, -sign * p[`footRoll${side}`])
    // Keep the lowest wheel at the requested clearance whatever the boot is doing.
    let lowest = Infinity
    let anchor = 0
    for (const z of [AXLE_FRONT, AXLE_BACK]) {
      for (const x of [-AXLE_HALF_WIDTH, AXLE_HALF_WIDTH]) {
        const y = v1.set(x, -this.ankleHeight, z).applyQuaternion(foot).y - WHEEL_RADIUS
        if (y < lowest) {
          lowest = y
          anchor = z
        }
      }
    }
    // Pitch about the wheel that carries the weight, not about the ankle.
    const drift = p[`footPitch${side}`] === 0 ? 0 : anchor - v1.set(0, -this.ankleHeight, anchor).applyQuaternion(foot).z
    const target = this.ankles[side].set(sign * p[`footX${side}`], p[`footY${side}`] - lowest, p[`footZ${side}`] + 0.044 + drift * 0.75)
    this.clearance[side] = p[`footY${side}`]
    const knee = new T.Vector3(sign * Math.sin((p[`knee${side}`] + p[`footYaw${side}`] * 0.5) * DEGREES), 0, -1)
    knee.applyQuaternion(q2.setFromAxisAngle(Y, Math.atan2(pelvis.y, pelvis.w) * 2)).normalize()
    // Close to a straight-forward leg the pole and the leg line up, so lift the pole.
    knee.y += 0.35
    rig.reach(`thigh${side}`, `shin${side}`, `foot${side}`, target, knee)
    const flat = q1.setFromAxisAngle(Y, sign * TOE_OUT_AT_REST)
    rig.orient(`foot${side}`, foot.multiply(flat))
    const spin = new T.Quaternion().copy(foot).multiply(q1.setFromAxisAngle(v1.set(1, 0, 0).applyAxisAngle(Y, -sign * TOE_OUT_AT_REST), -this.wheelSpin))
    rig.orient(`wheelF${side}`, spin)
    rig.orient(`wheelB${side}`, spin)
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
