import assert from 'node:assert/strict'
import test from 'node:test'
import { HEIGHT, METER } from '../src/course.ts'
import { BEAT, Run, STEP } from '../src/run.ts'
import { SlowMotion, type Strength, STRENGTHS } from '../src/slow-motion.ts'
import { Player } from './player.ts'

const FRAME = 1 / 60

/** The clock of the game: the world follows the speed that the slow motion asks for within a few frames. */
class Clock {
  readonly slow = new SlowMotion()
  rate = 1
  private owed = 0

  /** One frame of the player's time. Calls `act` before every step of the run. */
  frame(run: Run, act = (): void => {}): void {
    this.slow.pass(FRAME)
    this.rate += (this.slow.rate - this.rate) * (1 - Math.exp(-22 * FRAME))
    this.owed += FRAME
    while (this.owed >= STEP && !run.crash) {
      this.owed -= STEP
      act()
      run.step(STEP * this.rate)
      if (run.events.includes('perfect')) this.slow.begin(run, true)
      else if (run.events.includes('good')) this.slow.begin(run, false)
      run.events.length = 0
    }
  }
}

/** She jumps from one long deck after `meters` and gets her trick right at the top. */
function trickAtTheTop(meters: number, strength: Strength): { run: Run; clock: Clock; top: number } {
  const run = new Run(3), clock = new Clock()
  clock.slow.strength = strength
  run.course.decks = [{ ...run.course.decks[0], end: 1e7 }]
  run.course.hazards = run.course.rails = []
  while (run.x < meters * METER) run.step()
  run.jump()
  run.step()
  while (run.opening!.left > 0) run.step()
  run.tap()
  return { run, clock, top: run.y }
}

/** Seconds of slow motion, how far below the top she gets while time almost stands still, and the pace at which she lands. */
function jumpAt(meters: number, strength: Strength): { slow: number; lowest: number; lands: number } {
  const { run, clock, top } = trickAtTheTop(meters, strength)
  let slow = 0, lowest = 0
  while (!run.grounded) {
    clock.frame(run)
    if (clock.rate < 0.35) slow += FRAME
    if (clock.rate < 0.1) lowest = (run.y - top) / HEIGHT
  }
  return { slow, lowest, lands: clock.rate }
}

test('a perfect trick leaves a second to look around near the top, longer when she is faster, and time is back when she lands', () => {
  const calm = jumpAt(100, 'strong'), fast = jumpAt(5000, 'strong')
  assert.ok(calm.slow > 0.95, `slow for ${calm.slow.toFixed(2)} s`)
  assert.ok(fast.slow > calm.slow + 0.3, `slow for ${fast.slow.toFixed(2)} s at the highest pace`)
  for (const { lowest, lands } of [calm, fast]) {
    assert.ok(lowest < 0.75, `${lowest.toFixed(2)} m below the top while time stands still`)
    assert.ok(lands > 0.8, `lands at ${lands.toFixed(2)} of the pace`)
  }
})

test('every strength gives more time than the one before, and even the extreme one is mostly over when she lands', () => {
  for (const meters of [100, 5000]) {
    const [off, original, strong, extreme] = STRENGTHS.map(strength => jumpAt(meters, strength))
    assert.deepEqual([off.slow, off.lands], [0, 1])
    assert.ok(strong.slow > original.slow + 0.4, `${original.slow.toFixed(2)} and ${strong.slow.toFixed(2)} s`)
    assert.ok(extreme.slow > strong.slow + 0.6, `${strong.slow.toFixed(2)} and ${extreme.slow.toFixed(2)} s`)
    assert.ok(extreme.lands > 0.55, `lands at ${extreme.lands.toFixed(2)} of the pace`)
  }
})

test('the next trick of a row finds the world at its pace', () => {
  for (const strength of STRENGTHS) {
    let longest = 0
    for (let seed = 0; seed < 8; seed++) {
      const run = new Run(seed), player = new Player()
      while (!run.crash && run.distance < 3000) {
        player.act(run)
        if (run.opening && Math.abs(run.opening.left) < STEP) run.tap()
        run.step()
        if (run.events.includes('perfect') && (run.loop || run.grinding || run.riding)) {
          const slow = new SlowMotion()
          slow.strength = strength
          slow.begin(run, true)
          // Seconds that pass in the world until it is back.
          let rate = 1, passed = 0
          for (let t = 0; t < 0.5 || rate < 0.97; t += FRAME) {
            slow.pass(FRAME)
            rate += (slow.rate - rate) * (1 - Math.exp(-22 * FRAME))
            passed += rate * FRAME
          }
          longest = Math.max(longest, passed)
        }
        run.events.length = 0
      }
    }
    assert.ok(longest < BEAT - 0.25, `${strength}: ${longest.toFixed(2)} of ${BEAT} s`)
  }
})

test('the original strength is the slow motion from before there was a choice', () => {
  assert.equal(new SlowMotion().strength, 'original')
  const after = (seconds: number, perfect: boolean): number => {
    const slow = new SlowMotion()
    slow.strength = 'original'
    slow.begin(new Run(1), perfect)
    slow.pass(seconds)
    return slow.rate
  }
  for (const [seconds, rate] of [[0.04, 1], [0.17, 0.6], [0.3, 0.2], [0.7, 0.2], [0.975, 0.6], [1.25, 1]]) assert.ok(Math.abs(after(seconds, true) - rate) < 1e-9, `${after(seconds, true)} after ${seconds} s`)
  assert.equal(after(0.5, false), 1)
})

test('every perfect trick slows the world down, wherever she does it', () => {
  const seen = new Map<string, number>()
  for (let seed = 0; seed < 25; seed++) {
    const run = new Run(seed), player = new Player()
    while (!run.crash && run.distance < 2500) {
      player.act(run)
      if (run.opening && Math.abs(run.opening.left) < STEP) run.tap()
      run.step()
      if (run.events.includes('perfect')) {
        const place = run.loop?.shape ?? run.struck!
        for (const strength of STRENGTHS) {
          if (strength === 'off') continue
          const slow = new SlowMotion()
          slow.strength = strength
          slow.begin(run, true)
          slow.pass(0.5)
          seen.set(place, Math.max(seen.get(place) ?? 0, slow.rate))
        }
      }
      run.events.length = 0
    }
  }
  for (const place of ['air', 'rail', 'slide', 'wall', 'loop', 'helix', 'corkscrew']) assert.ok(seen.get(place)! < 0.21, `${place}: ${seen.get(place)}`)
})
