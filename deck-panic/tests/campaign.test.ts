import assert from 'node:assert/strict'
import test from 'node:test'
import { Shift, magazine, reputation, type Cue } from '../src/shift.ts'
import { validEntry } from '../src/score.ts'
import { route } from '../src/route.ts'

const step = 1/60

function advance(shift: Shift, seconds: number): void {
  for (let frame=0;frame<Math.round(seconds/step);frame++) shift.update(step)
}

function play(shift: Shift): void {
  shift.start()
  for (let frame=0;frame<600/step && shift.mode==='play';frame++) {
    const duck = !!shift.warning && (shift.elapsed+3)%12>11.8
    shift.hiding = duck || !shift.ammo || (shift.hiding && shift.ammo<magazine)
    shift.update(step)
    for (const target of shift.targets) {
      target.aim.x = target.slot*100
      target.aim.width = target.aim.height = 80
      if (target.hits && target.rise>.7) shift.shoot(target.aim.x,target.aim.y)
    }
  }
}

function record(cues: Cue[],cue: Cue): void { cues.push(cue) }

test('a clean run reaches the signing and posts a valid score without losing reputation',()=>{
  const cues: Cue[] = []
  const shift = new Shift(record.bind(null,cues))
  play(shift)
  assert.equal(shift.mode,'won')
  assert.equal(shift.beat?.id,'helipad')
  assert.equal(cues.filter(cue=>cue==='travel').length,5+route.length)
  assert.equal(shift.sent,29+route.reduce((sum,beat)=>sum+beat.wave.length,0))
  assert.ok(cues.includes('dodged'))
  assert.ok(!cues.includes('damage'))
  assert.ok(validEntry({id:'b9a0d9ae-e99f-4dc1-a6f7-3f7a39e0e6ee',initials:'AAA',score:shift.score}))
})

test('the cart buys time for every active request and can only be used once',()=>{
  const cues: Cue[] = []
  const shift = new Shift(record.bind(null,cues))
  shift.stop = 5
  shift.travel = 1
  shift.propAim = {x:300,y:300,width:100,height:100}
  shift.start()
  advance(shift,2)
  for (const target of shift.targets) {
    target.aim.x = target.slot*100
    target.aim.width = target.aim.height = 80
    if (target.hits) {
      shift.shoot(target.aim.x,0)
      advance(shift,.2)
    }
  }
  advance(shift,6)
  assert.ok(shift.propVisible)
  const active = shift.targets.filter(target=>target.hits)
  assert.ok(active.length>=2)
  const countdowns = active.map(banker=>banker.remaining)
  shift.shoot(300,300)
  advance(shift,.2)
  assert.deepEqual(active.map(banker=>banker.remaining),countdowns)
  assert.equal(shift.propVisible,false)
  shift.shoot(300,300)
  assert.equal(cues.filter(cue=>cue==='slam').length,1)
})

test('travel waits for every banker, including multi-hit requests, while deadlines and reloads run',()=>{
  const cues: Cue[] = []
  const shift = new Shift(record.bind(null,cues))
  shift.stop = 7
  shift.travel = 1
  shift.start()
  advance(shift,2)
  const stopped = shift.elapsed
  const [vp,,banker] = shift.targets
  vp.aim.x = 100
  banker.aim.x = 300
  shift.shoot(100,0)
  advance(shift,.2)
  shift.shoot(300,0)
  shift.hiding = true
  advance(shift,60)
  assert.equal(shift.elapsed,stopped)
  assert.equal(shift.beat?.id,'escalator')
  assert.equal(shift.life,reputation)
  assert.ok(cues.includes('dodged'))
  assert.equal(shift.ammo,magazine)
  assert.equal(vp.hits,1)
  assert.equal(banker.hits,0)
  shift.hiding = false
  advance(shift,5)
  assert.equal(shift.life,reputation-1)
  assert.equal(shift.elapsed,stopped)
  shift.shoot(100,0)
  advance(shift,1)
  assert.ok(shift.elapsed>stopped)
  assert.equal(shift.sent,2)
})

test('pause freezes the incoming hazard and an uncovered impact costs one reputation',()=>{
  const cues: Cue[] = []
  const shift = new Shift(record.bind(null,cues))
  shift.stop = 5
  shift.travel = 1
  shift.hiding = true
  shift.start()
  for (let frame=0;frame<15/step && shift.elapsed<8.9;frame++) {
    shift.hiding = false
    shift.update(step)
    for (const target of shift.targets) {
      target.aim.x = target.slot*100
      if (target.hits && target.rise>.7) shift.shoot(target.aim.x,0)
    }
  }
  assert.ok(shift.warning)
  shift.mode = 'pause'
  advance(shift,3)
  assert.ok(shift.warning)
  shift.mode = 'play'
  shift.hiding = false
  advance(shift,.2)
  assert.equal(shift.life,reputation-1)
  assert.equal(shift.warning,'')
})
