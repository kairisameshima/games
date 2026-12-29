import assert from 'node:assert/strict'
import test from 'node:test'
import { Ultimate } from '../src/ultimate.ts'

const FRAME = 1 / 60

test('the world all but stops while the camera goes around once, and is back at its pace afterwards', () => {
  const ultimate = new Ultimate()
  assert.deepEqual([ultimate.active, ultimate.turn, ultimate.rate], [false, 0, 1])
  ultimate.begin()
  let turn = 0, world = 0, slowest = 1, seconds = 0
  while (ultimate.active) {
    ultimate.pass(FRAME)
    seconds += FRAME
    world += ultimate.rate * FRAME
    slowest = Math.min(slowest, ultimate.rate)
    if (!ultimate.active) break
    assert.ok(ultimate.turn >= turn, 'the camera never goes back')
    turn = ultimate.turn
    if (turn > 0.02 && turn < 0.98) assert.ok(ultimate.rate < 0.5, `the world runs at ${ultimate.rate} with the camera at ${turn}`)
  }
  assert.equal(turn, 1)
  assert.ok(slowest < 0.05 && seconds > 2 && seconds < 3.5)
  assert.ok(world < 0.6, `she skates on for ${world} s in the meantime`)
  assert.deepEqual([ultimate.turn, ultimate.rate], [0, 1])
})
