import assert from 'node:assert/strict'
import { test } from 'node:test'
import { AFTER, BEFORE, Reel } from '../src/replay.ts'

/** Records a run that crashes, with the time of each picture as the picture. */
function film(crash: number, fps: number, until = crash + 3): Reel<{ time: number }> {
  const reel = new Reel<{ time: number }>()
  for (let i = 0; i / fps <= until; i++) reel.keep(i / fps, i / fps >= crash, spare => Object.assign(spare ?? { time: 0 }, { time: i / fps }))
  return reel
}

test('a replay runs from before the crash to after it, slowest at the crash, at any frame rate', () => {
  for (const [recorded, shown] of [[60, 60], [30, 60], [240, 30], [15, 120]]) {
    const reel = film(10, recorded)
    assert.ok(reel.rewind())
    let last = 10 - BEFORE, hits = 0, firsts = 0, seconds = 0, slowest = Infinity, slowestAt = 0
    for (let scene = reel.play(1 / shown); scene; scene = reel.play(1 / shown)) {
      const { from, to, between, time, passed } = scene
      assert.ok(time > last && Math.abs(time - last - passed) < 1e-9)
      // What is on screen is what happened at that time.
      assert.ok(Math.abs(from.time + (to.time - from.time) * between - time) < 1e-6)
      if (scene.hit) assert.ok(Math.abs(time - 10) < 1 / shown)
      if (passed * shown < slowest && scene.share < 1) [slowest, slowestAt] = [passed * shown, time]
      hits += Number(scene.hit)
      firsts += Number(scene.first)
      seconds += 1 / shown
      last = time
    }
    assert.deepEqual([hits, firsts], [1, 1])
    assert.ok(Math.abs(last - 10 - AFTER) <= 1 / Math.min(recorded, 90) + 1e-6, `ends at ${last}`)
    assert.ok(Math.abs(slowestAt - 10) < 0.4, `slowest at ${slowestAt}`)
    assert.ok(seconds > 3.5 && seconds < 7, `takes ${seconds} s`)
    assert.equal(reel.latest.time, last)
  }
})

test('a crash right at the start is replayed from there, and without a crash there is nothing to replay', () => {
  const early = film(0.4, 60)
  assert.ok(early.rewind())
  assert.ok(early.play(1 / 60)!.time < 0.02)
  assert.equal(film(Infinity, 60, 5).rewind(), false)
  early.clear()
  assert.equal(early.rewind(), false)
})
