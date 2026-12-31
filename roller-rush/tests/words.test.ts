import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { LETTERS, type Lettering } from '../src/lettering.ts'
import * as moves from '../src/moves.ts'
import type { Performer } from '../src/performer.ts'
import { WORDS } from '../src/ride.ts'
import { VENUE_NAMES } from '../src/route.ts'
import { ROUTINES } from '../src/routines.ts'
import type { Run } from '../src/run.ts'
import * as stunts from '../src/stunts.ts'
import { VAULTS } from '../src/vaults.ts'

// There is no window here to ask whether the player wants less motion.
globalThis.matchMedia = (() => ({ matches: false })) as unknown as typeof matchMedia
const { together, Words } = await import('../src/words.ts')

const FRAME = 1 / 60
/** Metres per second, a little more than she ever reaches, and units of the course in a metre. */
const PACE = 46
const METER = 42
const lettering = { picture: new T.Texture(), wide: (text: string) => text.length / 2, lay: (text: string) => ({ wide: text.length / 2, letters: [...text].map((_, x) => ({ cell: 0, x: x / 2 })) }) } as unknown as Lettering

/** Every name somewhere in there. */
function namesIn(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) return []
  return Object.entries(value).flatMap(([key, inner]) => key === 'name' && typeof inner === 'string' ? [inner] : namesIn(inner))
}

test('every name in the game can be written in the world', () => {
  const names = [...namesIn({ ...moves, ...stunts, VAULTS, ROUTINES }), ...Object.values(moves.TRICK_NAMES), ...Object.values(VENUE_NAMES), ...Object.values(WORDS).flatMap(words => [words.grind, words.ride])]
  assert.ok(names.length > 150)
  assert.deepEqual(names.filter(name => [...name.toUpperCase()].some(letter => letter !== ' ' && !LETTERS.includes(letter))), [])
})

test('of everything at once the news come first and the points are never lost', () => {
  const tint = new T.Color(), saying = (text: string, small: string, news: 'combo' | 'ultimate' | null) => ({ text, small, news, tint, smallTint: tint })
  const all = [saying('BACKFLIP', 'PERFECT X9', null), saying('100 COMBO!', '', 'combo'), saying('ULTIMATE!', '+2,000', 'ultimate')]
  assert.deepEqual(together(all).map(line => line.text), ['100 COMBO!', 'ULTIMATE!', 'BACKFLIP', 'PERFECT X9 +2,000'])
  assert.deepEqual(together(all.slice(1, 2)).map(line => line.text), ['100 COMBO!'])
})

test('at the highest pace words stay above her for a moment, then she leaves them behind, and they are gone before the lens gets to them', () => {
  const words = new Words(lettering), lens = new T.PerspectiveCamera(70, 0.5, 0.1, 100), middle = new T.Vector3(), upright = new T.Vector3(0, 1, 0)
  const run = { crash: null, chill: false, speed: PACE * METER, x: 0 }
  let time = 0
  const skate = (): T.Object3D | undefined => {
    // She falls fastest when they let go of her.
    const height = Math.max(0, 1.2 * (1 - ((time - 0.15) / 0.5) ** 2))
    time += FRAME
    run.x += PACE * METER * FRAME
    middle.set(0, 1 + height, -run.x / METER)
    lens.position.set(0, 2.8 + 0.55 * height, middle.z + 5.1)
    lens.lookAt(0, 1 + 0.55 * height, middle.z - 2.6)
    lens.updateMatrixWorld(true)
    words.update(run as unknown as Run, { middle, upright } as Performer, lens, false, 1, FRAME, FRAME)
    return words.root.children.find(sign => sign.visible)
  }
  words.trick('Kickflip', '+150')
  const ahead: number[] = []
  for (let sign = skate(); sign; sign = skate()) {
    assert.ok(sign.position.y > lens.position.y, `the way ahead stays clear ${(ahead.length * FRAME).toFixed(2)} s after they came`)
    ahead.push(middle.z - sign.position.z)
  }
  const stays = ahead.filter(metres => Math.abs(metres - ahead[0]) < 0.3).length * FRAME
  assert.ok(stays > 0.55 && stays < 0.75, `stay for ${stays.toFixed(2)} s`)
  assert.ok(ahead.length * FRAME > 0.8, `show for ${(ahead.length * FRAME).toFixed(2)} s`)
  assert.ok(ahead.at(-1)! > -4.2 && ahead.at(-1)! < -2, `end ${ahead.at(-1)!.toFixed(1)} m ahead of her`)
})
