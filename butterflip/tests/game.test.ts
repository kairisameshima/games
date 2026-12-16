import assert from 'node:assert/strict'
import test from 'node:test'
import { Kitchen, halfHeight } from '../src/game.ts'

function lift(game: Kitchen, speed = 10, lateral = 0, cook = 4.4): void {
  game.start()
  game.advance(cook)
  game.advance(1.25 / speed, lateral, 1.25)
  game.advance(0.1)
}

function catchCake(game: Kitchen, steer = 0): void {
  game.advance(0.7, steer)
  game.advance(0.32, 0, -1.25)
  game.advance(0.65)
}

test('the rim trails a toss, rebounds in flight and settles after a clean catch', () => {
  const game = new Kitchen()
  lift(game)
  assert.ok(game.bend < -0.03)
  game.advance(0.32)
  assert.ok(game.bend > 0.04)
  game.advance(0.38)
  game.advance(0.32, 0, -1.25)
  game.advance(0.65)
  assert.equal(game.phase, 'second')
  assert.ok(Math.abs(game.bend) < 0.01)
})

test('slow dragging follows the finger immediately and stays put without tossing', () => {
  const game = new Kitchen()
  game.start()
  game.advance(0.5, 0.32, 1)
  assert.ok(Math.abs(game.pan.y - 1) < 1e-6)
  game.advance(0.25, -0.6, -0.4)
  game.advance(0.5)
  assert.ok(Math.abs(game.pan.x + 0.28) < 1e-6)
  assert.ok(Math.abs(game.pan.y - 0.6) < 1e-6)
  assert.equal(game.phase, 'first')
  assert.equal(game.cake.y, game.pan.y + halfHeight)
})

test('equal travel at higher speed produces more lift and spin, independent of later pan movements', () => {
  const slow = new Kitchen()
  const fast = new Kitchen()
  lift(slow, 6)
  lift(fast, 12)
  assert.equal(slow.phase, 'air')
  assert.ok(fast.cake.vy > slow.cake.vy + 1)
  assert.ok(fast.cake.spin > slow.cake.spin)
  const spin = fast.cake.spin
  const altitude = fast.cake.y
  fast.advance(0.12, 0.6, -0.8)
  assert.ok(fast.cake.y > altitude)
  assert.equal(fast.cake.spin, spin)
  assert.ok(Math.abs(fast.pan.y - 0.45) < 1e-6)
  assert.equal(fast.cake.x, 0)
})

test('the same lift launches either side and a second clean catch serves once', () => {
  const game = new Kitchen()
  lift(game)
  const firstSpeed = game.cake.vy
  const firstSpin = game.cake.spin
  catchCake(game)
  game.advance(3.4)
  game.advance(0.125, 0, 1.25)
  game.advance(0.1)
  assert.equal('air', game.phase)
  assert.ok(Math.abs(game.cake.vy - firstSpeed) < 0.01)
  assert.ok(Math.abs(game.cake.spin - firstSpin) < 0.01)
  catchCake(game)
  assert.equal(game.phase, 'served')
  game.serve()
  assert.equal(game.streak, 1)
  lift(game)
  catchCake(game)
  assert.equal(game.phase, 'second')
  assert.equal(game.streak, 1)
})

test('a second toss still requires a cooked side and a gentle catch', () => {
  const game = new Kitchen()
  lift(game)
  catchCake(game)
  game.advance(0.125, 0, 1.25)
  game.advance(0.1)
  catchCake(game)
  assert.equal(game.fault, 'pale')
  lift(game)
  catchCake(game)
  game.advance(3.4)
  game.advance(0.125, 0, 1.25)
  game.advance(0.3)
  game.advance(0.2, 0, -1)
  game.advance(1)
  assert.equal(game.fault, 'hard')
  assert.equal(game.streak, 0)
})

test('two golden sides and a soft catch count once, then a loss ends the streak', () => {
  const game = new Kitchen()
  for (let count = 1; count <= 2; count++) {
    lift(game)
    catchCake(game)
    assert.equal(game.phase, 'second')
    assert.equal(game.cake.angle, Math.PI)
    game.advance(3.4)
    game.serve()
    game.serve()
    assert.equal(game.streak, count)
  }
  game.start()
  game.advance(7)
  assert.equal(game.fault, 'burnt')
  game.start()
  assert.equal(game.streak, 0)
})

test('a steady pan catches a normal toss but a longer drop still needs cushioning', () => {
  const game = new Kitchen()
  lift(game)
  game.advance(1.5)
  assert.equal(game.phase, 'second')
  game.advance(0.4, 0, -1.25)
  game.advance(3.4)
  game.advance(0.125, 0, 1.25)
  game.advance(1.5)
  assert.equal(game.streak, 1)
  lift(game)
  game.advance(0.2, 0, -1)
  game.advance(1)
  assert.equal(game.fault, 'hard')
})

test('a held drag can reverse and launch without releasing, even with gaps between samples', () => {
  const game = new Kitchen()
  game.start()
  game.advance(4.4)
  for (let i = 0; i < 5; i++) {
    game.advance(1 / 60, 0, 0.25)
    game.advance(1 / 60)
    assert.equal(game.phase, 'first')
  }
  game.advance(1 / 60, 0, -0.1)
  assert.equal(game.phase, 'air')
  assert.ok(game.cake.vy > 0 && game.pan.y < 1.2)
})

test('a continuous drag can lift beyond the old ceiling and reverse at the new limit', () => {
  const game = new Kitchen()
  game.start()
  game.advance(1, 0, 2.4)
  assert.ok(Math.abs(game.pan.y - 2.4) < 0.001)
  game.advance(1, 0, 1)
  assert.ok(Math.abs(game.pan.y - 2.75) < 0.001)
  game.advance(0.1, 0, -0.25)
  assert.ok(Math.abs(game.pan.y - 2.5) < 0.001)
  assert.equal(game.phase, 'first')
})

test('lifting away from the burner reduces cooking and returning restores it', () => {
  const game = new Kitchen()
  game.start()
  game.advance(1, 0, 1.65)
  const before = game.doneness
  game.advance(1)
  assert.ok(Math.abs(game.doneness - before) < 0.001)
  game.advance(1, 0, -1.65)
  assert.ok(game.doneness > before + 0.08)
})

test('insufficient and excessive torque miss a clean half-turn', () => {
  const game = new Kitchen()
  lift(game, 5)
  catchCake(game)
  assert.equal(game.fault, 'short')
  lift(game, 23)
  catchCake(game)
  assert.equal(game.fault, 'over')
})

test('lateral momentum requires steering under the cake', () => {
  const game = new Kitchen()
  lift(game, 10, 0.1)
  catchCake(game)
  assert.equal(game.phase, 'second')
  lift(game, 10, 0.17)
  catchCake(game)
  assert.equal(game.fault, 'edge')
  lift(game, 10, 0.1)
  catchCake(game, 0.48)
  assert.equal(game.phase, 'second')
  assert.ok(Math.abs(game.cake.x - game.pan.x) < 0.31)
  lift(game, 10, 0.5)
  catchCake(game)
  assert.equal(game.fault, 'miss')
})

test('each side must cook through without burning', () => {
  const game = new Kitchen()
  lift(game, 10, 0, 1)
  catchCake(game)
  assert.equal(game.fault, 'pale')
  lift(game)
  catchCake(game)
  game.serve()
  assert.equal(game.fault, 'pale')
  lift(game)
  catchCake(game)
  game.advance(6)
  assert.equal(game.fault, 'burnt')
  assert.equal(game.streak, 0)
})
