import assert from 'node:assert/strict'
import test from 'node:test'
import { BOARD_SIZE, Scores, tidyInitials } from '../src/scores.ts'

const RUN = { initials: 'ABC', score: 100, distance: 400, venue: 'pier', outfit: 'classic' } as const

test('a run is ranked by where it would land, before it is added', () => {
  const scores = new Scores(null)
  assert.equal(scores.rank(100), 1)
  scores.add(RUN)
  assert.equal(scores.rank(200), 1)
  assert.equal(scores.rank(100), 2)
  assert.equal(scores.rank(50), 2)
})

test('ties go to the older run', () => {
  const scores = new Scores(null)
  scores.add({ ...RUN, initials: 'OLD' })
  scores.add({ ...RUN, initials: 'NEW' })
  assert.deepEqual(scores.entries.map(e => e.initials), ['OLD', 'NEW'])
  assert.equal(scores.rank(100), 3)
})

test('only the ten best stay, the weakest falls off', () => {
  const scores = new Scores(null)
  for (let i = 0; i < BOARD_SIZE; i++) scores.add({ ...RUN, score: 100 + i })
  assert.equal(scores.entries.length, BOARD_SIZE)
  const made = scores.add({ ...RUN, score: 50 })
  assert.equal(made, null)
  assert.equal(scores.entries.length, BOARD_SIZE)
  assert.equal(scores.entries.at(-1)!.score, 100)
  const better = scores.add({ ...RUN, score: 1000 })
  assert.ok(better)
  assert.equal(scores.entries[0], better)
  assert.equal(scores.entries.length, BOARD_SIZE)
})

test('progress survives a reload', () => {
  const scores = new Scores(null)
  scores.add(RUN)
  scores.add({ ...RUN, score: 250, distance: 900, venue: 'aquarium', outfit: 'sea', initials: 'ZZZ' })
  const reloaded = new Scores(scores.serialize())
  assert.deepEqual(reloaded.entries, scores.entries)
})

test('damaged or edited saves never break the board', () => {
  for (const saved of ['{broken', '"just a string"', '42', 'null']) assert.deepEqual(new Scores(saved).entries, [])
  const odd = new Scores(JSON.stringify([
    { score: 300, venue: 'mars', outfit: 'nonsense', initials: 42, distance: -5 },
    'not an entry at all',
    { score: 'lots' },
    null,
  ]))
  assert.equal(odd.entries.length, 1)
  const [entry] = odd.entries
  assert.equal(entry.score, 300)
  assert.equal(entry.distance, 0)
  assert.equal(entry.venue, 'pier')
  assert.equal(entry.outfit, 'classic')
  assert.equal(entry.initials, 'AAA')
})

test('initials are always three letters', () => {
  assert.equal(tidyInitials('hi!'), 'HIA')
  assert.equal(tidyInitials(''), 'AAA')
  assert.equal(tidyInitials('way too long'), 'WAY')
})
