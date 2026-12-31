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

// Import Words after installing matchMedia: device.ts reads the motion preference at module load.
globalThis.matchMedia = (() => ({ matches: false })) as unknown as typeof matchMedia
const { Words } = await import('../src/words.ts')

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

const SLOW = 410 / METER
type Picture = { x: number; y: number; distance: number; span: number; em: number; opacity: number }

/** A straight run, optionally rising through a jump as the name lets go. */
function chase(aspect: number, pace: number, jumps: boolean, calls: number[], belowMeter = 0): Picture[][] {
  const words = new Words(lettering), lens = new T.PerspectiveCamera(70, aspect, 0.1, 100)
  words.belowMeter = belowMeter
  const middle = new T.Vector3(), her = { middle, upright: new T.Vector3(0, 1, 0) } as Performer
  const run = { crash: null, chill: false, speed: pace * METER, x: 0 }
  const behind = 5
  const pictures = []
  let next = 0
  for (let frame = 0; frame < 240; frame++) {
    const time = frame * FRAME
    const height = jumps ? Math.max(0, 1.2 * (1 - ((time - 1) / 0.5) ** 2)) : 0
    run.x = time * run.speed
    middle.set(0, 1 + height, -run.x / METER)
    lens.position.set(0, 2.8 + 0.55 * height, middle.z + behind)
    lens.lookAt(0, 1 + 0.55 * height, middle.z - 2.6)
    lens.updateMatrixWorld(true)
    while (calls[next] === frame) {
      words.trick('Front Flip!', '+150')
      next++
    }
    words.update(run as Run, her, lens, false, 1, FRAME, FRAME)
    const depth = -middle.clone().applyMatrix4(lens.matrixWorldInverse).z
    const seen: Picture[] = []
    for (const sign of words.root.children) {
      if (!sign.visible || !(sign instanceof T.Mesh)) continue
      const at = sign.position.clone().project(lens)
      const right = new T.Vector3(sign.scale.x, 0, 0).applyQuaternion(sign.quaternion).add(sign.position).project(lens)
      seen.push({
        x: at.x / 2, y: at.y / 2, span: right.x - at.x,
        em: (right.x - at.x) * aspect * sign.material.uniforms.uEm.value / 2,
        distance: -sign.position.clone().applyMatrix4(lens.matrixWorldInverse).z / depth,
        opacity: sign.material.uniforms.uShow.value,
      })
    }
    pictures.push(seen)
  }
  return pictures
}

for (const aspect of [9 / 19.5, 19.5 / 9, 16 / 9]) for (const pace of [SLOW, PACE]) {
  test(`a trick passes a shoulder without climbing, at aspect ${aspect.toFixed(2)} and ${pace.toFixed(1)} m/s`, () => {
    const frames = chase(aspect, pace, true, [0])
    const seen = frames.flat(), close = seen.filter(({ distance }) => distance < 0.99)
    assert.ok((seen.length - close.length) * FRAME >= 0.55, 'time to read before it passes')
    assert.ok(close.length * FRAME >= 0.15, 'the pass lasts more than a flash')
    assert.ok(seen.every(({ x }) => x > 0.2), 'the way ahead stays clear')
    assert.ok(close.every(({ y }) => Math.abs(y - close[0].y) < 0.001), 'the word stays level in the picture through the jump')
    assert.ok(close.at(-1)!.x > seen[0].x + 0.15, 'it travels out to the side')
    assert.ok(close.some(({ distance, span, opacity }) => distance < 0.4 && span > 2.5 * seen[0].span && opacity === 1), 'the word visibly grows before fading')
    assert.ok(close.at(-1)!.distance < 0.25 && close.at(-1)!.opacity < 0.1, 'it passes near the lens')
    assert.equal(frames.at(-1)!.length, 0)
  })
}

test('an ultimate and its trick stay on opposite shoulders through a banked camera orbit', () => {
  const words = new Words(lettering), lens = new T.PerspectiveCamera(70, 9 / 19.5, 0.1, 100)
  const middle = new T.Vector3(0, 1, 0), her = { middle, upright: new T.Vector3(0, 1, 0) } as Performer
  const run = { crash: null, chill: false, speed: 410, x: 0 } as Run
  words.timed('Speed vault 360', 'perfect', 1)
  words.banner('Ultimate!', 'ultimate', '+2,000')
  let side = 0
  const frames = 150
  for (let frame = 0; frame <= frames; frame++) {
    const turn = 2 * Math.PI * frame / frames
    lens.position.set(3 * Math.sin(turn), 1.8, 3 * Math.cos(turn))
    lens.lookAt(middle)
    lens.rotateZ(0.4 * Math.sin(turn))
    lens.updateMatrixWorld(true)
    words.update(run, her, lens, true, 1, FRAME / 40, FRAME)
    const visible = words.root.children.filter(sign => sign.visible)
    assert.equal(visible.length, 2, 'the timed trick and its ultimate each have a name')
    const sign = visible[0], at = sign.position.clone().project(lens)
    assert.ok(at.x * visible[1].position.clone().project(lens).x < 0)
    const right = new T.Vector3(1, 0, 0).applyQuaternion(sign.quaternion).add(sign.position).project(lens)
    const lean = Math.atan2(right.y - at.y, (right.x - at.x) * lens.aspect)
    side ||= Math.sign(at.x)
    assert.ok(Math.abs(lean) < 4 * T.MathUtils.DEG2RAD, 'the letters do not bank with the rider')
    assert.ok(at.x * side > 0.4 && at.x * side < 0.8, 'the name stays beside the rider')
  }
})

test('every rapid trick has the same lifetime as a trick on its own', () => {
  const alone = chase(9 / 19.5, PACE, false, [0])
  const chain = chase(9 / 19.5, PACE, false, [0, 12, 25, 37, 48, 60])
  const stacked = chain[70]
  assert.equal(stacked.length, 6)
  for (const side of [-1, 1]) {
    const heights = stacked.filter(({ x }) => x * side > 0).map(({ y }) => y)
    assert.equal(new Set(heights).size, 3, 'three distinct heights on each side')
  }
  for (const [frame, names] of alone.entries()) {
    if (names.length) assert.deepEqual(chain[frame][0], names[0], 'a later trick must not change the first pass')
  }
  assert.equal(chain.flat().length, 6 * alone.flat().length)
})

test('only the upper-left name on an upright screen makes room for the star counter as it grows', () => {
  const phone = 390 / 844, belowMeter = (205 + 8) / 844, calls = [0, 0, 0, 0]
  const clear = chase(phone, PACE, true, calls)
  const guarded = chase(phone, PACE, true, calls, belowMeter)
  assert.equal(guarded[0].length, 4)
  for (const [i, frame] of guarded.entries()) {
    assert.equal(frame.length, clear[i].length)
    if (!frame.length) continue
    const [right, left, ...lower] = frame
    assert.deepEqual([right, ...lower], [clear[i][0], ...clear[i].slice(2)])
    // FRONT, FLIP! and the points stack on a phone. Even the first line must stay clear as it grows.
    assert.ok(0.5 - left.y - 1.1 * left.em >= belowMeter, `counter overlap at frame ${i}`)
    const before = clear[i][1]
    assert.ok(Math.abs(left.x - before.x) < 1e-6 && Math.abs(left.span - before.span) < 1e-6)
    assert.equal(left.opacity, before.opacity)
  }
  assert.deepEqual(chase(1 / phone, SLOW, false, calls, belowMeter), chase(1 / phone, SLOW, false, calls))
})

test('a burst larger than the available space loses no names or reading time', () => {
  const alone = chase(16 / 9, SLOW, false, [0])
  const burst = chase(16 / 9, SLOW, false, Array(12).fill(0))
  assert.ok(burst[1].length >= 4, 'simultaneous awards appear together')
  assert.equal(burst.flat().length, 12 * alone.flat().length)
  assert.equal(burst.at(-1)!.length, 0)
})
