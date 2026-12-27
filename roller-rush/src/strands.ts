import * as T from 'three'
import type { Rig } from './rig.ts'

const SUBSTEP = 1 / 120
const GRAVITY = 9.8
const DRAG = 1.35
const DAMPING = 0.986
const SOLVES = 4

type Strand = {
  joints: string[]
  /** Rest offsets between successive joints, ending with the tip. */
  segments: T.Vector3[]
  nodes: T.Vector3[]
  previous: T.Vector3[]
  /** How strongly each segment keeps the shape it has at rest. */
  stiffness: number
  phase: number
}

type Obstacle = { joint: string; offset: T.Vector3; radius: number }

/** Ponytail and loose locks. Simulated in world axes around the skater so flips and landings throw the hair. */
export class Strands {
  private readonly rig: Rig
  private readonly strands: Strand[]
  private readonly obstacles: Obstacle[] = [
    { joint: 'head', offset: new T.Vector3(0, 0.115, 0.012), radius: 0.122 },
    { joint: 'neck', offset: new T.Vector3(0, -0.02, 0.0), radius: 0.1 },
    { joint: 'chest', offset: new T.Vector3(0, 0.12, -0.012), radius: 0.152 },
    { joint: 'chest', offset: new T.Vector3(0, 0.0, -0.02), radius: 0.158 },
    { joint: 'spine', offset: new T.Vector3(0, 0, -0.015), radius: 0.15 },
  ]
  private readonly force = new T.Vector3()
  private readonly velocity = new T.Vector3()
  private accumulated = 0
  private time = 0
  private fresh = true

  constructor(rig: Rig) {
    this.rig = rig
    const strand = (joints: string[], tip: T.Vector3, stiffness: number, phase: number): Strand => {
      const points = joints.map(joint => rig.rest(joint))
      const segments = points.slice(1).map((p, i) => new T.Vector3().subVectors(p, points[i]))
      segments.push(tip)
      const nodes = [...points, points[points.length - 1]].map(p => p.clone())
      return { joints, segments, nodes, previous: nodes.map(p => p.clone()), stiffness, phase }
    }
    const tail = (lane: string): string[] => [1, 2, 3, 4, 5].map(i => `tail${lane}${i}`)
    this.strands = [
      strand(tail('M'), new T.Vector3(0, -0.075, -0.008), 0.03, 0),
      strand(tail('L'), new T.Vector3(0.004, -0.07, -0.008), 0.034, 1.1),
      strand(tail('R'), new T.Vector3(-0.004, -0.07, -0.008), 0.034, 2.2),
      strand(['lockL', 'lockTipL'], new T.Vector3(-0.004, -0.07, 0.004), 0.1, 1.2),
      strand(['lockR', 'lockTipR'], new T.Vector3(0.004, -0.07, 0.004), 0.1, 3.3),
    ]
  }

  reset(): void {
    this.fresh = true
  }

  /**
   * `facing` maps skater space to world axes. `wind` is air speed and `push` the acceleration felt in the skater's frame.
   */
  update(dt: number, facing: T.Quaternion, wind: T.Vector3, push: T.Vector3): void {
    if (this.fresh) {
      this.fresh = false
      for (const strand of this.strands) this.settle(strand, facing)
    }
    this.accumulated = Math.min(this.accumulated + dt, 0.05)
    const spheres = this.obstacles.map(({ joint, offset, radius }) => ({
      centre: offset.clone().applyQuaternion(this.rig.turn(joint)).add(this.rig.position(joint)).applyQuaternion(facing), radius,
    }))
    while (this.accumulated >= SUBSTEP) {
      this.accumulated -= SUBSTEP
      this.time += SUBSTEP
      for (const strand of this.strands) this.advance(strand, facing, wind, push, spheres)
    }
    const inverse = facing.clone().invert()
    for (const strand of this.strands) this.pose(strand, inverse)
  }

  private anchor(strand: Strand, facing: T.Quaternion): T.Vector3 {
    return this.rig.position(strand.joints[0]).clone().applyQuaternion(facing)
  }

  private settle(strand: Strand, facing: T.Quaternion): void {
    const turn = facing.clone().multiply(this.rig.turn('head'))
    strand.nodes[0].copy(this.anchor(strand, facing))
    for (const [i, segment] of strand.segments.entries()) strand.nodes[i + 1].copy(segment).applyQuaternion(turn).add(strand.nodes[i])
    for (const [i, node] of strand.nodes.entries()) strand.previous[i].copy(node)
  }

  private advance(strand: Strand, facing: T.Quaternion, wind: T.Vector3, push: T.Vector3, spheres: { centre: T.Vector3; radius: number }[]): void {
    const { nodes, previous, segments } = strand
    nodes[0].copy(this.anchor(strand, facing))
    previous[0].copy(nodes[0])
    const gust = 1 + 0.42 * Math.sin(this.time * 6.1 + strand.phase) + 0.26 * Math.sin(this.time * 14.3 + strand.phase * 2.3)
    for (let i = 1; i < nodes.length; i++) {
      const velocity = this.velocity.subVectors(nodes[i], previous[i]).multiplyScalar(DAMPING)
      this.force.copy(wind).multiplyScalar(DRAG * gust)
      this.force.x += wind.length() * 0.42 * Math.sin(this.time * 7.7 + strand.phase * 0.6 - i * 0.95)
      this.force.y += wind.length() * 0.2 * Math.sin(this.time * 9.9 + strand.phase * 0.7 - i * 1.2) - GRAVITY
      this.force.sub(push)
      previous[i].copy(nodes[i])
      nodes[i].add(velocity).addScaledVector(this.force, SUBSTEP * SUBSTEP)
    }
    const turn = facing.clone().multiply(this.rig.turn('head'))
    const wanted = new T.Vector3()
    for (let solve = 0; solve < SOLVES; solve++) {
      for (const [i, segment] of segments.entries()) {
        const a = nodes[i], b = nodes[i + 1]
        // Near the band the hair keeps its combed direction. Toward the tip it only follows.
        const hold = strand.stiffness / (1 + i * 1.6)
        wanted.copy(segment).applyQuaternion(turn).add(a)
        b.lerp(wanted, hold)
        for (const { centre, radius } of spheres) {
          const reach = b.distanceTo(centre)
          if (reach < radius) b.sub(centre).multiplyScalar(radius / Math.max(reach, 1e-4)).add(centre)
        }
        const length = segment.length()
        b.sub(a).setLength(length).add(a)
      }
    }
  }

  private pose(strand: Strand, inverse: T.Quaternion): void {
    const direction = new T.Vector3()
    const rest = new T.Vector3()
    const swing = new T.Quaternion()
    for (const [i, joint] of strand.joints.entries()) {
      direction.subVectors(strand.nodes[i + 1], strand.nodes[i]).applyQuaternion(inverse).normalize()
      const turn = this.rig.turn(joint)
      rest.copy(strand.segments[i]).applyQuaternion(turn).normalize()
      this.rig.orient(joint, swing.setFromUnitVectors(rest, direction).multiply(turn).clone())
    }
  }
}
