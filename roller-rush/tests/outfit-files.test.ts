import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import type { Mesh } from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { ORIGINALS } from '../src/outfits.ts'

test('the skin under the briefs has no open edges between the thighs and waistband, even on phones', async () => {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  for (const file of ['spats.glb', 'spats_lite.glb']) {
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url))
    const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
    const { index, attributes: { position } } = (scene.getObjectByName('inset') as Mesh).geometry
    // Adjacent faces traverse a common edge in opposite directions. The only
    // unpaired edges should be in the overlaps, never beside the leg binding.
    const boundary = new Set<number>()
    for (let i = 0; i < index!.count; i += 3) {
      for (let j = 0; j < 3; j++) {
        const a = index!.getX(i + j), b = index!.getX(i + (j + 1) % 3)
        if (!boundary.delete(b * position.count + a)) boundary.add(a * position.count + b)
      }
    }
    const heights = Array.from(boundary, edge => position.getY(edge % position.count))
    assert.ok(Math.min(...heights) < 0.878 && Math.max(...heights) > 1.106, `${file} does not overlap the legs and waist`)
    for (const y of heights) assert.ok(y < 0.878 || y > 1.106, `${file} has a hole in the skin at ${y} m`)
  }
})

const FOLDER = new URL('../outfits/', import.meta.url)
/** Drawings that one outfit is painted from. */
const DRAWINGS: Readonly<Record<string, readonly string[]>> = { matsuri: ['eri.png', 'mon.png'] }

function filesOf(id: string): string[] {
  const maps = ['c.webp', 'c_lite.webp', 'm.webp', 'n.avif', 'n_lite.avif'], colours = ['c.webp', 'c_lite.webp']
  const textures = ['wear', 'gear'].flatMap(atlas => [...maps.map(map => `skater_${id}_${atlas}_${map}`), ...colours.map(map => `skater_${id}-alt_${atlas}_${map}`)])
  return ['alt.py', 'cut.py', 'paint.py', `${id}.webp`, `${id}-alt.webp`, `skater_${id}.glb`, `skater_${id}_lite.glb`, ...DRAWINGS[id] ?? [], ...textures.map(name => `textures/${name}`)].sort()
}

test('every outfit has a folder of its own with the same files in it', () => {
  const visible = (name: string): boolean => !name.startsWith('.') && name !== '__pycache__'
  assert.deepEqual(readdirSync(FOLDER).filter(visible).sort(), [...ORIGINALS.map(({ id }) => id as string), 'shared'].sort())
  for (const { id } of ORIGINALS) {
    const inside = readdirSync(new URL(`${id}/`, FOLDER)).filter(name => visible(name) && name !== 'textures'), textures = readdirSync(new URL(`${id}/textures/`, FOLDER)).filter(visible)
    assert.deepEqual([...inside, ...textures.map(name => `textures/${name}`)].sort(), filesOf(id))
  }
})
