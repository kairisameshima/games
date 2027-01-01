import assert from 'node:assert/strict'
import test, { mock } from 'node:test'
import type { Cue, Run } from '../src/run.ts'
import { Vibration } from '../src/vibration.ts'

type Moment = readonly Cue[]
type Ride = Partial<Pick<Run, 'combo' | 'struck' | 'chill'>> & {
  /** Milliseconds from one moment to the next. */
  apart?: number
  stops?: boolean
}

let clock = 0
mock.method(performance, 'now', () => clock)
const asked: number[][] = []
Object.defineProperty(navigator, 'vibrate', { value: (pattern: number | number[]) => asked.push([pattern].flat()) > 0 })

/** How many milliseconds the phone vibrates at each of these moments of a ride, or 0 where it starts nothing. */
function felt(moments: readonly Moment[], { combo = 0, struck = 'air', chill = false, apart = 1000, stops = true }: Ride = {}, vibration = new Vibration(true)): number[] {
  return moments.map(events => {
    clock += apart
    asked.length = 0
    vibration.feel({ events: [...events], combo, struck, chill }, stops)
    assert.ok(asked.length < 2, `${asked.length} patterns at once`)
    return (asked[0] ?? []).filter((_, i) => i % 2 === 0).reduce((sum, pulse) => sum + pulse, 0)
  })
}

test('a landing is only felt after a trick in the same flight', () => {
  assert.deepEqual(felt([['pop'], ['land']]), [0, 0])
  for (const trick of ['flip', 'perfect', 'good'] as const) {
    for (const ground of ['land', 'grind', 'ride'] as const) assert.ok(felt([['pop'], [trick], [ground]])[2] > 0, `${trick} to ${ground}`)
    assert.equal(felt([['pop'], [trick], ['land'], ['pop'], ['land']])[4], 0, `${trick} counts twice`)
  }
  // On a rail, a wall or in a slide she has nothing to land.
  for (const struck of ['rail', 'wall', 'slide', 'loop'] as const) assert.equal(felt([['perfect'], ['pop'], ['land']], { struck })[2], 0, struck)
  // The shield carried her down, and not her skill.
  assert.equal(felt([['flip'], ['save'], ['land']])[2], 0)
  const landed = [0, 100, 400].map(combo => felt([['flip'], ['land']], { combo })[1])
  assert.ok(landed[0] < landed[1] && landed[1] < landed[2], `${landed}`)
})

test('a trick from the run before is not landed in the next one', () => {
  const vibration = new Vibration(true)
  felt([['flip']], {}, vibration)
  vibration.reset()
  assert.deepEqual(felt([['land']], {}, vibration), [0])
})

test('of several things at once only the strongest is felt', () => {
  const [crash, shield, ultimate, rail, perfect] = felt([['crash'], ['save'], ['ultimate'], ['grind'], ['perfect']])
  assert.ok(crash > shield && shield > perfect && perfect > rail && rail > 0, `${[crash, shield, perfect, rail]}`)
  assert.deepEqual(felt([['perfect', 'combo', 'ultimate'], ['land', 'crash'], ['land', 'save'], ['grind', 'perfect']]), [ultimate, crash, shield, perfect])
  // Without the slow motion a golden trick is like any other.
  assert.deepEqual(felt([['perfect', 'ultimate']], { stops: false }), [perfect])
})

test('only what goes wrong may cut off a pattern that still runs', () => {
  const soon = { apart: 10 }
  assert.deepEqual(felt([['ultimate'], ['grind'], ['perfect']], soon).slice(1), [0, 0])
  for (const wrong of ['save', 'crash'] as const) assert.ok(felt([['ultimate'], [wrong]], soon)[1] > 0, wrong)
  assert.ok(felt([['save'], ['crash']], soon)[1] > 0)
})

test('a mistake in a chill ride passes without a sign', () => {
  assert.deepEqual(felt([['save'], ['perfect']], { chill: true }).map(ms => ms > 0), [false, true])
})

test('what happens all the time or lasts is never felt', () => {
  const often: Cue[] = ['star', 'pop', 'hop', 'ride', 'combo', 'faster', 'shield', 'miss', 'smash', 'bounce', 'launch', 'arrive']
  assert.deepEqual(felt(often.map(cue => [cue])), often.map(() => 0))
})

test('the phone stays still while it is switched off, and stops at once when the run does', () => {
  assert.deepEqual(felt([['perfect'], ['crash']], {}, new Vibration(false)), [0, 0])
  const vibration = new Vibration(true)
  felt([['crash']], {}, vibration)
  asked.length = 0
  vibration.stop()
  assert.deepEqual(asked, [[0]])
  clock += 1000
  vibration.stop()
  assert.equal(asked.length, 1, 'nothing ran any more')
})
