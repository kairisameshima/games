import assert from 'node:assert/strict'
import test from 'node:test'
import { Swipes, type Way } from '../src/swipes.ts'

type Point = [x: number, y: number]

/** Draws a line with one finger and returns what was read from it. */
function draw(swipes: Swipes, pointerId: number, [first, ...rest]: Point[]): boolean {
  swipes.press({ type: 'pointerdown', pointerId, clientX: first[0], clientY: first[1] })
  for (const [clientX, clientY] of rest) swipes.move({ type: 'pointermove', pointerId, clientX, clientY })
  const [clientX, clientY] = rest.at(-1) ?? first
  return swipes.release({ type: 'pointerup', pointerId, clientX, clientY })
}

test('each direction is read as soon as the finger has clearly moved', () => {
  const ways: Way[] = []
  const swipes = new Swipes(way => ways.push(way))
  for (const end of [[100, 60], [100, 140], [60, 100], [140, 100]] as Point[]) assert.equal(draw(swipes, 1, [[100, 100], end]), false)
  assert.deepEqual(ways, ['up', 'down', 'left', 'right'])
})

test('a long swipe and the curl at its end stay one swipe', () => {
  const ways: Way[] = []
  draw(new Swipes(way => ways.push(way)), 1, [[100, 300], [101, 270], [102, 230], [108, 190], [122, 160], [146, 144]])
  assert.deepEqual(ways, ['up'])
})

test('one touch can hold several swipes', () => {
  const ways: Way[] = []
  draw(new Swipes(way => ways.push(way)), 1, [[100, 300], [100, 260], [100, 210], [150, 208], [200, 206], [202, 260], [204, 300]])
  assert.deepEqual(ways, ['up', 'right', 'down'])
})

test('two thumbs do not get in the way of each other', () => {
  const ways: Way[] = []
  const swipes = new Swipes(way => ways.push(way))
  swipes.press({ type: 'pointerdown', pointerId: 1, clientX: 60, clientY: 500 })
  swipes.press({ type: 'pointerdown', pointerId: 2, clientX: 300, clientY: 500 })
  swipes.move({ type: 'pointermove', pointerId: 1, clientX: 30, clientY: 502 })
  swipes.move({ type: 'pointermove', pointerId: 2, clientX: 302, clientY: 470 })
  assert.equal(swipes.release({ type: 'pointerup', pointerId: 1, clientX: 30, clientY: 502 }), false)
  assert.equal(swipes.release({ type: 'pointerup', pointerId: 2, clientX: 302, clientY: 470 }), false)
  assert.deepEqual(ways, ['left', 'up'])
})

test('a flick that only shows when the finger is up again still counts, and a tap moves nothing', () => {
  const ways: Way[] = []
  const swipes = new Swipes(way => ways.push(way))
  swipes.press({ type: 'pointerdown', pointerId: 1, clientX: 100, clientY: 100 })
  assert.equal(swipes.release({ type: 'pointerup', pointerId: 1, clientX: 100, clientY: 40 }), false)
  assert.equal(draw(swipes, 1, [[100, 100], [104, 97]]), true)
  // The browser took the touch away, for example for a call.
  swipes.press({ type: 'pointerdown', pointerId: 1, clientX: 100, clientY: 100 })
  swipes.release({ type: 'pointercancel', pointerId: 1, clientX: 0, clientY: 0 })
  assert.deepEqual(ways, ['up'])
})
