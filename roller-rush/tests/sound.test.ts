import assert from 'node:assert/strict'
import test from 'node:test'
import { bellNote } from '../src/sound.ts'

test('a trick in the instant of a hit, which ends the row, still has a note', () => {
  // Without one the sound fails, the events of that step are never dealt with, and the picture stands still.
  assert.equal(bellNote(0), bellNote(1))
  for (let row = 1; row < 15; row++) assert.ok(bellNote(row + 1) > bellNote(row), `the note for ${row + 1} in a row is not higher`)
  assert.equal(bellNote(40), bellNote(15))
})
