import assert from 'node:assert/strict'
import test from 'node:test'
import { choose, readProfile, reward } from '../src/progression.ts'

test('flip coins survive a failed run and only the serving bonus multiplies', () => {
  const firstFlip = reward(0, true)
  assert.equal(firstFlip, 2)
  assert.equal(firstFlip + reward(1, false), 10)
  assert.equal(firstFlip + reward(2, true), 20)
  assert.equal(reward(6, true), 42)
  assert.equal(reward(1, true), 10)
})

test('buying equips one item, preserves the other slots and never charges twice', () => {
  let profile = readProfile(null)
  profile.coins = 130
  profile = choose(profile, 'sill', 'duck')
  profile = choose(profile, 'stove', 'rose')
  profile = choose(profile, 'pan', 'sky')
  profile = choose(profile, 'flavor', 'blueberry')
  const restored = readProfile(JSON.stringify(profile))
  assert.equal(restored.coins, 0)
  assert.deepEqual(restored.equipped, { sill: 'duck', stove: 'rose', pan: 'sky', flavor: 'blueberry' })
  assert.deepEqual(choose(restored, 'flavor', 'pumpkin'), restored)
  const classic = choose(restored, 'flavor', 'classic')
  assert.equal(classic.equipped.flavor, 'classic')
  assert.deepEqual(choose(classic, 'flavor', 'blueberry'), restored)
})

test('invalid saves and unknown or unowned items do not replace defaults', () => {
  const fresh = readProfile(null)
  assert.deepEqual(readProfile('{'), fresh)
  assert.deepEqual(readProfile('{"coins":-1}'), fresh)
  assert.deepEqual(readProfile('{"coins":0,"equipped":{"sill":"duck"}}'), fresh)
  assert.deepEqual(choose(fresh, 'pan', 'plain'), fresh)
})
