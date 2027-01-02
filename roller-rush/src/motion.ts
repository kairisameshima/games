import * as T from 'three'
import { hugging, type Pose, type Room } from './moves.ts'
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
/** How far a thigh is raised towards her chest, from -1 hanging down to 1, when her arms begin to make room for it and when they have made it. Running, they swing close to her hips. */
const ROOM = { skate: [-0.88, -0.36], shoe: [0.35, 0.7] } as const
/** From a surface up to the wrist of a hand that lies flat on it, and from the wrist to the middle of the palm. */
const WRIST = 0.035
const PALM = 0.06
/** At full reach the cuff would get there before the palm. Keep a little bend in the elbow. */
const BRACE_REACH = 0.373
const BRACE_WRIST = { x: 0.327, z: 0.136, bare: 0.0225, glove: 0.03 }
const BRACE_ARC = { lift: 36, roll: 18, sweep: 32 }

// Splay the fingers forward, then tip the hand so the heel and pads touch together.
function palmFrame(sign: number): { normal: T.Vector3; along: T.Vector3 } {
  const along = new T.Vector3(sign, 0, 0).applyAxisAngle(Y, sign * 24 * DEGREES)
  const across = along.clone().cross(Y)
  along.applyAxisAngle(across, 4.2 * DEGREES)
  const normal = Y.clone().applyAxisAngle(across, 4.2 * DEGREES).applyAxisAngle(along, sign * 15 * DEGREES)
  return { normal, along }
}

const BRACE = { L: palmFrame(-1), R: palmFrame(1) }
/** Extra swivel about the hip-to-ankle line, only when folding against the ribs. */
const TUCK_GIVE = 12 * DEGREES
const RIB_CLEARANCE = 0.21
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
const span = new T.Vector3()
const arc = new T.Vector3()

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

type ArmParts = {
  upper: T.Quaternion; fore: T.Quaternion; hand: T.Quaternion; alignHand: T.Quaternion
  reach: { offset: T.Vector3; length: number; hip: number; thigh: number; knee: number }[]
}
type Deck = Pick<T.Object3D, 'position' | 'quaternion'>

function legParts() {
  return { knee: new T.Vector3(), sole: new T.Vector3(), foot: new T.Quaternion(), axle: new T.Quaternion(),
    start: new T.Vector3(), along: new T.Vector3(), inverseLengthSq: 0 }
}

/** Turns a set of channels into joint rotations, with skates or shoes kept exactly on the ground. */
export class Body {
  readonly rig: Rig
  /** She stands on her own soles, and so much lower than on wheels. */
  private readonly shod: boolean
  private readonly gloved: boolean
  private readonly lower: number
  private readonly hips: T.Vector3
  private readonly torso = new T.Quaternion()
  private readonly trunk = new T.Vector3()
  private readonly arms: Record<Side, ArmParts>
  private readonly shoulderAxis = new T.Vector3()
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
  braced = 0
  palmRise = 0
  room: Room = { hug: 0, fold: 0 }
  /** From the middle of the board to the middle of each foot. */
  spread = 0

  constructor(rig: Rig, shod = false, gloved = false) {
    this.rig = rig
    this.shod = shod
    this.gloved = gloved
    this.lower = shod ? DECK_HEIGHT : 0
    this.hips = rig.rest('hips').clone()
    this.ankleHeight = rig.rest('footL').y - (shod ? DECK_HEIGHT : WHEEL_RADIUS)
    this.legLength = 0.998 * (rig.rest('thighL').distanceTo(rig.rest('shinL')) + rig.rest('shinL').distanceTo(rig.rest('footL')))
    const parts = (side: Side): ArmParts => {
      const hand = new T.Vector3().subVectors(rig.rest(`middle${side}`), rig.rest(`hand${side}`))
      // Clearance at elbow, cuff and palm. Leave room for the fold above a raised
      // thigh, tapering at the knee so the fingers can still close on the deck.
      const reach = [
        { offset: new T.Vector3(), length: rig.rest(`fore${side}`).distanceTo(rig.rest(`arm${side}`)), hip: 0.312, thigh: 0.239, knee: 0.177 },
        { offset: new T.Vector3(), length: rig.rest(`hand${side}`).distanceTo(rig.rest(`fore${side}`)), hip: 0.347, thigh: 0.229, knee: 0.177 },
        { offset: new T.Vector3(), length: hand.length(), hip: 0.39, thigh: 0.164, knee: 0.11 },
      ]
      return { reach, upper: new T.Quaternion(), fore: new T.Quaternion(), hand: new T.Quaternion(), alignHand: new T.Quaternion().setFromUnitVectors(hand.normalize(), DOWN) }
    }
    this.arms = { L: parts('L'), R: parts('R') }
  }

  /** `lean` tips the whole body into a turn while the skates stay flat. Positive leans left. `free` lets go of the board, and `edge` turns it with her soles instead of keeping it level. */
  solve(p: Pose, lean: number, bounce: number, deck?: Deck, stepped = 0, free = 0, edge = 0): void {
    const { rig } = this
    const weight = Math.min(1, Math.abs(p.brace)), support = p.brace < 0 ? 'L' : 'R'
    // Pass above the knee on the way in and out. Once loaded, a turn must not pull the shoulder off the hand.
    const pass = 4 * weight * (1 - weight)
    this.braced = T.MathUtils.smoothstep(weight, 0.1, 0.9)
    lean *= 1 - this.braced
    const tilt = lean * DEGREES
    const height = this.hips.y + p.hipY + bounce - this.lower
    const hips = new T.Vector3(p.hipX * Math.cos(tilt) - height * Math.sin(tilt), p.hipX * Math.sin(tilt) + height * Math.cos(tilt), this.hips.z + p.hipZ)
    const pitch = p.hipPitch - BRACE_ARC.lift * pass, roll = p.hipRoll + BRACE_ARC.roll * sideSign(support) * pass
    const pelvis = new T.Quaternion().setFromAxisAngle(Z, tilt).multiply(turn(q2, pitch, p.hipYaw, roll))
    rig.begin(hips, pelvis)
    rig.bend('spine', turn(q2, p.spinePitch * 0.42, p.spineYaw * 0.4, p.spineRoll * 0.45))
    rig.bend('chest', turn(q2, p.spinePitch * 0.58, p.spineYaw * 0.6, p.spineRoll * 0.55))
    rig.bend('neck', turn(q2, p.headPitch * 0.42, p.headYaw * 0.4, p.headRoll * 0.4))
    rig.bend('head', turn(q2, p.headPitch * 0.58, p.headYaw * 0.6, p.headRoll * 0.6 - lean * 0.35))
    this.torso.copy(rig.turn('chest'))
    this.trunk.subVectors(rig.position('neck'), hips).normalize()
    for (const side of SIDES) this.leg(p, side, pelvis)
    if (deck) this.plant(deck, stepped, free, edge)
    const up = arc.copy(Y).applyQuaternion(pelvis)
    let rise = -1
    for (const side of SIDES) {
      const leg = this.legs[side], { knee, foot, axle } = leg, sign = sideSign(side)
      rig.reach(`thigh${side}`, `shin${side}`, `foot${side}`, this.ankles[side], knee)
      const straight = q1.setFromAxisAngle(Y, sign * TOE_OUT_AT_REST)
      rig.orient(`foot${side}`, foot.multiply(straight))
      const spin = axle.multiply(straight).multiply(q1.setFromAxisAngle(v1.set(1, 0, 0).applyAxisAngle(Y, -sign * TOE_OUT_AT_REST), -this.wheelSpin))
      rig.orient(`wheelF${side}`, spin)
      rig.orient(`wheelB${side}`, spin)
      leg.start.copy(rig.position(`thigh${side}`))
      leg.along.subVectors(rig.position(`shin${side}`), leg.start)
      leg.inverseLengthSq = 1 / leg.along.lengthSq()
      rise = Math.max(rise, v1.copy(DOWN).applyQuaternion(rig.turn(`thigh${side}`)).dot(up))
    }
    // Cross-body grabs need both planted legs, even when the left arm reaches first.
    const [from, until] = ROOM[this.shod ? 'shoe' : 'skate'], room = T.MathUtils.smoothstep(rise, from, until)
    const arms = p.hug || p.fold ? hugging(p, this.room) : p
    for (const side of SIDES) this.arm(arms, side, room, side === support ? pass : 0)
    if (this.braced > 0) {
      const { normal, along } = BRACE[support]
      const { x, z, bare, glove } = BRACE_WRIST
      const wrist = v2.set(sideSign(support) * x, (this.gloved ? glove : bare) + this.palmRise, z)
      const distance = rig.position(`arm${support}`).distanceTo(wrist)
      wrist.y += Math.max(0, distance - BRACE_REACH) * 1.07
      this.placeHand(p, support, wrist, normal, along, this.braced, true)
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
    const { foot, axle, knee } = this.legs[side], facing = Math.atan2(pelvis.y, pelvis.w) * 2
    // A free skate sweeps out before it rises. Interpolating the two end
    // positions directly folds the knee through the ribs halfway into a split.
    const hoist = p[`hoist${side}`]
    const kick = hoist < 0 ? -4 * hoist * (1 + hoist) : 0
    const width = p[`footX${side}`]
    const x = width + kick * T.MathUtils.clamp(width, 0, 0.28)
    const y = p[`footY${side}`] * (1 - 0.4 * kick)
    const z = p[`footZ${side}`] - 0.4 * kick
    const outward = (p[`knee${side}`] + 56 * kick + p[`footYaw${side}`] * 0.5) * DEGREES
    knee.set(sign * Math.sin(outward), 0, -1)
    knee.applyQuaternion(q2.setFromAxisAngle(Y, facing)).normalize()
    // Close to a straight-forward leg the pole and the leg line up, so lift the pole. Only on her knees they point down.
    knee.y += 0.35 - p[`kneel${side}`]
    const target = this.ankles[side], hip = rig.position(`thigh${side}`)
    // A straight blend to a skate behind the head goes through the hip and
    // reverses the knee. Swing low and out first, then follow the lifted boot.
    const sweep = T.MathUtils.smoothstep(hoist, 0, 0.38) * (1 - T.MathUtils.smoothstep(hoist, 0.48, 1))
    const drop = T.MathUtils.smoothstep(hoist, 0, 0.19) * (1 - T.MathUtils.smoothstep(hoist, 0.33, 0.77))
    const backX = Math.sin(facing) * 0.52 + Math.cos(facing) * sign * 0.14, backZ = Math.cos(facing) * 0.52 - Math.sin(facing) * sign * 0.14
    const behind = T.MathUtils.smoothstep(y + ankleHeight - hip.y, -0.3, 0.05) * T.MathUtils.smoothstep(z - hip.z, 0.2, 0.5)
    const raised = Math.max(behind, T.MathUtils.smoothstep(hoist, 0.18, 0.48))
    if (raised > 0) knee.lerp(v1.set(0, 0, -1).applyQuaternion(level), raised)
    if (shod || hoist > 0) {
      const leg = v4.set(sign * x, y + ankleHeight, z)
      if (sweep) leg.set(leg.x + sweep * (hip.x + backX - leg.x), leg.y + drop * (Math.max(ankleHeight + 0.05, hip.y - 0.36) - leg.y), leg.z + sweep * (hip.z + backZ - leg.z))
      leg.sub(hip).normalize()
      // The pole nearly lines up with a leg that is folded behind her, and what is left of it would throw the knee far out to the side. Nor can a skate that goes up behind her lead its knee: it lines up with the leg on its way.
      const lined = shod ? T.MathUtils.smoothstep(-leg.dot(knee.normalize()), 0.5, 0.8) : T.MathUtils.smoothstep(hoist, 0, 0.3)
      if (lined > 0) knee.normalize().lerp(ahead(leg, facing, sign * outward), lined)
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
      target.set(sign * x, y - lowest, z + 0.044 + drift * stays)
      // The wheels stay on their line, and the ankle leans in over them.
      target.sub(v1.set(ankleHeight * Math.sin(roll * DEGREES), 0, 0).applyQuaternion(heading))
      if (sweep) {
        target.y += drop * (Math.max(ankleHeight + 0.05, hip.y - 0.36) - target.y)
        target.z += sweep * (hip.z + backZ - target.z)
        target.x += sweep * (hip.x + backX - target.x)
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
      const { first, second } = rig.bow(`thigh${side}`, `shin${side}`, `foot${side}`, target, knee)
      roll = stiff(Math.asin(v1.copy(second).applyQuaternion(q1.copy(level).invert()).x) / DEGREES, give) - sign * p[`footRoll${side}`]
      // The last trial already tells us where the knee will go. Let the ankle
      // yield to the shin after settling the boot, not by rolling the sole.
      if (round === SETTLE_ROUNDS - 2) this.clearRibs(hip, target, first, knee)
    }
  }

  private clearRibs(hip: T.Vector3, ankle: T.Vector3, thigh: T.Vector3, pole: T.Vector3): void {
    // Check halfway down the thigh: a knee can clear the far side of the ribs
    // while the leg still passes through them.
    const offset = v1.subVectors(hip, this.rig.position('hips')).addScaledVector(thigh, 0.21)
    const height = offset.dot(this.trunk)
    if (height <= 0) return
    offset.addScaledVector(this.trunk, -height)
    const gap = offset.lengthSq()
    if (gap >= RIB_CLEARANCE ** 2) return
    span.subVectors(ankle, hip).normalize()
    // The tangent tells which way opens the gap. Fade near a straight leg
    // rather than switching sides when the tangent passes through zero.
    const away = T.MathUtils.clamp(arc.crossVectors(span, thigh).dot(offset) / 0.035, -1, 1)
    const give = Math.min(TUCK_GIVE, 6 * (RIB_CLEARANCE - Math.sqrt(gap)))
    pole.applyAxisAngle(span, away * give * T.MathUtils.smoothstep(height, 0, 0.08))
  }

  /** Keep the authored contact points, but align each sneaker to their common plane before solving the knees. */
  private plant(deck: Deck, stepped: number, free: number, edge: number): void {
    const { legs, ankles, ankleHeight, normal } = this, height = ankleHeight + WHEEL_RADIUS - DECK_HEIGHT
    for (const side of SIDES) {
      const { sole, foot } = legs[side]
      sole.set(0, -ankleHeight, FOOT_CENTRE).applyQuaternion(foot).add(ankles[side])
      sole.y -= WHEEL_RADIUS + Math.abs(v1.copy(Z).applyQuaternion(foot).y) * (AXLE_BACK - AXLE_FRONT) / 2
    }
    this.spread = legs.L.sole.distanceTo(legs.R.sole) / 2
    plantedPose(legs.L.sole, legs.R.sole, stepped, deck.position, deck.quaternion)
    if (edge > 0) {
      // Across the middle between both soles, along the line from one to the other.
      const front = this.under('L', height, v3), back = this.under('R', height, v4), along = span.subVectors(back, front).normalize()
      normal.copy(Y).applyQuaternion(legs.L.foot).add(v1.copy(Y).applyQuaternion(legs.R.foot))
      normal.addScaledVector(along, -normal.dot(along)).normalize()
      deck.position.lerp(front.add(back).multiplyScalar(0.5).addScaledVector(normal, -CUP), edge)
      deck.quaternion.slerp(q1.setFromRotationMatrix(matrix.makeBasis(arc.crossVectors(normal, along), normal, along)), edge)
    }
    normal.copy(Y).applyQuaternion(deck.quaternion)
    for (const side of SIDES) {
      const { sole, foot } = legs[side], target = ankles[side]
      const onGrip = (1 - free) * (side === 'L' ? 1 : 1 - stepped)
      const flat = q1.setFromUnitVectors(v1.copy(Y).applyQuaternion(foot), normal).multiply(foot)
      sole.y += DECK_HEIGHT
      sole.addScaledVector(normal, CUP)
      if (edge > 0) {
        const on = this.under(side, height, v3)
        sole.lerp(on.addScaledVector(normal, CUP - v4.subVectors(on, deck.position).dot(normal)), edge)
      }
      foot.slerp(flat, onGrip)
      sole.sub(v1.set(0, -height, FOOT_CENTRE).applyQuaternion(flat))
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

  /** Below the middle of a sneaker on the board. */
  private under(side: Side, height: number, out: T.Vector3): T.Vector3 {
    return out.set(0, -height, FOOT_CENTRE).applyQuaternion(this.legs[side].foot).add(this.ankles[side])
  }

  /** Swing the whole reach out from the shoulder, retaining the elbow bend and
   * wrist angle. A fixed outward arc avoids switching sides between two knees. */
  private sweep(shoulder: T.Vector3, { upper, fore, reach }: ArmParts, room: number): void {
    const hips = this.rig.position('hips'), axis = this.shoulderAxis.subVectors(shoulder, hips)
    const [elbow, wrist, palm] = reach
    elbow.offset.copy(DOWN).multiplyScalar(elbow.length).applyQuaternion(upper)
    wrist.offset.copy(DOWN).multiplyScalar(wrist.length).applyQuaternion(fore).add(elbow.offset)
    palm.offset.copy(DOWN).multiplyScalar(palm.length).applyQuaternion(fore).add(wrist.offset)
    let swept = 0
    for (let pass = 0; pass < 2; pass++) {
      const before = swept
      for (const { offset, hip, thigh, knee } of reach) {
        const point = v1.addVectors(shoulder, offset)
        let gap = hip - point.distanceTo(hips)
        for (const side of SIDES) {
          const { start, along, inverseLengthSq } = this.legs[side]
          span.subVectors(point, start)
          const t = T.MathUtils.clamp(span.dot(along) * inverseLengthSq, 0, 1)
          const radius = T.MathUtils.lerp(thigh, knee, T.MathUtils.smoothstep(t, 0.7, 1))
          gap = Math.max(gap, radius - span.addScaledVector(along, -t).length())
        }
        if (gap <= 0) continue
        const angle = room * Math.min(0.26, 0.63 - swept, gap / offset.length())
        q1.setFromAxisAngle(arc.crossVectors(offset, axis).normalize(), angle)
        upper.premultiply(q1)
        fore.premultiply(q1)
        for (const point of reach) point.offset.applyQuaternion(q1)
        swept += angle
        if (swept >= 0.63) return
      }
      if (swept === before) break
    }
  }

  private arm(p: Pose, side: Side, room: number, pass: number): void {
    const { rig } = this
    const sign = sideSign(side)
    const parts = this.arms[side]
    const out = p[`out${side}`] + BRACE_ARC.sweep * pass
    // The shoulder girdle travels with the arm, otherwise raised arms look dislocated.
    const lift = Math.max(0, out - 30) * 0.2 + Math.max(0, p[`swing${side}`] - 60) * 0.14 + p[`shrug${side}`]
    const forward = p[`swing${side}`] * 0.13
    rig.bend(`clav${side}`, turn(q2, 0, -sign * -forward, sign * lift))
    if (this.braced === 1 && p.brace * sign > 0) return
    parts.upper.copy(this.torso)
      .multiply(q1.setFromAxisAngle(X, p[`swing${side}`] * DEGREES))
      .multiply(q1.setFromAxisAngle(Z, sign * out * DEGREES))
      .multiply(q1.setFromAxisAngle(Y, sign * p[`twist${side}`] * DEGREES))
    parts.fore.copy(parts.upper).multiply(q1.setFromAxisAngle(X, p[`elbow${side}`] * DEGREES))
    if (room) this.sweep(rig.position(`arm${side}`), parts, room)
    this.point(`arm${side}`, `fore${side}`, parts.upper)
    this.point(`fore${side}`, `hand${side}`, parts.fore)
    parts.hand.copy(parts.fore)
      .multiply(q1.setFromAxisAngle(Y, sign * p[`palm${side}`] * DEGREES))
      .multiply(q1.setFromAxisAngle(X, p[`wrist${side}`] * DEGREES))
    const half = q2.copy(rig.turn(`fore${side}`))
    rig.orient(`foreTwist${side}`, half.multiply(q1.setFromAxisAngle(v1.subVectors(rig.rest(`fore${side}`), rig.rest(`hand${side}`)).normalize(), sign * p[`palm${side}`] * 0.5 * DEGREES)))
    rig.orient(`hand${side}`, parts.hand.multiply(parts.alignHand))
    this.fingers(side, p[`fist${side}`])
  }

  /**
   * Puts a hand flat onto something after the rest of her is posed. All in her own space: `at` is the place below her palm, `normal` points away from the surface, and
   * `along` is where her fingers point. `share` is how much of that she does already. In `passing` her arm swings past the place from ahead to behind: then the elbow stays out to
   * the side, as one that bends the way the arm points would flip over on the way. One that `grips` closes its fingers around the edge behind the place.
   */
  press(p: Pose, side: Side, at: T.Vector3, normal: T.Vector3, along: T.Vector3, share: number, passing = false, grips = false): void {
    if (share <= 0) return
    const wrist = v2.copy(this.rig.position(`hand${side}`)).lerp(v1.copy(at).addScaledVector(normal, WRIST).addScaledVector(along, -PALM), share)
    this.placeHand(p, side, wrist, normal, along, share, false, passing, grips)
  }

  private placeHand(p: Pose, side: Side, target: T.Vector3, normal: T.Vector3, along: T.Vector3, share: number, brace: boolean, passing = false, grips = false): void {
    const { rig } = this, sign = sideSign(side), [arm, fore, hand] = [`arm${side}`, `fore${side}`, `hand${side}`]
    const { upper, fore: lower } = this.arms[side]
    // Interpolating the wrist across the knee flips the elbow through straight. Blend the two arm rotations instead.
    const moving = (brace || passing) && share < 1
    if (moving) {
      upper.copy(rig.turn(arm))
      lower.copy(rig.turn(fore))
    }
    const pole = brace ? v3.set(sign * 0.1, 0, 1) : passing ? v3.set(sign, 0, 0.2) : v3.subVectors(rig.position(fore), rig.position(arm)).add(v1.set(sign * 0.05, 0, 0.05))
    held.copy(rig.turn(hand))
    rig.release(arm)
    const { axis, first, second } = rig.bow(arm, fore, hand, target, pole)
    // An elbow bends the other way than a knee.
    const hinge = v3.copy(axis).negate(), reach = v1.copy(second)
    rig.aim(arm, fore, v2.copy(first), hinge)
    if (moving) rig.turn(arm).slerp(upper, 1 - share)
    rig.aim(fore, hand, reach, hinge)
    if (moving) rig.turn(fore).slerp(lower, 1 - share)
    v1.copy(along).addScaledVector(normal, -normal.dot(along)).normalize().negate()
    v2.copy(normal).multiplyScalar(sign)
    rig.orient(hand, held.slerp(q1.setFromRotationMatrix(matrix.makeBasis(v2, v1, v3.crossVectors(v2, v1))).multiply(this.arms[side].alignHand), share))
    // Half of what the hand turns about the length of the forearm shows in the middle of it.
    const turned = q1.copy(rig.turn(fore)).invert().multiply(held), length = v1.subVectors(rig.rest(fore), rig.rest(hand)).normalize()
    const twist = 2 * Math.atan2(turned.x * length.x + turned.y * length.y + turned.z * length.z, turned.w)
    rig.orient(`foreTwist${side}`, held.copy(rig.turn(fore)).multiply(q2.setFromAxisAngle(length, Math.atan2(Math.sin(twist), Math.cos(twist)) / 2)))
    this.fingers(side, p[`fist${side}`] * (grips ? 1 : 1 - share), brace && !this.gloved ? share : 0)
  }

  private point(upper: string, lower: string, frame: T.Quaternion): void {
    this.rig.aim(upper, lower, v1.copy(DOWN).applyQuaternion(frame), arc.copy(X).applyQuaternion(frame))
  }

  private fingers(side: Side, curl: number, flat = 0): void {
    const sign = sideSign(side)
    for (const [i, finger] of FINGERS.entries()) {
      // Little finger leads the curl, which reads as a relaxed hand rather than a mitten.
      const amount = curl * (0.8 + i * 0.12) + 5 * (1 - flat)
      this.rig.bend(`${finger}${side}`, q2.setFromAxisAngle(Z, -sign * amount * DEGREES))
      this.rig.bend(`${finger}Tip${side}`, q2.setFromAxisAngle(Z, -sign * amount * 1.15 * DEGREES))
    }
    this.rig.bend(`thumb${side}`, turn(q2, 0, sign * curl * 0.25, -sign * curl * 0.3))
    this.rig.bend(`thumbTip${side}`, q2.setFromAxisAngle(Z, -sign * curl * 0.5 * DEGREES))
  }
}
