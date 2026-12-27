import test from 'node:test'
import assert from 'node:assert/strict'
import { angleDelta, bearing, distance, dockedAt, market, offset, sites, spire, stopRadius } from '../src/basin.ts'
import { Expedition } from '../src/expedition.ts'
import { circuit, collect, install, newRun, patch, salePrice, sell, solved, topSpeed, turn } from '../src/workshop.ts'

const idle = { steer:0,throttle:0,brake:false }
function advance(game: Expedition, seconds: number): void {
  for (let i = 0; i < seconds*60; i++) game.step(1/60,idle)
}

function travel(game: Expedition, index: number): void {
  game.sail(index)
  for (let i = 0; i < 120*60 && game.destination >= 0; i++) {
    game.step(1/60,idle)
    for (const site of sites) {
      assert.ok(distance(game.book,site) >= stopRadius(site)-.00001,`Struck ${site.name}`)
    }
  }
  assert.equal(game.destination,-1,`Stuck en route to ${sites[index].name} at ${game.book.x},${game.book.z}`)
  assert.equal(dockedAt(game.book),index)
  assert.equal(game.speed,0)
}

test('sweeping away interrupts the lock, then a completed reading unlocks the route', () => {
  const game = new Expedition(newRun())
  game.scan()
  advance(game,.6)
  assert.ok(!game.book.found.includes(0))
  game.seek(-1)
  advance(game,2.6)
  assert.ok(!game.book.found.includes(0))
  assert.ok(game.book.found.includes(game.contact))
  game.scopeGoal = bearing(game.book,sites[0])
  advance(game,3)
  assert.equal(game.contact,0)
  game.leaveScope()
  travel(game,0)
  game.deploy(true)
  advance(game,14)
  assert.deepEqual(game.book.cleared,[0])
  assert.equal(game.book.cargo.length,2)
  assert.equal(game.book.plates,10)
  game.deploy(true)
  advance(game,14)
  assert.equal(game.book.plates,10)
})

test('the pilot clears intervening sites at base speed and with both drive tiers', () => {
  for (const tier of [0,2]) {
    for (const from of sites) {
      const book = newRun()
      book.mods.motor = tier
      book.found = sites.map((_,i) => i)
      const game = new Expedition(book)
      for (let i = 0; i < sites.length; i++) {
        if (sites[i] === from) continue
        Object.assign(book,offset(from,bearing(from,sites[i])+Math.PI,34))
        book.heading = Math.PI
        travel(game,i)
      }
    }
  }
})

test('tiny frame remainders do not brake a freely moving crawler', () => {
  const game = new Expedition(newRun())
  game.book.found.push(0)
  game.sail(0)
  for (let i = 0; i < 5*60; i++) {
    game.step(1/60,idle)
    game.step(.0167-1/60,idle)
  }
  assert.ok(game.speed > 12)
  assert.ok(game.book.odometer > 30)
})

test('manual controls take over from a plotted course and can brake and reverse', () => {
  const game = new Expedition(newRun())
  game.sail(market)
  advance(game,5)
  assert.ok(game.speed > 0)
  const heading = game.book.heading
  for (let i = 0; i < 80; i++) game.step(1/60,{...idle,steer:1,brake:true})
  assert.equal(game.destination,-1)
  assert.equal(game.speed,0)
  assert.ok(angleDelta(heading,game.book.heading) > 0)
  game.step(.05,{...idle,throttle:-1})
  assert.ok(game.speed < 0)
})

for (const kind of ['raider','patrol']) {
  const index = sites.findIndex(s => s.threat === kind)
  test(`${kind}: a surface run avoids combat and forfeits the second device`,() => {
    const book = newRun()
    Object.assign(book,offset(sites[index],0,34))
    const game = new Expedition(book)
    game.deploy(false)
    advance(game,14)
    assert.equal(book.hull,100)
    assert.equal(book.cargo.length,1)
    assert.ok(game.receipt)
  })
  test(`${kind}: shield intercepts the opening shot and aimed fire secures both devices`,() => {
    const book = newRun()
    Object.assign(book,offset(sites[index],0,34))
    const game = new Expedition(book)
    game.deploy(true)
    advance(game,10)
    assert.equal(game.phase,'defend')
    game.protect()
    advance(game,2)
    assert.equal(book.hull,100)
    for (const foe of game.opponents) {
      for (let i=0; i < foe.maxHealth; i++) {
        game.shoot(foe.index)
        advance(game,.4)
      }
      assert.equal(foe.health,0)
    }
    advance(game,6)
    assert.equal(book.cargo.length,2)
    assert.equal(game.defeated,false)
    assert.ok(book.cleared.includes(index))
  })
  test(`${kind}: a broken hull recovers with basic cargo and a usable drive`,() => {
    const book = newRun()
    Object.assign(book,offset(sites[index],0,34))
    const game = new Expedition(book)
    game.deploy(true)
    advance(game,50)
    assert.ok(game.defeated)
    assert.equal(book.cargo.length,1)
    assert.equal(book.hull,20)
    assert.equal(patch(book),true)
    assert.equal(book.hull,50)
    travel(game,market)
    book.plates = 0
    assert.ok(patch(book))
    assert.equal(book.hull,100)
  })
}

test('each repair has a solution and adjacent rows cannot short across the edge', () => {
  assert.equal(solved([10,10,10,10,10,10,10,10,10]),false)
  for (let id = 1; id <= 20; id++) {
    const board = circuit(id)
    assert.ok(!solved(board))
    assert.ok(canRepair(board,0),`No solution for item ${id}`)
  }
})

function canRepair(board: number[], index: number): boolean {
  if (index === 9) return solved(board)
  const original = board[index]
  do {
    if (canRepair(board,index+1)) return true
    board[index] = turn(board[index])
  } while (board[index] !== original)
  return false
}

test('trade consumes a repaired matching device exactly once, while sales pay the port premium', () => {
  const book = newRun()
  collect(book,0,true)
  const [motor,spare] = book.cargo
  const speed = topSpeed(book)
  assert.equal(install(book,'motor',true),false)
  motor.fixed = true
  assert.equal(install(book,'cell',true),false)
  assert.equal(install(book,'motor',true),true)
  assert.ok(topSpeed(book) > speed)
  assert.equal(sell(book,motor.id),false)
  const fieldPrice = salePrice(book,spare)
  Object.assign(book,offset(sites[market],1,34))
  assert.ok(salePrice(book,spare) > fieldPrice)
  spare.fixed = true
  assert.ok(salePrice(book,spare) > fieldPrice*2)
  const start = book.credits
  const sale = salePrice(book,spare)
  assert.ok(sell(book,spare.id))
  assert.equal(book.credits,start+sale)
  assert.ok(install(book,'relay',false))
  assert.equal(install(book,'relay',false),false)
})

test('three distinct sky charts relight the spire and leave the basin playable', () => {
  const game = new Expedition(newRun())
  travel(game,spire)
  game.ignite()
  assert.equal(game.book.beacon,false)
  for (const index of [0,1,2]) collect(game.book,index,false)
  game.ignite()
  advance(game,8)
  assert.equal(game.book.beacon,true)
  assert.ok(game.celebration)
  travel(game,market)
})
