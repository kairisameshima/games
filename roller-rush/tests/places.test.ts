import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { DEBRIS, KINDS, modelOf, modelsOf, PIECES, type Kind, type Piece } from '../src/pieces.ts'
import { SONGS } from '../src/music.ts'
import { VENUES } from '../src/route.ts'

const asset = (path: string): URL => new URL(`../src/assets/${path}`, import.meta.url)

/** Names of all models in a file, from the list at its start. */
function modelsIn(file: string): string[] {
  const bytes = readFileSync(asset(file))
  return (JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)).toString()) as { nodes: { name: string }[] }).nodes.map(({ name }) => name)
}

for (const venue of VENUES) test(`${venue} brings everything that a place needs, for computers and for phones`, () => {
  for (const tier of ['', '_lite']) {
    const names = new Set([...modelsIn(`track${tier}.glb`), ...modelsIn(`gadgets_${venue}${tier}.glb`)])
    for (const piece of [...Object.keys(PIECES) as Piece[], ...DEBRIS]) assert.ok(names.has(modelOf(venue, piece)), `gadgets_${venue}${tier}.glb has no ${modelOf(venue, piece)}`)
    for (const kind of Object.keys(KINDS) as Kind[]) assert.ok([...names].some(name => modelsOf(venue, kind).test(name)), `gadgets_${venue}${tier}.glb has no ${kind}`)
  }
  for (const file of [`tex/gadgets_${venue}_signs_c.webp`, ...SONGS[venue].map(song => `music/${song.file}.mp3`)]) {
    assert.ok(existsSync(asset(file)), `${file} is missing`)
  }
})

test('a phone and a computer see the same number of different things', () => {
  for (const venue of VENUES) for (const kind of Object.keys(KINDS) as Kind[]) {
    const [all, lite] = ['', '_lite'].map(tier => modelsIn(`gadgets_${venue}${tier}.glb`).filter(name => modelsOf(venue, kind).test(name)).sort())
    assert.deepEqual(lite, all, `${venue}, ${kind}`)
  }
})
