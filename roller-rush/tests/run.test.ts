import assert from 'node:assert/strict'
import test from 'node:test'
import { GATE_HEIGHT, type Hazard, laneOf, METER, PACE_STRETCH, tunnelDeck } from '../src/course.ts'
import { tunnelAfter } from '../src/route.ts'
import { BEAT, COMBO_STAGES, comboStage, type Cue, Run, type Stage, STEP } from '../src/run.ts'
import { findWay } from './pathfinder.ts'
import { Player } from './player.ts'

function skateTo(run: Run, x: number): void {
  while (run.x < x && !run.crash) run.step()
}

/** Carries her over everything, so that only the distance counts. */
function glide(run: Run, metres: number): void {
  while (run.distance < metres) {
    run.y = -2000
    run.vy = 0
    run.step()
  }
}

/** Lets her fall between two decks, where the shield saves her. */
function loseShield(run: Run): void {
  run.shield = true
  run.y = 147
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
function reach(exit: string, before = 0.8): { run: Run; edge: number; next: number } {
  const run = new Run(5), player = new Player()
  for (;;) {
    const { decks } = run.course, i = decks.findIndex(deck => deck.exit === exit && deck.end > run.x + run.speed * (before - 0.05))
    if (i >= 0 && decks[i].end - run.x < run.speed * before) return { run, edge: decks[i].end, next: decks[i + 1].start }
    assert.equal(run.crash, null)
    player.act(run)
    run.step()
  }
}

/** Puts an obstacle in front of her on an empty stretch. */
function meet(kind: Hazard['kind']): Run {
  const run = new Run(3)
  skateTo(run, 200)
  run.course.hazards = [{ kind, x: 420, y: 0, half: 27, lane: 0, span: 1 }]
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

test('no jump crosses the gap beside a wall, but a ride along it does, from the deck and from the air', () => {
  const jumper = reach('board')
  jumper.run.shield = false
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
  run.course.rails.push({ start: run.x, end: run.x + 900, y: run.y, lane: beside })
  run.steer(beside > lane ? 1 : -1)
  for (let t = 0; t < 0.5; t += STEP) run.step()
  assert.ok(run.grinding)
  assert.equal(run.lane, beside)
})

test('a tap counts at the top of a jump and on the beat of a rail, once each', () => {
  const tapAt = (vy: number): Run => {
    const run = new Run(3)
    skateTo(run, 100)
    run.jump()
    do run.step()
    while (run.vy < vy)
    run.tap()
    return run
  }
  const perfect = tapAt(-40)
  assert.deepEqual([perfect.events.at(-1), perfect.combo, perfect.streak], ['perfect', 5, 1])
  const { score } = perfect
  perfect.tap()
  assert.deepEqual([perfect.combo, perfect.score], [5, score])
  assert.equal(tapAt(-230).events.at(-1), 'good')
  const early = tapAt(-600)
  assert.deepEqual([early.events.at(-1), early.combo, early.streak], ['miss', 0, 0])
  const rider = new Run(3)
  skateTo(rider, 100)
  rider.course.rails = [{ start: 0, end: 5000, y: rider.y - 20, lane: 0 }]
  rider.jump()
  while (!rider.grinding) rider.step()
  for (const _ of [1, 2, 3]) {
    for (let t = 0; t < BEAT - STEP / 2; t += STEP) rider.step()
    rider.tap()
  }
  assert.equal(rider.streak, 3)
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

/** Seconds that a jump on level ground lasts. */
const FLIGHT = 2 * 835 / 1960

/** Jumps, and swipes down `off` seconds before touching down, or after it if that is negative. */
function swipeNear(run: Run, off: number): void {
  const landing = run.elapsed + FLIGHT
  run.jump()
  while (run.elapsed < landing - off) run.step()
  run.events.length = 0
  run.slide(true)
  run.slide(false)
}

test('a swipe down right at touchdown sticks the landing, and one at any other time costs nothing', () => {
  for (const [off, answer] of [[0.4, undefined], [0.2, undefined], [0.12, 'good'], [0.03, 'perfect'], [-0.03, 'perfect'], [-0.12, 'good'], [-0.2, undefined]] as const) {
    const run = flat()
    run.streak = 4
    swipeNear(run, off)
    assert.deepEqual([run.events[0], run.streak], [answer, answer ? 5 : 4], `${off} s`)
  }
})

test('only the first swipe down of a jump can stick the landing', () => {
  const run = flat()
  swipeNear(run, 0.3)
  for (let t = 0; t < 0.4; t += STEP) {
    run.slide(true)
    run.slide(false)
    run.step()
  }
  assert.equal(run.streak, 0)
  swipeNear(run, 0.03)
  assert.equal(run.streak, 1, 'the next jump has a landing of its own')
})

test('a slide that began with a landing in style asks for no other trick, but the next one does', () => {
  const run = flat()
  swipeNear(run, 0.03)
  do {
    run.step()
    assert.equal(run.opening, null)
  } while (run.sliding)
  run.slide(true)
  run.slide(false)
  tapNear(run, 'slide', 0)
  assert.equal(run.streak, 2)
})

test('no landing is due above a rail, a pad or a ramp, or where she falls', () => {
  const rails = reach('rails')
  const player = new Player()
  while (!rails.run.grinding) {
    player.act(rails.run)
    rails.run.step()
    if (rails.run.x > rails.edge) assert.equal(rails.run.landingDue, false)
  }
  // Early enough to come down on the pad and not behind it.
  const pads = reach('pads', 1.2)
  const pad = pads.run.course.pads.find(({ x, lane }) => x > pads.run.x && lane === pads.run.targetLane)!
  skateTo(pads.run, pad.x - pads.run.speed * FLIGHT)
  pads.run.jump()
  while (!pads.run.events.includes('bounce')) {
    assert.equal(pads.run.crash, null)
    pads.run.step()
    assert.equal(pads.run.landingDue, false)
  }
  const faller = new Run(7)
  while (!faller.crash) {
    faller.step()
    if (faller.x > faller.course.decks[0].end + 20) assert.equal(faller.landingDue, false)
  }
})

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
    course.extend(330 * METER)
    for (const hazard of course.hazards) {
      if (hazard.from === undefined) continue
      movers++
      assert.equal(laneOf(hazard, 0.9), hazard.lane)
      assert.ok(Math.abs(laneOf(hazard, 3) - hazard.lane) > 1)
    }
  }
  assert.ok(movers > 0)
})

test('every stretch without a lost shield raises the pace, and losing one brings the calm pace back', () => {
  const run = new Run(3)
  let before = 0
  for (const steps of [0, 1, 2, 3]) {
    glide(run, PACE_STRETCH * (steps + 1) - 20)
    assert.equal(run.pace, steps)
    assert.ok(run.boost > before * 1.1, `step ${steps} is hardly faster`)
    before = run.boost
  }
  assert.equal(run.events.filter(cue => cue === 'faster').length, 3)
  const fast = run.speed, lostAt = run.distance
  loseShield(run)
  glide(run, lostAt + 60)
  assert.equal(run.pace, 0)
  assert.ok(run.speed < fast * 0.75)
  glide(run, lostAt + PACE_STRETCH + 1)
  assert.equal(run.pace, 1)
})

test('a combo counts the stars since the last lost shield, and says when it reaches a stage', () => {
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
  assert.equal(run.combo, 0)
  assert.equal(run.stars, first)
  // The last star and the end of the combo in the same step.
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
