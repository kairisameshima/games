import * as T from 'three'

export type Side = 'L' | 'R'
export const SIDES: readonly Side[] = ['L', 'R']

/** -1 for the skater's left, which is -X because she faces -Z. */
export function sideSign(side: Side): number {
  return side === 'L' ? -1 : 1
}

/** Bisect a hip-relative thigh turn in place. Favour the forward arc even when
 * a raised knee passes vertical, so the support doesn't flip behind the hip. */
export function halfHipTurn(rotation: T.Quaternion): T.Quaternion {
  rotation.w += rotation.w + 0.25 * rotation.x < 0 ? -1 : 1
  return rotation.normalize()
}

type Joint = {
  bone: T.Bone
  parent: number
  rest: T.Vector3
  restTurn: T.Quaternion
  parentRestInverse: T.Quaternion
  /** Rotation away from rest in the skater's own axes. */
  turn: T.Quaternion
  position: T.Vector3
  posed: boolean
  /** Does not keep its distance to its parent. */
  loose: boolean
  /** The slot of the last joint below it. All of those between hang on it as well. */
  last: number
}

/** The hinge of two bones, and the direction of each. */
type Bow = { axis: T.Vector3; first: T.Vector3; second: T.Vector3 }

const RIGHT = new T.Vector3(1, 0, 0)
/** Numbers that a stored joint takes: its turn and its position. */
const POSED = 7

function basis(out: T.Matrix4, direction: T.Vector3, axis: T.Vector3): T.Matrix4 {
  const a = scratchA.copy(axis).addScaledVector(direction, -axis.dot(direction)).normalize()
  return out.makeBasis(direction, a, scratchB.crossVectors(direction, a))
}

const scratchA = new T.Vector3()
const scratchB = new T.Vector3()
const scratchC = new T.Vector3()
const scratchD = new T.Vector3()
const scratchQ = new T.Quaternion()
const from = new T.Matrix4()
const to = new T.Matrix4()

/**
 * Poses the skeleton with rotations measured from rest in the skater's axes: +X right, +Y up, -Z forward.
 * Joints left alone in a frame follow their parent.
 */
export class Rig {
  private readonly joints: Joint[] = []
  private readonly index = new Map<string, number>()
  private readonly bowed: Bow = { axis: new T.Vector3(), first: new T.Vector3(), second: new T.Vector3() }

  constructor(root: T.Object3D, bones: ReadonlyMap<string, T.Bone>) {
    root.updateMatrixWorld(true)
    const visit = (bone: T.Bone, parent: number): void => {
      const restTurn = bone.getWorldQuaternion(new T.Quaternion())
      const rest = bone.getWorldPosition(new T.Vector3())
      const slot = this.joints.length
      this.index.set(bone.name, slot)
      this.joints.push({
        bone, parent, rest, restTurn, turn: new T.Quaternion(), position: rest.clone(), posed: false, loose: false, last: slot,
        parentRestInverse: (parent < 0 ? bone.parent!.getWorldQuaternion(new T.Quaternion()) : this.joints[parent].restTurn.clone()).invert(),
      })
      for (const child of bone.children) if (child instanceof T.Bone) visit(child, slot)
      this.joints[slot].last = this.joints.length - 1
    }
    visit(bones.get('hips')!, -1)
  }

  has(name: string): boolean {
    return this.index.has(name)
  }

  /** Of all joints, parents before their children. */
  get names(): string[] {
    return [...this.index.keys()]
  }

  private at(name: string): Joint {
    const slot = this.index.get(name)
    if (slot === undefined) throw new Error(`Unknown joint ${name}`)
    return this.joints[slot]
  }

  rest(name: string): T.Vector3 {
    return this.at(name).rest
  }

  position(name: string): T.Vector3 {
    return this.settle(this.at(name)).position
  }

  turn(name: string): T.Quaternion {
    return this.settle(this.at(name)).turn
  }

  /** Starts a new pose from the hips. */
  begin(position: T.Vector3, turn: T.Quaternion): void {
    for (const joint of this.joints) joint.posed = false
    const hips = this.joints[0]
    hips.position.copy(position)
    hips.turn.copy(turn)
    hips.posed = true
  }

  private settle(joint: Joint): Joint {
    if (joint.posed) return joint
    const parent = this.settle(this.joints[joint.parent])
    joint.turn.copy(parent.turn)
    joint.position.copy(joint.rest).sub(parent.rest).applyQuaternion(parent.turn).add(parent.position)
    joint.posed = true
    return joint
  }

  /** Forgets how a joint and all below it were posed, so that they can be posed anew. */
  release(name: string): void {
    const slot = this.index.get(name)!
    for (let i = slot; i <= this.joints[slot].last; i++) this.joints[i].posed = false
  }

  /** Rotates a joint relative to its parent. */
  bend(name: string, rotation: T.Quaternion): void {
    const joint = this.settle(this.at(name))
    joint.turn.copy(this.settle(this.joints[joint.parent]).turn).multiply(rotation)
  }

  /** Rotates a joint in the skater's axes, ignoring what its parent does. */
  orient(name: string, rotation: T.Quaternion): void {
    this.settle(this.at(name)).turn.copy(rotation)
  }

  /** Puts a joint somewhere else than its parent would hold it. Whatever hangs between the two stretches. */
  put(name: string, position: T.Vector3): void {
    const joint = this.settle(this.at(name))
    joint.position.copy(position)
    joint.loose = true
  }

  /** Points the segment that starts at `name` along `direction`, with `axis` as its hinge. */
  aim(name: string, end: string, direction: T.Vector3, axis: T.Vector3): void {
    const joint = this.settle(this.at(name))
    const rest = scratchC.copy(this.at(end).rest).sub(joint.rest).normalize()
    basis(from, rest, RIGHT)
    basis(to, scratchD.copy(direction).normalize(), axis)
    joint.turn.setFromRotationMatrix(to.multiply(from.transpose()))
  }

  /** The plane and the directions of a two-bone reach, without moving anything. `pole` is where the middle joint should point. */
  bow(upper: string, lower: string, end: string, target: T.Vector3, pole: T.Vector3): Readonly<Bow> {
    const { axis, first, second } = this.bowed
    const start = this.position(upper)
    const upperLength = this.at(upper).rest.distanceTo(this.at(lower).rest), lowerLength = this.at(lower).rest.distanceTo(this.at(end).rest)
    const span = scratchC.subVectors(target, start)
    const distance = T.MathUtils.clamp(span.length(), Math.abs(upperLength - lowerLength) + 0.02, (upperLength + lowerLength) * 0.9985)
    span.normalize()
    axis.crossVectors(span, pole).normalize()
    const angle = Math.acos(T.MathUtils.clamp((upperLength ** 2 + distance ** 2 - lowerLength ** 2) / (2 * upperLength * distance), -1, 1))
    first.copy(span).applyAxisAngle(axis, angle)
    second.copy(span).multiplyScalar(distance).addScaledVector(first, -upperLength).normalize()
    return this.bowed
  }

  /** Two-bone reach. Stretches out straight towards a target that is too far away. */
  reach(upper: string, lower: string, end: string, target: T.Vector3, pole: T.Vector3): void {
    const { axis, first, second } = this.bow(upper, lower, end, target, pole)
    this.aim(upper, lower, first, axis)
    this.aim(lower, end, second, axis)
  }

  /** Copies the whole pose, to show it again later. */
  store(out: Float32Array = new Float32Array(this.joints.length * POSED)): Float32Array {
    for (const [i, joint] of this.joints.entries()) {
      const { turn, position } = this.settle(joint)
      turn.toArray(out, i * POSED)
      position.toArray(out, i * POSED + 4)
    }
    return out
  }

  /** Takes on a pose between two stored ones. */
  recall(before: Float32Array, after: Float32Array, between: number): void {
    for (const [i, joint] of this.joints.entries()) {
      joint.turn.fromArray(before, i * POSED).slerp(scratchQ.fromArray(after, i * POSED), between)
      joint.position.fromArray(before, i * POSED + 4).lerp(scratchA.fromArray(after, i * POSED + 4), between)
      joint.posed = true
    }
  }

  /** Writes the pose to the scene graph. */
  apply(): void {
    for (const joint of this.joints) {
      this.settle(joint)
      const relative = scratchQ
      if (joint.parent < 0) relative.copy(joint.turn)
      else relative.copy(this.joints[joint.parent].turn).invert().multiply(joint.turn)
      joint.bone.quaternion.copy(joint.parentRestInverse).multiply(relative).multiply(joint.restTurn)
      if (!joint.loose) continue
      const parent = this.joints[joint.parent]
      joint.bone.position.copy(joint.position).sub(parent.position).applyQuaternion(relative.copy(parent.turn).multiply(parent.restTurn).invert())
    }
    const hips = this.joints[0]
    // The armature object carries no rotation or scale, so skater space equals its local space.
    hips.bone.position.copy(hips.position)
  }
}
