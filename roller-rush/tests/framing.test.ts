import assert from 'node:assert/strict'
import test from 'node:test'
import { fitted, usable } from '../src/framing.ts'

test('the title camera has a picture for every layout, even one that leaves her no room', () => {
  for (const [eye, distance] of [[1.08, 3.15], [1.3, 4.6]]) for (const height of [1.7, 1.9, 2.1]) for (let top = -0.4; top <= 1.4; top += 0.02) for (let bottom = -0.4; bottom <= 1.4; bottom += 0.02) {
    const { slope, spread } = fitted(usable({ top, bottom }), eye, distance, height)
    assert.ok(Number.isFinite(slope) && spread > 0 && spread < 6, `from ${top.toFixed(2)} to ${bottom.toFixed(2)}: slope ${slope}, spread ${spread}`)
  }
})

test('a band with enough room stays as it is', () => {
  const { top, bottom } = usable({ top: 0.4, bottom: 0.54 })
  assert.ok(Math.abs(top - 0.4) < 1e-9 && Math.abs(bottom - 0.54) < 1e-9)
})
