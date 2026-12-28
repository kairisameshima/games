import assert from 'node:assert/strict'
import test from 'node:test'
import { Coach, type Lesson } from '../src/coach.ts'
import { Run, STEP } from '../src/run.ts'
import type { Way } from '../src/swipes.ts'

const SEEDS = 200
/** Metres by which every course has asked for each of the moves. */
const LAST_LESSON = 320

function move(run: Run, coach: Coach, way: Way): void {
  coach.made(way)
  if (way === 'up') run.jump()
  else if (way === 'down') {
    run.slide(true)
    run.slide(false)
  } else run.steer(way === 'left' ? -1 : 1)
}

/** Does whatever the coach says, `slowly` seconds late in the slow motion of a first time and `later` seconds late after that. */
function obey(seed: number, coach: Coach, slowly: number, later: number): { run: Run; taught: Set<Lesson> } {
  const run = new Run(seed), taught = new Set<Lesson>()
  let way: Way | null = null, waited = 0
  while (!run.crash && taught.size < 4 && run.distance < LAST_LESSON) {
    const advice = coach.advise(run)
    waited = advice && advice.way === way ? waited + STEP : 0
    way = advice?.way ?? null
    if (advice && way && waited >= (coach.firstTime ? slowly : later)) {
      taught.add(advice.lesson)
      move(run, coach, way)
      way = null
    }
    run.step()
  }
  return { run, taught }
}

test('a new player who does what the coach says gets through every lesson', () => {
  for (const slowly of [0, 0.08, 0.16]) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { run, taught } = obey(seed, new Coach(null), slowly, 0.2)
      assert.equal(run.crash, null, `seed ${seed}, ${slowly} s late: ended by a ${run.crash} at ${run.distance} m`)
      assert.deepEqual([...taught].sort(), ['flip', 'jump', 'slide', 'steer'], `seed ${seed}`)
    }
  }
})

test('the help gets shorter with every good move, ends, and comes back after a mistake', () => {
  const forms = (count: number): string | undefined => {
    const coach = new Coach([count, count, count, count].join()), run = new Run(3)
    while (!run.crash) {
      const advice = coach.advise(run)
      if (advice) return advice.form
      run.step()
    }
  }
  assert.deepEqual([0, 1, 2, 6, 7, 23, 24].map(forms), ['gesture', 'gesture', 'name', 'name', 'arrow', 'arrow', undefined])
  const coach = new Coach('30,30,30,30')
  coach.missed('gate')
  assert.equal(coach.serialize(), '30,30,2,30')
})

test('only the move that was asked for is learned, and a damaged save starts over', () => {
  const coach = new Coach('nonsense,-4,'), run = new Run(1)
  assert.equal(coach.serialize(), '0,0,0,0')
  // The first sign to slide under stands on the second deck.
  run.x = run.course.decks[1].start + 20
  while (coach.advise(run)?.lesson !== 'slide') run.step()
  assert.ok(coach.firstTime)
  coach.made('up')
  assert.equal(coach.serialize(), '0,0,0,0')
  coach.made('down')
  coach.made('down')
  assert.equal(coach.serialize(), '0,0,1,0')
  assert.equal(new Coach(coach.serialize()).serialize(), '0,0,1,0')
})
