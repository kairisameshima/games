import assert from 'node:assert/strict'
import test from 'node:test'
import { COMBO_STAGES, comboStage, GATE_HEIGHT, METER, PACE_STRETCH, Run, STEP } from '../src/run.ts'
import { findWay } from './pathfinder.ts'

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
  assert.equal(run.events.at(-1), 'pop')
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

test('multiple kilometers at rising speed remain playable without consuming a shield', () => {
  for (const seed of [0, 7, 18, 93, 211, 905]) {
    const run = new Run(seed)
    let lastHazard = -1
    let lastGap = -1
    let flipAt = Infinity
    const actions = new Set<string>()
    while (!run.crash && run.distance < 4000) {
      const hazard = run.course.hazards.find(h => h.x > run.x)
      if (hazard && hazard.x !== lastHazard && hazard.x - run.x < run.speed * 0.38) {
        lastHazard = hazard.x
        if (hazard.kind === 'wall') {
          const clearLane = [-1, 0, 1].find(lane => !run.course.hazards.some(h => h.x === hazard.x && h.lane === lane))!
          run.steer(clearLane > run.lane ? 1 : -1)
        } else if (hazard.kind === 'barrier') run.jump()
        else {
          run.slide(true)
          run.slide(false)
        }
      }
      const deck = run.course.decks.find(d => d.end > run.x)!
      if (!deck.ramp && deck.end !== lastGap && deck.end - run.x < run.speed * 0.17) {
        lastGap = deck.end
        run.jump()
        if (deck.wide) flipAt = run.elapsed + 0.43
      }
      if (run.elapsed >= flipAt) {
        run.jump()
        flipAt = Infinity
      }
      run.step()
      for (const event of run.events) actions.add(event)
      run.events.length = 0
    }
    assert.equal(run.crash, null, `seed ${seed} at ${run.distance} m`)
    assert.ok(run.shield && !actions.has('save'), `seed ${seed} needed a rescue`)
    for (const action of ['grind', 'launch', 'flip']) assert.ok(actions.has(action))
  }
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
