import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { type Group, type Mesh, type Skeleton, type SkinnedMesh, Vector3 } from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { ORIGINALS } from '../src/outfits.ts'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)

async function modelIn(file: URL): Promise<Group> {
  const bytes = readFileSync(file)
  return (await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')).scene
}

test('the skin under the briefs has no open edges between the thighs and waistband, even on phones', async () => {
  for (const file of ['spats.glb', 'spats_lite.glb']) {
    const scene = await modelIn(new URL(`../src/assets/${file}`, import.meta.url))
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

/** Metres from the middle of her body. Anything closer may hang on both sides. */
const ONE_SIDE = 0.03

/** For each bone of a limb the side it is on, -1 or 1. Bones in the middle have 0. */
function sidesOf({ bones, boneInverses }: Skeleton): number[] {
  return bones.map(({ name }, i) => {
    const { x } = new Vector3().setFromMatrixPosition(boneInverses[i].clone().invert())
    return /[LR]$/.test(name) && Math.abs(x) > ONE_SIDE ? Math.sign(x) : 0
  })
}

/** How many points on one side of her are moved by a limb on the other. */
function pointsAstray({ geometry, skeleton, bindMatrix }: SkinnedMesh): number {
  const { position, skinIndex, skinWeight } = geometry.attributes
  const sides = sidesOf(skeleton), point = new Vector3()
  let astray = 0
  for (let i = 0; i < position.count; i++) {
    const { x } = point.fromBufferAttribute(position, i).applyMatrix4(bindMatrix)
    let pull = 0
    for (let j = 0; j < 4; j++) if (sides[skinIndex.getComponent(i, j)] === -Math.sign(x)) pull += skinWeight.getComponent(i, j)
    if (Math.abs(x) > ONE_SIDE && pull > 0.5) astray++
  }
  return astray
}

test('whatever she wears on one side follows the limbs of that side', async () => {
  const wrong: string[] = []
  for (const { id } of ORIGINALS) {
    for (const file of [`skater_${id}.glb`, `skater_${id}_lite.glb`]) {
      const scene = await modelIn(new URL(`${id}/${file}`, FOLDER))
      const astray = (scene.getObjectsByProperty('isSkinnedMesh', true) as SkinnedMesh[]).reduce((sum, mesh) => sum + pointsAstray(mesh), 0)
      if (astray) wrong.push(`${file}: ${astray} points`)
    }
  }
  assert.deepEqual(wrong, [])
})

test('every outfit has a folder of its own with the same files in it', () => {
  const visible = (name: string): boolean => !name.startsWith('.') && name !== '__pycache__'
  assert.deepEqual(readdirSync(FOLDER).filter(visible).sort(), [...ORIGINALS.map(({ id }) => id as string), 'shared'].sort())
  for (const { id } of ORIGINALS) {
    const inside = readdirSync(new URL(`${id}/`, FOLDER)).filter(name => visible(name) && name !== 'textures'), textures = readdirSync(new URL(`${id}/textures/`, FOLDER)).filter(visible)
    assert.deepEqual([...inside, ...textures.map(name => `textures/${name}`)].sort(), filesOf(id))
  }
})
