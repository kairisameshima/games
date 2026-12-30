import assert from 'node:assert/strict'
import test from 'node:test'
import { Course, groundAt, HALF_TRACK, HEIGHT, LANE_WIDTH, METER } from '../src/course.ts'
import { HALL, Headroom, shareAt } from '../src/headroom.ts'
import { liftAt, peaksOf } from '../src/outline.ts'
import { legStretch, type Stretch, tunnelAfter } from '../src/route.ts'
import { Run } from '../src/run.ts'
import { Player } from './player.ts'

/** Metres from her soles to the top of her helmet, and to her shoulder from the middle of her lane. */
const TALL = 1.9
const WIDE = 0.4

/** The glass around a course, which the game lays out anew every ten metres. `advance` takes her to a point, at her fastest. */
function glass(course: Course, stretch: Stretch): { roofAt: (s: number, across: number) => number; advance: (s: number) => void } {
  const headroom = new Headroom()
  return {
    roofAt: (s, across) => (HALL.apex + headroom.at(s)) * shareAt(across),
    advance: s => {
      course.extend(s * METER)
      headroom.measure(Math.max(s - 12, stretch.from), Math.min(s + 180, stretch.to), { stretch, lift: at => liftAt(course, at), peaks: () => peaksOf(course) })
      headroom.ease(0.25)
    },
  }
}

test('the glass of the aquarium keeps clear of every hill, loop, corkscrew and flight before she gets there', () => {
  const met = new Set<string>()
  // In a first leg everything comes one after the other, and in a later one anything can.
  for (const [first, leg] of [['aquarium', 0], ['school', 1]] as const) for (let seed = 1; seed <= 30; seed++) {
    const course = new Course(seed, first), stretch = legStretch(leg), { roofAt, advance } = glass(course, stretch)
    for (let s = 0; s < stretch.from; s += 10) course.extend(s * METER)
    for (let s = Math.max(0, stretch.from); s < stretch.to; s += 10) {
      advance(s)
      const near = (at: number): boolean => at > Math.max(s - 10, stretch.from) && at < Math.min(s + 40, stretch.to)
      for (const deck of course.decks) {
        for (let x = deck.start; x <= deck.end; x += METER / 2) {
          const at = x / METER, top = -groundAt(deck, x) / HEIGHT
          if (!near(at)) continue
          if (top > 2) met.add('hill')
          assert.ok(roofAt(at, -HALF_TRACK) > top + TALL, `${first} ${seed}: a deck ${top.toFixed(1)} m high at ${at.toFixed(0)} m is too close to the glass`)
        }
      }
      for (const { s: at, top } of peaksOf(course)) if (near(at)) assert.ok(roofAt(at, -LANE_WIDTH - WIDE) > top, `${first} ${seed}: something ${top.toFixed(1)} m high at ${at.toFixed(0)} m touches the glass`)
      for (const { shape, start } of course.loops) if (near(start / METER)) met.add(shape)
      if (course.flights.some(({ start }) => near(start / METER))) met.add('flight')
    }
  }
  assert.deepEqual([...met].sort(), ['corkscrew', 'flight', 'hill', 'loop'])
})

test('not even a slam onto a pad with a flip on top takes her to the glass in the lane beside it', () => {
  const stretch = legStretch(1)
  let slams = 0
  for (let seed = 1; slams < 3; seed++) {
    assert.ok(seed < 40, 'hardly any pads in the aquarium')
    const run = new Run(seed, 'school'), player = new Player(), { course } = run, { roofAt, advance } = glass(course, stretch)
    const pads = (): number => (course.decks.find(({ exit, end }) => exit === 'pads' && end > run.x && end > stretch.from * METER)?.end ?? Infinity) - run.x
    let laid = 0
    const step = (): void => {
      if (run.distance >= Math.max(laid + 10, stretch.from)) advance(laid = run.distance)
      run.step()
      assert.equal(run.crash, null)
    }
    while (pads() > run.speed * 1.2 && run.distance < stretch.to - 100) {
      player.act(run)
      step()
    }
    if (run.distance >= stretch.to - 100) continue
    course.hazards = []
    for (let i = 0; i < 2; i++) run.steer(-1)
    while (pads() > run.speed * 0.5) step()
    run.jump()
    while (pads() > run.speed * 0.26) step()
    run.slide(true)
    run.slide(false)
    run.events.length = 0
    while (!run.events.includes('slam')) step()
    slams++
    while (run.vy < -80) step()
    run.jump()
    while (!run.grounded) {
      step()
      const top = -run.y / HEIGHT + TALL, room = roofAt(run.x / METER, run.lane * LANE_WIDTH - WIDE)
      assert.ok(top < room, `${seed}: her helmet is ${top.toFixed(1)} m high, and the glass ${room.toFixed(1)} m`)
    }
    assert.ok(run.events.includes('flip') && run.lane < -0.9)
  }
})

test('the roof is as high as ever where the track lies on the ground, and at both ends of the place', () => {
  const headroom = new Headroom(), stretch = legStretch(1), hill = stretch.from + 320
  headroom.measure(stretch.from, stretch.to, { stretch, lift: s => (Math.abs(s - hill) < 20 ? 4 : 0), peaks: () => [{ s: stretch.from + 2, top: 14 }] })
  for (const s of [stretch.from, stretch.from + 200, stretch.to]) assert.ok(headroom.at(s) < 0.05, `${headroom.at(s)} m higher at ${s} m`)
  assert.ok(headroom.at(hill) > 4)
})

test('a course follows the place that is shown, and not the one that was planned', () => {
  const highest = (place: 'pier' | 'school'): number => {
    let top = 0
    for (let seed = 1; seed <= 12; seed++) {
      const course = new Course(seed, 'pier'), { to } = tunnelAfter(0), { from } = tunnelAfter(1)
      course.placeAt = () => place
      for (let s = 0; s < from; s += 20) {
        course.extend(s * METER)
        for (const deck of course.decks) if (deck.start > to * METER && deck.end < from * METER) top = Math.max(top, -deck.y, ...deck.slopes.map(({ start, length }) => -groundAt(deck, start + length)))
        if (place === 'school') assert.ok(!course.loops.some(({ shape }) => shape === 'helix'), 'only the boardwalk has room for a helix')
      }
    }
    return top
  }
  const school = highest('school'), pier = highest('pier')
  assert.ok(school < 600 && pier > 700, `${school} at school, ${pier} at the boardwalk`)
})
