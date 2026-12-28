import assert from 'node:assert/strict'
import test from 'node:test'
import { Quality } from '../src/render/quality.ts'

const refresh = 1/60

/** Runs frames against a graphics chip that needs `load` seconds at full size, on a 60 Hz display. */
function run(quality: Quality,seconds: number,load: (scale: number) => number,slowest = refresh): void {
  let finished = 0
  for (let shown=0;shown<seconds;) {
    // The chip works one frame ahead, so a small overrun shows up as an occasional doubled frame.
    finished = Math.max(finished,shown-refresh)+load(quality.scale)
    const next = Math.max(shown+slowest,Math.ceil(finished/refresh-.001)*refresh)
    quality.measure(next-shown)
    shown = next
  }
}

test('a chip with room to spare stays at full resolution',()=>{
  const quality = new Quality()
  run(quality,60,scale=>.009*scale**2)
  assert.equal(quality.scale,1)
})

test('a chip that misses one refresh in five gives up pixels until it keeps pace',()=>{
  const quality = new Quality()
  run(quality,6,scale=>.0205*scale**2)
  assert.ok(quality.scale<.93,`still at ${quality.scale}`)
  assert.ok(.0205*quality.scale**2<=refresh*1.05,`${quality.scale} is still too slow`)
})

test('a chip far too slow for full resolution is caught up within five seconds',()=>{
  const quality = new Quality()
  run(quality,5,scale=>.055*scale**2)
  assert.ok(.055*quality.scale**2<=refresh*1.05,`${quality.scale} is still too slow`)
})

test('a browser capped at 30 frames keeps its full resolution',()=>{
  const quality = new Quality()
  run(quality,60,scale=>.008*scale**2,1/30)
  assert.equal(quality.scale,1)
})

test('pixels come back once the load goes away',()=>{
  const quality = new Quality()
  run(quality,12,scale=>.0205*scale**2)
  run(quality,120,scale=>.004*scale**2)
  assert.equal(quality.scale,1)
})

test('climbing past what the chip can hold gets rarer each time',()=>{
  const quality = new Quality()
  let changes = 0, scale = 1
  for (let minute=0;minute<8;minute++) for (let second=0;second<60;second++) {
    run(quality,1,share=>.0205*share**2)
    changes += Number(minute>2 && quality.scale!==scale)
    scale = quality.scale
  }
  assert.ok(changes<8,`the resolution changed ${changes} times in the last five minutes`)
})

test('building one set after another does not wear the resolution down',()=>{
  const quality = new Quality()
  for (let set=0;set<16;set++) for (let i=0;i<300;i++) quality.measure(i ? i<7 ? .06 : refresh : .4)
  assert.equal(quality.scale,1)
})

test('a busy spell that fewer pixels cannot fix does not rule out a cut later',()=>{
  const quality = new Quality()
  run(quality,10,()=>.004,1/40)
  assert.equal(quality.scale,1)
  run(quality,60,scale=>.0205*scale**2)
  assert.ok(quality.scale<.93,`still at ${quality.scale}`)
})
