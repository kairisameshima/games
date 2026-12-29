import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import test from 'node:test'
import { ORIGINALS } from '../src/outfits.ts'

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
