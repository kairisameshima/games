import assert from 'node:assert/strict'
import test from 'node:test'
import { Chain, FINISH, type Routine, type Turns, wayTo, whirl } from '../src/chain.ts'
import { seeded } from '../src/course.ts'
import { STAND } from '../src/moves.ts'
import { ROUTINES } from '../src/routines.ts'

const AXES = ['roll', 'spin', 'flip', 'twist'] as const
const DT = 1 / 60
/** The least seconds between two beats, and the most. */
const [SHORTEST, LONGEST] = [0.7, 2.2]
const ALL: readonly (readonly [string, Routine])[] = Object.entries(ROUTINES).flatMap(([ride, places]) => Object.entries(places).flatMap(([place, routines]) => routines.map((routine, i) => [`${ride}, ${place} ${i}`, routine] as const)))

/** How far an angle is from another one, in turns, whole turns aside. */
function off(turns: number, wanted = 0): number {
  return Math.abs(turns - wanted - Math.round(turns - wanted))
}

/** Goes on until a beat that is `beat` seconds away, or until the end. Returns the largest step of any angle. */
function skate(chain: Chain, beat: number, dt = DT): number {
  let largest = 0
  for (let left = beat; left > dt / 2; left -= dt) {
    const before = { ...chain.turns }
    chain.update(dt, left - dt)
    if (chain.active) largest = Math.max(largest, ...AXES.map(axis => Math.abs(chain.turns[axis] - before[axis])))
  }
  return largest
}

test('a turn goes the way that it should, and at least as far', () => {
  assert.equal(wayTo(0, 0, 1), 1)
  assert.equal(wayTo(0, 0.5, 0.4), 0.5)
  assert.ok(Math.abs(wayTo(0.5, 0.78, 0.4) - 1.28) < 1e-9)
  assert.ok(Math.abs(wayTo(0.78, 0.22, -0.4) + 0.56) < 1e-9)
  assert.ok(Math.abs(wayTo(3.9, 0) - 0.1) < 1e-9, 'without a direction it is the short one')
  assert.deepEqual([whirl(0), whirl(1)], [0, 1])
})

for (const [name, routine] of ALL) test(`${name}: she is in every figure on its beat, whatever the time between two of them`, () => {
  const random = seeded(7)
  for (let round = 0; round < 30; round++) {
    const chain = new Chain(), side = round % 2 ? 1 : -1, beats = 2 + Math.floor(random() * 6)
    for (let i = 0; i < beats; i++) {
      const last = i === beats - 1, beat = SHORTEST + random() * (LONGEST - SHORTEST), end = random() * 1.4
      chain.hit(last ? null : beat, end, side, random() < 0.7, () => routine)
      assert.equal(chain.length, i + 1)
      const largest = skate(chain, last ? Math.max(end, FINISH) : beat)
      assert.ok(largest < 0.13, `${chain.name}: turns by ${largest.toFixed(2)} between two pictures`)
      if (last) break
      const { links, round: goesRound } = routine, next = links.find(({ figure }) => chain.name && figure === links[(links.findIndex(link => link.figure === chain.figure) + 1) % links.length].figure)!
      assert.ok(goesRound || links.length === 3)
      for (const axis of AXES) assert.ok(off(chain.turns[axis], (next.figure.lies?.[axis] ?? 0) * (axis === 'flip' ? 1 : side)) < 0.03, `${chain.figure!.name} to ${next.figure.name}: ${axis} ${chain.turns[axis].toFixed(2)}`)
      assert.ok(Math.abs(chain.lift - (next.figure.air ?? 0)) < 0.02, 'and back on the track, or as high above it as she belongs')
    }
    for (let t = 0; t < 3 * DT; t += DT) chain.update(DT, -t)
    assert.equal(chain.active, false, 'it is over at the end')
  }
})

test('the more time there is, the more often she turns', () => {
  const routine = ROUTINES.skates.helix[0], turned = (beat: number): Turns => {
    const chain = new Chain()
    chain.hit(beat, 9, 1, true, () => routine)
    skate(chain, beat)
    return chain.turns
  }
  assert.ok(Math.round(turned(2.2).spin) > Math.round(turned(0.75).spin))
})

test('after a missed beat she turns on to her feet and is done', () => {
  for (const [name, routine] of ALL) {
    const chain = new Chain()
    chain.hit(0.8, 3, 1, true, () => routine)
    skate(chain, 0.8)
    // The beat passes.
    for (let t = 0; t < 0.15; t += DT) chain.update(DT, -t)
    chain.leave()
    let largest = 0
    for (let t = 0; t < 0.6 && chain.active; t += DT) largest = Math.max(largest, skate(chain, DT))
    assert.equal(chain.active, false, name)
    assert.ok(largest < 0.09, `${name}: ${largest}`)
  }
})

test('a flip that she adds is one more turn of the same row', () => {
  const routine = ROUTINES.skates.flight[0], plain = new Chain(), more = new Chain()
  for (const chain of [plain, more]) chain.hit(0.8, 3, 1, true, () => routine)
  more.add()
  skate(plain, 0.8)
  assert.ok(skate(more, 0.8) < 0.16)
  assert.equal(Math.round((more.turns.flip - plain.turns.flip) * 100), 100)
})

test('she shows her last figure in full, however soon the end comes', () => {
  const [routine] = ROUTINES.skates.helix, highest = (end: number): number => {
    const chain = new Chain()
    chain.hit(null, end, 1, true, () => routine)
    let top = 0
    for (let t = DT; t < FINISH - DT; t += DT) {
      chain.update(DT, end - t)
      assert.ok(chain.active, `over ${t.toFixed(2)} s after the beat`)
      top = Math.max(top, chain.shape(STAND).footYL)
    }
    return top
  }
  assert.ok(highest(0.1) > 0.5, 'her leg is up')
  assert.equal(highest(0.1), highest(-0.1))
})

test('there is a way back to her feet only where there is time for one', () => {
  const chain = new Chain(), [routine] = ROUTINES.skates.flight
  chain.hit(null, FINISH - 0.05, 1, true, () => routine)
  assert.equal(chain.passage, null)
  chain.reset()
  chain.hit(null, FINISH + 0.05, 1, true, () => routine)
  assert.equal(chain.passage, routine.out)
  assert.notEqual(chain.shape(STAND), STAND)
})
