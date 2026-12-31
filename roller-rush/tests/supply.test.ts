import assert from 'node:assert/strict'
import test from 'node:test'
import { Supply } from '../src/supply.ts'

test('without files there is nothing to wait for', () => {
  const supply = new Supply()
  assert.deepEqual([supply.left(5, 2), supply.size, supply.pace], [0, 0, 0])
})

test('while nothing comes there is no telling how long it takes', () => {
  const supply = new Supply()
  supply.receive('a', 0, 1000, 0)
  assert.equal(supply.left(1, 2), Infinity)
  assert.equal(supply.pace, 0)
})

test('the rest takes as long as the pace of the last seconds says', () => {
  const supply = new Supply()
  supply.receive('a', 0, 1000, 0)
  supply.receive('b', 0, 3000, 0)
  supply.receive('a', 500, 1000, 1)
  supply.receive('b', 500, 3000, 1)
  assert.equal(supply.left(1, 2), 3)
  // A slower second half does not hide behind the fast first one.
  supply.receive('b', 600, 3000, 3)
  assert.equal(supply.left(3, 2), 58)
  assert.ok(supply.left(3, 10) < 9)
})

test('files that come one after the other are not taken for lost', () => {
  const supply = new Supply()
  for (const file of ['a', 'b', 'c']) supply.receive(file, 0, 1000, 0)
  for (let at = 1; at <= 10; at++) supply.receive('a', at * 100, 1000, at)
  assert.equal(supply.left(10, 2), 20)
})

test('a server that goes silent in the middle loses its good reputation', () => {
  const supply = new Supply()
  supply.receive('a', 0, 1000, 0)
  supply.receive('a', 900, 1000, 1)
  assert.ok(supply.left(1, 2) < 1)
  assert.equal(supply.left(4, 2), Infinity)
})

test('the pace of a server ends with its last byte', () => {
  const supply = new Supply()
  supply.receive('a', 0, 1000, 10)
  supply.receive('a', 1000, 1000, 12)
  supply.receive('b', 0, 1000, 30)
  assert.equal(supply.pace, 500)
})

test('a file that failed and was dropped does not count any more', () => {
  const supply = new Supply()
  supply.receive('a', 0, 1000, 0)
  supply.receive('b', 1000, 1000, 1)
  supply.drop('a')
  assert.deepEqual([supply.left(1, 2), supply.size], [0, 1000])
})
