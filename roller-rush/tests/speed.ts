import { METER, PACE_LIMIT } from '../src/course.ts'
import { OUTFITS } from '../src/outfits.ts'
import { VENUES, type Venue } from '../src/route.ts'
import { Run, STEP } from '../src/run.ts'
import { ChaseView } from '../src/view.ts'
import { Player } from './player.ts'

// Skates through every place at the calm and at the highest pace in real time, and through the tunnels between them.
// Open speed.html on the device in question. Everything has to pass there.

const SEED = 7
/** Metres into the run at which the clock starts, a little before the first tunnel. */
const START = 480
const SECONDS = Number(new URLSearchParams(location.search).get('seconds') ?? 20)
const FRAME = 1000 / 60
/** What a player must not notice: the rate, the share of frames that come in time, and the longest frame. A frame that misses one refresh is late. */
const GOAL = { rate: 59.4, inTime: 0.99, longest: FRAME * 2 + 1 }
const LATE = FRAME * 1.25
const LONGEST_STEP = 0.075

type Result = { place: Venue; pace: number; rate: number; inTime: number; longest: number; longestAt: number; script: number; longestScript: number; sizes: string[]; passed: boolean }

const canvas = document.querySelector('canvas')!, board = document.querySelector('pre')!

function frame(): Promise<number> {
  return new Promise(requestAnimationFrame)
}

function middle(values: readonly number[], share: number): number {
  return [...values].sort((a, b) => a - b)[Math.floor(values.length * share)]
}

/** A wipeout would end the test, so she gets up and goes on. */
function revive(run: Run): void {
  if (!run.crash) return
  run.crash = null
  run.y = Math.min(run.y, -60)
  run.vy = -600
}

async function skate(view: ChaseView, place: Venue, pace: number): Promise<Result> {
  await view.visit(place)
  const run = new Run(SEED), player = new Player()
  if (pace) run.course.cleanFrom = -PACE_LIMIT * 1e6
  while (run.x < START * METER) {
    player.act(run)
    run.step()
    run.events.length = 0
    revive(run)
  }
  view.reset(false)
  // The jump along the course is not part of the test.
  let last = 0, clock = 0
  for (let i = 0; i < 30; i++) {
    last = await frame()
    view.draw(run, clock += 1 / 60, 1 / 60, false)
  }
  const gaps: number[] = [], scripts: number[] = [], sizes = [`${canvas.width}x${canvas.height}`]
  let owed = 0, longest = 0, longestAt = 0
  for (const start = last; last - start < SECONDS * 1000;) {
    const now = await frame(), gap = now - last, began = performance.now()
    last = now
    view.adapt(gap / 1000)
    gaps.push(gap)
    if (gap > longest) [longest, longestAt] = [gap, run.distance]
    const dt = Math.min(LONGEST_STEP, gap / 1000)
    for (owed += dt; owed >= STEP; owed -= STEP) {
      player.act(run)
      run.step()
      for (const cue of run.events) if (cue !== 'crash') view.burst(run, cue, clock)
      run.events.length = 0
      revive(run)
    }
    view.draw(run, clock += dt, dt, false)
    scripts.push(performance.now() - began)
    const size = `${canvas.width}x${canvas.height}`
    if (size !== sizes.at(-1)) sizes.push(size)
  }
  const rate = 1000 * gaps.length / gaps.reduce((sum, gap) => sum + gap), inTime = gaps.filter(gap => gap < LATE).length / gaps.length
  return {
    place, pace, rate, inTime, longest, longestAt, script: middle(scripts, 0.5), longestScript: Math.max(...scripts), sizes,
    passed: rate >= GOAL.rate && inTime >= GOAL.inTime && longest <= GOAL.longest,
  }
}

function describe({ place, pace, rate, inTime, longest, longestAt, script, longestScript, sizes, passed }: Result): string {
  return `${passed ? 'PASS' : 'FAIL'} ${place}, ${pace ? 'top speed' : 'calm'}: ${rate.toFixed(1)} fps, ${(inTime * 100).toFixed(1)}% in time, longest ${longest.toFixed(0)} ms at ${longestAt} m\n     script ${script.toFixed(1)} ms, at most ${longestScript.toFixed(0)} ms, picture ${sizes.join(' > ')}`
}

const view = await ChaseView.load(canvas, OUTFITS[0], VENUES[0])
await view.settle()
for (const place of VENUES) await view.open(place)
const results: Result[] = []
for (const pace of [0, PACE_LIMIT]) {
  for (const place of VENUES) {
    board.textContent = [...results.map(describe), `Skating: ${place}, ${pace ? 'top speed' : 'calm'}`].join('\n')
    results.push(await skate(view, place, pace))
  }
}
board.textContent = [results.every(result => result.passed) ? 'All passed' : 'Too slow', ...results.map(describe)].join('\n')
document.body.dataset.done = JSON.stringify(results)
