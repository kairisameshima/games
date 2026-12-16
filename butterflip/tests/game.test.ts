import assert from 'node:assert/strict'
import test from 'node:test'
import { Kitchen, halfHeight, step, type Stroke } from '../src/game.ts'

const normal = { x: 0, y: 0.31, seconds: 0.2 }
const tap = { x: 0, y: 0, seconds: 0.1 }

function run(game: Kitchen, seconds: number): void {
  for (let tick = 0; tick < Math.round(seconds / step); tick++) game.tick(step)
}

function toss(game: Kitchen, up: Stroke = normal, delay = 0.94, steer = 0, cook = 4.4): void {
  game.start()
  run(game, cook)
  game.drag(up)
  run(game, up.seconds)
  game.release(up)
  run(game, delay)
  game.drag({ x: steer, y: -0.09, seconds: 0.06 })
  run(game, 1.5 - delay)
}

test('two golden sides and a soft catch count once, then a loss ends the streak', () => {
  const game = new Kitchen()
  for (let count = 1; count <= 2; count++) {
    toss(game)
    assert.equal(game.phase, 'second')
    run(game, 3.4)
    game.release(tap)
    game.release(tap)
    assert.equal(game.streak, count)
  }
  game.start()
  run(game, 7)
  assert.equal(game.fault, 'burnt')
  game.start()
  assert.equal(game.streak, 0)
})

test('a stationary pan, an early drop and a late drop cannot cushion the landing', () => {
  for (const delay of [0.5, 1.13, 1.5]) {
    const game = new Kitchen()
    toss(game, normal, delay)
    assert.equal(game.fault, 'hard')
  }
})

test('insufficient and excessive torque miss a clean half-turn', () => {
  const game = new Kitchen()
  toss(game, { x: 0, y: 0.13, seconds: 0.45 })
  assert.equal(game.fault, 'short')
  toss(game, { x: 0, y: 0.66, seconds: 0.11 })
  assert.equal(game.fault, 'over')
})

test('lateral momentum requires steering the pan under the cake', () => {
  const game = new Kitchen()
  const diagonal = { ...normal, x: 0.077 }
  toss(game, diagonal)
  assert.equal(game.fault, 'edge')
  toss(game, diagonal, 0.94, 0.117)
  assert.equal(game.phase, 'second')
  run(game, 1)
  assert.ok(Math.abs(game.cake.x - game.pan.x) < 0.31)
  assert.equal(game.cake.y, game.pan.y + halfHeight)
  assert.equal(game.cake.angle, Math.PI)
  toss(game, { ...normal, x: 0.39 })
  assert.equal(game.fault, 'miss')
})

test('each side must cook through without burning', () => {
  const game = new Kitchen()
  toss(game, normal, 0.94, 0, 1)
  assert.equal(game.fault, 'pale')
  toss(game)
  game.release(tap)
  assert.equal(game.fault, 'pale')
  toss(game)
  run(game, 6)
  assert.equal(game.fault, 'burnt')
  assert.equal(game.streak, 0)
})
