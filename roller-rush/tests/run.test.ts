import assert from 'node:assert/strict'
import test from 'node:test'
import { calmPace, flightAt, GATE_HEIGHT, gradeAt, GRAVITY, groundAt, type Hazard, HEIGHT, laneOf, type Loop, METER, PACE_LIMIT, PACE_STEP, PACE_STRETCH, tunnelDeck } from '../src/course.ts'
import { tunnelAfter, VENUES } from '../src/route.ts'
import { BEAT, COMBO_STAGES, comboStage, type Cue, NOTICE, Run, type Stage, STEP } from '../src/run.ts'
import { findWay } from './pathfinder.ts'
import { Player } from './player.ts'

function skateTo(run: Run, x: number): void {
  while (run.x < x && !run.crash) run.step()
}

/** Carries her over everything, so that only the distance counts. */
function glide(run: Run, metres: number): void {
  while (run.distance < metres) {
    // Both would take her along on their own terms.
    run.course.flights = []
    run.course.loops = []
    run.y = -2000
    run.vy = 0
    run.step()
  }
}

/** Lets her fall between two decks, where the shield saves her. */
function loseShield(run: Run): void {
  // Nothing else may cost it in the same moment.
  run.course.hazards = []
  run.shield = true
  // Below the deck behind her as well as the one ahead, whichever is lower.
  const { decks } = run.course, behind = decks.findLast(({ start }) => start <= run.x), ahead = decks.find(({ start }) => start > run.x)!
  run.y = 147 + Math.max(behind ? groundAt(behind, Math.min(run.x, behind.end)) : -Infinity, !behind || run.x > behind.end ? ahead.y : -Infinity)
  run.step()
  assert.equal(run.events.at(-1), 'save')
}

function approachSign(): Run {
  const run = new Run(7)
  skateTo(run, run.course.decks[0].end - 90)
  run.jump()
  skateTo(run, run.course.hazards[0].x - 180)
  return run
}

test('rolling off a ledge ends the run, but a late takeoff still counts as the first jump', () => {
  const miss = new Run(7)
  skateTo(miss, 1000)
  assert.equal(miss.crash, 'gap')
  const run = new Run(7)
  skateTo(run, run.course.decks[0].end + 29)
  assert.equal(run.grounded, false)
  run.jump()
  run.step()
  assert.deepEqual(run.events.slice(-2), ['pop', 'edge'])
  skateTo(run, run.course.decks[1].start + 250)
  assert.equal(run.crash, null)
  assert.equal(run.grounded, true)
})

test('an air jump gives one extra lift and cannot be chained in midair', () => {
  const run = new Run(4)
  run.jump()
  for (let t = 0; t < 0.41; t += STEP) run.step()
  run.jump()
  run.step()
  assert.ok(run.vy < -600)
  for (let t = 0; t < 0.43; t += STEP) run.step()
  run.jump()
  run.step()
  assert.ok(run.vy > 0)
  assert.equal(run.events.filter(cue => cue === 'flip').length, 1)
})

test('a brief slide clears the whole overhead sign, unlike upright skating', () => {
  const upright = approachSign()
  const end = upright.course.hazards[0].x + 240
  skateTo(upright, end)
  assert.equal(upright.crash, 'gate')
  const run = approachSign()
  run.slide(true)
  run.slide(false)
  skateTo(run, end)
  assert.equal(run.crash, null)
  assert.equal(run.crouch, 0)
})

test('a high flip can land on the sign without hitting its underside', () => {
  const run = new Run(7)
  const sign = run.course.hazards[0]
  skateTo(run, 470)
  run.jump()
  skateTo(run, sign.x - 350)
  assert.equal(run.grounded, true)
  run.jump()
  skateTo(run, sign.x - 216)
  run.jump()
  skateTo(run, sign.x + 49)
  assert.equal(run.crash, null)
  assert.equal(run.y, sign.y - GATE_HEIGHT)
  assert.equal(run.grounded, true)
})

test('a shield recovers a missed gap, then the next unavoided hazard ends the run', () => {
  const run = new Run(7)
  run.shield = true
  skateTo(run, run.course.hazards[0].x)
  assert.equal(run.events.filter(cue => cue === 'save').length, 1)
  assert.equal(run.shield, false)
  assert.equal(run.crash, 'gate')
})

test('carving away from the star trail misses pickups without changing forward motion', () => {
  const middle = new Run(7)
  const outside = new Run(7)
  outside.steer(1)
  outside.steer(1)
  skateTo(middle, 530)
  skateTo(outside, 530)
  assert.equal(middle.x, outside.x)
  assert.ok(middle.stars > 0)
  assert.equal(outside.stars, 0)
  assert.equal(outside.lane, 1)
})

test('the short steps of slow motion lead to the same places as the long ones', () => {
  /** Metres that a jump and a loop take, how high the jump goes, and the seconds in the loop. */
  const ride = (seconds: number): number[] => {
    const jumping = new Run(7)
    skateTo(jumping, 530)
    const from = jumping.x, ground = jumping.y
    let top = 0
    jumping.jump()
    do {
      jumping.step(seconds)
      top = Math.max(top, ground - jumping.y)
    } while (!jumping.grounded)
    const looping = new Run(3)
    const loop: Loop = { shape: 'corkscrew', start: 600, end: 1400, from: looping.course.decks[0].y, to: looping.course.decks[0].y, lane: 0, turns: 1, radius: 3, side: 1, golden: false }
    looping.course.decks = [{ ...looping.course.decks[0], end: 1e6 }]
    looping.course.hazards = looping.course.rails = []
    looping.course.loops = [loop]
    while (!looping.loop) looping.step()
    const since = looping.elapsed
    while (looping.loop) looping.step(seconds)
    return [(jumping.x - from) / METER, top / HEIGHT, looping.elapsed - since]
  }
  const long = ride(STEP), short = ride(STEP / 14)
  for (const [i, value] of long.entries()) assert.ok(Math.abs(value - short[i]) < 0.1, `${value.toFixed(2)} and ${short[i].toFixed(2)}`)
})

test('in slow motion she still changes lanes at her own pace, and nothing else goes on', () => {
  const run = new Run(7)
  skateTo(run, 530)
  run.jump()
  for (let i = 0; i < 10; i++) run.step()
  const { x, y, vy, elapsed } = run
  run.steer(1)
  for (let i = 0; i < 20; i++) run.sidestep(1 / 60)
  assert.equal(run.lane, 1)
  assert.deepEqual([run.x, run.y, run.vy, run.elapsed], [x, y, vy, elapsed])
})

test('a side lane bypasses the barricade that ends a center-lane grind', () => {
  for (const lane of [-1, 0, 1] as const) {
    const run = approachSign()
    run.slide(true)
    run.slide(false)
    const takeoff = run.course.decks[1].end
    const barrier = run.course.hazards[1].x
    skateTo(run, takeoff - 240)
    if (lane) run.steer(lane)
    skateTo(run, takeoff - 80)
    run.jump()
    skateTo(run, barrier - 100)
    // The stars along the rail may have filled it.
    run.shield = false
    skateTo(run, barrier + 100)
    assert.ok(run.events.includes('grind'))
    assert.equal(run.crash, lane ? null : 'barrier')
  }
})

test('someone who knows every move gets far without losing a shield, and needs all of them', () => {
  const moves = new Set<Cue>()
  for (let seed = 0; seed < 40; seed++) {
    const run = new Run(seed), player = new Player()
    while (!run.crash && run.distance < 3000) {
      player.act(run)
      run.step()
      for (const cue of run.events) moves.add(cue)
      run.events.length = 0
    }
    assert.equal(run.crash, null, `seed ${seed} at ${run.distance} m`)
  }
  assert.ok(!moves.has('save'))
  for (const move of ['pop', 'flip', 'grind', 'launch', 'hop', 'ride', 'bounce', 'smash', 'arrive'] as const) assert.ok(moves.has(move), move)
})

/** Plays a run up to the first deck that ends in a certain way, and on until just before its edge. */
function reach(exit: string): { run: Run; edge: number; next: number } {
  const run = new Run(5), player = new Player()
  for (;;) {
    const { decks } = run.course, i = decks.findIndex(deck => deck.exit === exit && deck.end > run.x + run.speed * 0.75)
    if (i >= 0 && decks[i].end - run.x < run.speed * 0.8) return { run, edge: decks[i].end, next: decks[i + 1].start }
    assert.equal(run.crash, null)
    player.act(run)
    run.step()
  }
}

/** Puts an obstacle in front of her on an empty stretch. */
function meet(kind: Hazard['kind']): Run {
  const run = new Run(3)
  skateTo(run, 200)
  run.course.hazards = [{ kind, x: 420, y: 0, half: 27, lane: 0, span: 1, golden: false }]
  return run
}

test('a stack breaks when she slides into it or lands on it, and stops her otherwise', () => {
  const upright = meet('stack')
  skateTo(upright, 440)
  assert.equal(upright.crash, 'stack')
  const sliding = meet('stack')
  skateTo(sliding, 330)
  sliding.slide(true)
  sliding.slide(false)
  skateTo(sliding, 440)
  assert.equal(sliding.crash, null)
  assert.equal(sliding.events.filter(cue => cue === 'smash').length, 1)
  const falling = meet('stack')
  skateTo(falling, 360)
  falling.y = -200
  falling.vy = 300
  falling.grounded = false
  skateTo(falling, 450)
  assert.equal(falling.crash, null)
  assert.ok(falling.events.includes('smash') && falling.vy < 0)
})

test('pads throw her over their gap without a jump, and higher if she slams onto them', () => {
  const height = (slam: boolean): number => {
    const { run, edge, next } = reach('pads')
    let highest = 0
    if (slam) {
      skateTo(run, edge - run.speed * 0.5)
      run.jump()
      skateTo(run, edge - run.speed * 0.26)
      run.slide(true)
      run.slide(false)
    }
    while (!run.crash && run.x < next + 200) {
      run.step()
      highest = Math.min(highest, run.y)
    }
    assert.equal(run.crash, null)
    assert.ok(run.events.includes(slam ? 'slam' : 'bounce'))
    return -highest
  }
  assert.ok(height(true) > height(false) + 100)
})

test('no jump crosses the gap beside a wall at the calm pace, but a ride along it does, from the deck and from the air', () => {
  const jumper = reach('board')
  jumper.run.shield = false
  jumper.run.course.stars = []
  jumper.run.course.cleanFrom = jumper.run.x
  jumper.run.boost = 1
  skateTo(jumper.run, jumper.edge)
  jumper.run.jump()
  for (let t = 0; t < 0.43; t += STEP) jumper.run.step()
  jumper.run.jump()
  skateTo(jumper.run, jumper.next + 300)
  assert.equal(jumper.run.crash, 'board')
  for (const airborne of [false, true]) {
    const { run, edge, next } = reach('board')
    const { side } = run.course.boards.find(board => board.end > edge)!
    if (airborne) {
      run.jump()
      for (let t = 0; t < 0.3; t += STEP) run.step()
    }
    while (!run.riding && run.x < edge) {
      run.steer(side)
      run.step()
    }
    assert.ok(run.riding)
    skateTo(run, next + run.speed * 0.8)
    assert.equal(run.crash, null)
    assert.equal(run.grounded, true)
    assert.equal(run.lane, side)
  }
})

test('on a rail she can only hop to where another one is', () => {
  const { run } = reach('rails')
  const player = new Player()
  while (!run.grinding) {
    player.act(run)
    run.step()
  }
  const lane = run.targetLane
  run.course.rails = run.course.rails.filter(rail => rail.lane === lane)
  run.steer(-1)
  run.steer(1)
  assert.equal(run.targetLane, lane)
  const beside = lane === 1 ? 0 : lane + 1
  run.course.rails.push({ start: run.x, end: run.x + 900, y: run.y, lane: beside, golden: false })
  run.steer(beside > lane ? 1 : -1)
  for (let t = 0; t < 0.5; t += STEP) run.step()
  assert.ok(run.grinding)
  assert.equal(run.lane, beside)
})

test('a tap counts at the moment of a jump and on the beat of a rail, once each', () => {
  const tapAt = (left: number): Run => {
    const run = new Run(3)
    skateTo(run, 100)
    run.jump()
    run.step()
    while (run.opening!.left > left) run.step()
    run.tap()
    return run
  }
  const perfect = tapAt(0.03)
  assert.deepEqual([perfect.events.at(-1), perfect.combo, perfect.streak], ['perfect', 5, 1])
  const { score } = perfect
  perfect.tap()
  assert.deepEqual([perfect.combo, perfect.score], [5, score])
  assert.equal(tapAt(0.12).events.at(-1), 'good')
  const early = tapAt(0.25)
  assert.deepEqual([early.events.at(-1), early.combo, early.streak], ['miss', 0, 0])
  assert.notEqual(tapAt(0.45).events.at(-1), 'miss', 'a tap long before the moment is not meant for it')
  const rider = new Run(3)
  skateTo(rider, 100)
  rider.course.hazards = []
  rider.course.rails = [{ start: 0, end: 5000, y: rider.y - 20, lane: 0, golden: false }]
  rider.jump()
  while (!rider.grinding) rider.step()
  for (const _ of [1, 2, 3]) {
    while (rider.opening!.left > 0) rider.step()
    rider.tap()
    assert.ok(Math.abs(rider.opening!.left - BEAT) < 2 * STEP)
  }
  assert.equal(rider.streak, 3)
})

test('every ring is announced early enough on every surface, and stays until a late tap has passed', () => {
  const surfaces = new Set<string>()
  for (const pace of [0, 5]) for (let seed = 0; seed < 25; seed++) {
    const run = new Run(seed), player = new Player()
    let first = 0, last: number | null = null, needed = NOTICE
    while (!run.crash && run.distance < 3000) {
      run.course.cleanFrom = run.x - pace * PACE_STRETCH * METER - 1
      player.act(run)
      run.step()
      const { opening } = run, left = opening?.left ?? null
      const where = `seed ${seed}, pace ${pace}, ${run.distance} m`
      // A second jump has a ring of its own, and a lost shield ends whatever was going on.
      if (run.events.includes('flip') || run.events.includes('save')) last = null
      run.events.length = 0
      if (last !== null && (left === null || left > last)) {
        assert.ok(first > needed - 3 * STEP, `${where}: announced only ${first} s before`)
        assert.ok(last < 0, `${where}: gone ${last} s before its moment`)
        last = null
      }
      if (opening && left !== null && left <= NOTICE + STEP) {
        if (last === null) {
          first = left
          // A jump is announced from the push to the top. The shortest one with a trick is her second in the air.
          needed = opening.stage === 'air' && !run.flight ? 0.37 : NOTICE
        }
        last = left
        surfaces.add(run.loop?.shape ?? (run.flight ? 'mega' : opening.stage))
      }
    }
    assert.equal(run.crash, null)
  }
  assert.deepEqual([...surfaces].sort(), ['air', 'corkscrew', 'helix', 'loop', 'mega', 'rail', 'slide', 'wall'])
})

test('a tap right after a push changes nothing, because it was meant for what came before', () => {
  const run = flat()
  run.jump()
  run.step()
  for (let t = 0; t < 0.1; t += STEP) run.step()
  run.tap()
  while (run.opening!.left > 0) run.step()
  // She flips at the top, and the tap for that top comes a little too late.
  run.jump()
  run.step()
  for (let t = 0; t < 0.05; t += STEP) run.step()
  run.tap()
  assert.ok(!run.events.includes('miss'))
  tapNear(run, 'air', 0)
  assert.deepEqual([run.events.at(-1), run.streak], ['perfect', 1])
})

test('an early trick is due soon after the push and has the rest of the jump', () => {
  const run = flat()
  run.trickTime = 'early'
  run.jump()
  run.step()
  const { left } = run.opening!
  assert.ok(left > 0.2 && left < 0.3, `due after ${left.toFixed(2)} s`)
  while (run.opening!.left > 0) run.step()
  assert.ok(run.airLeft > 0.55, `only ${run.airLeft.toFixed(2)} s are left`)
  run.tap()
  assert.equal(run.events.at(-1), 'perfect')
})

test('with early tricks the flip of a double jump lasts until just before she lands', () => {
  const idle = (['top', 'early'] as const).map(trickTime => {
    const run = flat()
    run.trickTime = trickTime
    run.jump()
    while (run.airborne < 0.4) run.step()
    run.jump()
    run.step()
    assert.ok(run.spin > 0.9)
    let flipped = run.elapsed
    while (!run.grounded) {
      if (run.spin > 0) flipped = run.elapsed
      run.step()
    }
    return run.elapsed - flipped
  })
  assert.ok(idle[0] > 0.3, `a classic flip is over ${idle[0].toFixed(2)} s before`)
  assert.ok(idle[1] > 0 && idle[1] < 0.1, `an early one ${idle[1].toFixed(2)} s before`)
})

test('a trick in the air is due at the top, whatever took her up', () => {
  const seen = new Set<string>()
  for (let seed = 0; seed < 40; seed++) {
    const run = new Run(seed), player = new Player()
    let push = '', due = false, atTop = 0, tricks = 0
    while (!run.crash && run.distance < 3000) {
      const { vy } = run
      player.act(run)
      // She dives for a sign ahead, wherever she is in her jump.
      if (run.vy !== vy) push = ''
      // The player only flips over wide gaps.
      if (push === 'pop' && seed % 2 && run.airborne > 0.3) run.jump()
      const flight = run.flight
      run.step()
      push = run.events.find(cue => ['pop', 'flip', 'launch', 'bounce', 'slam'].includes(cue)) ?? push
      if (run.grounded || run.events.includes('save')) push = ''
      run.events.length = 0
      const left = run.opening?.stage === 'air' ? run.opening.left : null, now = left !== null && left <= 0, level = Math.abs(run.vy) < 3 * GRAVITY * STEP
      if (now && !due) {
        if (run.flight) {
          tricks++
          if (level) atTop++
        } else if (push) {
          assert.ok(level, `seed ${seed} at ${run.distance} m: moves with ${run.vy.toFixed(0)} at the moment of a ${push}`)
          seen.add(push)
        }
      }
      due = now
      if (flight && !run.flight) {
        assert.deepEqual([tricks, atTop], [3, 1], `seed ${seed} at ${run.distance} m`)
        seen.add('mega')
        tricks = atTop = 0
      }
    }
  }
  assert.deepEqual([...seen].sort(), ['bounce', 'flip', 'launch', 'mega', 'pop'])
})

/** She rolls along one long deck with nothing on it. */
function flat(): Run {
  const run = new Run(3), [deck] = run.course.decks
  run.course.decks = [{ ...deck, end: 1e6 }]
  run.course.hazards = []
  skateTo(run, 200)
  return run
}

/** Taps `off` seconds before the next moment of a kind, or after it if that is negative. */
function tapNear(run: Run, stage: Stage, off: number): void {
  while (run.opening?.stage !== stage || run.opening.left > off) {
    assert.equal(run.crash, null)
    run.step()
  }
  run.tap()
}

test('every slide has one trick, and a new slide the next one', () => {
  const run = flat()
  for (const streak of [1, 2]) {
    run.slide(true)
    run.slide(false)
    run.step()
    tapNear(run, 'slide', 0)
    assert.equal(run.streak, streak)
    while (run.sliding) {
      assert.equal(run.opening, null)
      run.step()
    }
  }
  run.slide(true)
  tapNear(run, 'slide', 0)
  for (let t = 0; t < 2; t += STEP) {
    run.step()
    assert.equal(run.opening, null, 'a slide that is held has no second trick')
  }
})

test('everything is worth more with a higher combo, and the distance counts as well', () => {
  const plain = new Run(3), lit = new Run(3)
  lit.combo = COMBO_STAGES[1]
  skateTo(plain, 400)
  skateTo(lit, 400)
  assert.equal(plain.multiplier, 1)
  assert.equal(lit.multiplier, 3)
  assert.ok(plain.score >= 90)
  assert.ok(Math.abs(lit.score - plain.score * 3) <= 3)
})

test('tunnels lie at the same place in every course, on one deck without obstacles', () => {
  for (let seed = 0; seed < 60; seed++) {
    const { course } = new Run(seed), { start, end } = tunnelDeck(0), { from, to } = tunnelAfter(0)
    course.extend(start - 600)
    const deck = course.decks.find(({ start: at }) => at === start)
    assert.ok(deck && deck.end === end && deck.start < from * METER && deck.end > to * METER, `seed ${seed}`)
    assert.ok(!course.hazards.some(({ x }) => x > start && x < end))
    const before = course.decks.find(({ id }) => id === deck.id - 1)!
    assert.ok(start - before.end < 340, `seed ${seed} has to jump ${start - before.end}`)
  }
})

test('a shield that is lost over a row of rails carries her onto the next deck at any pace', () => {
  for (const steps of [0, 3, 8]) for (let seed = 0; seed < 30; seed++) {
    const run = new Run(seed), player = new Player()
    run.course.cleanFrom = -steps * PACE_STRETCH * METER - 1
    while (!run.crash && !(run.grinding && run.elapsed > 6)) {
      player.act(run)
      run.step()
    }
    if (run.crash) continue
    run.shield = true
    run.course.rails = []
    run.course.loops = []
    run.course.hazards = []
    while (run.shield) run.step()
    const next = run.course.decks.find(deck => deck.end > run.x)!
    while (!run.crash && !run.grounded) run.step()
    assert.equal(run.crash, null, `seed ${seed}, pace ${steps}`)
    assert.ok(run.x >= next.start - 14 && run.x < next.end, `seed ${seed}, pace ${steps}`)
  }
})

test('a huge ramp takes her to the next deck at any pace, with a chance for every one of its tricks', () => {
  for (const boost of [1, 1.5, 2.4]) {
    const run = new Run(5)
    while (!run.course.flights.length) run.course.extend(run.course.decks.at(-1)!.end)
    const [flight] = run.course.flights
    run.course.hazards = []
    run.course.boards = []
    run.course.stars = []
    run.x = flight.start - 200
    run.y = flight.from - 40
    run.course.cleanFrom = run.x - Math.log(boost) / Math.log(PACE_STEP) * PACE_STRETCH * METER
    run.boost = boost
    skateTo(run, flight.start + 1)
    run.step()
    assert.equal(run.flight, flight)
    // Nothing that the player does may drop her into the water.
    run.slide(true)
    run.jump()
    let tricks = 0
    while (run.flight) {
      if (run.opening && run.opening.left <= 0) {
        run.tap()
        tricks++
      }
      run.step()
    }
    assert.equal(run.crash, null)
    assert.deepEqual([tricks, run.streak, run.grounded], [flight.beats.length, flight.beats.length, true])
  }
})

test('a huge ramp points exactly where she flies, and the flight is high enough for its time', () => {
  let flights = 0
  for (let seed = 0; seed < 12; seed++) {
    const { course } = new Run(seed)
    for (let x = 0; x < 9000 * METER; x += 60 * METER) {
      course.extend(x)
      for (const flight of course.flights) {
        const deck = course.decks.find(({ end }) => end === flight.start)
        if (!deck) continue
        const where = `seed ${seed} at ${Math.round(flight.start / METER)} m`, lip = gradeAt(deck, deck.end), seconds = (flight.end - flight.start) / (course.calmAt(flight.start) * PACE_STEP ** course.paceAt(flight.start))
        assert.ok(Math.abs(lip + flightAt(flight, flight.start).slope) < 1e-6, where)
        assert.ok(Math.abs(groundAt(deck, deck.end) - flight.from) < 1e-6 && Math.abs(flightAt(flight, flight.end).y - flight.to) < 1e-6, where)
        // Metres above the lip, and what pulls her down again, in metres per second squared.
        const top = (flight.from - flightAt(flight, flight.beats[1]).y) / HEIGHT, pull = 2 * (flight.to - flight.from + flight.climb) / HEIGHT / seconds ** 2
        assert.ok(top > 5 && top < 14 && pull > 6 && pull < 17, `${where}: ${top.toFixed(1)} m high, ${pull.toFixed(1)} m/s²`)
        flights++
      }
    }
  }
  assert.ok(flights > 50)
})

/** The first course that begins with a loop of so many turns. */
function withLoop(turns: number): { run: Run; loop: Loop } {
  for (let seed = 5; ; seed++) {
    const run = new Run(seed)
    let loop: Loop | undefined
    while (!(loop = run.course.loops.find(({ shape }) => shape === 'loop'))) run.course.extend(run.course.decks.at(-1)!.end)
    if (loop.turns === turns) return { run, loop }
  }
}

/** Jumps toward the rail that leads into a loop, `beside` lanes away from it. */
function toLoop(beside: number, turns = 1): { run: Run; loop: Loop } {
  const { run, loop } = withLoop(turns), { start } = loop, edge = run.course.decks.findLast(({ end }) => end < start)!.end
  run.course.hazards = []
  // At full speed already.
  run.elapsed = 2
  run.x = edge - 60
  run.lane = run.targetLane = loop.lane + beside
  run.y = run.course.decks.find(({ end }) => end === edge)!.y
  run.course.decks.find(({ end }) => end === edge)!.slopes = []
  skateTo(run, edge - 40)
  run.jump()
  return { run, loop }
}

for (const turns of [1, 2]) test(`a loop is a rail: she grinds a flat part, goes around it ${turns === 1 ? 'once' : 'twice'} and comes out one lane beside it`, () => {
  const { run, loop } = toLoop(0, turns)
  let flat = 0, tops = 0, over = false, before = run.y, jolt = 0, seconds = 0
  while (!run.loop) {
    run.step()
    assert.equal(run.crash, null)
    if (run.grinding && !run.loop) flat += STEP
  }
  assert.ok(flat > 0.35, `only ${flat} s of flat rail`)
  assert.ok(Math.abs(run.y - loop.from) < 1)
  before = run.y
  while (run.loop) {
    assert.ok(run.grinding)
    run.jump()
    run.steer(1)
    run.step()
    seconds += STEP
    const high = loop.from - run.y > 1.95 * loop.radius * HEIGHT
    if (high && !over) tops++
    over = high
    jolt = Math.max(jolt, Math.abs(run.y - before))
    before = run.y
  }
  assert.equal(tops, turns)
  assert.ok(seconds > 2 * turns && seconds < 3.5 * turns, `${seconds} s`)
  assert.ok(jolt < 25, `she jumps by ${jolt}`)
  assert.equal(run.lane, loop.lane + loop.side)
  assert.equal(run.events.filter(cue => cue === 'grind').length, 1)
  for (let t = 0; t < 1; t += STEP) run.step()
  assert.equal(run.crash, null)
  assert.ok(run.grounded && !run.grinding)
})

test('a loop does not take her from the lane beside it, but does out of the air above it', () => {
  const missed = toLoop(1).run
  while (!missed.crash && !missed.loop) missed.step()
  assert.equal(missed.crash, 'gap')
  const { run, loop } = toLoop(0)
  skateTo(run, loop.start - run.speed * 0.2)
  run.jump()
  while (!run.loop) {
    run.step()
    assert.equal(run.crash, null)
  }
  while (run.loop) run.step()
  for (let t = 0; t < 1; t += STEP) run.step()
  assert.equal(run.crash, null)
})

test('a corkscrew rolls her over and sets her down on the next deck at any pace, without a jolt', () => {
  for (const pace of [0, 4, 8]) for (const lane of [-1, 0, 1]) {
    const run = new Run(5)
    run.course.cleanFrom = -pace * PACE_STRETCH * METER - 1
    let loop: Loop | undefined
    while (!(loop = run.course.loops.find(({ shape }) => shape === 'corkscrew'))) run.course.extend(run.course.decks.at(-1)!.end)
    run.course.hazards = []
    run.x = loop.start - 5
    run.lane = run.targetLane = lane
    run.y = loop.from
    skateTo(run, loop.start + 1)
    run.step()
    let highest = 0, before = run.y, jump = 0, seconds = 0
    while (run.loop) {
      run.step()
      seconds += STEP
      highest = Math.max(highest, Math.min(loop.from, loop.to) - run.y)
      jump = Math.max(jump, Math.abs(run.y - before))
      before = run.y
    }
    assert.ok(highest > 1.9 * loop.radius * 90 && seconds > 1.8 * loop.turns && seconds < 3.1 * loop.turns, `${highest} high, ${seconds} s`)
    assert.ok(jump < 25, `she jumps by ${jump}`)
    for (let t = 0; t < 0.4; t += STEP) run.step()
    assert.equal(run.crash, null)
    assert.ok(run.grounded && Math.abs(run.lane) < 0.01)
  }
})

test('the shield carries her over the widest gap', () => {
  const { run, edge, next } = reach('board')
  run.shield = true
  skateTo(run, edge + 60)
  skateTo(run, next + 60)
  assert.equal(run.events.filter(cue => cue === 'save').length, 1)
  assert.equal(run.crash, null)
})

test('whatever walks into a lane stands still there long before she arrives', () => {
  let movers = 0
  for (let seed = 0; seed < 40; seed++) {
    const { course } = new Run(seed)
    course.extend(700 * METER)
    for (const hazard of course.hazards) {
      if (hazard.from === undefined) continue
      movers++
      assert.equal(laneOf(hazard, 0.9), hazard.lane)
      assert.ok(Math.abs(laneOf(hazard, 3) - hazard.lane) > 1)
    }
  }
  assert.ok(movers > 0)
})

test('every stretch raises the pace, and a lost shield slows her for a moment and takes one step', () => {
  const run = new Run(3)
  let before = 0
  for (const steps of [0, 1, 2, 3]) {
    glide(run, PACE_STRETCH * (steps + 1) - 100)
    assert.equal(run.pace, steps)
    assert.ok(run.boost > before * 1.1, `step ${steps} is hardly faster`)
    before = run.boost
  }
  assert.equal(run.events.filter(cue => cue === 'faster').length, 3)
  const lostAt = run.distance
  loseShield(run)
  for (let t = 0; t < 0.8; t += STEP) run.step()
  assert.equal(run.pace, 2)
  assert.ok(run.boost < 1.05, 'she needs time to find a way on')
  glide(run, lostAt + 95)
  assert.equal(run.pace, 2)
  assert.ok(Math.abs(run.boost - PACE_STEP ** 2) < 0.03, 'the pace she kept comes back')
  // What she had covered of the lost step still counts.
  glide(run, lostAt + 101)
  assert.equal(run.pace, 3)
})

test('a lost shield costs a step at the highest pace too, however long she has had it, and none before the first', () => {
  const run = new Run(3)
  run.course.cleanFrom = run.x - 30 * PACE_STRETCH * METER
  run.step()
  assert.equal(run.pace, PACE_LIMIT)
  loseShield(run)
  run.step()
  assert.equal(run.pace, PACE_LIMIT - 1)
  const slow = new Run(3)
  skateTo(slow, 200)
  loseShield(slow)
  slow.step()
  assert.equal(slow.pace, 0)
})

test('a lost shield takes one stage of the combo, and never all of it', () => {
  for (const [combo, left] of [[0, 0], [60, 30], [99, 49], [100, 50], [149, 50], [150, 125], [299, 175], [300, 250], [400, 350], [900, 350]] as const) {
    const run = new Run(3)
    skateTo(run, 200)
    run.combo = combo
    loseShield(run)
    assert.equal(run.combo, left, `from ${combo}`)
    assert.equal(comboStage(run.combo), Math.max(0, comboStage(combo) - 1))
  }
})

test('a combo counts the stars, and says when it reaches a stage', () => {
  const run = new Run(3), [first] = COMBO_STAGES
  const offer = (count: number): void => {
    run.course.stars = Array.from({ length: count }, () => ({ x: run.x + 20, y: run.y - 71, lane: 0, taken: false }))
    run.step()
  }
  offer(first - 1)
  assert.equal(comboStage(run.combo), 0)
  assert.ok(!run.events.includes('combo'))
  offer(1)
  assert.equal(comboStage(run.combo), 1)
  assert.equal(run.events.filter(cue => cue === 'combo').length, 1)
  run.course.stars = []
  loseShield(run)
  assert.equal(run.combo, first / 2)
  assert.equal(run.stars, first)
  // The star that reaches the stage and the lost shield in the same step.
  glide(run, run.distance + 40)
  run.combo = first - 1
  run.course.stars = [{ x: run.x, y: 76, lane: 0, taken: false }]
  loseShield(run)
  assert.equal(run.stars, first + 1)
  assert.ok(!run.events.slice(-3).includes('combo'))
})

test('there is a way through the course at the highest pace, and still one after it drops', () => {
  for (const seed of [4, 11]) {
    const run = new Run(seed)
    // As if she had come far without losing a shield.
    run.course.cleanFrom = -20 * PACE_STRETCH * METER
    while (run.distance < 600) assert.ok(findWay(run), `seed ${seed} at ${run.distance} m`)
    assert.ok(run.boost > 2.3)
    run.course.cleanFrom = run.x
    while (run.distance < 850) assert.ok(findWay(run), `seed ${seed} at ${run.distance} m, after a lost shield`)
  }
})

test('every trick on something golden is an ultimate one, and no trick is without that', () => {
  const seen = new Set<string>()
  for (let seed = 0; seed < 60; seed++) {
    const run = new Run(seed), player = new Player(), gold = new Set<number>()
    while (!run.crash && run.distance < 4000) {
      // With the highest combo most of them come.
      run.combo = Math.max(run.combo, COMBO_STAGES.at(-1)!)
      player.act(run)
      const { opening } = run
      if (opening && Math.abs(opening.left) < STEP) run.tap()
      // The player only flips over wide gaps, and those are never golden.
      if (run.flight) run.jump()
      const { course } = run, rail = course.rails.find(({ lane, start, end }) => lane === run.targetLane && run.x >= start && run.x <= end)
      const holds = run.flight ?? run.loop ?? run.riding ?? (run.grinding ? rail : undefined)
      const trick = run.events.some(cue => cue === 'perfect' || cue === 'good'), ultimate = run.events.includes('ultimate')
      if (trick && holds) assert.equal(ultimate, holds.golden, `seed ${seed} at ${run.distance} m`)
      // At a high pace the course forgets what threw her up before she is down again.
      for (const { end, golden } of [...course.decks, ...course.rails, ...course.loops]) if (golden) gold.add(end)
      for (const { x, golden } of course.hazards) if (golden) gold.add(x)
      if (ultimate) {
        const near = [...gold].some(x => Math.abs(x - run.x) < run.speed * 3)
        assert.ok(holds?.golden || near, `seed ${seed} at ${run.distance} m has nothing golden`)
        seen.add(opening?.stage ?? 'flip')
      }
      run.events.length = 0
      run.step()
      if (run.events.includes('flip') && run.events.includes('ultimate')) seen.add('flip')
    }
  }
  assert.deepEqual([...seen].sort(), ['air', 'flip', 'loop', 'rail', 'slide', 'wall'])
})

test('golden obstacles come more often the more points are worth, and change nothing else about the course', () => {
  const lay = (multiplier: number): { golden: number; course: string } => {
    let golden = 0, layout = ''
    for (let seed = 0; seed < 20; seed++) {
      const { course } = new Run(seed), known = new Set<object>()
      for (let x = 0; x < 3000 * METER; x += 20 * METER) {
        course.multiplier = multiplier
        course.extend(x)
        for (const part of [...course.decks, ...course.hazards]) {
          if (known.has(part)) continue
          known.add(part)
          if (part.golden) golden++
          layout += JSON.stringify({ ...part, golden: null })
        }
      }
    }
    return { golden, course: layout }
  }
  const counts = [1, 2, 3, 4, 5, 6].map(lay)
  for (let i = 1; i < counts.length; i++) assert.ok(counts[i].golden > counts[i - 1].golden, counts.map(({ golden }) => golden).join())
  for (const { course } of counts) assert.ok(course === counts[0].course)
})

test('a chill ride goes on without stars, points or a rising pace, even for somebody who does nothing', () => {
  for (const first of VENUES) {
    for (let seed = 1; seed <= 6; seed++) {
      const run = new Run(seed, first, true)
      let fastest = 0, last = 0, still = 0
      while (run.distance < 5000) {
        run.step()
        still = run.x > last ? 0 : still + 1
        last = Math.max(last, run.x)
        assert.equal(run.crash, null)
        assert.ok(!run.shield && run.rescue === 0)
        assert.ok(still < 120 * 4 && Number.isFinite(run.y), `seed ${seed} from ${first} is stuck at ${run.distance} m`)
        assert.ok(!run.events.some(cue => cue === 'star' || cue === 'faster' || cue === 'combo' || cue === 'shield'))
        run.events.length = 0
        fastest = Math.max(fastest, run.speed)
      }
      assert.ok(Math.abs(fastest - calmPace(0)) < 1e-6)
      assert.deepEqual([run.score, run.stars, run.combo, run.multiplier], [0, 0, 0, 1])
    }
  }
})

test('the course of a chill ride can be ridden without a mistake, and tricks on it count for nothing', () => {
  for (const first of VENUES) {
    for (let seed = 1; seed <= 12; seed++) {
      const run = new Run(seed, first, true), player = new Player()
      while (run.distance < 4000) {
        player.act(run)
        if (run.moment !== null && Math.abs(run.moment) < STEP) run.tap()
        run.step()
        assert.ok(!run.events.includes('save'), `seed ${seed} from ${first} fails at ${run.distance} m`)
        run.events.length = 0
      }
      assert.ok(run.perfects > 20)
      assert.deepEqual([run.score, run.combo], [0, 0])
    }
  }
})
