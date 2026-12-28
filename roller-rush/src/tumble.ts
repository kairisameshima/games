import * as T from 'three'
import type { Rig } from './rig.ts'
import type { Crash } from './run.ts'

const SUBSTEP = 1 / 180
const GRAVITY = 12.5
const SOLVES = 10
const DRAG = 0.9992
const SETTLE_AFTER = 1.5
const IMPACT_SPEED = 2.6

const NODES = ['pelvis', 'chest', 'head', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'thighL', 'thighR', 'shinL', 'shinR', 'footL', 'footR'] as const
type Node = (typeof NODES)[number]
const JOINTS: Record<Node, string> = {
  pelvis: 'hips', chest: 'chest', head: 'head', armL: 'armL', armR: 'armR', foreL: 'foreL', foreR: 'foreR', handL: 'handL', handR: 'handR',
  thighL: 'thighL', thighR: 'thighR', shinL: 'shinL', shinR: 'shinR', footL: 'footL', footR: 'footR',
}
// Body thickness around each joint.
const RADII: Record<Node, number> = {
  pelvis: 0.13, chest: 0.15, head: 0.14, armL: 0.08, armR: 0.08, foreL: 0.06, foreR: 0.06, handL: 0.05, handR: 0.05,
  thighL: 0.1, thighR: 0.1, shinL: 0.075, shinR: 0.075, footL: 0.168, footR: 0.168,
}
const RODS: readonly (readonly [Node, Node])[] = [
  ['pelvis', 'chest'], ['chest', 'head'], ['armL', 'armR'], ['chest', 'armL'], ['chest', 'armR'], ['head', 'armL'], ['head', 'armR'],
  ['thighL', 'thighR'], ['pelvis', 'thighL'], ['pelvis', 'thighR'], ['chest', 'thighL'], ['chest', 'thighR'], ['armL', 'thighL'], ['armR', 'thighR'], ['armL', 'thighR'], ['armR', 'thighL'],
  ['armL', 'foreL'], ['foreL', 'handL'], ['armR', 'foreR'], ['foreR', 'handR'],
  ['thighL', 'shinL'], ['shinL', 'footL'], ['thighR', 'shinR'], ['shinR', 'footR'],
]
// Keeps limbs from folding through themselves: a rod that may stretch but not shorten below the given length.
const SPREADS: readonly (readonly [Node, Node, number])[] = [
  ['thighL', 'footL', 0.32], ['thighR', 'footR', 0.32], ['armL', 'handL', 0.14], ['armR', 'handR', 0.14], ['shinL', 'shinR', 0.15], ['footL', 'footR', 0.17],
  ['head', 'pelvis', 0.36], ['chest', 'shinL', 0.3], ['chest', 'shinR', 0.3], ['handL', 'head', 0.2], ['handR', 'head', 0.2], ['foreL', 'pelvis', 0.2], ['foreR', 'pelvis', 0.2],
]

export type Terrain = {
  /** Height of whatever holds her up at a point, or null over the gap. Skater-relative metres in world axes. */
  floor: (x: number, z: number) => number | null
  water: number
  /** Front face of the obstacle she ran into, if it stops her dead. */
  wall: { z: number; minX: number; maxX: number; top: number } | null
}

type Point = { now: T.Vector3; before: T.Vector3 }

/** Physical wipeout. Point masses joined by rods, seeded from the last animated pose. */
export class Tumble {
  private readonly points = {} as Record<Node, Point>
  private readonly lengths: number[]
  private readonly terrain: Terrain
  private accumulated = 0
  private age = 0
  private quiet = 0
  /** World-axes height at which she entered the water, set once. */
  splash: T.Vector3 | null = null
  impacts: { at: T.Vector3; speed: number }[] = []

  constructor(rig: Rig, facing: T.Quaternion, velocity: T.Vector3, reason: Crash, terrain: Terrain) {
    this.terrain = terrain
    for (const node of NODES) {
      const now = rig.position(JOINTS[node]).clone().applyQuaternion(facing)
      this.points[node] = { now, before: now.clone() }
    }
    this.lengths = RODS.map(([a, b]) => rig.rest(JOINTS[a]).distanceTo(rig.rest(JOINTS[b])))
    const middle = this.points.pelvis.now.y
    for (const node of NODES) {
      const { now, before } = this.points[node]
      const height = now.y - middle
      const kick = new T.Vector3((Math.random() - 0.5) * 1.4, Math.random() * 0.8, (Math.random() - 0.5) * 0.8)
      if (reason === 'barrier' || reason === 'stack') {
        // Feet stop at the barrier while the body carries on over it.
        kick.add(new T.Vector3(velocity.x * 0.6, 2.9 + height * 1.6, velocity.z * (0.52 + height * 0.62)))
      } else if (reason === 'gate') {
        // Caught at chest height, so the skates shoot out in front.
        kick.add(new T.Vector3(velocity.x * 0.5, 1.4 - height * 2.6, velocity.z * (height > 0.1 ? 0.04 : 0.46)))
      } else if (reason === 'wall') {
        // Slammed flat, then thrown back off it with the limbs trailing.
        kick.add(new T.Vector3((Math.random() - 0.5) * 2.4, 2.3, -velocity.z * 0.3 * (1 + height * 1.3)))
      } else {
        kick.add(velocity).multiplyScalar(0.82)
        kick.y += height * 1.2
      }
      if (node.startsWith('hand')) kick.add(new T.Vector3(node.endsWith('L') ? -2 : 2, 2.4, 0))
      before.addScaledVector(kick, -SUBSTEP)
    }
  }

  update(dt: number): void {
    this.impacts.length = 0
    this.accumulated = Math.min(this.accumulated + dt, 0.06)
    while (this.accumulated >= SUBSTEP) {
      this.accumulated -= SUBSTEP
      this.age += SUBSTEP
      this.quiet -= SUBSTEP
      this.advance()
    }
  }

  private advance(): void {
    const move = new T.Vector3()
    // She stops fighting it after a moment and comes to rest.
    const calm = this.age > SETTLE_AFTER ? 0.965 : DRAG
    for (const node of NODES) {
      const { now, before } = this.points[node]
      move.subVectors(now, before).multiplyScalar(this.splash && now.y < this.terrain.water ? 0.94 : calm)
      before.copy(now)
      now.add(move)
      // The helmet and the air in her jacket bring her back up.
      const wet = this.splash && now.y < this.terrain.water
      const lift = !wet ? -1 : node === 'chest' || node === 'head' ? 3.4 : node.startsWith('foot') || node.startsWith('shin') ? 0.1 : 0.7
      now.y += GRAVITY * SUBSTEP * SUBSTEP * lift
    }
    if (!this.splash && this.points.pelvis.now.y < this.terrain.water) this.splash = this.points.pelvis.now.clone()
    for (let solve = 0; solve < SOLVES; solve++) {
      for (const [i, [a, b]] of RODS.entries()) this.hold(a, b, this.lengths[i], false)
      for (const [a, b, least] of SPREADS) this.hold(a, b, least, true)
      if (solve % 3 === 0) for (const node of NODES) this.collide(node, solve === 0)
    }
  }

  private hold(a: Node, b: Node, length: number, onlyPush: boolean): void {
    const p = this.points[a].now, q = this.points[b].now
    const gap = p.distanceTo(q)
    if (gap < 1e-5 || (onlyPush && gap >= length)) return
    const pull = (gap - length) / gap * 0.5
    const dx = (q.x - p.x) * pull, dy = (q.y - p.y) * pull, dz = (q.z - p.z) * pull
    p.set(p.x + dx, p.y + dy, p.z + dz)
    q.set(q.x - dx, q.y - dy, q.z - dz)
  }

  private collide(node: Node, report: boolean): void {
    const { now, before } = this.points[node]
    const radius = RADII[node]
    const { wall, floor } = this.terrain
    if (wall && now.x > wall.minX && now.x < wall.maxX && now.y < wall.top && now.z - radius < wall.z && before.z > wall.z - 0.3) {
      now.z = wall.z + radius
      before.z = now.z + (now.z - before.z) * 0.25
    }
    const ground = floor(now.x, now.z)
    if (ground === null || now.y - radius >= ground || now.y < ground - 0.5) return
    const speed = (before.y - now.y) / SUBSTEP
    if (report && speed > IMPACT_SPEED && this.quiet <= 0) {
      this.quiet = 0.16
      this.impacts.push({ at: now.clone().setY(ground), speed })
    }
    now.y = ground + radius
    // Wheels keep rolling, everything else scrubs.
    const grip = node.startsWith('foot') ? 0.004 : 0.035
    before.x += (now.x - before.x) * grip
    before.z += (now.z - before.z) * grip
    before.y = now.y + Math.min(0, (before.y - now.y)) * -0.22
  }

  /** Copies the point masses back onto the skeleton. */
  pose(rig: Rig, facing: T.Quaternion): void {
    const inverse = facing.clone().invert()
    const at = (node: Node): T.Vector3 => this.points[node].now.clone().applyQuaternion(inverse)
    const frame = (across: T.Vector3, up: T.Vector3, restAcross: T.Vector3, restUp: T.Vector3): T.Quaternion => {
      const build = (a: T.Vector3, u: T.Vector3): T.Matrix4 => {
        const x = a.clone().normalize()
        const y = u.clone().addScaledVector(x, -u.dot(x)).normalize()
        return new T.Matrix4().makeBasis(x, y, new T.Vector3().crossVectors(x, y))
      }
      return new T.Quaternion().setFromRotationMatrix(build(across, up).multiply(build(restAcross, restUp).transpose()))
    }
    const between = (a: Node, b: Node): T.Vector3 => at(b).sub(at(a))
    const rested = (a: Node, b: Node): T.Vector3 => rig.rest(JOINTS[b]).clone().sub(rig.rest(JOINTS[a]))
    const pelvis = frame(between('thighL', 'thighR'), between('pelvis', 'chest'), rested('thighL', 'thighR'), rested('pelvis', 'chest'))
    const chest = frame(between('armL', 'armR'), between('chest', 'head'), rested('armL', 'armR'), rested('chest', 'head'))
    rig.begin(at('pelvis'), pelvis)
    rig.orient('spine', pelvis.clone().slerp(chest, 0.45))
    rig.orient('chest', chest)
    rig.bend('neck', new T.Quaternion())
    rig.bend('head', new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), 0.25))
    for (const side of ['L', 'R'] as const) {
      const limb = (upper: Node, lower: Node, end: Node, body: T.Quaternion, forward: number): T.Vector3 => {
        const first = between(upper, lower), second = between(lower, end)
        const natural = new T.Vector3(1, 0, 0).applyQuaternion(body)
        const bent = new T.Vector3().crossVectors(first, second).multiplyScalar(forward)
        // A straight limb has no hinge of its own, so borrow the body's.
        const axis = natural.lerp(bent.normalize(), Math.min(1, first.clone().normalize().cross(second.clone().normalize()).length() * 2.5)).normalize()
        rig.aim(JOINTS[upper], JOINTS[lower], first, axis)
        rig.aim(JOINTS[lower], JOINTS[end], second, axis)
        return axis
      }
      limb(`arm${side}`, `fore${side}`, `hand${side}`, chest, 1)
      limb(`thigh${side}`, `shin${side}`, `foot${side}`, pelvis, -1)
    }
  }
}
