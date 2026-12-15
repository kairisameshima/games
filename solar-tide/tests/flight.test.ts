import assert from 'node:assert/strict'
import test from 'node:test'
import { boostSpeed, course, cruiseSpeed, Flight, ringRadius } from '../src/flight.ts'

const glide = { turn: 0, climb: 0, brake: false, boost: false }
const boost = { ...glide, boost: true }
const step = 1/60

test('holding boost stows the rig, accelerates the board, then reopens without auto-firing', () => {
  const flight = new Flight()
  for(let i=0; i<12; i++) flight.step(step,boost,[])
  assert.ok(flight.fold>0 && flight.fold<1)
  for(let i=0; i<100; i++) flight.step(step,boost,[])
  assert.equal(flight.fold,1)
  assert.ok(flight.speed>boostSpeed-1)
  assert.ok(flight.position.z < -110)
  for(let i=0; i<300; i++) flight.step(step,boost,[])
  assert.equal(flight.fold,0)
  assert.ok(Math.abs(flight.speed-cruiseSpeed)<.1)
  assert.ok(flight.charge>.3)
  flight.step(step,glide,[])
  flight.step(step,boost,[])
  assert.ok(flight.boosting)
})

test('releasing mid-fold restores the sail and its spent charge', () => {
  const flight = new Flight()
  for(let i=0; i<10; i++) flight.step(step,boost,[])
  assert.ok(flight.charge<1)
  for(let i=0; i<90; i++) flight.step(step,glide,[])
  assert.equal(flight.fold,0)
  assert.equal(flight.charge,1)
  assert.ok(flight.speed<cruiseSpeed+1)
})

test('missing outside the rim does not advance, returning allows a second approach', () => {
  const flight=new Flight()
  flight.position.x=ringRadius+2
  for(let i=0;i<240;i++) flight.step(step,glide,[])
  assert.equal(flight.next,0)
  flight.returnToCourse()
  for(let i=0;i<240;i++) flight.step(step,glide,[])
  assert.equal(flight.next,1)
})

test('a high-speed crossing counts once per gate and finishes on the last gate', () => {
  const flight=new Flight()
  for(const [i,gate] of course.entries()) {
    flight.position.copy(gate.center).addScaledVector(gate.normal,-.3)
    flight.yaw=Math.atan2(gate.normal.x,-gate.normal.z)
    flight.speed=boostSpeed
    assert.equal(flight.step(.05,boost,[]),i===course.length-1?'finish':'ring')
    assert.equal(flight.next,i+1)
  }
})
