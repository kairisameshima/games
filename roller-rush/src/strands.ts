import * as T from 'three'
import { halfHipTurn, SIDES, sideSign, type Rig } from './rig.ts'
import { DECK_LENGTH, DECK_WIDTH } from './skateboard.ts'

/** Seconds of the longest substep. In slow motion they are shorter than that, or hair would hang still and jump. */
const SUBSTEP = 1 / 120
const GRAVITY = 9.8
const SOLVES = 4

type Feel = {
  /** How hard the wind pulls. */
  drag: number
  /** Share of her own acceleration it feels. */
  jolt: number
  /** Share of its speed left after one full substep. */
  glide: number
  /** Furthest a segment turns away from where it hangs at rest, and from the segment before it, in radians. */
  swing: number
  bend: number
}
const HAIR: Feel = { drag: 1.35, jolt: 1, glide: 0.986, swing: Math.PI, bend: Math.PI }
/** Bound strands keep their curve around the shoulder instead of blowing through it. */
const BRAID: Feel = { drag: 0.52, jolt: 0.68, glide: 0.954, swing: 0.55, bend: 0.74 }
/** Heavier and slower than hair. Falls are faster here than in life, and would throw it over her head. */
const CAPE: Feel = { drag: 0.5, jolt: 0.6, glide: 0.95, swing: 0.75, bend: 0.4 }
/** Thinner than a cape, and thrown further. */
const VEIL: Feel = { drag: 0.8, jolt: 0.7, glide: 0.97, swing: 1.05, bend: 0.5 }
/** Light and springy. */
const SKIRT: Feel = { drag: 0.4, jolt: 0.55, glide: 0.955, swing: 0.76, bend: 0.8 }
/**
 * What else an outfit can hang on her, one chain at a time. Its joints are called `<kind><base>_<name>_<link>`, for example `tailHips_brush_1` to `tailHips_brush_5`.
 * `hold` is how strongly it keeps the shape it has at rest, and `girth` the room it needs, in metres.
 */
const LOOSE = {
  /** Thin and light: the ends of a headband, a sash, tentacles. */
  ribbon: { feel: { drag: 1.1, jolt: 0.9, glide: 0.98, swing: 1.9, bend: 0.9 }, hold: 0.02, girth: 0 },
  /** The tails of a coat and other cloth with some weight. */
  flap: { feel: { drag: 0.5, jolt: 0.6, glide: 0.95, swing: 0.8, bend: 0.45 }, hold: 0.035, girth: 0 },
  /** Thick and springy, and comes back to where it was. */
  tail: { feel: { drag: 0.3, jolt: 0.75, glide: 0.965, swing: 0.7, bend: 0.4 }, hold: 0.09, girth: 0.055 },
} as const satisfies Record<string, { feel: Feel; hold: number; girth: number }>
const LOOSE_JOINT = /^(ribbon|flap|tail)(Head|Chest|Hips)_(\w+)_1$/
const DOWN = new T.Vector3(0, -1, 0)

type Strand = {
  joints: string[]
  /** What the strand hangs from. It keeps its shape relative to this joint. */
  base: 'head' | 'chest' | 'hips'
  /** Rest offsets between successive joints, ending with the tip. */
  segments: T.Vector3[]
  nodes: T.Vector3[]
  previous: T.Vector3[]
  /** How strongly each segment keeps the shape it has at rest. */
  stiffness: number
  feel: Feel
  /** Room around it, in metres. */
  girth: number
  phase: number
  /** The side of her that it covers, for cloth that lies on the thighs. */
  covers: T.Vector3 | null
  /** That side in this frame, in world axes, and how much a raised thigh carries the cloth, 0 to 1. */
  out: T.Vector3
  carried: number
  /** How the shape it has at rest is turned in this frame. */
  turn: T.Quaternion
  /** How each segment is turned. */
  bent: T.Quaternion[]
}

/** The cloth between two neighbouring chains. */
type Tie = {
  left: Strand
  right: Strand
  /** How far apart each pair of nodes hangs at rest. */
  gaps: number[]
  /** Spots on the cloth from each left node over to the right one, measured from both. `share` is how much a spot follows the right one. */
  spots: { share: number; fromLeft: T.Vector3; fromRight: T.Vector3 }[][]
}

/** Chains that hang side by side and move as one piece of cloth. */
type Sheet = {
  chains: Strand[]
  ties: Tie[]
  /** How close and how far apart neighbours may come, relative to rest. */
  bunch: number
  stretch: number
}

/** A ball, or a rod with round ends if it goes `to` somewhere. Both ends are relative to the joint. */
type Obstacle = { joint: string; offset: T.Vector3; to?: T.Vector3; radius: number }
/** An obstacle where it is in this frame, in world axes. */
type Solid = Obstacle & { from: T.Vector3; along: T.Vector3 }

/** What hair and capes slide over. */
const BODY: readonly Obstacle[] = [
  { joint: 'head', offset: new T.Vector3(0, 0.115, 0.012), radius: 0.122 },
  { joint: 'neck', offset: new T.Vector3(0, -0.02, 0.0), radius: 0.1 },
  { joint: 'chest', offset: new T.Vector3(0, 0.12, -0.012), radius: 0.152 },
  { joint: 'chest', offset: new T.Vector3(0, 0.0, -0.02), radius: 0.158 },
  { joint: 'spine', offset: new T.Vector3(0, 0, -0.015), radius: 0.15 },
  { joint: 'hips', offset: new T.Vector3(0, 0.01, -0.01), radius: 0.17 },
  { joint: 'thighL', offset: new T.Vector3(0, -0.1, 0.01), radius: 0.115 },
  { joint: 'thighR', offset: new T.Vector3(0, -0.1, 0.01), radius: 0.115 },
]
/** How far above the deck cloth lies on it, how deep below it cloth is still lifted back up, and how gently that begins beyond its edges, in metres. */
const DECK_ROOM = 0.015
const DECK_DEPTH = 0.6
const DECK_EDGE = 0.05
/** Where the skateboard is, in her own space. */
export type Deck = { position: T.Vector3; quaternion: T.Quaternion }

/** What a skirt slides over. */
const THIGH_RADIUS = 0.09
const LEGS: readonly Obstacle[] = SIDES.flatMap(side => [
  { joint: `thigh${side}`, offset: new T.Vector3(0.006 * sideSign(side), -0.01, -0.018), to: new T.Vector3(0.004 * sideSign(side), -0.25, -0.012), radius: THIGH_RADIUS },
  { joint: 'hips', offset: new T.Vector3(0.07 * sideSign(side), -0.03, 0.002), radius: 0.09 },
])

// The first free row blends with the fixed waistband. Leave room for that blend and the folds between chains.
const FOLD_ROOM = 0.01
const CONTACT_EDGE = 0.02
const LIFT_START = -0.25
const LIFT_FULL = 0.2
// A fold rolls back toward the waist once the raised leg has taken up the slack.
const FOLD_SLACK = 0.023
const FOLD_GATHER = 0.56
// Tight hems need their full flare for clearance. Wider cuts can drape down over a raised knee.
const HEM_CLEARANCE = Math.sin(Math.PI / 12)
const HEM_DROP = 0.36

/** Sets `way` to the shortest way out of a solid. False if the point is outside already. */
function wayOut(point: T.Vector3, { from, along, radius: solid }: Solid, way: T.Vector3, girth = 0): boolean {
  const radius = solid + girth
  way.subVectors(point, from)
  way.addScaledVector(along, -T.MathUtils.clamp(way.dot(along) / Math.max(along.lengthSq(), 1e-9), 0, 1))
  const reach = way.length()
  way.multiplyScalar(radius / Math.max(reach, 1e-4) - 1)
  return reach < radius
}

function solids(obstacles: readonly Obstacle[]): readonly Solid[] {
  return obstacles.map(obstacle => ({ ...obstacle, from: new T.Vector3(), along: new T.Vector3() }))
}

/** Turns the unit vector `direction` toward `centre` until they are at most `angle` apart. */
function keepWithin(direction: T.Vector3, centre: T.Vector3, angle: number): void {
  const apart = direction.angleTo(centre)
  if (apart <= angle) return
  const whole = Math.max(Math.sin(apart), 1e-3)
  direction.multiplyScalar(Math.sin(angle) / whole).addScaledVector(centre, Math.sin(apart - angle) / whole).normalize()
}

/** Spots between two chains of a ring, on the curve that the cloth follows at rest. */
function spotsBetween(left: Strand, right: Strand, link: number, ring: Strand[]): Tie['spots'][number] {
  if (!link) return []
  const middle = ring.reduce((sum, chain) => sum.add(chain.nodes[link]), new T.Vector3()).divideScalar(ring.length)
  const a = left.nodes[link].clone().sub(middle), b = right.nodes[link].clone().sub(middle)
  return [0, 0.33, 0.67].map(across => {
    const spot = a.clone().lerp(b, across).setLength(T.MathUtils.lerp(a.length(), b.length(), across))
    // The mesh hands over from chain to chain on the same curve.
    return { share: T.MathUtils.smoothstep(across, 0, 1), fromLeft: spot.clone().sub(a), fromRight: spot.clone().sub(b) }
  })
}

/** Ponytail, loose locks, and whatever swings on an outfit. Simulated in world axes around the skater so flips and landings throw them. */
export class Strands {
  private readonly rig: Rig
  private readonly hair: Strand[]
  private readonly cape: Sheet
  private readonly veil: Sheet
  private readonly skirt: Sheet
  private readonly loose: readonly Strand[]
  private readonly all: readonly Strand[]
  private readonly body = solids(BODY)
  private readonly legs = solids(LEGS)
  private readonly force = new T.Vector3()
  private readonly velocity = new T.Vector3()
  private readonly hang = new T.Vector3()
  private readonly direction = new T.Vector3()
  private readonly before = new T.Vector3()
  private readonly spot = new T.Vector3()
  private readonly way = new T.Vector3()
  private readonly rotation = new T.Quaternion()
  private readonly upright = new T.Quaternion()
  private accumulated = 0
  /** Seconds of the last substep. How far a node moved in it is its speed. */
  private last = SUBSTEP
  private time = 0
  private fresh = true

  constructor(rig: Rig) {
    this.rig = rig
    // Move only the fitted skirt's seat contacts. Shifting the thigh
    // capsules as well would change how the front lifts over a raised knee.
    if (rig.has('briefL')) {
      for (const solid of this.legs) {
        if (solid.joint === 'hips') solid.offset = solid.offset.clone().setZ(0.024)
      }
    }
    const strand = (joints: string[], tip: T.Vector3 | null, stiffness: number, phase: number, base: Strand['base'] = 'head', feel = HAIR, covers: Strand['covers'] = null, girth = 0): Strand => {
      const points = joints.map(joint => rig.rest(joint))
      const segments = points.slice(1).map((p, i) => new T.Vector3().subVectors(p, points[i]))
      // Without a tip of its own, the last link goes on like the one before.
      segments.push(tip ?? segments[segments.length - 1].clone())
      const nodes = [...points, points[points.length - 1]].map(p => p.clone())
      return { joints, base, segments, nodes, previous: nodes.map(p => p.clone()), stiffness, feel, girth, phase, covers, out: new T.Vector3(), carried: 0, turn: new T.Quaternion(), bent: joints.map(() => new T.Quaternion()) }
    }
    const tie = (left: Strand, right: Strand): Tie => (
      { left, right, gaps: right.nodes.map((node, link) => node.distanceTo(left.nodes[link])), spots: right.nodes.map(() => []) }
    )
    const tail = (lane: string): string[] => [1, 2, 3, 4, 5].map(i => `tail${lane}${i}`)
    // The root follows the head, but the plait hangs down the chest even when she looks sideways.
    this.hair = rig.has('braidL1') ? SIDES.map((side, i) =>
      strand([1, 2, 3, 4, 5, 6, 7].map(link => `braid${side}${link}`), null, 0.22, i * 1.1, 'chest', BRAID, null, 0.026)
    ) : [
      strand(tail('M'), new T.Vector3(0, -0.075, -0.008), 0.03, 0),
      strand(tail('L'), new T.Vector3(0.004, -0.07, -0.008), 0.034, 1.1),
      strand(tail('R'), new T.Vector3(-0.004, -0.07, -0.008), 0.034, 2.2),
    ]
    this.hair.push(
      strand(['lockL', 'lockTipL'], new T.Vector3(-0.004, -0.07, 0.004), 0.1, 1.2),
      strand(['lockR', 'lockTipR'], new T.Vector3(0.004, -0.07, 0.004), 0.1, 3.3),
    )
    // Close phases let neighbouring chains swing as one cloth with a wave running across it.
    const hanging = (kind: 'cape' | 'veil', base: Strand['base'], feel: Feel): Sheet => {
      const chains = ['L', 'M', 'R'].filter(lane => rig.has(`${kind}${lane}1`)).map((lane, i) => (
        strand([1, 2, 3, 4, 5].map(link => `${kind}${lane}${link}`), new T.Vector3(0, -0.125, 0.012), 0.012, 0.4 + i * 0.45, base, feel)
      ))
      return { chains, ties: chains.slice(1).map((chain, i) => tie(chains[i], chain)), bunch: 0.88, stretch: 1.03 }
    }
    this.cape = hanging('cape', 'chest', CAPE)
    this.veil = hanging('veil', 'head', VEIL)
    const skirt: Strand[] = []
    const seams: Tie[] = []
    const covers = (joints: string[]): T.Vector3 => rig.rest(joints.at(-1)!).clone().sub(rig.rest('hips')).setY(0).normalize()
    for (let chain = 1; rig.has(`skirt${chain}_1`); chain++) {
      const joints = [1, 2, 3, 4].map(link => `skirt${chain}_${link}`)
      skirt.push(strand(joints, null, 0.055, chain * 0.8, 'hips', SKIRT, covers(joints)))
    }
    for (const [i, chain] of skirt.entries()) seams.push(tie(skirt.at(i - 1)!, chain))
    this.loose = rig.names.flatMap((name, i) => {
      const [, kind, base] = LOOSE_JOINT.exec(name) ?? []
      if (!kind) return []
      const { feel, hold, girth } = LOOSE[kind as keyof typeof LOOSE], joints = [name]
      for (let link = 2; rig.has(name.replace(/1$/, String(link))); link++) joints.push(name.replace(/1$/, String(link)))
      if (/^flapHips_(front|behind)[LR]_1$/.test(name)) {
        skirt.push(strand(joints, null, hold, i * 0.7, 'hips', feel, covers(joints)))
        return []
      }
      return [strand(joints, null, hold, i * 0.7, base.toLowerCase() as Strand['base'], feel, null, girth)]
    })
    // A split dress has two separate sheets. Joining their sides would close the slits.
    for (const left of skirt) {
      if (!left.joints[0].endsWith('L_1')) continue
      const partner = left.joints[0].replace('L_1', 'R_1')
      seams.push(tie(left, skirt.find(chain => chain.joints[0] === partner)!))
    }
    for (const { left, right, spots } of seams) for (const [link, row] of spots.entries()) row.push(...spotsBetween(left, right, link, skirt))
    this.skirt = { chains: skirt, ties: seams, bunch: 0.6, stretch: 1.5 }
    this.all = [...this.hair, ...this.cape.chains, ...this.veil.chains, ...skirt, ...this.loose]
  }

  reset(): void {
    this.fresh = true
  }

  /**
   * `facing` maps skater space to world axes. `wind` is air speed and `push` the acceleration felt in the skater's frame. `deck` is a board under her feet.
   */
  update(dt: number, facing: T.Quaternion, wind: T.Vector3, push: T.Vector3, deck: Deck | null = null): void {
    const { hair, cape, veil, skirt, loose, body, legs } = this
    if (this.rig.has('briefL')) this.fitBriefs()
    if (skirt.chains.length) this.place(legs, facing)
    for (const strand of this.all) this.follow(strand, facing)
    if (this.fresh) {
      this.fresh = false
      for (const strand of this.all) this.settle(strand)
    }
    this.accumulated = Math.min(this.accumulated + dt, 0.05)
    this.place(body, facing)
    const substep = Math.min(SUBSTEP, dt)
    while (dt > 0 && this.accumulated >= substep) {
      this.accumulated -= substep
      this.time += substep
      for (const strand of hair) this.advance(strand, wind, push, body, substep)
      for (const strand of loose) this.advance(strand, wind, push, body, substep)
      this.wave(cape, wind, push, body, substep)
      this.wave(veil, wind, push, body, substep)
      this.wave(skirt, wind, push, legs, substep)
      this.clear(skirt, legs)
      if (deck) this.drape(skirt, deck, facing)
      this.last = substep
    }
    const inverse = facing.clone().invert()
    for (const strand of this.all) this.pose(strand, inverse)
  }

  private fitBriefs(): void {
    const { rig, rotation } = this
    for (const side of SIDES) {
      rotation.copy(rig.turn('hips')).invert().multiply(rig.turn(`thigh${side}`))
      rig.bend(`brief${side}`, halfHipTurn(rotation))
    }
  }

  private place(solids: readonly Solid[], facing: T.Quaternion): void {
    const { rig, rotation } = this
    for (const { joint, offset, to = offset, from, along } of solids) {
      rotation.multiplyQuaternions(facing, rig.turn(joint))
      from.copy(offset).applyQuaternion(rig.turn(joint)).add(rig.position(joint)).applyQuaternion(facing)
      along.subVectors(to, offset).applyQuaternion(rotation)
    }
  }

  private wave(sheet: Sheet, wind: T.Vector3, push: T.Vector3, solids: readonly Solid[], substep: number): void {
    for (const chain of sheet.chains) this.advance(chain, wind, push, solids, substep)
    this.knit(sheet)
  }

  /** Hangs a strand from where its joint is in this frame, and turns the shape it has at rest. Thighs take along the cloth that lies on them. */
  private follow(strand: Strand, facing: T.Quaternion): void {
    const { joints, nodes, previous, base, covers, turn } = strand
    const { rig, direction: thigh, hang: axis, rotation, upright } = this
    nodes[0].copy(rig.position(joints[0])).applyQuaternion(facing)
    previous[0].copy(nodes[0])
    turn.copy(facing).multiply(rig.turn(base))
    if (!covers) return
    this.liftWaist(nodes[0], turn, rig.rest(joints[0]))
    upright.copy(rig.turn(base)).invert()
    strand.carried = 0
    for (const side of SIDES) {
      thigh.copy(DOWN).applyQuaternion(rig.turn(`thigh${side}`)).applyQuaternion(upright)
      const toward = (thigh.x * covers.x + thigh.z * covers.z) / Math.max(Math.hypot(thigh.x, thigh.z), 1e-3)
      const near = T.MathUtils.clamp(0.5 + covers.x * sideSign(side) * 1.2, 0, 1)
      // Full lift where the cloth lies on the thigh, none behind it.
      const lift = DOWN.angleTo(thigh) * near * T.MathUtils.smoothstep(toward, -0.6, 0.75)
      turn.multiply(rotation.setFromAxisAngle(axis.crossVectors(DOWN, thigh).normalize(), lift))
      strand.carried = Math.min(strand.carried + lift, 1)
    }
    strand.out.copy(covers).applyQuaternion(turn)
  }

  /** Lift the first free row over the thigh. Nearest-point contact can push it underneath when the knee rises past the belt. */
  private liftWaist(node: T.Vector3, hips: T.Quaternion, rest: T.Vector3): void {
    const { direction: axis, hang: up, way, spot } = this
    const waist = this.rig.rest('hips')
    let pressure = 0
    for (const leg of this.legs) {
      if (!leg.to) continue
      axis.copy(leg.along).normalize()
      up.set(0, 1, 0).applyQuaternion(hips)
      const slope = axis.dot(up)
      if (slope <= LIFT_START) continue
      up.addScaledVector(axis, -slope).normalize()
      way.subVectors(node, leg.from)
      way.addScaledVector(axis, -T.MathUtils.clamp(way.dot(axis), 0, leg.along.length()))
      const height = way.dot(up)
      const across = way.addScaledVector(up, -height).length()
      const radius = leg.radius + FOLD_ROOM
      if (across >= radius) continue
      const rise = Math.sqrt(radius * radius - across * across) - height
      if (rise <= 0) continue
      const contact = T.MathUtils.smoothstep(slope, LIFT_START, LIFT_FULL) * T.MathUtils.smoothstep(radius - across, 0, CONTACT_EDGE)
      const lift = rise * contact
      node.addScaledVector(up, lift)
      pressure = Math.max(pressure, lift)
    }
    if (!pressure) return
    // The strip between the sewn edge and the lifted row must pass over the crest too.
    // Gather at the sides, leaving the centre of the panel free to follow the knee.
    const side = rest.x - waist.x
    const edge = T.MathUtils.smoothstep(Math.abs(side), THIGH_RADIUS - CONTACT_EDGE, THIGH_RADIUS + CONTACT_EDGE)
    const fold = T.MathUtils.smoothstep(pressure, 0, FOLD_SLACK) * edge
    const back = T.MathUtils.clamp(THIGH_RADIUS - (rest.z - waist.z), 0, THIGH_RADIUS)
    node.addScaledVector(spot.set(-side * FOLD_GATHER, 0, back).applyQuaternion(hips), fold)
  }

  private settle(strand: Strand): void {
    for (const [i, segment] of strand.segments.entries()) strand.nodes[i + 1].copy(segment).applyQuaternion(strand.turn).add(strand.nodes[i])
    for (const [i, node] of strand.nodes.entries()) strand.previous[i].copy(node)
  }

  private advance(strand: Strand, wind: T.Vector3, push: T.Vector3, solids: readonly Solid[], substep: number): void {
    const { nodes, previous, segments, feel, girth, turn, out, carried } = strand, share = substep / SUBSTEP, glide = feel.glide ** share * substep / this.last
    const gust = 1 + 0.42 * Math.sin(this.time * 6.1 + strand.phase) + 0.26 * Math.sin(this.time * 14.3 + strand.phase * 2.3)
    for (let i = 1; i < nodes.length; i++) {
      const velocity = this.velocity.subVectors(nodes[i], previous[i]).multiplyScalar(glide)
      this.force.copy(wind).multiplyScalar(feel.drag * gust)
      this.force.x += wind.length() * 0.42 * Math.sin(this.time * 7.7 + strand.phase * 0.6 - i * 0.95)
      this.force.y += wind.length() * 0.2 * Math.sin(this.time * 9.9 + strand.phase * 0.7 - i * 1.2) - GRAVITY
      this.force.addScaledVector(push, -feel.jolt)
      previous[i].copy(nodes[i])
      nodes[i].add(velocity).addScaledVector(this.force, substep * (substep + this.last) / 2)
    }
    const { hang, direction, before, way } = this
    for (let solve = 0; solve < SOLVES; solve++) {
      for (const [i, segment] of segments.entries()) {
        const a = nodes[i], b = nodes[i + 1]
        // Near the band the hair keeps its combed direction. Toward the tip it only follows.
        const hold = 1 - (1 - strand.stiffness / (1 + i * 1.6)) ** share
        hang.copy(segment).applyQuaternion(turn)
        const length = segment.length()
        if (carried && i === segments.length - 1) {
          const slack = Math.max(0, hang.dot(out) - HEM_CLEARANCE * length)
          hang.addScaledVector(out, -Math.min(slack, HEM_DROP * length) * carried)
        }
        b.lerp(direction.addVectors(a, hang), hold)
        for (const solid of solids) if (wayOut(b, solid, way, girth)) b.add(way)
        direction.subVectors(b, a).normalize()
        keepWithin(direction, hang.normalize(), feel.swing)
        if (carried) {
          // Cloth on a raised thigh can fly up from it but not sink into it.
          const sunk = hang.dot(out) - direction.dot(out) - T.MathUtils.lerp(1, 0.05, carried)
          if (sunk > 0) direction.addScaledVector(out, sunk).normalize()
        }
        if (i) keepWithin(direction, before, feel.bend)
        b.copy(a).addScaledVector(direction, length)
        before.copy(direction)
      }
    }
  }

  /** Keeps neighbouring chains from drifting apart or bunching up. */
  private knit({ ties, bunch, stretch }: Sheet): void {
    const between = this.velocity
    for (const { left, right, gaps } of ties) {
      for (let link = 1; link < gaps.length; link++) {
        const a = left.nodes[link], b = right.nodes[link]
        between.subVectors(b, a)
        const length = Math.max(between.length(), 1e-4)
        const wanted = T.MathUtils.clamp(length, gaps[link] * bunch, gaps[link] * stretch)
        between.multiplyScalar((wanted / length - 1) / 2)
        a.sub(between)
        b.add(between)
      }
    }
  }

  /** Pushes the cloth of a ring out of the body, also between its chains, where a leg would slip through. */
  private clear({ chains, ties }: Sheet, solids: readonly Solid[]): void {
    const { spot, way, direction: other } = this
    for (const chain of chains) this.bend(chain)
    for (const { left, right, spots } of ties) {
      for (const [link, row] of spots.entries()) {
        const a = left.nodes[link], b = right.nodes[link]
        for (const { share, fromLeft, fromRight } of row) {
          for (const solid of solids) {
            // The mesh blends its points the same way.
            spot.copy(fromLeft).applyQuaternion(left.bent[link - 1]).add(a)
            spot.lerp(other.copy(fromRight).applyQuaternion(right.bent[link - 1]).add(b), share)
            if (!wayOut(spot, solid, way)) continue
            // Moves the spot itself all the way out.
            const whole = (1 - share) ** 2 + share ** 2
            a.addScaledVector(way, (1 - share) / whole)
            b.addScaledVector(way, share / whole)
          }
        }
      }
    }
  }

  /**
   * Lays a skirt on the board where it hangs down that far. The nose and the tail are longer than a skirt is wide, so cloth above them cannot slip past, only up.
   * This comes last and may shorten the links, because a tucked rider leaves less room above the deck than a long dress needs.
   */
  private drape({ chains }: Sheet, { position, quaternion }: Deck, facing: T.Quaternion): void {
    const { spot, way, rotation, upright } = this
    rotation.multiplyQuaternions(facing, quaternion)
    upright.copy(rotation).invert()
    way.copy(position).applyQuaternion(facing)
    const above = this.hang.set(0, 1, 0).applyQuaternion(rotation)
    for (const { nodes } of chains) {
      for (let link = 1; link < nodes.length; link++) {
        spot.subVectors(nodes[link], way).applyQuaternion(upright)
        const sunk = DECK_ROOM - spot.y
        if (sunk <= 0 || sunk > DECK_DEPTH) continue
        const beside = Math.max(Math.abs(spot.x) - DECK_WIDTH / 2, Math.abs(spot.z) - DECK_LENGTH / 2)
        nodes[link].addScaledVector(above, sunk * (1 - T.MathUtils.smoothstep(beside, 0, DECK_EDGE)))
      }
    }
  }

  /** Turns every segment from its shape at rest to where it points, each starting from the one before. */
  private bend({ segments, nodes, turn, bent }: Strand): void {
    const { hang, direction } = this
    let before = turn
    for (const [i, segment] of segments.entries()) {
      hang.copy(segment).applyQuaternion(before).normalize()
      direction.subVectors(nodes[i + 1], nodes[i]).normalize()
      before = bent[i].setFromUnitVectors(hang, direction).multiply(before)
    }
  }

  private pose(strand: Strand, inverse: T.Quaternion): void {
    this.bend(strand)
    for (const [i, joint] of strand.joints.entries()) {
      // A thigh raised above the belt pushes the cloth further out than its links are long.
      if (strand.covers) this.rig.put(joint, this.spot.copy(strand.nodes[i]).applyQuaternion(inverse))
      this.rig.orient(joint, this.rotation.multiplyQuaternions(inverse, strand.bent[i]))
    }
  }
}
