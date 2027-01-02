import type { Figure, Passage, Routine, Turns } from './chain.ts'
import type { Shape } from './course.ts'
import {
  BERT, BIG_SPIN, BOARD_STYLES, BOARD_TUCK, BOARD_ULTIMATES, DUCK, FLYING, FROG, GRAB, INDY, INDY_LOW, INVERT, LAYBACK, MANUAL, MELON, MELON_LOW, METHOD, mix, NOSE_MANUAL, NOSEBONE, PENCIL, PIKE, pose, ROCKET, SPIRE, SPLIT, SPREAD, STALEFISH, STALEFISH_LOW,
  STAND, STRADDLE, STYLES, TAILGRAB, TUCK, ULTIMATES, type Pose, type Style,
} from './moves.ts'
import type { Ride } from './ride.ts'
import type { Stage } from './run.ts'
import { FLYING_KICK, HANDS_DOWN, MARVELS, PHOENIX, PUNCHING, SHINOBI, STAG, STEPPING, TORNADO, WALKING_OVER, WHEELING } from './stunts.ts'
import { TAKES } from './takes.ts'

/** Share of a trick taken from a video at which it is at its widest. */
const WIDEST = 0.45
/** One of the single tricks as a figure: what a person does in the middle of it, or the pose she holds. */
function from(stage: Stage, name: string, lies?: Partial<Turns>): Figure {
  const { pose, take } = STYLES[stage].find(style => style.name === name)!
  return { name, pose: take?.shape(WIDEST, STAND) ?? pose, lies }
}
function figure(name: string, pose: Pose, lies?: Partial<Turns>): Figure {
  return { name, pose, lies }
}

// Ways through the air. She goes on turning the way she already does, so those of one routine share a direction.
const BACK: Passage = { name: 'back tuck', through: TUCK, least: { flip: 0.4 }, more: 'flip' }
const BACK_TWIST: Passage = { name: 'back full', through: PENCIL, least: { flip: 0.2, twist: 1 }, more: 'twist' }
const FRONT: Passage = { name: 'front tuck', through: TUCK, least: { flip: -0.4 }, more: 'flip' }
const FRONT_PIKE: Passage = { name: 'front pike', through: PIKE, least: { flip: -0.4 }, more: 'flip' }
const CORK: Passage = { name: 'cork', through: mix(TUCK, GRAB, 0.55), least: { spin: 1 }, more: 'spin', halfway: { flip: 0.17 } }
const SPIN: Passage = { name: 'spin', through: SPIRE, least: { spin: 1 }, more: 'spin' }
const WHEEL: Passage = { name: 'side flip', through: STRADDLE, least: { roll: 1 }, more: 'roll' }
const BARREL: Passage = { name: 'barrel roll', through: PENCIL, least: { twist: 1 }, more: 'twist' }

/** A swan dive as a diver does it: chest down, both arms wide like wings, legs apart. */
const SWAN = pose({
  hipX: -0.017, hipY: -0.107, hipZ: -0.009, spinePitch: 15, spineYaw: -2, spineRoll: 1, headPitch: -2, headYaw: -6, headRoll: 5,
  L: { swing: -91, out: 46, twist: -2, wrist: 2, palm: 1, footX: 0.572, footY: 0.091, footZ: 0.421, footPitch: 31, footYaw: 41, footRoll: 7, knee: -22, kneel: 0.303 },
  R: { swing: -95, out: 56, twist: -1, wrist: -1, palm: -3, footX: 0.821, footY: 0.305, footZ: 0.105, footPitch: 1, footYaw: 44, footRoll: 6, knee: -18, kneel: 0.486 },
})
/** Lying in the air, as shares of a turn backward: on her back, upside down, and face down with her head ahead. */
const [ON_BACK, INVERTED, DIVING] = [{ flip: 0.22 }, { flip: 0.5 }, { flip: 0.78 }]

const FLIGHTS: readonly Routine[] = [
  { links: [{ figure: from('air', 'eagle'), by: SPIN }, { figure: from('air', 'iron cross', INVERTED), by: BACK }, { figure: figure('superman', FLYING, DIVING), by: BACK_TWIST }], out: BARREL },
  { links: [{ figure: from('air', 'daffy'), by: SPIN }, { figure: from('air', 'attitude'), by: FRONT_PIKE }, { figure: from('air', 'toe touch'), by: CORK }], out: SPIN },
  { links: [{ figure: from('air', 'method'), by: SPIN }, { figure: figure('swan dive', SWAN, DIVING), by: FRONT }, { figure: figure('star', SPREAD, ON_BACK), by: BACK_TWIST }], out: BACK },
  { links: [{ figure: from('air', 'scorpion'), by: SPIN }, { figure: from('air', 'russian split'), by: WHEEL }, { figure: figure('split leap', SPLIT), by: BACK }], out: SPIN },
]

/** The big shapes for which time stops, so that the camera can go around her. None is upside down, because she stays in them for seconds. */
function marvel(name: string, styles: readonly Style[], lies?: Partial<Turns>): Figure {
  const { pose, hold } = styles.find(style => style.name === name)!
  return { name: name.toLowerCase(), pose, hold, lies }
}
const GOLDEN: readonly Routine[] = [
  { links: [{ figure: marvel('Supernova', ULTIMATES), by: SPIN }, { figure: marvel('Comet', ULTIMATES, DIVING), by: BACK }, { figure: marvel('Falling star', ULTIMATES), by: BACK_TWIST }], out: SPIN },
]

// Ways along curved track. Those with a hop take her off it, and the others go round on one skate or over her hands.
/** Tall on one skate, the other at her knee, arms overhead. */
const TALL = pose({ L: { footX: 0.02, footY: 0, footZ: 0, footPitch: 0 } }, STYLES.air.find(({ name }) => name === 'twirl')!.pose)
const PIROUETTE: Passage = { name: 'pirouette', through: TALL, least: { spin: 1 }, more: 'spin' }
const SIT_SPIN: Passage = { name: 'sit spin', through: STYLES.slide.find(({ name }) => name === 'sit spin')!.pose, least: { spin: 1 }, more: 'spin' }
/** Ankles and knees crossed tight in the air, both arms pulled in high across the chest. */
const AXEL_SPIN = pose({
  hipX: -0.015, hipY: -0.103, hipZ: 0.082, spinePitch: 17, spineYaw: -7, spineRoll: -13, headPitch: -9, headRoll: 2,
  L: { swing: 96, out: 33, twist: 37, elbow: 115, footX: 0.266, footY: -0.108, footZ: 0.118, footPitch: 28, footYaw: 2, footRoll: 1, knee: -3, kneel: 0.024 },
  R: { swing: 102, out: 9, twist: 43, elbow: 115, footX: 0.203, footY: 0.274, footZ: -0.087, footPitch: 25, footYaw: 17, footRoll: 7, knee: -23, kneel: 0.121 },
})
const AXEL: Passage = { name: 'axel', through: AXEL_SPIN, least: { spin: 1 }, more: 'spin', hop: 0.8 }
const HOP_CORK: Passage = { ...CORK, hop: 1.1 }
const HOP_BACK: Passage = { name: 'backflip', through: TUCK, least: { flip: 0.9 }, hop: 1.1 }
const HOP_FRONT: Passage = { name: 'webster', through: TAKES.webster.shape(0.5, STAND), least: { flip: -0.9 }, hop: 1 }
const HOP_WHEEL: Passage = { ...WHEEL, hop: 1.05 }
const WALKOVER: Passage = { name: 'walkover', through: TAKES.walkover.shape(0.5, STAND), least: { flip: -0.4 } }

/** Both skates in one line with their heels together, so she glides sideways with her chest open. */
const SPREAD_EAGLE = figure('spread eagle', pose({
  hipX: 0.001, hipPitch: 6, hipYaw: 59, hipRoll: -7, spinePitch: 4, spineYaw: 20, headPitch: 13, headYaw: 44, headRoll: 12,
  L: { swing: -8, out: 38, twist: -62, elbow: 52, wrist: -17, palm: -14, shrug: 11, footX: 0.161, footY: 0.07, footZ: 0.34, footPitch: 4, footYaw: 95, knee: -28, kneel: 0.841 },
  R: { swing: 81, out: 31, twist: 6, elbow: 22, wrist: -17, palm: -9, shrug: 16, footX: 0.12, footY: 0.067, footZ: -0.391, footPitch: 1, footYaw: 4, footRoll: 15, knee: 38 },
}), { spin: 0.25 })
const HANDSTAND: Figure = { ...from('loop', 'handstand', INVERTED), plant: true }

const ON_DECK: readonly Routine[] = [
  {
    links: [
      { figure: from('wall', 'spiral'), by: AXEL }, { figure: from('rail', 'biellmann'), by: PIROUETTE }, { figure: figure('shoot the duck', DUCK), by: SIT_SPIN }, { figure: SPREAD_EAGLE, by: HOP_CORK },
      { figure: from('rail', 'attitude'), by: HOP_BACK }, { figure: from('slide', 'hydroblade'), by: SIT_SPIN }, { figure: from('wall', 'layback'), by: HOP_WHEEL }, { figure: from('rail', 'fishbrain'), by: PIROUETTE },
    ], out: AXEL, round: true,
  },
  {
    links: [
      { figure: SPREAD_EAGLE, by: PIROUETTE }, { figure: from('wall', 'spiral'), by: HOP_FRONT }, { figure: HANDSTAND, by: WALKOVER }, { figure: from('rail', 'attitude'), by: WALKOVER },
      { figure: from('rail', 'biellmann'), by: PIROUETTE }, { figure: from('wall', 'layback'), by: HOP_WHEEL }, { figure: figure('shoot the duck', DUCK), by: HOP_BACK }, { figure: from('slide', 'hydroblade'), by: SIT_SPIN },
    ], out: PIROUETTE, round: true,
  },
]
// On the rail of a loop she stands on one skate. There is enough for one that goes round twice.
const ON_RAIL: readonly Routine[] = [
  {
    links: [
      { figure: from('rail', 'arabesque'), by: AXEL }, { figure: from('rail', 'shoot the duck'), by: HOP_BACK }, { figure: from('rail', 'biellmann'), by: PIROUETTE }, { figure: from('rail', 'fishbrain'), by: SIT_SPIN },
      { figure: from('rail', 'attitude'), by: HOP_WHEEL }, { figure: from('rail', 'makio grind'), by: HOP_CORK },
    ], out: AXEL, round: true,
  },
  {
    links: [
      { figure: from('rail', 'makio grind'), by: PIROUETTE }, { figure: HANDSTAND, by: WALKOVER }, { figure: from('rail', 'attitude'), by: WALKOVER }, { figure: from('rail', 'shoot the duck'), by: SIT_SPIN },
      { figure: from('rail', 'biellmann'), by: HOP_BACK }, { figure: from('rail', 'fishbrain'), by: HOP_CORK },
    ], out: HOP_WHEEL, round: true,
  },
]

// On the board she holds on to it in the figures. In between she turns together with it, or it turns below her.
function boarded(name: string): Figure {
  const { pose, hold } = BOARD_STYLES.air.find(style => style.name === name)!
  return { name, pose, hold }
}
/** A grab in the air, in which the board tilts with her feet. */
function grabbed(name: string, pose: Pose, lies?: Partial<Turns>): Figure {
  return { name, pose, lies, hold: 'feet' }
}
const BOARD_BACK: Passage = { ...BACK, through: BOARD_TUCK }
const BOARD_FRONT: Passage = { ...FRONT, through: BOARD_TUCK }
const BOARD_CORK: Passage = { ...CORK, through: BOARD_TUCK }
const BOARD_SPIN: Passage = { ...SPIN, through: BOARD_TUCK }
/** Her feet let the board turn below her like in one of the single tricks. */
function flipped(name: string): Passage {
  const { pose: through, boardSpin } = BOARD_STYLES.air.find(style => style.name === name)!
  return { name, through, least: {}, boardSpin }
}
const KICKFLIP = flipped('kickflip')
const TRE_FLIP = flipped('360 flip')
const BODY_FLIP: Passage = { name: 'big spin', through: FROG, least: { spin: 1 }, boardSpin: BIG_SPIN }

const BOARD_FLIGHTS: readonly Routine[] = [
  { links: [{ figure: grabbed('method', METHOD), by: BOARD_SPIN }, { figure: grabbed('indy', INDY, INVERTED), by: BOARD_BACK }, { figure: { ...boarded('japan air'), name: 'japan' }, by: BOARD_BACK }], out: BOARD_SPIN },
  { links: [{ figure: grabbed('melon', MELON), by: BOARD_SPIN }, { figure: boarded('christ air'), by: KICKFLIP }, { figure: grabbed('stalefish', STALEFISH), by: BOARD_CORK }], out: TRE_FLIP },
  { links: [{ figure: grabbed('nosebone', NOSEBONE), by: BOARD_SPIN }, { figure: boarded('airwalk'), by: BOARD_SPIN }, { figure: grabbed('tailgrab', TAILGRAB), by: BOARD_FRONT }], out: KICKFLIP },
  { links: [{ figure: grabbed('rocket', ROCKET), by: BOARD_SPIN }, { figure: boarded('benihana'), by: BODY_FLIP }, { figure: grabbed('method', METHOD, INVERTED), by: BOARD_BACK }], out: BOARD_BACK },
]

const BOARD_GOLDEN: readonly Routine[] = [
  { links: [{ figure: marvel('Method', BOARD_ULTIMATES), by: BOARD_SPIN }, { figure: marvel('Rocket air', BOARD_ULTIMATES, DIVING), by: BOARD_BACK }, { figure: marvel('Japan air', BOARD_ULTIMATES), by: BOARD_BACK }], out: TRE_FLIP },
]

const PIVOT: Passage = { name: 'pivot', through: MANUAL, least: { spin: 1 }, more: 'spin' }
const POP_KICKFLIP: Passage = { ...KICKFLIP, hop: 0.6 }
const POP_TRE_FLIP: Passage = { ...TRE_FLIP, hop: 0.7 }
const POP_BACK: Passage = { ...HOP_BACK, through: BOARD_TUCK }
const POP_CORK: Passage = { ...HOP_CORK, through: BOARD_TUCK }
/** The board needs room below her on its way over. */
const HANDPLANT: Passage = { ...WALKOVER, name: 'handplant', through: BOARD_TUCK, hop: 0.4 }
const BOARD_CURVES: readonly Routine[] = [
  {
    links: [
      { figure: figure('manual', MANUAL), by: PIVOT }, { figure: figure('indy', INDY_LOW), by: POP_TRE_FLIP }, { figure: figure('nose manual', NOSE_MANUAL), by: POP_BACK }, { figure: figure('bert', BERT), by: PIVOT },
      { figure: figure('stalefish', STALEFISH_LOW), by: POP_CORK }, { figure: figure('melon', MELON_LOW), by: POP_KICKFLIP }, { figure: figure('layback', LAYBACK), by: PIVOT },
    ], out: POP_KICKFLIP, round: true,
  },
  {
    links: [
      { figure: figure('indy', INDY_LOW), by: POP_KICKFLIP }, { figure: { ...grabbed('invert', INVERT, INVERTED), plant: true }, by: HANDPLANT }, { figure: figure('manual', MANUAL), by: HANDPLANT },
      { figure: figure('stalefish', STALEFISH_LOW), by: POP_TRE_FLIP }, { figure: figure('bert', BERT), by: PIVOT }, { figure: figure('melon', MELON_LOW), by: POP_CORK }, { figure: figure('nose manual', NOSE_MANUAL), by: POP_BACK },
    ], out: PIVOT, round: true,
  },
]

// On foot she shows her figures in the air, and comes down between them on her hands, or on a foot in the middle of a turn.
const LEAP = 1.15
function aloft(name: string, pose: Pose): Figure {
  return { name, pose, air: LEAP }
}
const FRONT_WALKOVER: Passage = { name: 'front walkover', through: WALKING_OVER, least: { flip: -1 } }
const FLIC: Passage = { name: 'back handspring', through: HANDS_DOWN, least: { flip: 1 } }
const CARTWHEEL: Passage = { name: 'cartwheel', through: WHEELING, least: { flip: -1 }, halfway: { twist: 0.25 } }
const SWING: Passage = { name: '540', through: STEPPING, least: { spin: 1 } }

const ON_FOOT: readonly Routine[] = [
  {
    links: [
      { figure: aloft('stag leap', STAG), by: SWING }, { figure: aloft('tornado kick', TORNADO), by: SWING }, { figure: aloft('scorpion', PHOENIX), by: FRONT_WALKOVER }, { figure: aloft('flying kick', FLYING_KICK), by: SWING },
      { figure: { ...from('air', 'toe touch'), air: LEAP }, by: CARTWHEEL }, { figure: { ...from('air', 'eagle'), air: LEAP }, by: FLIC }, { figure: aloft('split leap', SHINOBI), by: FRONT_WALKOVER },
    ], out: FRONT_WALKOVER, round: true,
  },
  {
    links: [
      { figure: aloft('split leap', SHINOBI), by: CARTWHEEL }, { figure: { ...from('air', 'toe touch'), air: LEAP }, by: FLIC }, { figure: aloft('flying kick', FLYING_KICK), by: SWING }, { figure: aloft('flying punch', PUNCHING), by: FRONT_WALKOVER },
      { figure: { ...from('air', 'attitude'), air: LEAP }, by: SWING }, { figure: aloft('scorpion', PHOENIX), by: FLIC }, { figure: aloft('tornado kick', TORNADO), by: SWING }, { figure: aloft('stag leap', STAG), by: CARTWHEEL },
    ], out: FLIC, round: true,
  },
]

const FOOT_FLIGHTS: readonly Routine[] = [
  { links: [{ figure: figure('split leap', SHINOBI), by: SPIN }, { figure: figure('star', SPREAD, ON_BACK), by: BACK }, { figure: figure('flying punch', PUNCHING), by: BACK_TWIST }], out: BACK },
  { links: [{ figure: figure('tornado kick', TORNADO), by: SPIN }, { figure: from('air', 'daffy', INVERTED), by: BACK }, { figure: figure('scorpion', PHOENIX), by: BACK_TWIST }], out: CORK },
  { links: [{ figure: figure('stag leap', STAG), by: SPIN }, { figure: figure('flying kick', FLYING_KICK), by: FRONT_PIKE }, { figure: from('air', 'russian split'), by: CORK }], out: WHEEL },
  { links: [{ figure: figure('flying kick', FLYING_KICK), by: SPIN }, { figure: figure('swan dive', SWAN, DIVING), by: FRONT }, { figure: figure('scorpion', PHOENIX), by: BACK }], out: SPIN },
]

const FOOT_GOLDEN: readonly Routine[] = [
  { links: [{ figure: marvel('Phoenix', MARVELS), by: SPIN }, { figure: marvel('Dragon kick', MARVELS), by: CORK }, { figure: marvel('Shadow dash', MARVELS), by: BACK }], out: BACK_TWIST },
]

/** For the flight off a huge ramp, a golden one, and for curved track. They take turns. The first figure of each is upright, because nothing has turned her yet, and on track they go round and round for as long as it lasts. */
export const ROUTINES: Readonly<Record<Ride, Readonly<Record<'flight' | 'golden' | Shape, readonly Routine[]>>>> = {
  skates: { flight: FLIGHTS, golden: GOLDEN, loop: ON_RAIL, helix: ON_DECK, corkscrew: ON_DECK },
  board: { flight: BOARD_FLIGHTS, golden: BOARD_GOLDEN, loop: BOARD_CURVES, helix: BOARD_CURVES, corkscrew: BOARD_CURVES },
  parkour: { flight: FOOT_FLIGHTS, golden: FOOT_GOLDEN, loop: ON_FOOT, helix: ON_FOOT, corkscrew: ON_FOOT },
}
