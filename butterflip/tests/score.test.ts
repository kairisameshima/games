import assert from 'node:assert/strict'
import test from 'node:test'
import { boardSize, insertionRank, validEntry } from '../src/score.ts'

const entry = { score: 1, initials: 'PAN', id: 'd077236c-6268-4f99-87b1-4397f48386c9' }

test('a tied streak stays behind earlier runs and cannot displace the last qualifier', () => {
  const entries = [10, 8, 8, 7, 6, 5, 4, 3, 2, 2].map(score => ({ ...entry, score }))
  assert.equal(insertionRank(entries, 11), 0)
  assert.equal(insertionRank(entries, 8), 3)
  assert.equal(insertionRank(entries, 2), boardSize)
  assert.equal(insertionRank([], 1), 0)
})

test('only positive whole streaks with three initials and a run ID qualify', () => {
  assert.equal(validEntry(entry), true)
  for (const score of [0, -2, 0.5, 2 ** 53, '12', null]) assert.equal(validEntry({ ...entry, score }), false)
  for (const initials of ['A', 'ABCD', '<B>', 'abc']) assert.equal(validEntry({ ...entry, initials }), false)
  assert.equal(validEntry({ ...entry, id: 'not-a-run' }), false)
})
