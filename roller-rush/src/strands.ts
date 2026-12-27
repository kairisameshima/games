import * as T from 'three'
import type { Rig } from './rig.ts'

const SUBSTEP = 1 / 120
const GRAVITY = 9.8
const SOLVES = 4

type Feel = {
  /** How hard the wind pulls. */
  drag: number
  /** Share of her own acceleration it feels. */
  jolt: number
  /** Share of its speed left after one substep. */
  glide: number
  /** Furthest a segment turns away from where it hangs at rest, and from the segment before it, in radians. */
  swing: number
  bend: number
}
const HAIR: Feel = { drag: 1.35, jolt: 1, glide: 0.986, swing: Math.PI, bend: Math.PI }
/** Heavier and slower than hair. Falls are faster here than in life, and would throw it over her head. */
const CAPE: Feel = { drag: 0.5, jolt: 0.6, glide: 0.95, swing: 0.75, bend: 0.4 }
/** How close and how far apart the chains of the cape may come, relative to rest. */
const CAPE_BUNCH = 0.88
const CAPE_STRETCH = 1.03

type Strand = {
  joints: string[]
  /** What the strand hangs from. It keeps its shape relative to this joint. */
  base: 'head' | 'chest'
  /** Rest offsets between successive joints, ending with the tip. */
  segments: T.Vector3[]
  nodes: T.Vector3[]
  previous: T.Vector3[]
  /** How strongly each segment keeps the shape it has at rest. */
  stiffness: number
  feel: Feel
  phase: number
}

type Obstacle = { joint: string; offset: T.Vector3; radius: number }

/** Turns the unit vector `direction` toward `centre` until they are at most `angle` apart. */
function keepWithin(direction: T.Vector3, centre: T.Vector3, angle: number): void {
  const apart = direction.angleTo(centre)
  if (apart <= angle) return
  const whole = Math.max(Math.sin(apart), 1e-3)
  direction.multiplyScalar(Math.sin(angle) / whole).addScaledVector(centre, Math.sin(apart - angle) / whole).normalize()
}

/** Ponytail, loose locks and a cape if she wears one. Simulated in world axes around the skater so flips and landings throw them. */
export class Strands {
  private readonly rig: Rig
  private readonly strands: Strand[]
  /** The chains of the cape from left to right, and how far each one hangs from the one before. */
  private readonly cape: Strand[] = []
  private readonly gaps: number[][] = []
  private readonly obstacles: Obstacle[] = [
    { joint: 'head', offset: new T.Vector3(0, 0.115, 0.012), radius: 0.122 },
    { joint: 'neck', offset: new T.Vector3(0, -0.02, 0.0), radius: 0.1 },
    { joint: 'chest', offset: new T.Vector3(0, 0.12, -0.012), radius: 0.152 },
    { joint: 'chest', offset: new T.Vector3(0, 0.0, -0.02), radius: 0.158 },
    { joint: 'spine', offset: new T.Vector3(0, 0, -0.015), radius: 0.15 },
    { joint: 'hips', offset: new T.Vector3(0, 0.01, -0.01), radius: 0.17 },
    { joint: 'thighL', offset: new T.Vector3(0, -0.1, 0.01), radius: 0.115 },
    { joint: 'thighR', offset: new T.Vector3(0, -0.1, 0.01), radius: 0.115 },
  ]
  private readonly force = new T.Vector3()
  private readonly velocity = new T.Vector3()
  private readonly hang = new T.Vector3()
  private readonly direction = new T.Vector3()
  private readonly before = new T.Vector3()
  private accumulated = 0
  private time = 0
  private fresh = true

  constructor(rig: Rig) {
    this.rig = rig
    const strand = (joints: string[], tip: T.Vector3, stiffness: number, phase: number, base: Strand['base'] = 'head', feel = HAIR): Strand => {
      const points = joints.map(joint => rig.rest(joint))
      const segments = points.slice(1).map((p, i) => new T.Vector3().subVectors(p, points[i]))
      segments.push(tip)
      const nodes = [...points, points[points.length - 1]].map(p => p.clone())
      return { joints, base, segments, nodes, previous: nodes.map(p => p.clone()), stiffness, feel, phase }
    }
    const tail = (lane: string): string[] => [1, 2, 3, 4, 5].map(i => `tail${lane}${i}`)
    this.strands = [
      strand(tail('M'), new T.Vector3(0, -0.075, -0.008), 0.03, 0),
      strand(tail('L'), new T.Vector3(0.004, -0.07, -0.008), 0.034, 1.1),
      strand(tail('R'), new T.Vector3(-0.004, -0.07, -0.008), 0.034, 2.2),
      strand(['lockL', 'lockTipL'], new T.Vector3(-0.004, -0.07, 0.004), 0.1, 1.2),
      strand(['lockR', 'lockTipR'], new T.Vector3(0.004, -0.07, 0.004), 0.1, 3.3),
    ]
    if (!rig.has('capeM1')) return
    // Close phases let the three chains swing as one cloth with a wave running across it.
    for (const [i, lane] of ['L', 'M', 'R'].entries()) {
      this.cape.push(strand([1, 2, 3, 4, 5].map(link => `cape${lane}${link}`), new T.Vector3(0, -0.125, 0.012), 0.012, 0.4 + i * 0.45, 'chest', CAPE))
      if (i) this.gaps.push(this.cape[i].nodes.map((node, link) => node.distanceTo(this.cape[i - 1].nodes[link])))
    }
    this.strands.push(...this.cape)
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
      this.knit()
    }
    const inverse = facing.clone().invert()
    for (const strand of this.strands) this.pose(strand, inverse)
  }

  private anchor(strand: Strand, facing: T.Quaternion): T.Vector3 {
    return this.rig.position(strand.joints[0]).clone().applyQuaternion(facing)
  }

  private settle(strand: Strand, facing: T.Quaternion): void {
    const turn = facing.clone().multiply(this.rig.turn(strand.base))
    strand.nodes[0].copy(this.anchor(strand, facing))
    for (const [i, segment] of strand.segments.entries()) strand.nodes[i + 1].copy(segment).applyQuaternion(turn).add(strand.nodes[i])
    for (const [i, node] of strand.nodes.entries()) strand.previous[i].copy(node)
  }

  private advance(strand: Strand, facing: T.Quaternion, wind: T.Vector3, push: T.Vector3, spheres: { centre: T.Vector3; radius: number }[]): void {
    const { nodes, previous, segments, feel } = strand
    nodes[0].copy(this.anchor(strand, facing))
    previous[0].copy(nodes[0])
    const gust = 1 + 0.42 * Math.sin(this.time * 6.1 + strand.phase) + 0.26 * Math.sin(this.time * 14.3 + strand.phase * 2.3)
    for (let i = 1; i < nodes.length; i++) {
      const velocity = this.velocity.subVectors(nodes[i], previous[i]).multiplyScalar(feel.glide)
      this.force.copy(wind).multiplyScalar(feel.drag * gust)
      this.force.x += wind.length() * 0.42 * Math.sin(this.time * 7.7 + strand.phase * 0.6 - i * 0.95)
      this.force.y += wind.length() * 0.2 * Math.sin(this.time * 9.9 + strand.phase * 0.7 - i * 1.2) - GRAVITY
      this.force.addScaledVector(push, -feel.jolt)
      previous[i].copy(nodes[i])
      nodes[i].add(velocity).addScaledVector(this.force, SUBSTEP * SUBSTEP)
    }
    const turn = facing.clone().multiply(this.rig.turn(strand.base))
    const { hang, direction, before } = this
    for (let solve = 0; solve < SOLVES; solve++) {
      for (const [i, segment] of segments.entries()) {
        const a = nodes[i], b = nodes[i + 1]
        // Near the band the hair keeps its combed direction. Toward the tip it only follows.
        const hold = strand.stiffness / (1 + i * 1.6)
        hang.copy(segment).applyQuaternion(turn)
        b.lerp(direction.addVectors(a, hang), hold)
        for (const { centre, radius } of spheres) {
          const reach = b.distanceTo(centre)
          if (reach < radius) b.sub(centre).multiplyScalar(radius / Math.max(reach, 1e-4)).add(centre)
        }
        direction.subVectors(b, a).normalize()
        keepWithin(direction, hang.normalize(), feel.swing)
        if (i) keepWithin(direction, before, feel.bend)
        b.copy(a).addScaledVector(direction, segment.length())
        before.copy(direction)
      }
    }
  }

  /** The cape is one piece of cloth, so its chains neither drift apart nor bunch up. */
  private knit(): void {
    const between = this.velocity
    for (const [i, gaps] of this.gaps.entries()) {
      const left = this.cape[i].nodes, right = this.cape[i + 1].nodes
      for (let link = 1; link < gaps.length; link++) {
        between.subVectors(right[link], left[link])
        const length = Math.max(between.length(), 1e-4)
        const wanted = T.MathUtils.clamp(length, gaps[link] * CAPE_BUNCH, gaps[link] * CAPE_STRETCH)
        between.multiplyScalar((wanted / length - 1) / 2)
        left[link].sub(between)
        right[link].add(between)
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
