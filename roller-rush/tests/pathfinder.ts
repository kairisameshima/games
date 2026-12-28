import { Run, STEP } from '../src/run.ts'

/** A number is that many swipes to the side, to the left if it is negative. */
type Move = 'jump' | 'slide' | number
/** From the opposite lane it takes three swipes to get onto a wall: two lanes over, and one more against it. */
const MOVES: readonly Move[] = ['jump', 'slide', -1, 1, -2, 2, -3, 3]
/** Steps of the game between moments at which the player may act. */
const TICK = 4
/** Ticks to look ahead, and the most ticks to go before looking again. */
const HORIZON = Math.round(2.4 / STEP / TICK)
const STRETCH = 12
/** Wipeouts to back out of before giving up. */
const TRIES = 4000

function copy(run: Run): Run {
  const twin = Object.assign(Object.create(Run.prototype) as Run, run)
  twin.events = []
  return twin
}

function act(run: Run, move: Move): void {
  if (move === 'jump') run.jump()
  else if (move === 'slide') {
    run.slide(true)
    run.slide(false)
  } else for (let i = 0; i < Math.abs(move); i++) run.steer(move < 0 ? -1 : 1)
}

/** Every moment on the way ahead if the player does nothing, up to a wipeout. */
function coast(run: Run, ticks: number): Run[] {
  const moments = [run]
  while (moments.length <= ticks) {
    const next = copy(moments[moments.length - 1])
    for (let i = 0; i < TICK; i++) next.step()
    if (next.crash) break
    moments.push(next)
  }
  return moments
}

/** The first move that gets her through the time ahead, null if none is needed, or undefined if there is no way. Tries late moves first. */
function plan(run: Run, ticks: number, depth: number, budget: { tries: number }): { tick: number; move: Move } | null | undefined {
  const moments = coast(run, ticks)
  if (moments.length > ticks) return null
  if (!depth || budget.tries-- <= 0) return undefined
  for (let tick = moments.length - 1; tick >= 0; tick--) {
    for (const move of MOVES) {
      const next = copy(moments[tick])
      act(next, move)
      const left = ticks - tick, reach = Math.min(left, moments.length - tick + 6), after = coast(next, reach).length
      // Only what gets her further than doing nothing.
      if (after <= reach && after + tick <= moments.length + 1) continue
      if (plan(next, left, depth - 1, budget) !== undefined) return { tick, move }
    }
  }
  return undefined
}

/** Plays one stretch without a shield. Returns false where no way leads on. */
export function findWay(run: Run): boolean {
  run.shield = false
  run.course.stars.length = 0
  // Looking ahead must not move the course on.
  const { course } = run
  course.extend = () => undefined
  const next = plan(run, HORIZON, 7, { tries: TRIES })
  delete (course as { extend?: unknown }).extend
  if (next === undefined) return false
  const ticks = Math.min(next?.tick ?? HORIZON, STRETCH)
  for (let i = 0; i < ticks * TICK; i++) run.step()
  if (next && next.tick === ticks) {
    act(run, next.move)
    for (let i = 0; i < TICK; i++) run.step()
  }
  return !run.crash
}
