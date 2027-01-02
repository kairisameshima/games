import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GRINDS } from '../src/clips.ts'
import { Body } from '../src/motion.ts'
import { BOARD_GRABS, BOARD_GRINDS, mirror, STYLES, type Pose } from '../src/moves.ts'
import { ORIGINALS, type BaseId } from '../src/outfits.ts'
import { Rig, SIDES, sideSign } from '../src/rig.ts'
import { seatCuts, SeatFit } from '../src/seat-fit.ts'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const data = readFileSync(new URL('../src/assets/holds.bin', import.meta.url))
const keys = new Float32Array(data.buffer, data.byteOffset, data.byteLength / 4)

async function load(id: BaseId, tier: string) {
  const file = `skater_${id}${tier}.glb`
  const bytes = readFileSync(new URL(`../outfits/${id}/${file}`, import.meta.url))
  const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
  const cloth = scene.getObjectByName('cloth') as T.SkinnedMesh
  const limbs = scene.getObjectByName('limbs') as T.SkinnedMesh
  const fit = new SeatFit(scene, seatCuts[id]!, keys)
  const rig = new Rig(scene, new Map(cloth.skeleton.bones.map(bone => [bone.name, bone])))
  const body = new Body(rig)
  const board = { position: new T.Vector3(), quaternion: new T.Quaternion() }
  function strike(pose: Pose, riding: boolean) {
    body.solve(pose, 0, 0, riding ? board : undefined)
    rig.apply()
    fit.update(rig)
    scene.updateMatrixWorld(true)
  }
  return { file, cloth, limbs, rig, strike }
}

// Count fabric by its rest area, not by the number of triangles left by the phone simplifier.
function distorted(mesh: T.SkinnedMesh): number {
  const { index, attributes: { position } } = mesh.geometry
  const triangle = new T.Triangle(), centre = new T.Vector3()
  let total = 0, pinched = 0
  for (let i = 0; i < index!.count; i += 3) {
    const a = index!.getX(i), b = index!.getX(i + 1), c = index!.getX(i + 2)
    triangle.a.fromBufferAttribute(position, a)
    triangle.b.fromBufferAttribute(position, b)
    triangle.c.fromBufferAttribute(position, c)
    triangle.getMidpoint(centre)
    if (Math.abs(centre.x) > 0.142 || centre.z < 0.012 || centre.y < 0.945 || centre.y > 1.073) continue
    const rest = triangle.getArea()
    mesh.getVertexPosition(a, triangle.a)
    mesh.getVertexPosition(b, triangle.b)
    mesh.getVertexPosition(c, triangle.c)
    const area = triangle.getArea()
    if (area < rest / 2 || area > rest * 2) pinched += rest
    total += rest
  }
  return pinched / total
}

/** The joints and meshes that a model file lists, without unpacking its points. */
function namesIn(file: URL): Set<string> {
  const bytes = readFileSync(file), length = bytes.readUInt32LE(12)
  const { nodes } = JSON.parse(bytes.toString('utf8', 20, 20 + length)) as { nodes: { name?: string }[] }
  return new Set(nodes.flatMap(({ name }) => name ?? []))
}

// Without a fit her thighs come through the clothes in a deep bend. With both, the cloth would be bent twice.
test('the hips of every outfit are fitted in exactly one way, by the panel in its model or by a cut in seatCuts', () => {
  const wrong: string[] = []
  for (const { id } of ORIGINALS) for (const tier of ['', '_lite']) {
    const panel = namesIn(new URL(`../outfits/${id}/skater_${id}${tier}.glb`, import.meta.url)).has('briefL'), cut = seatCuts[id] !== undefined
    if (panel === cut) wrong.push(`${id}${tier} ${panel ? 'has both' : 'has neither: add it to seatCuts in src/seat-fit.ts'}`)
  }
  assert.deepEqual(wrong, [])
})

test('the seat neither collapses into a deep board grab nor stretches across a split', async () => {
  const split = STYLES.air.find(s => s.name === 'russian split')!.pose
  const grab = BOARD_GRABS.find(s => s.trick === 'back')!.pose
  for (const id of ['classic', 'matsuri', 'fire', 'diver', 'spy', 'gym', 'galnight'] as const) for (const tier of ['', '_lite']) {
    const { file, cloth, strike } = await load(id, tier)
    for (const [name, pose] of [['method', grab], ['split', split], ['mirrored split', mirror(split)]] as const) {
      strike(pose, name === 'method')
      const share = distorted(cloth)
      assert.ok(share < 0.15, `${file} ${name}: ${(100 * share).toFixed(1)}% of the seat pinched or doubled in area`)
    }
  }
})

test('the thigh below the hem keeps its depth on Tightrope and 50-50', async () => {
  const tightrope = GRINDS.find(g => g.name === 'tightrope')!.shape(0)
  const trucks = BOARD_GRINDS.find(g => g.name === '50-50')!.pose
  for (const tier of ['', '_lite']) {
    const { file, limbs, rig, strike } = await load('galnight', tier)
    const { position } = limbs.geometry.attributes
    const point = new T.Vector3()
    for (const pose of [tightrope, trucks]) {
      strike(pose, pose === trucks)
      for (const side of SIDES) {
        const bone = `thigh${side}`, inverse = rig.turn(bone).clone().invert()
        let dent = -Infinity
        for (let i = 0; i < position.count; i++) {
          const x = position.getX(i) * sideSign(side), y = position.getY(i), z = position.getZ(i)
          if (x < 0.055 || x > 0.102 || y < 0.800 || y > 0.870 || z > -0.088) continue
          limbs.getVertexPosition(i, point).sub(rig.position(bone)).applyQuaternion(inverse).add(rig.rest(bone))
          dent = Math.max(dent, point.z - z)
        }
        assert.ok(Number.isFinite(dent) && dent < 0.012, `${file} ${bone} recedes ${(1000 * dent).toFixed(1)} mm`)
      }
    }
  }
})
