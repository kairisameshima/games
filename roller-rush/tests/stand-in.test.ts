import assert from 'node:assert/strict'
import test, { type TestContext } from 'node:test'
import { chosenOrStandIn, type Arrival } from '../src/stand-in.ts'

const NEVER = new Promise<never>(() => {})

/** Everything is given in seconds, `null` for never. `again` is how long as much takes from the server of the game, `left` what the rest should take. */
interface Start {
  chosen: number | null | 'fails'
  others: number
  standIn?: number
  again?: number
  left: (now: number) => number
}

/** Plays a start with a clock of its own. */
async function start(t: TestContext, { chosen, others, standIn = 0.5, again = 0.3, left }: Start): Promise<{ who: string; at: number; asked: number | null }> {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  let now = 0, asked: number | null = null, result: Arrival<string> | undefined
  t.mock.method(performance, 'now', () => now)
  const after = <T>(seconds: number, value: T): Promise<T> => new Promise(resolve => setTimeout(resolve, seconds * 1000, value))
  const wish = chosen === null ? NEVER : chosen === 'fails' ? after(0.3, null).then(() => Promise.reject(new Error('gone'))) : after(chosen, 'chosen')
  const instead = (): Promise<string> => { asked = now / 1000; return after(standIn, 'stand-in') }
  void chosenOrStandIn(wish, instead, after(others, null), () => ({ again, left: () => left(now / 1000) })).then(arrival => { result = arrival })
  while (!result && now < 60_000) {
    now += 50
    t.mock.timers.tick(50)
    // Whatever that set off has to run before the clock goes on.
    for (let i = 0; i < 12; i++) await Promise.resolve()
  }
  assert.equal(result?.stood, result?.here === 'stand-in')
  return { who: result?.here ?? 'nobody', at: now / 1000, asked }
}

test('the chosen outfit is worth a short wait after everything else is ready', async t => {
  const { who, at, asked } = await start(t, { chosen: 5, others: 3, left: now => 5 - now })
  assert.deepEqual([who, asked], ['chosen', null])
  assert.ok(at < 5.3)
})

test('one that fails is replaced without waiting for anything', async t => {
  const { who, at } = await start(t, { chosen: 'fails', others: 3, left: () => Infinity })
  assert.equal(who, 'stand-in')
  assert.ok(at < 1.2)
})

test('a silent server costs little more than the rest of the start', async t => {
  const { who, at } = await start(t, { chosen: null, others: 2, left: () => Infinity })
  assert.equal(who, 'stand-in')
  assert.ok(at < 3.6)
})

test('a server that is far slower than the other is given up once everything else is ready', async t => {
  const { who, at } = await start(t, { chosen: null, others: 4, left: () => 50 })
  assert.equal(who, 'stand-in')
  assert.ok(at > 4 && at < 5)
})

test('on a slow line everything takes long, and no second outfit gets in the way', async t => {
  const { who, asked } = await start(t, { chosen: 28, others: 20, again: 9, left: now => 28 - now })
  assert.deepEqual([who, asked], ['chosen', null])
})

test('on a slow line a server that begins late is not taken for dead', async t => {
  const { who, asked } = await start(t, { chosen: 22, others: 24, again: 9, left: now => now < 7 ? Infinity : 22 - now })
  assert.deepEqual([who, asked], ['chosen', null])
})

test('one that is dead behind a slow line is replaced while the rest is still coming', async t => {
  const { who, at, asked } = await start(t, { chosen: null, others: 24, again: 9, standIn: 12, left: () => Infinity })
  assert.equal(who, 'stand-in')
  assert.ok(asked! >= 9 && asked! < 10)
  assert.ok(at < 25)
})

test('the chosen one still wins if it arrives while the stand-in is on its way', async t => {
  const { who } = await start(t, { chosen: 4.5, others: 3, standIn: 3, left: () => 9 })
  assert.equal(who, 'chosen')
})
