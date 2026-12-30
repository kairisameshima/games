// Run from the game's folder: node --experimental-strip-types art/mocap.ts <folder of the pack "Premade Mocap Pack" by Haley Tuffles>
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Euler, Quaternion, Vector3 } from 'three'
import type { Clip } from '../src/clips.ts'
import { Body } from '../src/motion.ts'
import { mirror, STAND, TRACKS, type Pose } from '../src/moves.ts'
import { SIDES, sideSign, type Rig, type Side } from '../src/rig.ts'
import { skeleton } from '../tests/skeleton.ts'

const DEGREES = 180 / Math.PI
const UP = new Vector3(0, 1, 0)
const KEYS_PER_SECOND = 12
/** Angle between her front and the rail below her, as `place` in performer.ts turns her. */
const RAIL_ANGLE = 1.2
/** Half the distance between her skates along the rail. The boots would cross in the recorded stances. */
const HALF_STANCE = 0.12
/** The pack has no motion of the hands and none of the head. */
const HANDS = { palm: 8, wrist: -10, fist: 14 }
/** Share of the way that her head turns toward the end of the rail. All of it would wring her neck. */
const LOOK = 0.85

type Source = {
  name: string
  file: string
  /** Turns the recording so that she travels along the rail, in degrees. */
  heading: number
  /** Side of her on which the end of the rail lies in the recording. The game's poses have it to her left. */
  end: Side
  /** Skate ahead on the rail. */
  leading: Side
  /** Angles of the skates from the way she travels, in degrees to the left, where the recorded feet do not suit skates. */
  toes?: Partial<Record<Side, number>>
}
const SOURCES: readonly Source[] = [
  { name: 'enter', file: 'SkateGrindingStandToSittingTransition', heading: -50.5, end: 'R', leading: 'R' },
  { name: 'low', file: 'SkateGrindingSitting', heading: -32.5, end: 'R', leading: 'R' },
  { name: 'raised', file: 'SkateGrind', heading: 54, end: 'L', leading: 'L', toes: { L: 46 } },
]

type Joint = { parent: number; offset: Vector3; channels: string[]; first: number }
type Frame = { at: Map<string, Vector3>; turn: Map<string, Quaternion> }

function readFrames(path: string): { frames: Frame[]; step: number; legs: number } {
  const [head, motion] = readFileSync(path, 'utf8').replaceAll('\r', '').split('MOTION')
  const joints = new Map<string, Joint>(), names: string[] = [], open: (string | null)[] = []
  let pending: string | null = null, width = 0
  for (const line of head.split('\n')) {
    const [word, ...rest] = line.trim().split(/\s+/)
    const inside = open.at(-1)
    if (word === 'ROOT' || word === 'JOINT') {
      pending = rest[0]
      joints.set(pending, { parent: inside ? names.indexOf(inside) : -1, offset: new Vector3(), channels: [], first: 0 })
      names.push(pending)
    } else if (word === 'End') pending = null
    else if (word === '{') open.push(pending)
    else if (word === '}') open.pop()
    else if (word === 'OFFSET' && inside) joints.get(inside)!.offset.set(...rest.map(Number) as [number, number, number])
    else if (word === 'CHANNELS' && inside) {
      Object.assign(joints.get(inside)!, { channels: rest.slice(1), first: width })
      width += rest.length - 1
    }
  }
  const [, time, ...rows] = motion.trim().split('\n')
  const frames = rows.map(row => {
    const values = row.trim().split(/\s+/).map(Number), at = new Map<string, Vector3>(), turn = new Map<string, Quaternion>()
    for (const [name, { parent, channels, first }] of joints) {
      const position = new Vector3(), rotation = new Quaternion()
      for (const [i, channel] of channels.entries()) {
        const axis = channel[0].toLowerCase() as 'x' | 'y' | 'z', value = values[first + i]
        if (channel.endsWith('position')) position[axis] = value
        else rotation.multiply(new Quaternion().setFromAxisAngle(new Vector3().setComponent('xyz'.indexOf(axis), 1), value / DEGREES))
      }
      if (parent >= 0) {
        position.applyQuaternion(turn.get(names[parent])!).add(at.get(names[parent])!)
        rotation.premultiply(turn.get(names[parent])!)
      }
      at.set(name, position)
      turn.set(name, rotation)
    }
    // Mocap has her left at +X, up at +Z and front at -Y. The game has right at +X, up at +Y and front at -Z.
    for (const position of at.values()) position.copy(new Vector3(-position.x, position.z, position.y)).multiplyScalar(0.01)
    for (const rotation of turn.values()) rotation.set(-rotation.x, rotation.z, rotation.y, rotation.w)
    return { at, turn }
  })
  return { frames, step: Number(time.split(':')[1]), legs: (joints.get('LShin')!.offset.length() + joints.get('LFoot')!.offset.length()) / 100 }
}

/** The angles in degrees that `turn` in motion.ts takes. */
function angles(rotation: Quaternion): { pitch: number; yaw: number; roll: number } {
  const { x, y, z } = new Euler().setFromQuaternion(rotation, 'YXZ')
  return { pitch: -x * DEGREES, yaw: y * DEGREES, roll: z * DEGREES }
}

/** The same angle, in the turn closest to another one. */
function near(angle: number, other: number): number {
  return angle - 360 * Math.round((angle - other) / 360)
}

/** Points an arm the way it was recorded. */
function poseArm(pose: Pose, last: Pose | undefined, side: Side, torso: Quaternion, upper: Vector3, fore: Vector3): void {
  const s = sideSign(side), d = upper.clone().applyQuaternion(torso.clone().invert())
  const out = Math.asin(s * d.x) * DEGREES, swing = Math.atan2(-d.z, -d.y) * DEGREES
  // Two pairs of angles point an arm the same way. Follow the one closest to the frame before.
  const wanted = { swing: last?.[`swing${side}`] ?? 15, out: last?.[`out${side}`] ?? 35 }
  const [best] = [[swing, out], [swing + 180, 180 - out]].map(([a, b]) => ({ swing: near(a, wanted.swing), out: b }))
    .sort((a, b) => Math.hypot(a.swing - wanted.swing, a.out - wanted.out) - Math.hypot(b.swing - wanted.swing, b.out - wanted.out))
  const frame = torso.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), best.swing / DEGREES)).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), s * best.out / DEGREES))
  const e = fore.clone().applyQuaternion(frame.invert())
  pose[`swing${side}`] = best.swing
  pose[`out${side}`] = best.out
  pose[`elbow${side}`] = Math.acos(Math.min(1, Math.max(-1, -e.y))) * DEGREES
  pose[`twist${side}`] = near(s * Math.atan2(-e.x, -e.z) * DEGREES, last?.[`twist${side}`] ?? 0)
  pose[`palm${side}`] = HANDS.palm
  pose[`wrist${side}`] = HANDS.wrist
  pose[`fist${side}`] = HANDS.fist
}

function wheels(rig: Rig, side: Side): Vector3 {
  return rig.position(`wheelF${side}`).clone().lerp(rig.position(`wheelB${side}`), 0.5)
}

/** One frame as a pose of the game, with the middle of both skates on the rail. */
function convert(body: Body, frame: Frame, { heading, end, leading, toes = {} }: Source, scale: number, last: Pose | undefined): Pose {
  const { rig } = body, out = { ...STAND }
  const about = new Quaternion().setFromAxisAngle(UP, heading / DEGREES)
  const at = (name: string): Vector3 => frame.at.get(name)!.clone().applyQuaternion(about), turn = (name: string): Quaternion => about.clone().multiply(frame.turn.get(name)!)
  const way = (from: string, to: string): Vector3 => at(to).sub(at(from)).normalize()
  const forward = end === 'L' ? RAIL_ANGLE : -RAIL_ANGLE, along = new Vector3(0, 0, -1).applyAxisAngle(UP, forward)

  const hip = angles(turn('Hip')), spine = angles(turn('Hip').invert().multiply(turn('Chest')))
  Object.assign(out, { hipPitch: hip.pitch, hipYaw: near(hip.yaw, 0), hipRoll: hip.roll, spinePitch: spine.pitch, spineYaw: spine.yaw, spineRoll: spine.roll })
  Object.assign(out, { headPitch: -0.7 * (hip.pitch + spine.pitch), headYaw: LOOK * (forward * DEGREES - out.hipYaw - spine.yaw), headRoll: -0.6 * (hip.roll + spine.roll) })
  for (const side of SIDES) {
    const yaw = toes[side] === undefined ? angles(turn(`${side}Foot`)).yaw : forward * DEGREES + toes[side]
    out[`footYaw${side}`] = -sideSign(side) * near(yaw, 0)
  }

  const middle = at('LFoot').lerp(at('RFoot'), 0.5), hips = at('Hip').sub(middle).multiplyScalar(scale)
  out.hipX = hips.x
  out.hipZ = hips.z
  body.solve(out, 0, 0)
  // The performer stood on her toes, and skates are flat. Her hips keep their height above her ankles.
  const drop = SIDES.reduce((sum, side) => sum + rig.position(`thigh${side}`).y + (at(`${side}Foot`).y - at(`${side}Thigh`).y) * scale, 0) / 2
  out.hipY = rig.rest('footL').y - drop

  for (const side of SIDES) {
    const s = sideSign(side), goal = along.clone().multiplyScalar(side === leading ? HALF_STANCE : -HALF_STANCE), thigh = way(`${side}Thigh`, `${side}Shin`)
    const settle = (): void => {
      for (let round = 0; round < 6; round++) {
        body.solve(out, 0, 0)
        const off = goal.clone().sub(wheels(rig, side))
        out[`footX${side}`] += s * off.x
        out[`footZ${side}`] += off.z
      }
    }
    settle()
    let least = Infinity, best = 0
    for (let knee = -90; knee <= 90; knee += 2) {
      out[`knee${side}`] = knee - out[`footYaw${side}`] * 0.5
      body.solve(out, 0, 0)
      const apart = rig.position(`shin${side}`).clone().sub(rig.position(`thigh${side}`)).angleTo(thigh)
      if (apart < least) [least, best] = [apart, out[`knee${side}`]]
    }
    out[`knee${side}`] = best
    settle()
  }
  body.solve(out, 0, 0)
  const torso = rig.turn('chest').clone()
  for (const side of SIDES) poseArm(out, last, side, torso, way(`${side}Shoulder`, `${side}Forearm`), way(`${side}Forearm`, `${side}Hand`))
  return out
}

function bake(body: Body, folder: string, source: Source): Clip {
  const { frames, step, legs } = readFrames(join(folder, 'BVH Converted/Objects', `${source.file}.bvh`)), { rig } = body
  const scale = (rig.rest('thighL').distanceTo(rig.rest('shinL')) + rig.rest('shinL').distanceTo(rig.rest('footL'))) / legs
  const poses: Pose[] = []
  for (const frame of frames) poses.push(convert(body, frame, source, scale, poses.at(-1)))
  const seconds = (frames.length - 1) * step, count = Math.round(seconds * KEYS_PER_SECOND)
  const keys = Array.from({ length: count + 1 }, (_, i) => {
    const pose = poses[Math.round(i / count * (poses.length - 1))]
    return source.end === 'L' ? pose : mirror(pose)
  })
  const tracks = Object.fromEntries(TRACKS.map(channel => {
    const digits = /^(hip|foot)[XYZ][LR]?$/.test(channel) ? 3 : 1
    return [channel, keys.map(key => Number(key[channel].toFixed(digits)) + 0)]
  })) as Clip['tracks']
  return { seconds: Number(seconds.toFixed(3)), tracks }
}

const folder = process.argv[2]
if (!folder) throw new Error('Name the folder of the mocap pack')
const body = new Body(skeleton())
const clips = Object.fromEntries(SOURCES.map(source => [source.name, bake(body, folder, source)]))
writeFileSync(new URL('../src/assets/grinds.json', import.meta.url), `${JSON.stringify(clips)}\n`)
for (const [name, { seconds, tracks }] of Object.entries(clips)) {
  const range = (channel: keyof typeof tracks): string => `${Math.min(...tracks[channel])}..${Math.max(...tracks[channel])}`
  console.log(name, `${seconds} s`, (['hipX', 'hipY', 'hipZ', 'hipYaw', 'headYaw', 'footYawL', 'footYawR', 'footXL', 'footZL', 'footXR', 'footZR', 'kneeL', 'kneeR', 'swingL', 'outL', 'swingR', 'outR', 'twistL', 'twistR'] as const).map(c => `${c} ${range(c)}`).join(', '))
}
