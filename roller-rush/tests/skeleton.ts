import { readFileSync } from 'node:fs'
import { Bone, Object3D } from 'three'
import { Rig } from '../src/rig.ts'

type Node = { name: string; children?: number[]; translation?: number[]; rotation?: number[] }

/** Her skeleton with the joints of an outfit, from the nodes listed at the start of the model file. */
export function skeleton(outfit = 'classic'): Rig {
  const file = readFileSync(new URL(`../outfits/${outfit}/skater_${outfit}_lite.glb`, import.meta.url))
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
