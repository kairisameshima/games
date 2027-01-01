import * as T from 'three'
import { halfHipTurn, SIDES, sideSign, type Rig } from './rig.ts'
import { HIPS_Z, hipGirth } from './hips.ts'
import { DECK_LENGTH, DECK_WIDTH } from './skateboard.ts'
import { legRoom, placeSleeves, seatRoom, sleeves } from './skirt-fit.ts'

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
  /** Gathered ponytails and curls keep more shape than a loose lock of hair. */
  bunch: { feel: { drag: 0.81, jolt: 0.78, glide: 0.96, swing: 1.1, bend: 0.68 }, hold: 0.07, girth: 0.028 },
} as const satisfies Record<string, { feel: Feel; hold: number; girth: number }>
const LOOSE_JOINT = /^(ribbon|flap|tail|bunch)(Head|Chest|Hips)_(\w+)_1$/
const DOWN = new T.Vector3(0, -1, 0)
const IDENTITY = new T.Quaternion()

type Panel = {
  side: T.Vector3
  axis: T.Vector3
  lift: number
  wall: T.Plane
  /** How far each segment leads away from her at rest, in radians from straight down. */
  flare: number[]
  /** How far out the sewn edge is, and how high. */
  out: number
  height: number
  /** How close each step of `REACH_STEP` down from there may come to the middle of her hips. */
  reach: Float32Array
}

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
  /** Her arms, for a loose piece that hangs beside them. */
  limbs: readonly Limb[] | null
  /** Whether it met a limb since the last picture. */
  touched: boolean
  /** A skirt panel lifts about its own hemline, on the outside of the bent torso. */
  panel: Panel | null
  /** That side in this frame, in world axes, and how much a raised thigh carries the cloth, 0 to 1. */
  out: T.Vector3
  carried: number
  /** How the shape it has at rest is turned in this frame. */
  turn: T.Quaternion
  /** The same for each segment. A skirt follows her hips at the belt and falls further down. */
  turns: T.Quaternion[]
  /** How each segment is turned. */
  bent: T.Quaternion[]
  /** How cloth rounds the side of a raised thigh: which way and how much, how far beside the middle of the thigh its root is, and how much further it gets there with each metre. */
  round: { much: number; beside: number; grows: number }
  /** Where each node of a skirt was in the last picture, from its root and in the space of her hips, and how fast it got there. Below zero is a new start. */
  seen: { at: T.Vector3; pace: number }[]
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
type Obstacle = { joint: string; offset: T.Vector3; to?: T.Vector3; radius: number; slim?: number }
/** An obstacle where it is in this frame, in world axes. A leg that hangs straight down is `slim`, if it says so, and grows to `full` as it lifts. */
type Solid = Obstacle & {
  full: number; from: T.Vector3; along: T.Vector3; inverseLengthSq: number
  /** Set on a thigh whose cloth has to fall behind it: the way up from it, square to the thigh. */
  crest: T.Vector3 | null
}

/** A limb that hanging cloth falls behind, however it crosses. In world axes, `back` is that way, square to the limb. */
type Limb = {
  joint: string; end: string; radius: number; beside: readonly [all: number, none: number]
  from: T.Vector3; along: T.Vector3; back: T.Vector3; inverseLengthSq: number
  /** How much cloth gives way to it, 0 to 1. What hangs from her head is cut to clear a lowered arm, and only one that she spreads or raises has to lift it. */
  lifts: number
}
/** Cloth is much wider than its chain. It gives way fully this far beside a limb, and not at all from there on, in metres. */
const BESIDE = [0.025, 0.1] as const

/** How far contact moves a loose piece each time, in metres. */
const YIELDS = 0.004
/** Share of its speed that a chain loses in every step in which it touches a limb. */
const RUBS = 0.3
/** Share of the way back to the last picture that cloth on a limb keeps, at 60 pictures a second. */
const CALMS = 0.7

/** Her arms, with room for a thick ear, and for thin cloth that is sewn to them. */
const ARMS = [['arm', 'fore', 0.056], ['fore', 'hand', 0.05]] as const, SLEEVED = [['arm', 'fore', 0.046], ['fore', 'hand', 0.046]] as const

function limbs(parts: readonly (readonly [joint: string, end: string, radius: number, beside?: Limb['beside']])[]): readonly Limb[] {
  return SIDES.flatMap(side => parts.map(([joint, end, radius, beside = BESIDE.map(more => radius + more) as [number, number]]) => (
    { joint: joint === 'hips' ? joint : joint + side, end: end + side, radius, beside, from: new T.Vector3(), along: new T.Vector3(), back: new T.Vector3(), inverseLengthSq: 0, lifts: 1 }
  )))
}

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

/** Only the tops of the thighs can lift the waistband. */
const THIGHS: readonly Obstacle[] = SIDES.map(side => ({
  joint: `thigh${side}`, offset: new T.Vector3(0.006 * sideSign(side), -0.01, -0.018), to: new T.Vector3(0.004 * sideSign(side), -0.25, -0.012), radius: 0.108, slim: 0.08,
}))
/** How thick her thigh is with the shorts, in metres from its bone, and how far beyond that cloth bends over its side. */
const THIGH = 0.098, EDGE = 0.02
/** Share of the way from its own direction to that of the thigh that a raised thigh takes the corner of a skirt along. */
const TAKEN = 0.6
/** Overlap at the kneecap. A returning shin can meet the hem from the
 * opposite direction to its thigh, even with the foot planted. */
const LEGS: readonly Obstacle[] = SIDES.flatMap(side => {
  const sign = sideSign(side), calf = new T.Vector3(0.007 * sign, -0.159, 0.028)
  return [
    { joint: 'hips', offset: new T.Vector3(0.07 * sign, -0.03, 0.002), radius: 0.090, slim: 0.065 },
    { joint: `thigh${side}`, offset: new T.Vector3(0.006 * sign, -0.18, -0.018), to: new T.Vector3(0.003 * sign, -0.381, -0.012), radius: 0.092, slim: 0.072 },
    { joint: `shin${side}`, offset: new T.Vector3(0, 0, -0.004), to: calf, radius: 0.077 },
    { joint: `shin${side}`, offset: calf, to: new T.Vector3(0.008 * sign, -0.422, 0.022), radius: 0.077 },
  ]
})

// The first free row blends with the fixed waistband. Leave room for that blend and the folds between chains.
const FOLD_ROOM = 0.01
const HEM_ROOM = 0.011
const SHIRT_ROOM = 0.035
const CONTACT_EDGE = 0.02
const LIFT_START = -0.25
const LIFT_FULL = 0.2
// The first free row can ride up the waist, but not follow the knee to the shoulder.
const WAIST_RISE = 0.13
// How far a thigh points up, as a sine, before the cloth at the corner of the hip has to rise with it.
const STEEP = 0.5
// Seen from her hips, cloth may always move at this pace, in metres a second, and may gain this much more every second.
const EASY_PACE = 4
const QUICKENS = 480
const CHEST_ROOM = 0.17
// Maximum turn from straight down, including the flare already cut into each skirt.
const SKIRT_LIFT = 2.3
// Tight hems need their full flare for clearance. Wider cuts can drape down over a raised knee.
const HEM_CLEARANCE = Math.sin(Math.PI / 12)
const HEM_DROP = 0.36

/** How soon the cloth goes sideways with the lean, for each segment. */
const SWAYS = [0.4, 0.8, 1, 1]
/** Metres between two heights at which the hips are measured under a skirt, and how many there are. */
const REACH_STEP = 0.01
const REACH_STEPS = 26
/** How much further out cloth lies on her seat when both thighs are up, which rounds it, or when it is pulled tight over it. */
const ROUNDS_OUT = 0.012
/** Share of its flare that a skirt loses when the front of it lies on both raised thighs. */
const SPENT = 0.75
/** Beyond this angle, in radians, cloth would fall over her back, and the shape of the cut holds it instead. */
const FALL_HOLDS = 1.1
const FALL_ENDS = 2.2
/** On her board, with both knees pulled up this far, in radians, this wide apart and bent this much, cloth falls between and behind the thighs until she stands up again past the lower angle. */
const SQUAT = { from: 2.02, until: 1.7, apart: 0.45, bent: 0.3 }
/** Seconds for that change. */
const SQUAT_TIME = 0.07
/** Share of the wind that the whole skirt leans into. */
const TRAIL = 0.35
/** Seconds that a skirt lags behind when she turns, brakes or takes off. */
const FALL_DELAY = 0.12

/** Sets `way` to the shortest way out of a solid. False if the point is outside already. */
function wayOut(point: T.Vector3, { from, along, inverseLengthSq, radius: solid, crest }: Solid, way: T.Vector3, girth = 0): boolean {
  const radius = solid + girth
  way.subVectors(point, from)
  const share = way.dot(along) * inverseLengthSq
  if (inverseLengthSq) way.addScaledVector(along, -T.MathUtils.clamp(share, 0, 1))
  const distanceSq = way.lengthSq()
  if (distanceSq >= radius * radius) return false
  // Cloth on her seat touches the end of the thigh at the hip, and stays behind it.
  const above = crest && share > 0.15 ? way.dot(crest) : 0
  if (above > 0) {
    // Out at the bottom, as far to the side as it is now.
    const aside = Math.sqrt(Math.max(0, distanceSq - above * above))
    way.copy(crest!).multiplyScalar(-above - Math.sqrt(Math.max(0, radius * radius - aside * aside)))
    return true
  }
  way.multiplyScalar(radius / Math.max(Math.sqrt(distanceSq), 1e-4) - 1)
  return true
}

function solids(obstacles: readonly Obstacle[]): readonly Solid[] {
  return obstacles.map(obstacle => ({
    ...obstacle, crest: null, full: obstacle.radius, from: new T.Vector3(), along: new T.Vector3(),
    inverseLengthSq: obstacle.to ? 1 / obstacle.offset.distanceToSquared(obstacle.to) : 0,
  }))
}

/** What a skirt panel has to know about its cut and the hips below it. */
function hung(root: T.Vector3, segments: readonly T.Vector3[], side: T.Vector3): Panel {
  const away = (p: T.Vector3): number => p.x * side.x + (p.z - HIPS_Z) * side.z
  const reach = new Float32Array(REACH_STEPS), at = root.clone()
  let link = 0, left = segments[0].length()
  for (let i = 0; i < REACH_STEPS; i++) {
    const y = root.y - i * REACH_STEP
    while (at.y > y && link < segments.length) {
      const step = Math.min(left, 0.001)
      at.addScaledVector(segments[link], step / segments[link].length())
      left -= step
      if (left <= 1e-6 && ++link < segments.length) left = segments[link].length()
    }
    // The cut already stands clear of her at the belt. Further down it may come as close as she reaches.
    reach[i] = Math.min(away(at), hipGirth(side.x, y, side.z) + 0.012)
  }
  return {
    side, axis: new T.Vector3().crossVectors(DOWN, side), lift: SKIRT_LIFT - segments[0].angleTo(DOWN), wall: new T.Plane(),
    flare: segments.map(segment => Math.atan2(segment.dot(side), -segment.y)), out: away(root), height: root.y, reach,
  }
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
    const spot = a.clone().lerp(b, across).setLength(T.MathUtils.lerp(a.length(), b.length(), across)).add(middle)
    // There is no joint at the tip. The last bone carries the entire hem.
    const joint = Math.min(link, left.joints.length - 1)
    return { share: T.MathUtils.smoothstep(across, 0, 1), fromLeft: spot.clone().sub(left.nodes[joint]), fromRight: spot.sub(right.nodes[joint]) }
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
  private readonly thighs: readonly Solid[]
  private readonly legs: readonly Solid[]
  private readonly cuffs: ReturnType<typeof sleeves>
  /** What a cape falls behind. */
  private readonly capeLimbs = limbs([['hips', 'thigh', 0.13, [0.04, 0.14]], ['thigh', 'shin', 0.1], ['shin', 'foot', 0.075]])
  private readonly gather: number
  private readonly anchor = new T.Vector3()
  private readonly transport = new T.Quaternion()
  private readonly chest = new T.Vector3()
  private readonly up = new T.Vector3()
  /** What a skirt is pulled by, in world axes, with her weight as 1, and the way it falls, seen from her hips, as an angle. */
  private readonly pull = new T.Vector3(0, -1, 0)
  private readonly fallen = new T.Quaternion()
  private readonly leaning = new T.Vector3()
  /** How a raised thigh turns the panel at hand forward. */
  private readonly taken = new T.Quaternion()
  private readonly flat = new T.Quaternion()
  private readonly edge = new T.Quaternion()
  /** Whether she squats with her knees apart, and how far the cloth has gone down behind her thighs for it, 0 to 1. */
  private squats = false
  private squat = 0
  private readonly crests = [new T.Vector3(), new T.Vector3()]
  /** How much of the cloth lies on both thighs, 0 to 1. */
  private spent = 0
  private readonly supports = SIDES.map(side => ({
    side, sign: sideSign(side), thigh: new T.Vector3(), angle: 0, elbow: new T.Vector3(), pressure: 0,
  }))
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
    const strand = (joints: string[], tip: T.Vector3 | null, stiffness: number, phase: number, base: Strand['base'] = 'head', feel = HAIR, side: T.Vector3 | null = null, girth = 0): Strand => {
      const points = joints.map(joint => rig.rest(joint))
      const segments = points.slice(1).map((p, i) => new T.Vector3().subVectors(p, points[i]))
      // Without a tip of its own, the last link goes on like the one before.
      segments.push(tip ?? segments[segments.length - 1].clone())
      const nodes = points.map(p => p.clone())
      nodes.push(points.at(-1)!.clone().add(segments.at(-1)!))
      const turn = new T.Quaternion()
      const panel = side && hung(points[0], segments, side)
      return { joints, base, segments, nodes, previous: nodes.map(p => p.clone()), stiffness, feel, girth, phase, limbs: null, touched: false, panel, out: new T.Vector3(), carried: 0, turn, turns: joints.map(() => side ? new T.Quaternion() : turn), bent: joints.map(() => new T.Quaternion()), round: { much: 0, beside: 0, grows: 0 }, seen: nodes.map(() => ({ at: new T.Vector3(), pace: -1 })) }
    }
    const tie = (left: Strand, right: Strand): Tie => (
      { left, right, gaps: right.nodes.map((node, link) => node.distanceTo(left.nodes[link])), spots: right.nodes.map(() => []) }
    )
    const tail = (lane: string): string[] => [1, 2, 3, 4, 5].map(i => `tail${lane}${i}`)
    // The root follows the head, but the plait hangs down the chest even when she looks sideways.
    this.hair = rig.has('braidL1') ? SIDES.map((side, i) =>
      strand([1, 2, 3, 4, 5, 6, 7].map(link => `braid${side}${link}`), null, 0.22, i * 1.1, 'chest', BRAID, null, 0.026)
    ) : rig.has('tailM1') ? [
      strand(tail('M'), new T.Vector3(0, -0.075, -0.008), 0.03, 0),
      strand(tail('L'), new T.Vector3(0.004, -0.07, -0.008), 0.034, 1.1),
      strand(tail('R'), new T.Vector3(-0.004, -0.07, -0.008), 0.034, 2.2),
    ] : []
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
      const hangs = strand(joints, null, hold, i * 0.7, base.toLowerCase() as Strand['base'], feel, null, girth)
      if (hangs.base !== 'hips') hangs.limbs = limbs(name.includes('_sleeve') ? SLEEVED : ARMS)
      return [hangs]
    })
    // A split dress has two separate sheets. Joining their sides would close the slits.
    for (const left of skirt) {
      if (!left.joints[0].endsWith('L_1')) continue
      const partner = left.joints[0].replace('L_1', 'R_1')
      seams.push(tie(left, skirt.find(chain => chain.joints[0] === partner)!))
    }
    for (const { left, right, spots } of seams) for (const [link, row] of spots.entries()) row.push(...spotsBetween(left, right, link, skirt))
    this.skirt = { chains: skirt, ties: seams, bunch: 0.6, stretch: 1.5 }
    this.thighs = skirt.length ? solids(THIGHS) : []
    this.legs = skirt.length ? [...this.thighs, ...solids(LEGS)] : []
    // Follow the fitted seat with the rear contacts only. The shared thigh
    // capsules still support the front of the skirt at the original pivots.
    if (rig.has('briefL')) {
      for (const solid of this.legs) if (solid.joint === 'hips') solid.offset = solid.offset.clone().setZ(0.024)
    }
    // A wide, flared hem only yields at the point of contact. Pulling the
    // whole supporting chain inward would collapse the flare onto the leg.
    const waist = rig.rest('hips')
    let flare = 0
    for (const chain of skirt) {
      const hem = chain.nodes.at(-1)!
      flare = Math.max(flare, Math.hypot(hem.x - waist.x, hem.z - waist.z))
    }
    this.gather = 1 - T.MathUtils.smoothstep(flare, 0.27, 0.32)
    this.cuffs = skirt.length && this.gather ? sleeves() : []
    this.all = [...this.hair, ...this.cape.chains, ...this.veil.chains, ...skirt, ...this.loose]
  }

  /** Starts anew, with nothing left of what she did before. */
  reset(): void {
    this.fresh = true
    this.accumulated = 0
    this.last = SUBSTEP
    this.time = 0
  }

  /**
   * `facing` maps skater space to world axes. `wind` is air speed and `push` the acceleration felt in the skater's frame. `deck` is a board under her feet.
   */
  update(dt: number, facing: T.Quaternion, wind: T.Vector3, push: T.Vector3, deck: Deck | null = null): void {
    const { hair, cape, veil, skirt, loose, body, legs } = this
    if (this.rig.has('briefL')) this.fitBriefs()
    if (skirt.chains.length) {
      this.pull.set(0, -GRAVITY, 0).addScaledVector(push, -SKIRT.jolt).addScaledVector(wind, SKIRT.drag * TRAIL).divideScalar(GRAVITY)
      if (this.fresh) this.squats = false
      this.placeSkirt(facing, this.fresh ? 1 : 1 - Math.exp(-dt / FALL_DELAY))
      this.squats &&= deck !== null
      this.squat = this.fresh ? Number(this.squats) : T.MathUtils.clamp(this.squat + (this.squats ? dt : -dt) / SQUAT_TIME, 0, 1)
      // Once it goes down, a thigh lets cloth out behind it and no longer on top.
      for (const leg of legs) {
        if (!leg.joint.startsWith('thigh')) continue
        const crest = leg.joint.endsWith('L') ? this.crests[0] : this.crests[1]
        leg.crest = this.squat > 0.3 ? crest.copy(this.up).addScaledVector(leg.along, -this.up.dot(leg.along) / leg.along.lengthSq()).normalize() : null
      }
    }
    for (const strand of this.all) {
      if (strand.panel && !this.fresh) this.carry(strand, facing)
      else this.follow(strand, facing)
    }
    if (this.fresh) {
      this.fresh = false
      for (const strand of this.all) this.settle(strand)
      for (const { seen } of this.all) for (const last of seen) last.pace = -1
      // A paused first frame has no integration step. Start at rest outside
      // the body, without converting the correction to velocity on resume.
      if (!dt) {
        this.fitSkirt(deck, facing)
        for (const { nodes, previous } of skirt.chains) for (let i = 1; i < nodes.length; i++) previous[i].copy(nodes[i])
      }
    }
    this.accumulated = Math.min(this.accumulated + dt, 0.05)
    this.place(body, facing)
    if (cape.chains.length) this.placeLimbs(this.capeLimbs, 'chest', facing)
    for (const { joints, base, limbs } of loose) if (limbs) this.placeLimbs(limbs, joints[0].includes('_sleeve') ? null : base, facing)
    const substep = Math.min(SUBSTEP, dt)
    while (dt > 0 && this.accumulated >= substep) {
      this.accumulated -= substep
      this.time += substep
      for (const strand of hair) this.advance(strand, wind, push, body, substep)
      for (const strand of loose) this.advance(strand, wind, push, body, substep, strand.limbs)
      this.wave(cape, wind, push, body, substep, this.capeLimbs)
      this.wave(veil, wind, push, body, substep)
      this.wave(skirt, wind, push, legs, substep)
      this.fitSkirt(deck, facing)
      this.last = substep
    }
    if (dt > 0) {
      this.ease(facing, dt)
      for (const strand of cape.chains) this.calm(strand, facing, dt)
      for (const strand of loose) if (strand.limbs) this.calm(strand, facing, dt)
    }
    const inverse = facing.clone().invert()
    for (const strand of this.all) this.pose(strand, inverse)
  }

  /** A thigh can push a panel out on its other side within one step. Seen from her hips, the cloth gathers speed for that and slows down again. */
  private ease(facing: T.Quaternion, dt: number): void {
    const { way, spot } = this, turn = this.rotation.multiplyQuaternions(facing, this.rig.turn('hips')), back = this.transport.copy(turn).invert()
    const near = 1 - 0.5 ** (dt * 60)
    for (const { nodes, previous, seen } of this.skirt.chains) for (let i = 1; i < nodes.length; i++) {
      const last = seen[i]
      way.subVectors(nodes[i], nodes[0]).applyQuaternion(back)
      const gap = spot.subVectors(way, last.at).length(), step = Math.min(gap, Math.max(EASY_PACE * dt, gap * near), (last.pace + QUICKENS * dt) * dt)
      if (last.pace >= 0 && step < gap) {
        // Keep the swing it has. Only the push is spread over the next pictures.
        spot.multiplyScalar(step / gap - 1).applyQuaternion(turn)
        nodes[i].add(spot)
        previous[i].add(spot)
      }
      last.pace = last.pace < 0 ? 0 : Math.min(step, gap) / dt
    }
    // An arm that presses the cloth down holds it at once.
    if (this.cuffs.length) this.pressSleeves()
    for (const { nodes, seen } of this.skirt.chains) for (let i = 1; i < nodes.length; i++) seen[i].at.subVectors(nodes[i], nodes[0]).applyQuaternion(back)
  }

  /** Cloth that is caught between limbs never comes to rest. It settles if it keeps part of the way to where it was in the last picture, seen from what it hangs on. */
  private calm(strand: Strand, facing: T.Quaternion, dt: number): void {
    const { way } = this, { nodes, previous, seen } = strand, turn = this.rotation.multiplyQuaternions(facing, this.rig.turn(strand.base)), back = this.transport.copy(turn).invert(), stays = CALMS ** (dt * 60)
    for (let i = 1; i < nodes.length; i++) {
      const last = seen[i]
      if (strand.touched && last.pace >= 0) {
        way.copy(last.at).applyQuaternion(turn).add(nodes[0]).sub(nodes[i]).multiplyScalar(stays)
        nodes[i].add(way)
        previous[i].add(way)
      }
      last.pace = 0
      last.at.subVectors(nodes[i], nodes[0]).applyQuaternion(back)
    }
    strand.touched = false
  }

  private fitSkirt(deck: Deck | null, facing: T.Quaternion): void {
    if (!this.skirt.chains.length) return
    const passes = this.cuffs.length && this.pressSleeves() ? 2 : 1
    for (let pass = 0; pass < passes; pass++) {
      if (pass) this.pressSleeves()
      this.clear(this.skirt, this.legs)
      this.clearTorso(this.skirt)
    }
    if (deck) this.drape(this.skirt, deck, facing)
  }

  /** Gather the free rows under an arm, feathering pressure across adjacent
   * pleats. Leave the waistband sewn in place and the knees supporting it. */
  private pressSleeves(): boolean {
    const { cuffs, skirt, way, gather, thighs } = this
    let pressed = false
    for (const { nodes } of skirt.chains) for (let i = 1; i < nodes.length; i++) {
      const node = nodes[i]
      // A hand on her hip presses the cloth onto her thigh and not into it.
      let free = Infinity
      for (const { from, along, inverseLengthSq } of thighs) {
        way.subVectors(node, from)
        free = Math.min(free, way.addScaledVector(along, -T.MathUtils.clamp(way.dot(along) * inverseLengthSq, 0, 1)).length() - THIGH)
      }
      for (const { from, along, inverseLengthSq, inside, room } of cuffs) {
        way.subVectors(node, from)
        way.addScaledVector(along, -T.MathUtils.clamp(way.dot(along) * inverseLengthSq, 0, 1))
        const depth = way.dot(inside)
        if (depth >= room) continue
        const across = way.addScaledVector(inside, -depth).lengthSq(), edge = room + 0.117
        if (across >= edge * edge) continue
        const push = Math.min(Math.max(free, 0), gather * (room - depth) * (1 - T.MathUtils.smoothstep(Math.sqrt(across), room * 0.68, edge)))
        free -= push
        node.addScaledVector(inside, push)
        // The last bone carries the tip, which has no joint of its own.
        if (i === nodes.length - 1) nodes[i - 1].addScaledVector(inside, push)
        pressed = true
      }
    }
    return pressed
  }

  private fitBriefs(): void {
    const { rig, rotation } = this
    for (const side of SIDES) {
      rotation.copy(rig.turn('hips')).invert().multiply(rig.turn(`thigh${side}`))
      rig.bend(`brief${side}`, halfHipTurn(rotation))
    }
  }

  /** Cloth on a limb falls to the back of `base`, or to the side of the arm that it is sewn to. */
  private placeLimbs(parts: readonly Limb[], base: string | null, facing: T.Quaternion): void {
    for (const part of parts) {
      const { from, along, back, joint, end } = part
      from.copy(this.rig.position(joint))
      along.copy(this.rig.position(end)).sub(from)
      part.inverseLengthSq = 1 / along.lengthSq()
      back.set(0, 0, 1).applyQuaternion(this.rig.turn(joint === 'hips' ? joint : base ?? `armTwist${joint.at(-1)}`))
      if (base === 'head') part.lifts = T.MathUtils.smoothstep(this.spot.set(0, 1, 0).applyQuaternion(this.rig.turn('head')).dot(along) * Math.sqrt(part.inverseLengthSq), -0.4, 0)
      // Over a knee that is bent back, it lies on the calf.
      if (joint.startsWith('shin')) back.add(this.spot.set(0, 0, 1).applyQuaternion(this.rig.turn(joint)))
      back.addScaledVector(along, -back.dot(along) * part.inverseLengthSq).normalize().applyQuaternion(facing)
      from.applyQuaternion(facing)
      along.applyQuaternion(facing)
    }
  }

  /** Moves a point of the cloth behind the limbs that it touches, if it does. One that is far in front of a limb stays there,
   * and a loose piece also where it lies against the front. */
  private fallBehind(point: T.Vector3, parts: readonly Limb[]): boolean {
    const { way } = this, loose = parts !== this.capeLimbs
    let touched = false
    for (const { from, along, back, radius, beside: [all, none], inverseLengthSq, lifts } of parts) {
      if (!lifts) continue
      way.subVectors(point, from)
      way.addScaledVector(along, -T.MathUtils.clamp(way.dot(along) * inverseLengthSq, 0, 1))
      const depth = way.dot(back)
      if (Math.abs(depth) >= 2 * radius) continue
      const across = way.addScaledVector(back, -depth).length()
      if (across >= none) continue
      const side = loose && depth < -0.4 * radius ? -1 : 1, sunk = radius - depth * side
      if (sunk <= 0) continue
      let out = sunk * (1 - T.MathUtils.smoothstep(across, all, none))
      if (loose) out = lifts * Math.min(out, YIELDS)
      else out *= T.MathUtils.smoothstep(depth, -2 * radius, -radius)
      point.addScaledVector(back, out * side)
      touched = true
    }
    return touched
  }

  private place(solids: readonly Solid[], facing: T.Quaternion): void {
    const { rig, rotation } = this
    for (const { joint, offset, to = offset, from, along } of solids) {
      rotation.multiplyQuaternions(facing, rig.turn(joint))
      from.copy(offset).applyQuaternion(rig.turn(joint)).add(rig.position(joint)).applyQuaternion(facing)
      along.subVectors(to, offset).applyQuaternion(rotation)
    }
  }

  /** Where the knees lift the skirt and where an elbow reaching for the board holds it down. */
  private placeSkirt(facing: T.Quaternion, sooner: number): void {
    const { rig, legs, upright, spot, way } = this
    this.place(legs, facing)
    if (this.cuffs.length) placeSleeves(this.cuffs, rig, facing)
    this.up.set(0, 1, 0).applyQuaternion(rig.turn('hips')).applyQuaternion(facing)
    this.chest.set(0, 0.076, -0.032).applyQuaternion(rig.turn('chest')).add(rig.position('chest')).applyQuaternion(facing)
    upright.copy(rig.turn('hips')).invert()
    const lean = this.way.copy(this.pull).applyQuaternion(this.rotation.copy(facing).multiply(rig.turn('hips')).invert())
    const weight = lean.length(), angle = weight > 1e-3 ? DOWN.angleTo(lean) : 0
    // Without weight, or upside down, the cut keeps its shape.
    const fall = Math.min(angle, FALL_HOLDS) * (1 - T.MathUtils.smoothstep(angle, FALL_HOLDS, FALL_ENDS)) * Math.min(1, weight)
    lean.setY(0)
    if (lean.lengthSq() > 1e-8) lean.setLength(fall)
    this.leaning.lerp(lean, sooner)
    this.spent = 1
    let deep = Math.PI, apart = Math.PI, bent = Math.PI
    for (const support of this.supports) {
      const { side, thigh, elbow } = support
      thigh.copy(DOWN).applyQuaternion(rig.turn(`thigh${side}`)).applyQuaternion(upright)
      support.angle = DOWN.angleTo(thigh)
      this.spent *= T.MathUtils.smoothstep(support.angle, 0.3, 1.4)
      deep = Math.min(deep, support.angle)
      apart = Math.min(apart, Math.atan2(thigh.x * support.sign, -thigh.z))
      bent = Math.min(bent, way.copy(DOWN).applyQuaternion(rig.turn(`shin${side}`)).applyQuaternion(upright).angleTo(thigh) - Math.PI / 2)
      const room = legRoom(support.angle), seat = seatRoom(support.angle)
      for (const leg of legs) if (leg.slim && Math.sign(leg.offset.x) === support.sign) leg.radius = T.MathUtils.lerp(leg.slim, leg.full, leg.joint === 'hips' ? seat : room)
      // A knee pointing straight up has no preferred side.
      thigh.setY(0).divideScalar(Math.max(thigh.length(), 0.25))
      elbow.subVectors(rig.position(`fore${side}`), rig.position('hips')).applyQuaternion(upright)
      spot.copy(rig.position(`fore${side}`)).applyQuaternion(facing)
      let gap = Infinity
      for (const leg of legs) {
        if (!leg.to) continue
        way.subVectors(spot, leg.from)
        way.addScaledVector(leg.along, -T.MathUtils.clamp(way.dot(leg.along) * leg.inverseLengthSq, 0, 1))
        gap = Math.min(gap, way.lengthSq())
      }
      // The elbow can flatten a fold, but not reverse it underneath the knee.
      // Release it altogether where the arm is pinned to the leg.
      support.pressure = 0.42 * T.MathUtils.smoothstep((elbow.lengthSq() + gap) / 2, 0.205 ** 2, 0.225 ** 2)
    }
    this.squats = this.squats ? deep > SQUAT.until : deep > SQUAT.from && apart > SQUAT.apart && bent > SQUAT.bent
  }

  private wave(sheet: Sheet, wind: T.Vector3, push: T.Vector3, solids: readonly Solid[], substep: number, parts: readonly Limb[] | null = null): void {
    for (const chain of sheet.chains) this.advance(chain, wind, push, solids, substep, parts)
    this.knit(sheet)
    if (!parts) return
    // Nor may a limb slip through between two chains.
    const { spot, before } = this
    for (const { left, right, gaps } of sheet.ties) for (let link = 1; link < gaps.length; link++) {
      const a = left.nodes[link], b = right.nodes[link]
      this.fallBehind(spot.addVectors(a, b).divideScalar(2), parts)
      spot.sub(before.addVectors(a, b).divideScalar(2))
      a.add(spot)
      b.add(spot)
    }
  }

  /** A fast spin can pass a leg right through the cloth in one frame. Carry
   * both Verlet positions with the sewn edge, retaining some angular lag
   * without turning the displacement of the waistband into a gust. */
  private carry(strand: Strand, facing: T.Quaternion): void {
    const { anchor, transport } = this
    const { nodes, previous, turn } = strand
    anchor.copy(nodes[0])
    transport.copy(turn).invert()
    this.follow(strand, facing)
    transport.premultiply(turn).slerp(IDENTITY, 0.15)
    for (let i = 1; i < nodes.length; i++) {
      nodes[i].sub(anchor).applyQuaternion(transport).add(nodes[0])
      previous[i].sub(anchor).applyQuaternion(transport).add(nodes[0])
    }
  }

  /** Hangs a strand from where its joint is in this frame, and turns the shape it has at rest. Thighs take along the cloth that lies on them. */
  private follow(strand: Strand, facing: T.Quaternion): void {
    const { joints, nodes, base, panel, turn } = strand
    const { rig, rotation, spot, up } = this
    turn.copy(facing).multiply(rig.turn(base))
    const root = nodes[0]
    if (!panel) {
      root.copy(rig.position(joints[0])).applyQuaternion(facing)
      return
    }
    // Always start at the sewn edge, not the position put back on the rig last frame.
    root.subVectors(rig.rest(joints[0]), rig.rest(base)).applyQuaternion(rig.turn(base)).add(rig.position(base)).applyQuaternion(facing)
    const { side: covers, axis, wall } = panel
    // A plane from the waistband past the ribs keeps a fold on its own side even
    // if a single frame of a flip takes it right through the centre of the body.
    const normal = wall.normal.copy(covers)
    if (strand.feel !== SKIRT) normal.setX(0).normalize() // Both edges of a split panel face the same way.
    normal.applyQuaternion(turn)
    spot.subVectors(this.chest, root)
    const slope = Math.max(0.3, (spot.dot(normal) + CHEST_ROOM) / Math.max(0.14, spot.dot(up)))
    normal.addScaledVector(up, -slope).normalize()
    wall.constant = -normal.dot(root)
    // In her lap the thigh comes up to the belt. At the corner of her hip it hardly does.
    if (this.squat < 1) this.liftWaist(root, normal, 1 - 0.9 * T.MathUtils.smoothstep(Math.abs(covers.x), 0.5, 0.85))
    // Sample each panel halfway out from the belt, where a rolled-up fold meets the sleeve.
    spot.copy(covers).multiplyScalar(0.23).setY(0.15)
    let lift = 0, press = 0, innermost = -Math.PI, run = Infinity
    const taken = this.taken.identity(), { round } = strand
    round.much = 0
    for (const { sign, thigh, angle, elbow, pressure } of this.supports) {
      const near = T.MathUtils.clamp(0.5 + covers.x * sign * 1.2, 0, 1)
      // However she flies, the cloth over a hanging thigh falls no further in than the thigh itself.
      const along = Math.atan2(thigh.dot(covers) * Math.max(Math.sin(angle), 0.25), Math.cos(angle))
      innermost = Math.max(innermost, T.MathUtils.lerp(-Math.PI, along, T.MathUtils.smoothstep(near, 0.2, 0.45) * (1 - T.MathUtils.smoothstep(angle, 0.5, 1))))
      // On the inside a panel lies along the thigh. On the outside it crosses it, and falls where the thigh ends below it.
      const ahead = thigh.dot(covers), beside = sign * (thigh.x * covers.z - thigh.z * covers.x), outer = beside > 0 ? 1 : 0
      const onto = (1 - this.squat) * angle * near * T.MathUtils.smoothstep(ahead, outer ? 0.25 : 0.6, outer ? 0.7 : 0.97)
      lift += onto
      if (outer && onto > 0.05) {
        const off = beside * panel.out - 0.08 * Math.abs(thigh.z)
        run = Math.min(run, Math.max(0, THIGH + EDGE - off) / Math.max(beside, 0.05))
        if (onto > Math.abs(round.much)) {
          round.much = sign * onto
          round.beside = off
          round.grows = beside
        }
        // It also takes the corner of the skirt forward with it.
        taken.setFromUnitVectors(covers, this.way.copy(thigh).normalize().lerp(covers, 1 - TAKEN * T.MathUtils.smoothstep(onto, 0.2, 1.2)).normalize())
      }
      const contact = 1 - T.MathUtils.smoothstep(spot.distanceToSquared(elbow), 0.07 ** 2, 0.2 ** 2)
      press = Math.max(press, pressure * contact)
    }
    // Two raised knees lift one panel together; composing their rotations twists it inside out.
    const raised = Math.min(lift, panel.lift)
    press *= T.MathUtils.smoothstep(raised, 0, 0.7)
    this.drop(strand, panel, raised, press, innermost, run)
    turn.multiply(rotation.setFromAxisAngle(axis, T.MathUtils.lerp(raised, -0.55, press)))
    strand.carried = Math.min(lift, 1) * (1 - press)
    strand.out.copy(covers).applyQuaternion(turn)
  }

  /** The way every segment of a panel wants to hang: on her hips as far as they stand out, straight down from there, and over a raised thigh. */
  private drop({ turn, turns, segments }: Strand, { side, axis, flare, out, height, reach }: Panel, raised: number, press: number, innermost: number, run: number): void {
    const { leaning, fallen, rotation } = this, inward = leaning.dot(side), along = -leaning.dot(axis), keep = 1 - SPENT * this.spent, rounder = ROUNDS_OUT * Math.max(this.spent, T.MathUtils.smoothstep(-inward, 0.15, 0.6))
    let away = out, y = height, gone = 0
    for (const [i, link] of turns.entries()) {
      const length = segments[i].length()
      // A panel that no thigh lifts may fall inward. One that is lifted only a little comes back out first.
      const held = raised * (1 - T.MathUtils.smoothstep(gone + length / 2, run - 0.02, run + 0.03))
      let angle = flare[i] * keep + Math.max(inward, T.MathUtils.lerp(Math.min(inward, 0), held, T.MathUtils.smoothstep(held, 0, 0.3)))
      gone += length
      if (i) angle = Math.max(angle, innermost)
      const meets = (share: number): boolean => {
        const depth = T.MathUtils.clamp((height - y + length * share * Math.cos(angle)) / REACH_STEP, 0, REACH_STEPS - 1.001), row = Math.floor(depth)
        return away + length * share * Math.sin(angle) < T.MathUtils.lerp(reach[row], reach[row + 1], depth - row) + rounder * Math.min(1, depth / 8) - 0.001
      }
      while (angle < 1.5 && (meets(0.5) || meets(1))) angle += 0.04
      away += length * Math.sin(angle)
      y -= length * Math.cos(angle)
      link.copy(turn).multiply(this.taken).multiply(fallen.setFromAxisAngle(side, along * SWAYS[Math.min(i, SWAYS.length - 1)]))
      link.multiply(rotation.setFromAxisAngle(axis, T.MathUtils.lerp(angle - flare[i], -0.55, press)))
    }
  }

  /** Lift the first free row over the thigh. Nearest-point contact can push it underneath when the knee rises past the belt. */
  private liftWaist(node: T.Vector3, normal: T.Vector3, share: number): void {
    const { direction: axis, hang: crest, way, up } = this
    const slide = this.spot.copy(up).addScaledVector(normal, -up.dot(normal)).normalize()
    let lift = 0
    for (const leg of this.thighs) {
      axis.copy(leg.along).normalize()
      const slope = axis.dot(up)
      if (slope <= LIFT_START) continue
      crest.copy(up).addScaledVector(axis, -slope).normalize()
      way.subVectors(node, leg.from)
      way.addScaledVector(axis, -T.MathUtils.clamp(way.dot(axis), 0, leg.along.length()))
      const height = way.dot(crest)
      const across = way.addScaledVector(crest, -height).length()
      const radius = leg.radius + FOLD_ROOM
      if (across >= radius) continue
      const rise = Math.sqrt(radius * radius - across * across) - height
      if (rise <= 0) continue
      const contact = T.MathUtils.smoothstep(slope, LIFT_START, LIFT_FULL) * T.MathUtils.smoothstep(radius - across, 0, CONTACT_EDGE)
      // Slide up the outside of the torso, not back through the stomach.
      const travel = rise / Math.max(0.35, slide.dot(crest))
      // Pulled up steeply, a thigh takes the whole waist with it. Otherwise the cloth would slip behind it.
      lift = Math.max(lift, contact * Math.min(WAIST_RISE, travel) * (1 - this.squat) * T.MathUtils.lerp(share, 1, T.MathUtils.smoothstep(slope, STEEP, STEEP + 0.2)))
    }
    node.addScaledVector(slide, lift)
  }

  /** Neighbour tension and thigh contact can both push a free pleat back through the shirt. */
  private clearTorso({ chains }: Sheet): void {
    for (const { nodes, panel } of chains) {
      const { wall } = panel!
      for (let i = 1; i < nodes.length; i++) {
        const depth = SHIRT_ROOM - wall.distanceToPoint(nodes[i])
        if (depth > 0) nodes[i].addScaledVector(wall.normal, depth)
      }
    }
  }

  private settle(strand: Strand): void {
    for (const [i, segment] of strand.segments.entries()) strand.nodes[i + 1].copy(segment).applyQuaternion(strand.turns[i]).add(strand.nodes[i])
    for (const [i, node] of strand.nodes.entries()) strand.previous[i].copy(node)
  }

  private advance(strand: Strand, wind: T.Vector3, push: T.Vector3, solids: readonly Solid[], substep: number, parts: readonly Limb[] | null = null): void {
    const { nodes, previous, segments, feel, girth, turns, out, carried } = strand, share = substep / SUBSTEP, glide = feel.glide ** share * substep / this.last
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
    let touched = false
    for (let solve = 0; solve < SOLVES; solve++) {
      for (const [i, segment] of segments.entries()) {
        const a = nodes[i], b = nodes[i + 1]
        // Near the band the hair keeps its combed direction. Toward the tip it only follows.
        const hold = 1 - (1 - strand.stiffness / (1 + i * 1.6)) ** share
        hang.copy(segment).applyQuaternion(turns[i])
        const length = segment.length()
        if (carried && i === segments.length - 1) {
          const slack = Math.max(0, hang.dot(out) - HEM_CLEARANCE * length)
          hang.addScaledVector(out, -Math.min(slack, HEM_DROP * length) * carried)
        }
        b.lerp(direction.addVectors(a, hang), hold)
        for (const solid of solids) if (wayOut(b, solid, way, girth)) b.add(way)
        if (parts) {
          // A narrow limb fits between two nodes. The middle of the segment moves half as far as its end.
          const { spot } = this
          touched = this.fallBehind(spot.addVectors(a, b).divideScalar(2), parts) || touched
          b.copy(spot.multiplyScalar(2).sub(a))
          touched = this.fallBehind(b, parts) || touched
        }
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
    // It lies against the limb and does not bounce off.
    if (!touched) return
    for (let i = 1; i < nodes.length; i++) previous[i].lerp(nodes[i], RUBS)
    strand.touched = true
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
        const hem = link === left.joints.length
        const joint = hem ? link - 1 : link
        const a = left.nodes[joint], b = right.nodes[joint]
        for (const { share, fromLeft, fromRight } of row) {
          // The mesh blends its points the same way. Moving the two nodes
          // by these shares moves the blended spot by exactly `way`.
          spot.copy(fromLeft).applyQuaternion(left.bent[link - 1]).add(a)
          if (share) spot.lerp(other.copy(fromRight).applyQuaternion(right.bent[link - 1]).add(b), share)
          for (const solid of solids) {
            if (!wayOut(spot, solid, way, hem ? HEM_ROOM : 0)) continue
            const whole = (1 - share) ** 2 + share ** 2
            const l = (1 - share) / whole, r = share / whole
            a.addScaledVector(way, l)
            b.addScaledVector(way, r)
            if (hem) {
              // Move the guide with the joint to preserve the terminal angle.
              left.nodes[link].addScaledVector(way, l)
              right.nodes[link].addScaledVector(way, r)
            }
            spot.add(way)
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
    // In a darkslide the board lies upside down under her, and its other side is the one that holds the cloth up.
    const side = spot.copy(this.rig.position('hips')).applyQuaternion(facing).sub(way).applyQuaternion(upright).y < 0 ? -1 : 1
    const above = this.hang.set(0, side, 0).applyQuaternion(rotation)
    for (const { nodes } of chains) {
      for (let link = 1; link < nodes.length; link++) {
        spot.subVectors(nodes[link], way).applyQuaternion(upright)
        const sunk = DECK_ROOM - side * spot.y
        if (sunk <= 0 || sunk > DECK_DEPTH) continue
        const beside = Math.max(Math.abs(spot.x) - DECK_WIDTH / 2, Math.abs(spot.z) - DECK_LENGTH / 2)
        nodes[link].addScaledVector(above, sunk * (1 - T.MathUtils.smoothstep(beside, 0, DECK_EDGE)))
      }
    }
  }

  /** Turns every segment from its shape at rest to where it points, each starting from the one before. */
  private bend({ segments, nodes, turn, bent, round }: Strand): void {
    const { hang, direction } = this, much = Math.sign(round.much) * Math.min(1, Math.abs(round.much) / 1.2)
    let before = turn, off = round.beside
    for (const [i, segment] of segments.entries()) {
      hang.copy(segment).applyQuaternion(before).normalize()
      direction.subVectors(nodes[i + 1], nodes[i]).normalize()
      bent[i].setFromUnitVectors(hang, direction).multiply(before)
      if (!much) {
        before = bent[i]
        continue
      }
      // The next segment bends from the cloth as it was before its edge went down over the thigh.
      off += round.grows * segment.length()
      before = this.flat.copy(bent[i])
      bent[i].premultiply(this.edge.setFromAxisAngle(direction, much * Math.asin(T.MathUtils.clamp(0.9 * off / (THIGH + 0.01), 0, 1))))
    }
  }

  private pose(strand: Strand, inverse: T.Quaternion): void {
    this.bend(strand)
    for (const [i, joint] of strand.joints.entries()) {
      // A thigh raised above the belt pushes the cloth further out than its links are long.
      if (strand.panel) this.rig.put(joint, this.spot.copy(strand.nodes[i]).applyQuaternion(inverse))
      this.rig.orient(joint, this.rotation.multiplyQuaternions(inverse, strand.bent[i]))
    }
  }
}
