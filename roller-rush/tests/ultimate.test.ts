import assert from 'node:assert/strict'
import test from 'node:test'
import { Ultimate } from '../src/ultimate.ts'

const FRAME = 1 / 60

test('the world all but stops while the camera goes around once, and is back at its pace afterwards', () => {
  const ultimate = new Ultimate(() => 0)
  assert.deepEqual([ultimate.active, ultimate.turn, ultimate.rate], [false, 0, 1])
  assert.ok(ultimate.strikes(10))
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

test('it is rare, and never comes twice in quick succession', () => {
  const always = new Ultimate(() => 0)
  assert.ok(always.strikes(5))
  assert.ok(!always.strikes(5.1), 'not while one is on')
  always.pass(10)
  assert.ok(!always.strikes(15))
  assert.ok(always.strikes(60))
  always.reset()
  assert.ok(always.strikes(1), 'a new run starts afresh')
  const never = new Ultimate(() => 0.5)
  assert.ok(!never.strikes(100))
})
