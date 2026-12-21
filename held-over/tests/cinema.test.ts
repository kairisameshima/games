import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  bills,
  capacity,
  conflict,
  days,
  forecast,
  lineup,
  PURCHASE,
  schedule,
  showtime,
  slots,
  WEEKENDS,
} from '../src/program.ts'
import { hold, improve, newGame, nextWeekend, openDoors, tick, type Game, type Report } from '../src/simulation.ts'

function play(game: Game): Report {
  if (game.stage === 'booking') openDoors(game)
  while (game.session) tick(game)
  return game.last!
}

function darkWeekend(): Game {
  const game = newGame()
  for (let index = 0; index < game.program.bill.length; index++) schedule(game.program, index, 0, null)
  return game
}

test('a long feature cancels the encore and blocks a hidden booking', () => {
  const { program } = newGame()
  schedule(program, 1, 0, { title: 'lobster', price: 8 })
  assert.equal(lineup(program, 1)[0].title, 'lobster')
  schedule(program, 0, 0, { title: 'velocity', price: 10 })
  schedule(program, 1, 0, { title: 'pigeon', price: 12 })
  assert.deepEqual(lineup(program, 1), [])
})

test('the premiere ties both prime evenings but never grabs a second print or Sunday', () => {
  const { program } = newGame()
  program.improvements.studio = true
  schedule(program, 6, 0, { title: 'lobster', price: 12 })
  assert.deepEqual(lineup(program, 2), [])
  assert.equal(lineup(program, 10)[0].title, 'velocity')
  schedule(program, 2, 1, { title: 'velocity', price: 8 })
  assert.ok(conflict(program, 6, 0, 'velocity'))
  schedule(program, 6, 0, { title: 'velocity', price: 10 })
  assert.deepEqual(
    lineup(program, 6).map((show) => show.title),
    ['lobster', 'velocity'],
  )
  schedule(program, 2, 1, null)
  assert.equal(lineup(program, 6).length, 1)
})

test('whole families can be turned away even when single seats remain', () => {
  const { program } = newGame()
  program.lists[4].Family = { regulars: 40, film: 'pigeon', tradition: true, streak: 3 }
  const show = lineup(program, 4)[0]
  assert.equal(show.sold, 64)
  assert.equal(show.turnedAway, 44)
  program.improvements.balcony = true
  assert.equal(lineup(program, 4)[0].sold, 80)
  assert.equal(capacity(program, 0), 100)
})

test('the lobster builds a Saturday following that can transfer once, then dwindles on a dark night', () => {
  const game = newGame()
  for (const guests of [6, 18, 42]) {
    assert.equal(lineup(game.program, 7)[0].sold, guests)
    play(game)
    nextWeekend(game)
  }
  const { program } = game
  assert.ok(program.lists[7].Horror?.tradition)
  schedule(program, 7, 0, { title: 'ghost', price: 10 })
  const [newFilm] = lineup(program, 7)
  assert.equal(newFilm.regulars, 40)
  assert.equal(newFilm.friends, 0)
  improve(game, 'studio')
  schedule(program, 7, 1, { title: 'lobster', price: 10 })
  const [main, studio] = lineup(program, 7)
  assert.equal(main.regulars, 0)
  assert.equal(studio.regulars, 40)
  assert.equal(studio.sold, 30)
  assert.equal(studio.turnedAway, 38)
  schedule(program, 7, 0, null)
  schedule(program, 7, 1, null)
  play(game)
  assert.equal(program.lists[7].Horror?.regulars, 20)
})

test('a five-minute hold serves five extra parties once and pays overtime once', () => {
  const game = darkWeekend()
  schedule(game.program, 6, 0, { title: 'velocity', price: 10 })
  openDoors(game)
  const baseline = play(structuredClone(game))
  hold(game, 0)
  hold(game, 0)
  const held = play(game)
  assert.equal(held.overtime, 25)
  assert.equal(held.missed, baseline.missed - 5)
  assert.equal(held.net, baseline.net - 5)
  assert.equal(held.guests, baseline.guests)
})

test('a messy room loses returning guests despite earning more at the counter', () => {
  const game = newGame()
  openDoors(game)
  const clean = structuredClone(game)
  game.onCounter = true
  const rushed = play(game)
  const normal = play(clean)
  assert.ok(rushed.snacks > normal.snacks)
  assert.equal(clean.program.lists[4].Family?.regulars, 40)
  assert.equal(game.program.lists[4].Family?.regulars, 24)
  assert.equal(game.program.lists[4].Family?.streak, 0)
})

test('staggering a second room shares the counter without clearing its line at first cutoff', () => {
  const game = darkWeekend()
  game.program.improvements.studio = true
  schedule(game.program, 6, 0, { title: 'velocity', price: 10 })
  schedule(game.program, 6, 1, { title: 'pigeon', price: 10 })
  const together = structuredClone(game)
  together.program.stagger = false
  assert.ok(play(game).missed < play(together).missed)
  assert.equal(showtime(7, 10), '11:55 PM')
})

test('a save during the rush produces the same weekend results', () => {
  const game = newGame()
  openDoors(game)
  for (let minute = 0; minute < 47; minute++) tick(game)
  hold(game, 0)
  const copy: Game = JSON.parse(JSON.stringify(game))
  assert.deepEqual(play(game), play(copy))
  assert.deepEqual(game.program.lists, copy.program.lists)
})

test('dark days save wages, an unpaid bill closes the house, exact zero survives', () => {
  const game = darkWeekend()
  game.program.cash = 900
  assert.deepEqual(bills(game.program), { wages: 0, rent: 900 })
  play(game)
  assert.equal(game.stage, 'report')
  assert.equal(game.program.cash, 0)
  nextWeekend(game)
  play(game)
  assert.equal(game.stage, 'closed')
})

test('the exact purchase amount buys the property once and stops rent', () => {
  const game = darkWeekend()
  game.program.weekend = WEEKENDS
  game.program.cash = PURCHASE + 900
  const short = structuredClone(game)
  short.program.cash--
  play(short)
  assert.equal(short.stage, 'sold')
  play(game)
  assert.equal(game.stage, 'owner')
  assert.equal(game.program.cash, 0)
  nextWeekend(game)
  assert.equal(play(game).rent, 0)
  assert.equal(game.stage, 'report')
})

test('the opening bill alone falls short, but a daily family encore funds the purchase', () => {
  const original = newGame()
  const expanded = newGame()
  for (let day = 0; day < days.length; day++)
    schedule(expanded.program, day * slots.length + 1, 0, { title: 'pigeon', price: 10 })
  for (let week = 1; week <= WEEKENDS; week++) {
    for (const game of [original, expanded]) {
      play(game)
      if (week < WEEKENDS) nextWeekend(game)
    }
  }
  assert.equal(original.stage, 'sold')
  assert.equal(expanded.stage, 'owner')
})

test('rental terms distinguish a full blockbuster from a smaller crowd', () => {
  const { program } = newGame()
  const premiere = forecast(program, 6, 0, { title: 'velocity', price: 10 })
  assert.equal(premiere.tickets - premiere.rental, 280)
  program.lists[6].Horror = { film: 'lobster', regulars: 14, streak: 3, tradition: true }
  const horror = forecast(program, 6, 0, { title: 'lobster', price: 10 })
  assert.equal(horror.tickets - horror.rental, 300)
})
