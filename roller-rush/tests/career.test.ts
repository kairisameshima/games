import assert from 'node:assert/strict'
import test from 'node:test'
import { Career } from '../src/career.ts'
import { OUTFITS, outfitNamed } from '../src/outfits.ts'
import { Run, SHIELD_COST, STEP } from '../src/run.ts'

/** Plays for a while and lets the career count along, the way the game does. */
function play(career: Career, run: Run, seconds: number): void {
  for (let t = 0; t < seconds && !run.crash; t += STEP) {
    run.step()
    for (const cue of run.events) career.record(cue, run)
    run.events.length = 0
  }
}

test('a flip counts once she lands it, and not when a wipeout or a shield ends it', () => {
  const landed = new Career(null, 0), run = new Run(4)
  run.jump()
  play(landed, run, 0.3)
  run.jump()
  play(landed, run, 0.1)
  assert.equal(landed.totals.flips, 0)
  play(landed, run, 1)
  assert.equal(landed.totals.flips, 1)

  for (const end of ['save', 'crash'] as const) {
    const lost = new Career(null, 0)
    lost.record('flip', { crash: null })
    lost.record(end, { crash: end === 'crash' ? 'gap' : null })
    lost.record('land', { crash: null })
    assert.equal(lost.totals.flips, 0)
  }
})

test('a flip onto a rail counts as a flip and as a grind', () => {
  const career = new Career(null, 0)
  career.record('flip', { crash: null })
  career.record('grind', { crash: null })
  career.record('land', { crash: null })
  assert.equal(career.totals.flips, 1)
  assert.equal(career.totals.grinds, 1)
})

test('every star counts, including the one that completes a shield', () => {
  const career = new Career(null, 0), run = new Run(7)
  run.charge = SHIELD_COST - 1
  run.course.stars.unshift({ x: run.x + 40, y: run.y - 71, lane: 0, taken: false }, { x: run.x + 160, y: run.y - 71, lane: 0, taken: false })
  play(career, run, 0.9)
  assert.equal(run.shield, true)
  assert.equal(run.stars, 2)
  assert.equal(career.totals.stars, 2)
})

test('a shield counts when it saves her, not when she earns it', () => {
  const career = new Career(null, 0), run = new Run(7)
  career.record('shield', { crash: null })
  assert.equal(career.totals.shields, 0)
  // Rolls into the first gap or obstacle that comes up.
  run.shield = true
  while (run.shield) play(career, run, STEP)
  assert.equal(run.crash, null)
  assert.equal(career.totals.shields, 1)
})

test('only wipeouts in the sea count as falls', () => {
  const career = new Career(null, 0), run = new Run(7)
  play(career, run, 30)
  assert.equal(run.crash, 'gap')
  assert.equal(career.totals.falls, 1)
  career.record('crash', { crash: 'wall' })
  assert.equal(career.totals.falls, 1)
})

test('an outfit unlocks exactly at its goal and is announced once', () => {
  const sea = outfitNamed('sea')
  const career = new Career(JSON.stringify({ falls: sea.goal!.target - 1 }), 0)
  assert.equal(career.owns(sea), false)
  assert.throws(() => career.wear(sea))
  career.record('crash', { crash: 'gap' })
  assert.deepEqual(career.claim(), [sea])
  assert.deepEqual(career.claim(), [])
  career.wear(sea)
  assert.equal(career.worn, sea)
})

test('a record from before there were outfits still unlocks one, and shows it as new', () => {
  const neon = outfitNamed('neon')
  const career = new Career(null, 1200)
  assert.equal(career.owns(neon), true)
  assert.equal(career.isNew(neon), true)
  assert.deepEqual(career.claim(), [])
  career.look(neon)
  assert.equal(new Career(career.serialize(), 1200).isNew(neon), false)
})

test('progress and the chosen outfit survive a reload', () => {
  const career = new Career(JSON.stringify({ stars: 499, grinds: 3 }), 80)
  career.record('star', { crash: null })
  career.wear(outfitNamed('disco'))
  const again = new Career(career.serialize(), career.totals.best)
  assert.deepEqual(again.totals, { falls: 0, stars: 500, grinds: 3, flips: 0, shields: 0, best: 80 })
  assert.equal(again.worn.id, 'disco')
})

test('damaged or edited progress never breaks the game or hands out a locked outfit', () => {
  for (const saved of ['', 'nonsense', 'null', '[]', '7', '{"stars":"many","falls":-4,"flips":1e999,"seen":"all"}']) {
    const career = new Career(saved, Number.NaN)
    assert.deepEqual(career.totals, { falls: 0, stars: 0, grinds: 0, flips: 0, shields: 0, best: 0 })
    assert.equal(career.worn.id, 'classic')
  }
  assert.equal(new Career('{"worn":"stunt"}', 0).worn.id, 'classic')
})

test('the next goal is the locked outfit that is closest', () => {
  assert.equal(new Career('{"stars":300,"flips":10}', 0).next()?.id, 'disco')
  assert.equal(new Career('{"stars":300,"flips":45}', 0).next()?.id, 'stunt')
  const everything = Object.fromEntries(OUTFITS.flatMap(({ goal }) => (goal ? [[goal.tally, goal.target]] : [])))
  assert.equal(new Career(JSON.stringify(everything), 1000).next(), null)
})
