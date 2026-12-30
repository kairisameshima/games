import assert from 'node:assert/strict'
import test from 'node:test'
import { HEIGHT, METER } from '../src/course.ts'
import { Run, STEP } from '../src/run.ts'
import { SlowMotion } from '../src/slow-motion.ts'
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
function trickAtTheTop(meters: number): { run: Run; clock: Clock; top: number } {
  const run = new Run(3), clock = new Clock()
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
function jumpAt(meters: number): { slow: number; lowest: number; lands: number } {
  const { run, clock, top } = trickAtTheTop(meters)
  let slow = 0, lowest = 0
  while (!run.grounded) {
    clock.frame(run)
    if (clock.rate < 0.35) slow += FRAME
    if (clock.rate < 0.1) lowest = (run.y - top) / HEIGHT
  }
  return { slow, lowest, lands: clock.rate }
}

test('a perfect trick leaves a second to look around near the top, longer when she is faster, and time is back when she lands', () => {
  const calm = jumpAt(100), fast = jumpAt(5000)
  assert.ok(calm.slow > 0.95, `slow for ${calm.slow.toFixed(2)} s`)
  assert.ok(fast.slow > calm.slow + 0.3, `slow for ${fast.slow.toFixed(2)} s at the highest pace`)
  for (const { lowest, lands } of [calm, fast]) {
    assert.ok(lowest < 0.75, `${lowest.toFixed(2)} m below the top while time stands still`)
    assert.ok(lands > 0.8, `lands at ${lands.toFixed(2)} of the pace`)
  }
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
        const slow = new SlowMotion(), place = run.loop?.shape ?? run.struck!
        slow.begin(run, true)
        slow.pass(0.4)
        seen.set(place, Math.max(seen.get(place) ?? 0, slow.rate))
      }
      run.events.length = 0
    }
  }
  for (const place of ['air', 'rail', 'slide', 'wall', 'loop', 'helix', 'corkscrew']) assert.ok(seen.get(place)! < 0.2, `${place}: ${seen.get(place)}`)
})
