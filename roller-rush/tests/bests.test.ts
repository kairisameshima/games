import assert from 'node:assert/strict'
import test from 'node:test'
import { Bests, type Marks } from '../src/bests.ts'

const run: Marks = { distance: 400, combo: 30, streak: 5, stars: 60, perfects: 9, speed: 52 }

test('only a number that beats an earlier one is marked, and stays the one to beat', () => {
  const bests = new Bests(null)
  assert.equal(bests.beat(run).size, 0, 'the first run has nothing to beat')
  assert.deepEqual([...bests.beat({ ...run, combo: 31, speed: 53, stars: 12 })], ['combo', 'speed'])
  assert.equal(bests.beat({ ...run, combo: 31 }).size, 0, 'a tie is no record')
  assert.deepEqual([...new Bests(bests.serialize()).beat({ ...run, stars: 61, combo: 31 })], ['stars'])
})

test('bests from before they were kept count, and damaged saves do not', () => {
  assert.deepEqual([...new Bests(null, { distance: 900, combo: 20 }).beat(run)], ['combo'])
  for (const saved of ['{', '[]', 'null', '{"combo":"x","stars":-4,"speed":null}']) assert.equal(new Bests(saved).beat(run).size, 0, saved)
})
