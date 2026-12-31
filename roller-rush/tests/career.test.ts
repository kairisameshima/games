import assert from 'node:assert/strict'
import test from 'node:test'
import { Career } from '../src/career.ts'
import { alternateOf, OUTFITS, outfitNamed, TALLIES } from '../src/outfits.ts'
import { RIDES } from '../src/ride.ts'
import { Run, SHIELD_COST, STEP } from '../src/run.ts'

const NOTHING = Object.fromEntries(TALLIES.map(tally => [tally, 0]))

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
    lost.record('flip', { fell: false })
    lost.record(end, { fell: end === 'crash' })
    lost.record('land', { fell: false })
    assert.equal(lost.totals.flips, 0)
  }
})

test('a flip onto a rail counts as a flip and as a grind', () => {
  const career = new Career(null, 0)
  career.record('flip', { fell: false })
  career.record('grind', { fell: false })
  career.record('land', { fell: false })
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
  career.record('shield', { fell: false })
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
  career.record('crash', { fell: false })
  assert.equal(career.totals.falls, 1)
})

test('every new move has a total of its own', () => {
  const career = new Career(null, 0)
  for (const cue of ['smash', 'hop', 'hop', 'ride', 'bounce', 'slam'] as const) career.record(cue, { fell: false })
  const { smashes, hops, rides, bounces } = career.totals
  assert.deepEqual({ smashes, hops, rides, bounces }, { smashes: 1, hops: 2, rides: 1, bounces: 2 })
})

test('an outfit unlocks exactly at its goal and is announced once', () => {
  const sea = outfitNamed('sea')
  const career = new Career(JSON.stringify({ falls: sea.goal!.target - 1 }), 0)
  assert.equal(career.owns(sea), false)
  assert.throws(() => career.wear(sea))
  career.record('crash', { fell: true })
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
  career.record('star', { fell: false })
  career.wear(outfitNamed('disco'))
  const again = new Career(career.serialize(), career.totals.best)
  assert.deepEqual(again.totals, { ...NOTHING, stars: 500, grinds: 3, best: 80 })
  assert.equal(again.worn.id, 'disco')
})

test('damaged or edited progress never breaks the game or hands out a locked outfit', () => {
  for (const saved of ['', 'nonsense', 'null', '[]', '7', '{"stars":"many","falls":-4,"flips":1e999,"seen":"all"}']) {
    const career = new Career(saved, Number.NaN)
    assert.deepEqual(career.totals, NOTHING)
    assert.equal(career.worn.id, 'classic')
  }
  assert.equal(new Career('{"worn":"stunt"}', 0).worn.id, 'classic')
})

test('the next goal is the locked outfit that is closest', () => {
  const { target: stars } = outfitNamed('disco').goal!, { target: flips } = outfitNamed('stunt').goal!
  assert.equal(new Career(JSON.stringify({ stars: stars * 0.6, flips: flips * 0.2 }), 0).next()?.id, 'disco')
  assert.equal(new Career(JSON.stringify({ stars: stars * 0.6, flips: flips * 0.9 }), 0).next()?.id, 'stunt')
  const everything = Object.fromEntries(TALLIES.map(tally => [tally, Math.max(0, ...OUTFITS.flatMap(({ goal }) => (goal?.tally === tally ? [goal.target] : [])))]))
  // "best" is a run record, not a stored total: it comes from the highest target anyone sets on that tally, original or alternate.
  const best = Math.max(...OUTFITS.flatMap(({ goal }) => (goal?.tally === 'best' ? [goal.target] : [])))
  assert.equal(new Career(JSON.stringify(everything), best).next(), null)
})

test('metres add up over runs, and records of a single run stay', () => {
  const career = new Career(null, 0)
  for (const [distance, combo, score, streak] of [[0, 0, 0, 0], [120, 60, 900, 5], [300, 140, 4000, 2], [0, 0, 0, 0], [50, 20, 700, 3]]) career.reach({ distance, combo, score, streak })
  const { metres, best, combo, score, streak } = career.totals
  assert.deepEqual({ metres, best, combo, score, streak }, { metres: 350, best: 300, combo: 140, score: 4000, streak: 5 })
})

test('an alternate unlocks at its own, higher target on the same tally as its original', () => {
  const sea = outfitNamed('sea'), seaAlt = alternateOf(sea)
  assert.equal(seaAlt.goal!.tally, sea.goal!.tally)
  assert.ok(seaAlt.goal!.target > sea.goal!.target)
  const career = new Career(JSON.stringify({ falls: seaAlt.goal!.target - 1 }), 0)
  assert.equal(career.owns(sea), true)
  assert.equal(career.owns(seaAlt), false)
  career.record('crash', { fell: true })
  assert.deepEqual(career.claim(), [seaAlt])
  assert.equal(career.owns(seaAlt), true)
})

test('next() offers an alternate only once its original is owned', () => {
  const sea = outfitNamed('sea'), seaAlt = alternateOf(sea)
  const stillLocked = new Career(JSON.stringify({ falls: sea.goal!.target - 1 }), 0)
  assert.equal(stillLocked.owns(sea), false)
  assert.notEqual(stillLocked.next()?.id, seaAlt.id)
  const unlocked = new Career(JSON.stringify({ falls: seaAlt.goal!.target - 1 }), 0)
  assert.equal(unlocked.owns(sea), true)
  assert.equal(unlocked.owns(seaAlt), false)
  assert.equal(unlocked.next()?.id, seaAlt.id)
})

test('a worn alternate survives save and load', () => {
  const disco = outfitNamed('disco'), discoAlt = alternateOf(disco)
  const career = new Career(JSON.stringify({ stars: discoAlt.goal!.target }), 0)
  career.wear(discoAlt)
  const again = new Career(career.serialize(), 0)
  assert.equal(again.worn.id, discoAlt.id)
})

test('hidden goals accrue without advertising a look or allowing it to be worn', () => {
  const festival = outfitNamed('midnight')
  const redline = alternateOf(festival)
  const career = new Career(JSON.stringify({ streak: festival.goal!.target - 1 }), 0)
  assert.ok(!career.next()?.afterDark)
  career.reach({ streak: festival.goal!.target, distance: 0, combo: 0, score: 0 })
  assert.ok(!career.claim().some(outfit => outfit.afterDark))
  assert.throws(() => career.wear(festival))
  assert.ok(!career.owns(outfitNamed('disconight')))
  career.revealAfterDark()
  assert.ok(career.owns(outfitNamed('disconight')))
  assert.ok(career.isNew(festival))
  assert.deepEqual(career.claim(), [])
  assert.ok(!career.owns(redline))
  career.reach({ streak: redline.goal!.target, distance: 0, combo: 0, score: 0 })
  assert.ok(career.claim().includes(redline))
  assert.deepEqual(career.claim(), [])
  career.wear(redline)
  const again = new Career(career.serialize(), 0)
  assert.ok(again.afterDark)
  assert.equal(again.worn, redline)
  assert.ok(!again.isNew(redline))
})

test('only an earned, equipped festival outfit migrates a pre-collection save into After Dark', () => {
  for (const id of ['bloomnight', 'midnight'] as const) {
    const original = outfitNamed(id)
    for (const outfit of [original, alternateOf(original)]) {
      const { tally, target } = outfit.goal!
      const saved = { worn: outfit.id, [tally]: target }
      const migrated = new Career(JSON.stringify(saved), 0)
      assert.equal(migrated.worn, outfit)
      assert.ok(migrated.afterDark)
      for (const invalid of [{ ...saved, [tally]: target - 1 }, { ...saved, afterDark: 'true' }, { ...saved, afterDark: false }]) {
        const career = new Career(JSON.stringify(invalid), 0)
        assert.ok(!career.afterDark)
        assert.equal(career.worn.id, 'classic')
      }
    }
  }
  assert.ok(!new Career('{"worn":"disconight"}', 0).afterDark)
})

test('the secret survives saving in an ordinary outfit and gates both colours of each design', () => {
  const career = new Career(null, 0)
  const unlock = new Career(null, 0)
  unlock.revealAfterDark()
  const again = new Career(unlock.serialize(), 0)
  assert.equal(again.worn.id, 'classic')
  assert.ok(again.afterDark)
  for (const original of OUTFITS.filter(o => !o.base && o.afterDark)) {
    const alt = alternateOf(original)
    const { tally, target } = alt.goal!
    career.totals[tally] = target
    again.totals[tally] = target - 1
    assert.ok(!career.owns(original) && !career.owns(alt), original.name)
    assert.ok(again.owns(original) && !again.owns(alt), original.name)
    again.totals[tally]++
    assert.ok(again.owns(alt), alt.name)
  }
})

test('an old save from before alternates existed loads unchanged', () => {
  const before = JSON.stringify({ stars: 500, falls: 5, seen: ['sea', 'disco'], worn: 'disco' })
  const career = new Career(before, 0)
  assert.equal(career.worn.id, 'disco')
  assert.equal(career.owns(outfitNamed('sea')), true)
  assert.equal(career.owns(outfitNamed('disco')), true)
  assert.equal(career.isNew(outfitNamed('sea')), false)
  assert.equal(career.owns(alternateOf(outfitNamed('sea'))), false)
})

test('whatever she rides is there again the next time', () => {
  for (const ride of RIDES) {
    const career = new Career(null, 0)
    career.useRide(ride)
    assert.equal(new Career(career.serialize(), 0).ride, ride)
  }
  assert.equal(new Career(JSON.stringify({ ride: 'unicycle' }), 0).ride, 'skates')
})
