import assert from 'node:assert/strict'
import test from 'node:test'
import { arrivals, route, type Beat } from '../src/route.ts'
import { scoreLimit, validEntry } from '../src/score.ts'
import { highestScore, magazine, paidRejections, reputation, secondsToLeave, Shift, vacationDays, type ShiftEvent, type Zone } from '../src/shift.ts'

const step = 1/60

function record(events: ShiftEvent[],event: ShiftEvent): void { events.push(event) }

function shiftWith(events: ShiftEvent[]): Shift { return new Shift(record.bind(null,events)) }

function count(events: readonly ShiftEvent[],type: ShiftEvent['type']): number {
  return events.filter(event=>event.type===type).length
}

function advance(shift: Shift,seconds: number): void {
  for (let frame=0;frame<Math.round(seconds/step);frame++) shift.update(step)
}

/** Starts at a beat and rolls to the given fight. */
function fight(events: ShiftEvent[],beat: string,encounter = 0): Shift {
  const shift = shiftWith(events)
  shift.start(route.findIndex(({id})=>id===beat))
  shift.intro = 1
  shift.encounter = encounter-1
  shift.rail = shift.beat.encounters[encounter].at-.01
  advance(shift,.1)
  assert.ok(shift.fighting)
  return shift
}

function until(shift: Shift,ready: () => boolean,seconds = 20): void {
  for (let frame=0;frame<seconds/step;frame++) {
    if (ready()) return
    shift.update(step)
  }
  assert.fail('condition was never reached')
}

/** One frame of a competent player: shoots what is exposed, ducks what is about to land, reloads when dry. */
function compete(shift: Shift,zone: Zone = 'body'): void {
  const hazard = shift.beat.hazards?.some(at=>shift.rail>at-.35 && shift.rail<at+.02)
  const incoming = shift.flights.some(flight=>flight.progress>.68)
  shift.hiding = !!hazard || incoming || !shift.ammo || (shift.hiding && shift.ammo<magazine)
  shift.update(step)
  if (!shift.canFire) return
  const enemy = shift.enemies.find(({hostile,exposed,guarding,state})=>hostile && exposed && (!guarding || state==='aim' || state==='throw' || shift.document===2))
  if (enemy) shift.fire({enemy,zone})
  else if (shift.enemies.some(({hostile,exposed})=>hostile && exposed)) shift.fire(undefined)
}

function play(shift: Shift,zone: Zone = 'body'): void {
  shift.start()
  for (let frame=0;frame<1500/step && shift.mode==='play';frame++) compete(shift,zone)
}

const chapterCount = new Set(route.map(({chapter})=>chapter)).size
/** Areas that lead straight into another one of the same chapter. */
const crossed = route.filter(({chapter},stop)=>route[stop+1]?.chapter===chapter)

/** Wins the last fight of an area, and leaves the camera about to walk on. */
function clearOut(events: ShiftEvent[],beat: Beat): Shift {
  const shift = fight(events,beat.id,beat.encounters.length-1)
  for (let frame=0;frame<90/step && shift.fighting;frame++) compete(shift)
  assert.ok(!shift.fighting,`${beat.id} was never cleared`)
  return shift
}

test('every fight can be cleared and a clean run posts a valid score',()=>{
  const events: ShiftEvent[] = []
  const shift = shiftWith(events)
  play(shift)
  assert.equal(shift.mode,'won')
  assert.equal(count(events,'travel'),route.length)
  assert.equal(events.filter(event=>event.type==='travel' && !event.onward).length,chapterCount)
  assert.equal(count(events,'review'),chapterCount)
  assert.equal(count(events,'clear'),route.reduce((sum,beat)=>sum+beat.encounters.length,0))
  // Beating a boss sends home anyone still on the way, so only the rest must all appear.
  const expected = route.flatMap(beat=>beat.encounters.flatMap(place=>arrivals(place.waves).flat())).length
  const spared = route.filter(beat=>beat.boss).flatMap(beat=>arrivals(beat.encounters[beat.encounters.length-1].waves).at(-1)!).length
  assert.ok(count(events,'enter')>=expected-spared)
  assert.equal(count(events,'complaint'),0)
  assert.ok(shift.score<=highestScore())
  assert.ok(validEntry({id:'b9a0d9ae-e99f-4dc1-a6f7-3f7a39e0e6ee',initials:'AAA',score:shift.score}))
})

test('the score ceiling holds for a run of nothing but headlines',()=>{
  const shift = shiftWith([])
  play(shift,'head')
  assert.equal(shift.mode,'won')
  assert.ok(shift.score<=highestScore(),`${shift.score} beats the ceiling of ${highestScore()}`)
  assert.ok(highestScore()<=scoreLimit,'the leaderboard would refuse a perfect run')
})

test('the camera waits until every hostile banker is out',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'checkin')
  const {rail} = shift
  until(shift,()=>shift.hostiles===2)
  shift.hiding = true
  advance(shift,25)
  assert.equal(shift.rail,rail)
  assert.equal(shift.life,reputation)
  assert.ok(count(events,'dodged')>3)
  shift.hiding = false
  until(shift,()=>{
    const enemy = shift.enemies.find(({hostile,exposed})=>hostile && exposed)
    if (enemy && shift.canFire) shift.fire({enemy,zone:'head'})
    return !shift.fighting
  },40)
  advance(shift,1)
  assert.ok(shift.rail>rail)
})

test('the camera walks into the next area of a chapter without breaking step or leaving anyone behind',()=>{
  assert.equal(crossed.length,route.length-chapterCount)
  for (const beat of crossed) {
    const events: ShiftEvent[] = []
    const shift = clearOut(events,beat)
    const {ammo} = shift
    let {pace} = shift
    until(shift,()=>{
      assert.ok(shift.pace>=pace,`the camera slows down on its way out of ${beat.id}`)
      pace = shift.pace
      return shift.beat!==beat
    })
    assert.deepEqual(events.at(-1),{type:'travel',onward:true})
    assert.equal(shift.intro,1)
    assert.ok(shift.ammo>=ammo,`crossing out of ${beat.id} costs slides`)
    assert.ok(shift.rail<.05)
    // The view would look up their posts in an area that has not started yet.
    assert.equal(shift.enemies.length,0,`someone from ${beat.id} is still falling over in ${shift.beat.id}`)
    advance(shift,.5)
    assert.ok(shift.pace>=pace,`the camera hesitates at the start of ${shift.beat.id}`)
  }
})

test('rides know how long they have to reach the way out',()=>{
  for (const beat of crossed) {
    const shift = clearOut([],beat)
    const cleared = shift.time
    until(shift,()=>shift.beat!==beat)
    const expected = secondsToLeave(beat.duration-beat.encounters[beat.encounters.length-1].at)
    assert.ok(Math.abs(shift.time-cleared-expected)<.05,`${beat.id} took ${shift.time-cleared} seconds, not ${expected}`)
  }
})

test('a binder stops slides and memos, a deck breaks it, and winding up lowers it',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen',3)
  until(shift,()=>shift.enemies.some(enemy=>enemy.kind==='vp' && enemy.exposed))
  const vp = shift.enemies.find(enemy=>enemy.kind==='vp')!
  const full = vp.health
  for (const expected of ['blocked','blocked','unguarded'] as const) {
    vp.become('ready')
    shift.fire({enemy:vp,zone:'body'})
    assert.equal(count(events,expected)>0,true)
    advance(shift,.15)
  }
  assert.equal(vp.health,full-2)
  assert.equal(vp.guarding,false)

  const second = fight([],'bullpen',3)
  until(second,()=>second.enemies.some(enemy=>enemy.kind==='vp' && enemy.state==='aim'))
  const lowered = second.enemies.find(enemy=>enemy.kind==='vp')!
  second.fire({enemy:lowered,zone:'body'})
  assert.equal(lowered.health,lowered.fullHealth-1)
})

test('shooting the raised page cancels the throw',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'chase',2)
  until(shift,()=>shift.enemies.some(enemy=>enemy.kind==='associate' && enemy.state==='aim' && enemy.aim>.8))
  const banker = shift.enemies.find(enemy=>enemy.state==='aim')!
  shift.fire({enemy:banker,zone:'paper'})
  assert.equal(banker.state,'out')
  advance(shift,.6)
  assert.equal(events.some(event=>event.type==='throw' && event.flight.enemy===banker),false)
})

test('hitting the raised page just before the deadline pays more than hitting it early',()=>{
  const payouts = [.3,.9].map(moment=>{
    const events: ShiftEvent[] = []
    const shift = fight(events,'bullpen')
    until(shift,()=>shift.enemies.some(enemy=>enemy.state==='aim' && enemy.aim>=moment))
    shift.fire({enemy:shift.enemies.find(enemy=>enemy.state==='aim')!,zone:'paper'})
    const knockout = events.find(event=>event.type==='out')
    assert.ok(knockout?.type==='out')
    assert.equal(knockout.deadline,moment>.5)
    return knockout.points
  })
  assert.ok(payouts[1]>payouts[0])
})

test('a throw can be shot down, ducked, or taken in the face',()=>{
  const outcomes = {rejected:0,dodged:0,hurt:0}
  for (const outcome of ['rejected','dodged','hurt'] as const) {
    const events: ShiftEvent[] = []
    const shift = fight(events,'bullpen')
    until(shift,()=>shift.flights.length>0)
    if (outcome==='rejected') shift.fire({flight:shift.flights[0]})
    if (outcome==='dodged') shift.hiding = true
    until(shift,()=>count(events,outcome)>0,3)
    outcomes[outcome] = reputation-shift.life
  }
  assert.deepEqual(outcomes,{rejected:0,dodged:0,hurt:1})
})

test('rejections stop paying once a banker has been farmed',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen')
  const paid: number[] = []
  while (paid.length<paidRejections+2) {
    until(shift,()=>shift.flights.length>0 && shift.canFire,12)
    shift.ammo = magazine
    const before = shift.score
    shift.fire({flight:shift.flights[0]})
    paid.push(shift.score-before)
  }
  assert.ok(paid.slice(0,paidRejections).every(points=>points>0))
  assert.ok(paid.slice(paidRejections).every(points=>points===0))
})

test('hitting an intern costs reputation and never blocks the way out',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen',2)
  until(shift,()=>shift.enemies.some(enemy=>enemy.kind==='intern' && enemy.exposed))
  shift.fire({enemy:shift.enemies.find(enemy=>enemy.kind==='intern')!,zone:'body'})
  assert.equal(shift.life,reputation-1)
  assert.equal(shift.combo,0)
  assert.equal(count(events,'complaint'),1)

  const patient = fight([],'bullpen',2)
  until(patient,()=>{
    const enemy = patient.enemies.find(({hostile,exposed})=>hostile && exposed)
    if (enemy && patient.canFire) patient.fire({enemy,zone:'head'})
    if (!patient.ammo) patient.ammo = magazine
    return !patient.fighting
  },40)
})

test('a boss calls for help as health drops and takes the room down with him',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'corner')
  until(shift,()=>shift.boss!==undefined && shift.boss.exposed)
  until(shift,()=>{
    const {boss} = shift
    if (boss?.exposed && shift.canFire) shift.fire({enemy:boss,zone:'body'})
    if (!shift.ammo) shift.ammo = magazine
    shift.life = reputation
    return !boss
  },60)
  assert.equal(count(events,'phase'),arrivals(shift.place!.waves).length-1)
  until(shift,()=>!shift.fighting,5)
  assert.equal(shift.hostiles,0)
})

test('the set piece floors the room once',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen',1)
  until(shift,()=>shift.hostiles===2 && shift.enemies.every(enemy=>enemy.exposed))
  shift.fire('prop')
  assert.equal(shift.hostiles,0)
  assert.equal(shift.propReady,false)
  advance(shift,.2)
  shift.fire('prop')
  assert.equal(count(events,'slam'),1)
})

test('reply all needs a full meter, clears the screen and spends it',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen',1)
  until(shift,()=>shift.hostiles===2 && shift.enemies.every(enemy=>enemy.exposed))
  shift.replyAll()
  assert.equal(count(events,'special'),0)
  shift.synergy = 1
  shift.replyAll()
  advance(shift,1.3)
  assert.equal(count(events,'out'),2)
  assert.ok(shift.synergy<.5)
})

test('reloading adds one slide at a time and keeps a partial deck',()=>{
  const shift = fight([],'bullpen')
  shift.ammo = 2
  shift.hiding = true
  advance(shift,.65)
  assert.equal(shift.ammo,4)
  shift.hiding = false
  advance(shift,.4)
  assert.equal(shift.ammo,4)
})

test('pausing freezes a throw in the air, and burning out can be paid for in vacation',()=>{
  const events: ShiftEvent[] = []
  const shift = fight(events,'bullpen')
  until(shift,()=>shift.flights.length>0)
  const {progress} = shift.flights[0]
  shift.mode = 'pause'
  advance(shift,3)
  assert.equal(shift.flights[0].progress,progress)
  shift.mode = 'play'
  shift.life = 1
  shift.score = 1000
  until(shift,()=>shift.mode==='lost',4)
  shift.resume()
  assert.equal(shift.life,reputation)
  assert.equal(shift.vacation,vacationDays-1)
  assert.equal(shift.score,800)
  advance(shift,1.5)
  assert.equal(shift.life,reputation)
})

test('every arrival names a real kind and a real post',()=>{
  for (const beat of route) {
    let last = 0
    for (const place of beat.encounters) {
      assert.ok(place.at>last && place.at<=beat.duration,`${beat.id} stops are out of order`)
      last = place.at
      for (const arrival of arrivals(place.waves).flat()) {
        assert.ok(arrival.kind,`${beat.id} has an unknown letter in "${place.waves}"`)
        assert.ok(place.posts[arrival.post],`${beat.id} is missing post ${arrival.post}`)
        assert.equal(arrival.kind==='boss',arrival.kind==='boss' && beat.boss!==undefined)
      }
    }
  }
})
