import * as T from 'three'
import { FOOT_SPREAD, type BoardSpin, type Carried } from './moves.ts'

/** Grip height above the road with all four wheels down. */
export const DECK_HEIGHT = 0.103
/** Seconds in which the board turns below her: as long as the rest of the jump allows, less the time to land on it. */
const FLIP_TIME = { least: 0.12, most: 0.42, spare: 0.05 }
/** How far it drops away from her feet meanwhile. It is as wide as this on its edge, so it clears them. */
const FLIP_GAP = 0.19
/** How much further it stays behind when she draws her knees up over it in the second half of the turn. */
const FLIP_ROOM = 0.07
const DEG = Math.PI / 180
/** Degrees the trucks turn under a hard lean. */
const TRUCK_TURN = 20
export const DECK_WIDTH = 0.205
export const DECK_LENGTH = 0.8
export const THICKNESS = 0.012
export const TRUCK_SPAN = 0.56
export const WHEEL_OFFSET = 0.082

/** Where the two rear wheels touch the road, seen from the middle of the grip. */
export const REAR_WHEELS: readonly T.Vector3[] = [-1, 1].map(side => new T.Vector3(side * WHEEL_OFFSET, -DECK_HEIGHT, TRUCK_SPAN / 2))

const UP = new T.Vector3(0, 1, 0)
const ALONG = new T.Vector3(0, 0, 1)
const ACROSS = new T.Vector3(1, 0, 0)

export type RideModel = {
  group: T.Group
  /** Front and back, for the lean-driven pivot. */
  trucks: readonly T.Group[]
  /** All four, for rolling. */
  wheels: readonly T.Mesh[]
  dispose(): void
}

const basisX = new T.Vector3()
const basisY = new T.Vector3()
const basisZ = new T.Vector3()
const matrix = new T.Matrix4()
const turned = new T.Quaternion()
const tilt = new T.Euler()

/**
 * Where the board is, from the points below the middles of her feet, in her own space. It lies in line with both feet and rises with them.
 * With `stepped` at 1 her back foot is on the road, and the board goes on ahead below the front foot alone.
 */
export function plantedPose(front: T.Vector3, back: T.Vector3, stepped: number, position: T.Vector3, quaternion: T.Quaternion): void {
  const rear = basisY.copy(front)
  rear.z += 2 * FOOT_SPREAD
  rear.lerpVectors(back, rear, stepped)
  const along = basisZ.subVectors(rear, front).normalize()
  basisX.crossVectors(UP, along).normalize()
  position.addVectors(front, rear).multiplyScalar(0.5).addScaledVector(UP, DECK_HEIGHT)
  quaternion.setFromRotationMatrix(matrix.makeBasis(basisX, basisY.crossVectors(along, basisX), along))
}

/** Turns the trucks into a lean and rolls the wheels. */
export function steer(model: RideModel, lean: number, wheelSpin: number): void {
  const turn = T.MathUtils.clamp(lean, -1, 1) * TRUCK_TURN * DEG
  model.trucks[0].rotation.y = turn
  model.trucks[1].rotation.y = -turn
  for (const wheel of model.wheels) wheel.rotation.x = -wheelSpin
}

/** Seconds that a flip takes when she lands in `left` seconds. */
export function flipTime(left: number): number {
  return T.MathUtils.clamp(left - FLIP_TIME.spare, FLIP_TIME.least, FLIP_TIME.most)
}

/** Middle of her back foot, which an impossible wraps the board around, as it is in a stance, and how far the board passes in front of her shin when it is above that foot. It moves there early, because its far end reaches her knee before. */
const WRAPPED = new T.Vector3(0, 0.06, FOOT_SPREAD)
const PAST_SHIN = 0.26
/** How much further the grip stays from that foot meanwhile, whose toes point down into it. */
const TOE_ROOM = 0.035
/** How far those toes point down, and with them the line that the board turns around. Its far end leans away from her knee that way. */
const TOES_DOWN = 28 * DEG

/** Moves a board that lies below her feet to where it is at the share `t` of a flip. At the end it lies there again, both of its ends being alike. `spread` is how far each foot is from its middle right now. */
export function flipOver({ roll, yaw, wrap, take }: Omit<BoardSpin, 'act'>, t: number, position: T.Vector3, quaternion: T.Quaternion, spread = FOOT_SPREAD): void {
  if (wrap) {
    const { smoothstep, lerp } = T.MathUtils
    // Her front foot steps aside, so only the back one still says where the board is. The nose comes up once the other has left it.
    const alone = smoothstep(t, 0, 0.14) * (1 - smoothstep(t, 0.78, 1)), around = 2 * Math.PI * wrap * smoothstep(t, 0.1, 1)
    position.add(basisY.copy(WRAPPED).setZ(spread).applyQuaternion(quaternion))
    quaternion.slerp(turned.identity(), alone).multiply(turned.setFromAxisAngle(ALONG, -TOES_DOWN * alone))
    position.addScaledVector(basisX.copy(ACROSS).applyQuaternion(quaternion), PAST_SHIN * Math.sin(around / 2) ** 0.6)
    quaternion.multiply(turned.setFromAxisAngle(ACROSS, around))
    position.sub(basisY.set(0, WRAPPED.y + TOE_ROOM * alone, lerp(spread, FOOT_SPREAD, alone)).applyQuaternion(quaternion))
    return
  }
  // Off her feet it flies on its own, whatever her legs do meanwhile.
  if (take) take.carry(t, position, quaternion)
  else position.addScaledVector(basisY.copy(UP).applyQuaternion(quaternion), -FLIP_GAP * Math.sin(Math.PI * t) ** 0.6 - FLIP_ROOM * T.MathUtils.smoothstep(t, 0.5, 0.78) * (1 - T.MathUtils.smoothstep(t, 0.78, 1)))
  const angle = 2 * Math.PI * (take ? take.turned(t) : T.MathUtils.smoothstep(t, 0, 1))
  quaternion.multiply(turned.setFromAxisAngle(UP, yaw * angle)).multiply(turned.setFromAxisAngle(ALONG, roll * angle))
}

/** How far her feet are off the board at the share `t` of a flip, from 0 to 1. */
export function offFeet({ take }: Pick<BoardSpin, 'take'>, t: number): number {
  return take ? take.loose(t) : T.MathUtils.smoothstep(Math.min(t, 1 - t), 0, 0.2)
}

/** Turns a board that lies below her feet upside down, `over` of the way (0..1). She stands on its belly then, and `lift` is how far her feet are above it meanwhile. */
export function upend(over: number, lift: number, position: T.Vector3, quaternion: T.Quaternion): void {
  position.addScaledVector(basisY.copy(UP).applyQuaternion(quaternion), -THICKNESS * over - lift)
  quaternion.multiply(turned.setFromAxisAngle(ALONG, Math.PI * over))
}

/** Moves a board from below her feet to where her hand or the road holds it, `share` of the way. */
export function carry({ at, pitch, yaw, roll }: Carried, holder: T.Vector3, share: number, position: T.Vector3, quaternion: T.Quaternion): void {
  turned.setFromEuler(tilt.set(pitch * DEG, yaw * DEG, roll * DEG, 'YXZ'))
  position.lerp(basisX.copy(holder).sub(basisY.set(...at).applyQuaternion(turned)), share)
  quaternion.slerp(turned, share)
}

const GRAVITY = 9.8
const SPIN_DRAG = 0.985
const REST_SPEED = 0.25

/**
 * Simple ballistics for a board that comes off her feet in a crash: it flies, spins, falls and settles roughly at
 * `restHeight`, an estimate of the ground nearby taken once, at the moment she crashed. Good enough for a
 * board that nobody is steering any more.
 */
export class Flyaway {
  readonly group = new T.Group()
  private readonly velocity: T.Vector3
  private readonly spin: T.Vector3
  private readonly restHeight: number
  private settled = false

  constructor(model: RideModel, position: T.Vector3, quaternion: T.Quaternion, velocity: T.Vector3, restHeight: number) {
    model.group.position.set(0, 0, 0)
    model.group.quaternion.identity()
    this.group.add(model.group)
    this.group.position.copy(position)
    this.group.quaternion.copy(quaternion)
    this.velocity = velocity.clone()
    this.restHeight = restHeight
    this.spin = new T.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 9)
  }

  update(dt: number): void {
    if (this.settled) return
    this.velocity.y -= GRAVITY * dt
    this.group.position.addScaledVector(this.velocity, dt)
    const turn = new T.Quaternion().setFromAxisAngle(UP, this.spin.y * dt)
      .multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), this.spin.x * dt))
      .multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), this.spin.z * dt))
    this.group.quaternion.premultiply(turn)
    this.spin.multiplyScalar(SPIN_DRAG)
    if (this.group.position.y > this.restHeight) return
    this.group.position.y = this.restHeight
    if (this.velocity.length() < REST_SPEED && Math.abs(this.velocity.y) < REST_SPEED) {
      this.settled = true
      this.velocity.set(0, 0, 0)
      this.spin.set(0, 0, 0)
      // Comes to rest roughly flat, trucks down.
      const up = new T.Vector3(0, 1, 0).applyQuaternion(this.group.quaternion)
      this.group.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(up.y < 0 ? up.clone().negate() : up, UP))
      return
    }
    this.velocity.y *= -0.35
    this.velocity.x *= 0.7
    this.velocity.z *= 0.7
    this.spin.multiplyScalar(0.6)
  }
}
