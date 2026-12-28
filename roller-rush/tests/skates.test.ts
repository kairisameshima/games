import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Bone, Object3D, Quaternion, Vector3 } from 'three'
import { Body } from '../src/motion.ts'
import { stride } from '../src/moves.ts'
import { Rig, SIDES, sideSign } from '../src/rig.ts'

const WHEEL_RADIUS = 0.031
const AXLE_HALF_WIDTH = 0.0475
/** Her feet point outwards at rest, and the boots with them. */
const TOE_OUT = Math.atan2(0.029, 0.108)
const DEGREES = 180 / Math.PI

type Node = { name: string; children?: number[]; translation?: number[]; rotation?: number[] }

/** Her skeleton, from the nodes listed at the start of the model file. */
function skeleton(): Rig {
  const file = readFileSync(new URL('../src/assets/skater_classic_lite.glb', import.meta.url))
  const model = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString()) as { nodes: Node[]; skins: { joints: number[] }[]; scenes: { nodes: number[] }[] }
  const joints = new Set(model.skins[0].joints), bones = new Map<string, Bone>()
  const build = (index: number): Object3D => {
    const { name, children = [], translation = [0, 0, 0], rotation = [0, 0, 0, 1] } = model.nodes[index]
    const node = joints.has(index) ? new Bone() : new Object3D()
    node.name = name
    node.position.fromArray(translation)
    node.quaternion.fromArray(rotation)
    if (node instanceof Bone) bones.set(name, node)
    for (const child of children) node.add(build(child))
    return node
  }
  return new Rig(build(model.scenes[0].nodes[0]), bones)
}

test('the boots lean with the shins through the whole stride, and the lowest wheel stays where it belongs', () => {
  const body = new Body(skeleton()), { rig } = body, axis = new Vector3(0, 1, 0)
  for (const drive of [0, 1]) {
    for (const lean of [-21, 0, 21]) {
      for (let phase = 0; phase < 1; phase += 0.02) {
        const pose = stride(phase, drive)
        body.solve(pose, lean, 0)
        for (const side of SIDES) {
          const when = `${side} at ${phase.toFixed(2)}, lean ${lean}, drive ${drive}`
          const out = new Quaternion().setFromAxisAngle(axis, -sideSign(side) * TOE_OUT)
          const shin = rig.position(`shin${side}`).clone().sub(rig.position(`foot${side}`)).normalize()
          const inBoot = shin.applyQuaternion(rig.turn(`foot${side}`).clone().multiply(out).invert())
          const kink = Math.abs(Math.asin(inBoot.x)) * DEGREES
          assert.ok(kink < 12, `the shin leaves the boot at ${kink.toFixed(0)} degrees: ${when}`)
          const lowest = Math.min(...['wheelF', 'wheelB'].map(wheel => {
            const slant = Math.abs(new Vector3(1, 0, 0).applyQuaternion(out).applyQuaternion(rig.turn(wheel + side)).y)
            return rig.position(wheel + side).y - slant * AXLE_HALF_WIDTH - WHEEL_RADIUS * Math.sqrt(1 - slant ** 2)
          }))
          assert.ok(Math.abs(lowest - pose[`footY${side}`]) < 0.004, `the lowest wheel is ${((lowest - pose[`footY${side}`]) * 1000).toFixed(0)} mm off: ${when}`)
        }
      }
    }
  }
})
