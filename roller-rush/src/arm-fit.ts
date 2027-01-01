import * as T from 'three'
import { Body } from './motion.ts'
import { CROSSED_ARMS, FOLDED_ARMS, pose, type Room } from './moves.ts'
import type { Rig } from './rig.ts'

/** Air between crossed arms and her top, of which there is a little more than that as the relief is coarse, how exactly it is met, and what a whole step ahead adds to it, in metres. */
const AIR = 0.008, CLOSE = 0.001, STEP = 0.1
/** How often it tries, and the closest and the furthest that arms still look crossed. */
const ROUNDS = 6, NEAREST = -0.5, FURTHEST = 1.6
/** Cells of the relief of her top, seen from the front of her chest. */
const CELL = 0.006, CELLS = 96
const TRUNK = /^(spine|chest|clav[LR]|neck)$/, FOREARM = /^(fore|foreTwist|hand|index|middle|ring|pinky|thumb|indexTip|middleTip|ringTip|pinkyTip|thumbTip)[LR]$/

/** How far her own clothes hold arms ahead that lie crossed on her chest, and less than 0 where they can come closer than usual. Takes some milliseconds: poses her a few times, and leaves her as she was. */
export function armRoom(root: T.Object3D, rig: Rig): Room {
  const body = new Body(rig), ways = { hug: pose(CROSSED_ARMS), fold: pose(FOLDED_ARMS) }
  const rest: [T.Bone, T.Vector3, T.Quaternion][] = [], relief = new Float32Array(CELLS * CELLS).fill(Infinity)
  const meshes: { mesh: T.SkinnedMesh; trunk: boolean[]; sleeve: number[] }[] = []
  root.traverse(node => {
    if (node instanceof T.Bone) rest.push([node, node.position.clone(), node.quaternion.clone()])
    if (!(node instanceof T.SkinnedMesh)) return
    const { position, skinIndex, skinWeight } = node.geometry.attributes, names = node.skeleton.bones.map(bone => bone.name), trunk: boolean[] = [], sleeve: number[] = []
    for (let i = 0; i < position.count; i++) {
      let most = 0, name = ''
      for (let k = 0; k < 4; k++) if (skinWeight.getComponent(i, k) > most) {
        most = skinWeight.getComponent(i, k)
        name = names[skinIndex.getComponent(i, k)]
      }
      trunk[i] = TRUNK.test(name)
      if (FOREARM.test(name)) sleeve.push(i)
    }
    meshes.push({ mesh: node, trunk, sleeve })
  })
  const middle = new T.Vector3(), upright = new T.Quaternion()
  const strike = (way: keyof Room): void => {
    body.solve(ways[way], 0, 0)
    rig.apply()
    root.updateMatrixWorld(true)
    middle.copy(rig.position('chest'))
    upright.copy(rig.turn('chest')).invert()
  }
  /** A vertex seen from her chest, in cells to the side and up, and in metres ahead of it as a negative number. */
  const place = (mesh: T.SkinnedMesh, i: number, out: T.Vector3): T.Vector3 => {
    out.fromBufferAttribute(mesh.geometry.attributes.position, i)
    mesh.applyBoneTransform(i, out).applyMatrix4(mesh.matrixWorld).applyMatrix4(away).sub(middle).applyQuaternion(upright)
    return out.set(out.x / CELL + CELLS / 2, out.y / CELL + CELLS / 2, out.z)
  }
  const away = new T.Matrix4().copy(root.matrixWorld).invert(), at = new T.Vector3()
  strike('hug')
  for (const { mesh, trunk } of meshes) {
    const index = mesh.geometry.index!, placed = trunk.map((part, i) => part ? place(mesh, i, new T.Vector3()) : null)
    for (let i = 0; i < index.count; i += 3) {
      const a = placed[index.getX(i)], b = placed[index.getX(i + 1)], c = placed[index.getX(i + 2)]
      if (!a || !b || !c) continue
      const area = (b.y - c.y) * (a.x - c.x) + (c.x - b.x) * (a.y - c.y)
      if (Math.abs(area) < 1e-6) continue
      for (let x = Math.max(0, Math.floor(Math.min(a.x, b.x, c.x))); x <= Math.min(CELLS - 1, Math.ceil(Math.max(a.x, b.x, c.x))); x++) {
        for (let y = Math.max(0, Math.floor(Math.min(a.y, b.y, c.y))); y <= Math.min(CELLS - 1, Math.ceil(Math.max(a.y, b.y, c.y))); y++) {
          const u = ((b.y - c.y) * (x - c.x) + (c.x - b.x) * (y - c.y)) / area, v = ((c.y - a.y) * (x - c.x) + (a.x - c.x) * (y - c.y)) / area
          if (u < 0 || v < 0 || u + v > 1) continue
          relief[y * CELLS + x] = Math.min(relief[y * CELLS + x], u * a.z + v * b.z + (1 - u - v) * c.z)
        }
      }
    }
  }
  for (const way of ['hug', 'fold'] as const) for (let round = 0; round < ROUNDS; round++) {
    strike(way)
    let air = Infinity
    for (const { mesh, sleeve } of meshes) for (const i of sleeve) {
      const { x, y, z } = place(mesh, i, at), cell = Math.floor(y) * CELLS + Math.floor(x)
      if (x < 0 || y < 0 || x >= CELLS - 1 || y >= CELLS - 1) continue
      air = Math.min(air, Math.min(relief[cell], relief[cell + 1], relief[cell + CELLS], relief[cell + CELLS + 1]) - z)
    }
    if (Math.abs(AIR - air) < CLOSE) break
    body.room[way] = T.MathUtils.clamp(body.room[way] + (AIR - air) / STEP, NEAREST, FURTHEST)
  }
  for (const [bone, position, turn] of rest) {
    bone.position.copy(position)
    bone.quaternion.copy(turn)
  }
  root.updateMatrixWorld(true)
  return body.room
}
