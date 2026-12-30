import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Effects } from '../src/effects.ts'
import { Hoop } from '../src/hoop.ts'
import { NOTICE, type Run } from '../src/run.ts'

const FRAME = 1 / 60
/** Metres per second, a little more than she ever reaches. */
const PACE = 46

test('at the highest pace the hoop stays around her, tightens until the moment, and is gone before the lens gets to it after a tap', () => {
  const hoop = new Hoop({ shatter: () => {} } as unknown as Effects), [ring] = hoop.root.children
  const middle = new T.Vector3(0, 1, 0), upright = new T.Vector3(0, 1, 0), lens = new T.Vector3()
  const skate = (left: number | null): void => {
    middle.z -= PACE * FRAME
    const run = { crash: null, distance: 900, chill: false, opening: left === null ? null : { stage: 'air', left } } as unknown as Run
    hoop.update(run, true, middle, upright, lens.set(0, 2.4, middle.z + 4.4), 0, FRAME, FRAME)
  }
  const sizes: number[] = []
  for (let left = NOTICE - FRAME; left > 0; left -= FRAME) {
    skate(left)
    assert.ok(ring.visible && ring.position.distanceTo(middle) < 1e-9)
    // Whatever is within its reach is kept out of the motion blur.
    assert.ok(hoop.reach > ring.scale.x)
    sizes.push(ring.scale.x)
  }
  assert.ok(sizes.every((size, i) => i === 0 || size < sizes[i - 1]))
  hoop.judge(2)
  assert.equal(hoop.reach, 0)
  for (let i = 0; i < 6; i++) skate(null)
  const behind = ring.position.z - middle.z
  assert.ok(ring.visible && behind > 0.3 && behind < 2, `${behind} m behind her`)
  while (ring.position.z < lens.z) skate(null)
  assert.equal(ring.visible, false)
})
