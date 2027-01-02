import { GRINDS } from '../src/clips.ts'
import { BALL, LEAPS, RAIL_SLIDES, SIDE_LEAP, SLIDES } from '../src/feet.ts'
import {
  APEX, BOARD_APEX, BOARD_APEX_FAR, BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_CROUCH, BOARD_EXTEND, BOARD_GRABS, BOARD_GRINDS, BOARD_LAND, BOARD_POP, BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW, BOARD_SLIDE, BOARD_STANCE, BOARD_STYLES, boardPush, boardPushTime, boardGrabShape,
  CARVE_RIGHT, DUCK, LAND, LAUNCH, MANUAL, mix, movedOn, NOSE_MANUAL, pose, pushing, RIDE_RIGHT, smooth, STAND, STYLES, stride, strideTime, TRICK_NAMES, TRICK_TAKES, TRICKS, trickShape, waver, type BoardSpin, type Grab, type Pose, type Style, type Trick,
} from '../src/moves.ts'
import type { Stage } from '../src/run.ts'
import { cadence, sprint, trail } from '../src/sprint.ts'
import { STUNTS } from '../src/stunts.ts'
import { VAULTS, vaultShape, type Vault } from '../src/vaults.ts'

/** What the game would report about the run while she does this. */
type Situation = { speed?: number; lean?: number; tilt?: number; trick?: Trick; grab?: Grab; style?: Style; board?: Board; foot?: true }

/** For poses on the skateboard: how the board turns below her, how far her back foot is off it at a time within the round, whether it lies upside down, and whether the round is a jump, in which a board that she takes from her feet comes back. */
type Board = { spin?: BoardSpin; stepped?: (time: number) => number; over?: boolean; jumps?: true }

export type Move = Situation & {
  id: string
  name: string
  group: string
  /** Length of one round. */
  seconds: number
  /** Shape at a time within the round. Null for the title pose, which the game animates itself. */
  shape: ((time: number) => Pose) | null
}

const ROLLING = 12
const HELD_SECONDS = 6
const CRUISE_DRIVE = 0.2
const TRICK_SECONDS = 1.6

function held(id: string, name: string, group: string, pose: Pose, situation: Situation = {}, wobble = 0.35): Move {
  return { id, name, group, seconds: HELD_SECONDS, shape: time => waver({ ...pose }, time, wobble), speed: ROLLING, ...situation }
}

const slug = (name: string): string => name.replaceAll(' ', '-')
const titled = (name: string): string => name[0].toUpperCase() + name.slice(1)

const TAP_GROUPS: Record<Stage, string> = { air: 'Tap tricks', rail: 'Rail tricks', wall: 'Wall tricks', slide: 'Slide tricks', loop: 'Loop tricks' }

/** The trick of a tap. She holds the pose, and for one in which she or the board turns or moves on the bar below runs through it. The floor stands in for the wall. */
function tapped(stage: Stage, style: Style): Move {
  const id = `${stage === 'air' ? '' : `${stage}-`}${slug(style.name)}`, name = titled(style.name), { act, turn, trick, far, boardSpin } = style, take = style.take ?? (trick && TRICK_TAKES[trick]), seconds = take ? take.seconds : TRICK_SECONDS
  // Her height and her turn come and go with a take, so what she does before and after it has to show as well.
  const moving = take ? (share: number) => stage === 'slide' ? mix(DUCK, take.shape(share, STAND), take.shown(share)) : take.shape(share, STAND) : act ?? (boardSpin ? (share: number) => boardSpin.act(turnedBoard(share)) : far && ((share: number) => movedOn(style.pose, far, share)))
  return {
    ...held(id, name, TAP_GROUPS[stage], style.pose, { style }), ...(turn || trick || moving ? { seconds } : {}),
    ...(moving ? { shape: (time: number) => moving(time / seconds) } : {}),
  }
}

function flip(trick: Trick): Move {
  return { id: `flip-${trick}`, name: TRICK_NAMES[trick].replace('!', ''), group: 'Flips', seconds: TRICK_SECONDS, shape: time => trickShape(trick, time / TRICK_SECONDS), speed: ROLLING, trick }
}

/** Arms level and legs a little apart, so that nothing hides any part of the clothes. */
const T_POSE = pose({ both: { footX: 0.11, footYaw: 6, out: 90, swing: 0, elbow: 0, wrist: 0, fist: 0 } })

const PUSH_SECONDS = boardPushTime(0, CRUISE_DRIVE)
const BOARD_GROUP = 'Skateboard'
/** Shares of a jump in which she pops, is at the top, and lands. The board turns in between. */
const JUMP = { top: 0.22, down: 0.72, landed: 0.86 }

function onBoard(id: string, name: string, shape: Pose, situation: Situation = {}): Move {
  return held(`board-${id}`, name, BOARD_GROUP, shape, { board: {}, ...situation }, 0.4)
}

/** A whole jump on the board, from the pop to the landing, with `top` as her shape in the middle of it. */
function jumped(style: Style): Move {
  const { name, pose: top, boardSpin: spin, hold, act, far, take } = style, id = `board-${slug(name)}`, group = 'Skateboard, jumps'
  if (take) return { id, name: titled(name), group, seconds: take.seconds, shape: time => take.shape(time / take.seconds, STAND), speed: ROLLING, board: {}, style }
  const shape = (time: number): Pose => {
    const t = time / TRICK_SECONDS, { top: up, down, landed } = JUMP
    const highest = spin ? spin.act(turnedBoard(t)) : act ? act(turnedBoard(t)) : movedOn(top, far, turnedBoard(t))
    const air = mix(mix(BOARD_POP, highest, smooth(0.08, up, t)), BOARD_EXTEND, smooth(down - 0.14, down, t))
    return mix(mix(BOARD_CROUCH, air, smooth(0, 0.08, t)), mix(BOARD_LAND, BOARD_CROUCH, smooth(landed, 1, t)), smooth(down, landed, t))
  }
  return { id, name: titled(name), group, seconds: TRICK_SECONDS, shape, speed: ROLLING, board: { spin, jumps: true }, style: hold && { name, pose: top, hold } }
}

/** The share of a jump in which the board turns. */
export function turnedBoard(share: number): number {
  return Math.min(1, Math.max(0, (share - 0.14) / (JUMP.down - 0.22)))
}

const FOOT_GROUP = 'On foot'
const LEAP_NAMES = ['Long stride', 'Running leap', 'Tuck jump', 'Hurdle']
const SLIDE_NAMES = ['Hip slide', 'Knee slide', 'Out of a roll', 'Lunge slide']
const RAIL_NAMES = ['Surfing slide', 'Surfing slide, feet together']
/** Seconds for one leap. */
const LEAP_SECONDS = 0.85

function onFoot(id: string, name: string, shape: Pose, situation: Situation = {}, group = FOOT_GROUP): Move {
  return held(`foot-${id}`, name, group, shape, { foot: true, ...situation })
}

function running(name: string, speed: number): Move {
  const seconds = 2 / cadence(speed)
  return { id: `foot-${slug(name.toLowerCase())}`, name, group: FOOT_GROUP, seconds, shape: time => trail(sprint(time / seconds, speed, speed > 12 ? 1 : 0.5), speed, time), speed, foot: true }
}

/** A whole vault, with her hands down halfway through it. */
function vaulted(vault: Vault): Move {
  const shape = (time: number): Pose => {
    const t = 2 * time / TRICK_SECONDS
    return vaultShape(vault, Math.min(1, t), Math.max(0, t - 1), 1)
  }
  return {
    id: `foot-${slug(vault.name)}`, name: titled(vault.name), group: 'On foot, vaults', seconds: TRICK_SECONDS, shape, speed: ROLLING, foot: true,
    ...(vault.turn === 'over' ? { trick: 'front' } : vault.turn === 'around' ? { trick: 'spin' } : {}),
  }
}

export const MOVES: readonly Move[] = [
  { id: 't', name: 'T-pose', group: 'Standing', seconds: HELD_SECONDS, shape: () => ({ ...T_POSE }) },
  { id: 'title', name: 'Title', group: 'Standing', seconds: 24, shape: null },
  { id: 'cruise', name: 'Cruise', group: 'On the road', seconds: strideTime(CRUISE_DRIVE), shape: time => stride(time / strideTime(CRUISE_DRIVE), CRUISE_DRIVE), speed: 9 },
  { id: 'sprint', name: 'Sprint', group: 'On the road', seconds: strideTime(1), shape: time => stride(time / strideTime(1), 1), speed: 17 },
  held('turn', 'Hard turn', 'On the road', CARVE_RIGHT, { lean: 0.9 }),
  held('slide', 'Slide', 'On the road', DUCK, {}, 0.2),
  held('landing', 'Landing', 'On the road', LAND),
  held('wall', 'Wall ride', 'On the road', RIDE_RIGHT, { tilt: 1 }, 0.45),
  ...GRINDS.map(({ name, shape }): Move => ({ id: `grind-${slug(name)}`, name: titled(name), group: 'Rails', seconds: 4, shape: time => waver(shape(time), time, 0.4), speed: ROLLING })),
  held('launch', 'Take-off', 'Jumps', LAUNCH),
  held('stag', 'Stag jump', 'Jumps', APEX[0]),
  held('tuck', 'Tuck jump', 'Jumps', APEX[1]),
  held('star', 'Star jump', 'Jumps', APEX[2]),
  onBoard('stance', 'Stance', BOARD_STANCE),
  held('board-shoes', 'Skate shoes', BOARD_GROUP, BOARD_STANCE, { board: {} }, 0),
  held('board-deck', 'Deck art', BOARD_GROUP, BOARD_STANCE, { board: { over: true } }, 0),
  { id: 'board-push', name: 'Push', group: BOARD_GROUP, seconds: PUSH_SECONDS, shape: time => boardPush(time / PUSH_SECONDS, CRUISE_DRIVE), speed: 9, board: { stepped: time => pushing(time / PUSH_SECONDS, CRUISE_DRIVE) } },
  onBoard('crouch', 'Crouch', BOARD_CROUCH),
  onBoard('left', 'Carve left', BOARD_CARVE_LEFT, { lean: -0.9 }),
  onBoard('right', 'Carve right', BOARD_CARVE_RIGHT, { lean: 0.9 }),
  onBoard('manual', 'Manual', MANUAL),
  onBoard('nose-manual', 'Nose manual', NOSE_MANUAL),
  ...BOARD_APEX.map((top, i) => jumped({ name: ['ollie', 'boned ollie', 'shifty'][i], pose: top, far: BOARD_APEX_FAR[i] })),
  ...BOARD_STYLES.air.map(jumped),
  onBoard('slide', 'Powerslide', BOARD_SLIDE),
  ...BOARD_GRINDS.flatMap(({ name, pose: shape, tap, over }) => [[slug(name), titled(name), shape, undefined] as const, [`${slug(name)}-tap`, `${titled(name)}, tap`, tap.pose, tap.far] as const].map(([id, title, top, far]) => ({
    ...onBoard(id, title, top, { board: { over } }), group: 'Skateboard, rails', ...(far ? { seconds: TRICK_SECONDS, shape: (time: number) => movedOn(top, far, time / TRICK_SECONDS) } : {}),
  }))),
  { ...onBoard('wall', 'Board wall ride', BOARD_RIDE_RIGHT, { tilt: 1 }), shape: time => waver(mix(BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW, 0.5 - 0.5 * Math.cos(time * 4 * 2 * Math.PI / HELD_SECONDS)), time, 0.35) },
  ...(['wall', 'slide', 'loop'] as const).flatMap(stage => BOARD_STYLES[stage].map(style => ({ ...tapped(stage, style), id: `board-${stage}-${slug(style.name)}`, group: `Skateboard, ${stage}`, board: { spin: style.boardSpin } }))),
  ...BOARD_GRABS.map((grab): Move => ({
    id: `board-${grab.trick}`, name: grab.name.replace('!', ''), group: 'Skateboard, double jumps', seconds: TRICK_SECONDS, shape: time => boardGrabShape(grab, time / TRICK_SECONDS), speed: ROLLING, trick: grab.trick, grab, board: {},
  })),
  ...TRICKS.map(flip),
  ...(['air', 'rail', 'wall', 'slide'] as const).flatMap(stage => STYLES[stage].map(style => tapped(stage, style))),
  running('Run', 10),
  running('Fast run', 17),
  running('Naruto run', 32),
  onFoot('lane', 'Lane change', SIDE_LEAP, { lean: 0.9 }),
  ...LEAPS.map((leap, i): Move => ({ id: `foot-leap-${i + 1}`, name: LEAP_NAMES[i] ?? `Leap ${i + 1}`, group: FOOT_GROUP, seconds: LEAP_SECONDS, shape: leap, speed: ROLLING, foot: true })),
  { ...onFoot('roll', 'Landing roll', BALL), seconds: TRICK_SECONDS, trick: 'front' },
  ...SLIDES.map(({ pose: shape }, i) => onFoot(`slide-${i + 1}`, SLIDE_NAMES[i] ?? `Slide ${i + 1}`, shape)),
  ...RAIL_SLIDES.map((shape, i) => onFoot(`rail-${i + 1}`, RAIL_NAMES[i] ?? `Rail ${i + 1}`, shape)),
  ...VAULTS.map(vaulted),
  ...(['air', 'rail', 'wall', 'slide'] as const).flatMap(stage => STUNTS[stage].map(style => ({ ...tapped(stage, style), id: `foot-${stage}-${slug(style.name)}`, group: `On foot, ${stage}`, foot: true as const }))),
]
