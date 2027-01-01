/** Input to skater/holds.py. Use the same two-bone reach and support joints as the game. */
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GRINDS } from '../src/clips.ts'
import { Body } from '../src/motion.ts'
import {
  APEX, BOARD_APEX, BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_CROUCH, BOARD_EXTEND, BOARD_GRABS, BOARD_GRINDS, BOARD_LAND, BOARD_LOOPING, BOARD_POP, BOARD_RIDE_LEFT, BOARD_RIDE_RIGHT, BOARD_SLIDE, BOARD_STANCE, BOARD_STYLES, BOARD_ULTIMATES,
  CARVE_RIGHT, DUCK, IDLE, LAND, LAUNCH, LOOPING, MANUAL, mirror, NOSE_MANUAL, REACH, RIDE_RIGHT, STAND, STYLES, TRICKS, trickShape, turning, TWIRL, ULTIMATES, type Pose,
} from '../src/moves.ts'
import { Strands } from '../src/strands.ts'
import { skeleton } from '../tests/skeleton.ts'

const rig = skeleton('egirl'), body = new Body(rig), strands = new Strands(rig)
const joints = ['hips', 'spine', 'chest', 'thighL', 'thighR', 'briefL', 'briefR', 'thighTwistL', 'thighTwistR', 'shinL', 'shinR']
const still = new T.Vector3(), facing = new T.Quaternion()

const board = { position: new T.Vector3(), quaternion: new T.Quaternion() }

// Remove the translation and rotation of the whole pelvis, not the motion of a leg within it.
function solve(pose: Pose, lean: number, riding = false, free = false, edge = false) {
  body.solve(pose, lean, 0, riding ? board : undefined, 0, free ? 1 : 0, edge ? 1 : 0)
  strands.update(0, facing, still, still)
  const inverse = rig.turn('hips').clone().invert()
  return joints.map(name => {
    const turn = inverse.clone().multiply(rig.turn(name))
    const at = rig.position(name).clone().sub(rig.position('hips')).applyQuaternion(inverse).add(rig.rest('hips'))
    return new T.Matrix4().makeRotationFromQuaternion(turn).setPosition(at.sub(rig.rest(name).clone().applyQuaternion(turn))).toArray()
  })
}

const frames: { name: string; mirrored: boolean; matrices: number[][] }[] = []
function hold(name: string, pose: Pose, lean = 0, free = false, edge = false) {
  const riding = name.startsWith('board-')
  frames.push({ name, mirrored: false, matrices: solve(pose, lean, riding, free, edge) })
  if (!riding) frames.push({ name, mirrored: true, matrices: solve(mirror(pose), -lean) })
}

hold('stand', STAND)
hold('idle', IDLE)
hold('change', TWIRL)
hold('carve', CARVE_RIGHT, -18.9)
hold('slide', DUCK)
hold('landing', LAND)
hold('wall', RIDE_RIGHT)
hold('loop', LOOPING)
hold('load', trickShape('back', 0.13))
hold('throw', trickShape('back', 0.31))
hold('launch', LAUNCH)
hold('reach', REACH)
APEX.forEach((pose, i) => hold(['stag', 'tuck', 'star'][i], pose))
for (const { name, shape } of GRINDS) {
  // The two recorded balances keep changing their weight after the entry.
  for (const time of name === 'low grind' || name === 'hand-high grind' ? [0.48, 1.08, 1.72, 2.42] : [0]) hold(name, shape(time))
}
for (const trick of TRICKS) hold('flip-' + trick, trickShape(trick, trick === 'butterfly' ? 0.26 : 0.52))
for (const [stage, styles] of Object.entries(STYLES)) for (const style of styles) hold(`${stage}-${style.name}`, style.pose)
for (const style of ULTIMATES) hold('ultimate-' + style.name, style.pose)

hold('board-stance', BOARD_STANCE)
hold('board-crouch', BOARD_CROUCH)
hold('board-left', BOARD_CARVE_LEFT, 18.9)
hold('board-right', BOARD_CARVE_RIGHT, -18.9)
hold('board-manual', MANUAL)
hold('board-nose manual', NOSE_MANUAL)
hold('board-slide', BOARD_SLIDE)
hold('board-wall left', BOARD_RIDE_LEFT)
hold('board-wall right', BOARD_RIDE_RIGHT)
hold('board-loop', BOARD_LOOPING)
hold('board-pop', BOARD_POP)
hold('board-extend', BOARD_EXTEND)
hold('board-land', BOARD_LAND)
for (const [name, roll, yaw] of [['flick', 1, 0], ['heel', -1, 0], ['scoop', 0, 1], ['flick scoop', 1, 1], ['heel scoop', -1, 1]] as const) {
  hold(`board-${name}`, turning({ roll, yaw }, BOARD_STANCE, BOARD_STANCE).act(0))
}
BOARD_APEX.forEach((pose, i) => hold('board-' + ['ollie', 'boned ollie', 'shifty'][i], pose))
for (const { name, pose, tap } of BOARD_GRINDS) {
  hold(`board-${name}`, pose)
  hold(`board-${name} tap`, tap.pose)
}
for (const [stage, styles] of Object.entries(BOARD_STYLES)) for (const style of styles) hold(`board-${stage}-${style.name}`, style.pose, 0, !!(style.hold || style.boardSpin) && typeof style.hold !== 'string', typeof style.hold === 'string')
for (const grab of BOARD_GRABS) hold('board-grab-' + grab.trick, grab.pose, 0, false, typeof grab.hold === 'string')
for (const style of BOARD_ULTIMATES) hold('board-ultimate-' + style.name, style.pose, 0, false, typeof style.hold === 'string')

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
async function load(file: string) {
  const bytes = readFileSync(new URL(`../${file}.glb`, import.meta.url))
  return (await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')).scene
}

function surface(root: T.Object3D, name: 'inset' | 'cloth') {
  const mesh = root.getObjectByName(name) as T.SkinnedMesh
  const { geometry, skeleton } = mesh, { position, skinIndex, skinWeight, uv } = geometry.attributes
  const indices = geometry.index!, vertices = new Map<number, number>()
  const faces: number[][] = []
  for (let i = 0; i < indices.count; i += 3) {
    const face = [indices.getX(i), indices.getX(i + 1), indices.getX(i + 2)]
    if (name === 'cloth' && !face.every(j => Math.floor((uv.getX(j) + 0.25) / 2) === 1)) continue
    faces.push(face.map(j => {
      if (!vertices.has(j)) vertices.set(j, vertices.size)
      return vertices.get(j)!
    }))
  }
  const points = [...vertices.keys()].map(i => {
    const bones: number[] = [], weights: number[] = []
    for (let j = 0; j < 4; j++) {
      const joint = skeleton.bones[skinIndex.getComponent(i, j)].name, weight = skinWeight.getComponent(i, j)
      if (weight && !joints.includes(joint)) throw new Error(`${name}: untracked joint ${joint}`)
      bones.push(Math.max(0, joints.indexOf(joint)))
      weights.push(weight)
    }
    return [position.getX(i), position.getY(i), position.getZ(i), ...bones, ...weights]
  })
  return { points, faces }
}

const [skater, layers] = await Promise.all([load('outfits/egirl/skater_egirl'), load('src/assets/spats')])
const surfaces = [surface(layers, 'inset'), surface(skater, 'cloth')]
process.stdout.write(JSON.stringify({ frames, surfaces }))
