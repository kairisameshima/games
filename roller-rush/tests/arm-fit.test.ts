import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { armRoom } from '../src/arm-fit.ts'
import { fitBust } from '../src/bust-fit.ts'
import { Body } from '../src/motion.ts'
import { BOARD_GRINDS, mirror, STYLES } from '../src/moves.ts'
import { Rig } from '../src/rig.ts'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)

test('crossed arms rest just in front of thin and thick tops, with her bust as it is in the game', async () => {
  const coffin = STYLES.slide.find(({ name }) => name === 'coffin')!.pose, darkslide = BOARD_GRINDS.find(({ name }) => name === 'darkslide')!.tap.pose
  for (const id of ['gym', 'classic', 'apresnight', 'dragonnight']) {
    const bytes = readFileSync(new URL(`../outfits/${id}/skater_${id}_lite.glb`, import.meta.url))
    const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
    fitBust(scene)
    const meshes: T.SkinnedMesh[] = [], bones = new Map<string, T.Bone>()
    scene.traverse(node => {
      if (node instanceof T.SkinnedMesh) meshes.push(node)
      if (node instanceof T.Bone) bones.set(node.name, node)
    })
    const rig = new Rig(scene, bones), body = new Body(rig), ray = new T.Ray(), met = new T.Vector3()
    body.room = armRoom(scene, rig)
    for (const [name, pose] of Object.entries({ darkslide, coffin, 'coffin to the other side': mirror(coffin) })) {
      body.solve(pose, 0, 0)
      rig.apply()
      scene.updateMatrixWorld(true)
      const sleeves: T.Vector3[] = [], top: { triangle: T.Triangle; middle: T.Vector3; reach: number }[] = []
      for (const mesh of meshes) {
        const { attributes: { position, skinIndex, skinWeight }, index } = mesh.geometry
        const at = Array.from({ length: position.count }, (_, i) => mesh.getVertexPosition(i, new T.Vector3()).applyMatrix4(mesh.matrixWorld))
        const holder = at.map((_, i) => mesh.skeleton.bones[skinIndex.getComponent(i, [0, 1, 2, 3].reduce((most, k) => skinWeight.getComponent(i, k) > skinWeight.getComponent(i, most) ? k : most, 0))].name)
        at.forEach((place, i) => { if (/^(fore|hand|index|middle|ring|pinky|thumb)/.test(holder[i])) sleeves.push(place) })
        for (let i = 0; i < index!.count; i += 3) {
          const corners = [0, 1, 2].map(k => index!.getX(i + k))
          if (corners.every(k => /^(spine|chest|clav|neck)/.test(holder[k]))) {
            const triangle = new T.Triangle(...corners.map(k => at[k]) as [T.Vector3, T.Vector3, T.Vector3]), middle = triangle.getMidpoint(new T.Vector3())
            top.push({ triangle, middle, reach: Math.max(...corners.map(k => at[k].distanceTo(middle))) })
          }
        }
      }
      const ahead = new T.Vector3(0, 0, -1).applyQuaternion(rig.turn('chest'))
      let gap = Infinity
      for (const place of sleeves) {
        ray.set(met.copy(place).addScaledVector(ahead, 0.5), ahead.clone().negate())
        for (const { triangle: { a, b, c }, middle, reach } of top) if (ray.distanceSqToPoint(middle) <= reach * reach && ray.intersectTriangle(a, b, c, false, met)) gap = Math.min(gap, met.distanceTo(ray.origin) - 0.5)
      }
      assert.ok(gap > 0 && gap < 0.03, `${id}, ${name}: the arms are ${(gap * 1000).toFixed()} mm in front of her top`)
    }
  }
})
