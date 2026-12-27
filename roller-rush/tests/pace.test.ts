import assert from 'node:assert/strict'
import test from 'node:test'
import { Pace } from '../src/pace.ts'

const REFRESH = 1 / 60

/** Plays for some seconds on a device where each rung takes the given milliseconds, shown at the next refresh of the display. */
function play(pace: Pace, seconds: number, costs: readonly number[], refresh = REFRESH): number {
  let changes = 0
  for (let t = 0; t < seconds;) {
    const shown = Math.max(1, Math.ceil(costs[pace.rung] / 1000 / refresh - 1e-6)) * refresh
    if (pace.frame(shown)) changes++
    t += shown
  }
  return changes
}

test('a fast device keeps the best settings, and one long hitch does not cost it any', () => {
  const pace = new Pace(5)
  play(pace, 30, [8, 7, 6, 5, 4])
  assert.equal(pace.frame(0.15), false)
  play(pace, 60, [8, 7, 6, 5, 4])
  assert.equal(pace.rung, 0)
})

test('a slow device settles on the best rung that keeps up, and stops trying better ones', () => {
  const pace = new Pace(5)
  const costs = [31, 25, 19, 14, 11]
  play(pace, 8, costs)
  assert.equal(pace.rung, 3)
  play(pace, 120, costs)
  assert.equal(pace.rung, 3)
  assert.equal(play(pace, 300, costs), 0)
})

test('spare time brings quality back after a slow stretch', () => {
  const pace = new Pace(5)
  play(pace, 4, [31, 25, 19, 14, 11])
  play(pace, 60, [8, 7, 6, 5, 4])
  assert.equal(pace.rung, 0)
})

test('low power mode halves the display rate, so it ends at the best settings instead of the worst', () => {
  const pace = new Pace(5)
  const costs = [12, 10, 9, 8, 7]
  play(pace, 12, costs, 1 / 30)
  assert.equal(pace.rung, 0)
  assert.equal(play(pace, 120, costs, 1 / 30), 0)
  assert.equal(play(pace, 60, costs), 0)
})

test('a device that never reaches the full rate looks as good as it can at half of it', () => {
  const pace = new Pace(5)
  const costs = [48, 40, 31, 27, 24]
  play(pace, 30, costs)
  assert.equal(pace.rung, 2)
})
