import * as T from 'three'
import type { Commentary, Grade, News } from './commentary.ts'
import { calm } from './device.ts'
import { COLUMNS, FALLS, FIELD, ROWS, type Laid, type Lettering } from './lettering.ts'
import type { Performer } from './performer.ts'
import type { Run } from './run.ts'

const { clamp, lerp, smoothstep, DEG2RAD } = T.MathUtils

/** Seconds of the player that words go along with her, and that they do at least before others take their place. */
const HOLDS = { trick: 0.6, news: 0.95 } as const
const LEAST = 0.3
/** The same for players who want less motion, as a factor, because for them nothing follows after that. */
const LONGER = 1.4
/** Seconds in which they lose the speed that they had with her, by themselves and when others need their place. */
const LETS_GO = 0.4
const MAKES_WAY = 0.1
/** Metres per second at which they rise by then, so that they pass above the lens. */
const RISES = 0.9
/** Seconds of the player after letting go when they fade wherever they are, in which they do so, and in which they do when others need their place. */
const LASTS = 1.2
const FADES = 0.22
const HURRIES = 0.1
/** Metres from the lens between which they fade. */
const NEAR = [1.2, 2.2] as const
/** Seconds and metres by which they are late when she moves sideways or jumps, and how fast they turn to the lens. */
const LAG = 0.08
const LATEST = 0.32
const TURNS = 14
/** Seconds in which a letter pops up, and between the first and the last one. */
const POP = 0.17
const STAGGER = 0.09
/** Metres from the lens at which they appear. */
const AWAY = 5.5
/** Radians that they lean and are turned aside, so that it shows how thick they are. */
const LEANS = 3 * DEG2RAD
const ASIDE = -9 * DEG2RAD
/** Radians between them and the picture at most, where the lens looks down at her or is far from upright. */
const STANDS = 0.3
/** Layers that make them thick, and em from the first to the last one and around a letter. */
const LAYERS = 7
const THICK = 0.36
const OUTLINE = 0.085
/** Letters and lines that fit into one sign. */
const MOST = 80
const LINES = 4
/** Height of a letter, and the gap between two lines, in em. */
const TALL = 0.7
const GAP = 0.27
/** Size of news, of a trick that comes at the same time, and of the small print, in em. */
const LARGE = 1.25
const LESS = 0.85
const SMALL = 0.62
/** Size of everything in a chill ride, and how much of the dark around the letters is left there. */
const QUIET = 0.72
const FAINT = 0.8

/** Shares of the picture, from its top left corner, that they may take above her head, and the height of an em. Below that is the way ahead. */
const OVER = {
  upright: { left: 0.04, right: 0.96, top: 0.215, bottom: 0.335, em: 0.05 },
  wide: { left: 0.2, right: 0.8, top: 0.075, bottom: 0.32, em: 0.08 },
} as const
/** The same next to her, where the camera is so close that no room is left above her. */
const BESIDE = {
  upright: { right: 0.97, top: 0.11, bottom: 0.29, em: 0.045 },
  wide: { right: 0.95, top: 0.1, bottom: 0.44, em: 0.08 },
} as const
/** How far down the picture they may go with her there. */
const LOWEST = 0.6
/** Where the advice for the next move begins on a wide screen, which matters more. */
const ADVICE = 0.165
/** Least height of the room above her head, as a share of the picture. */
const ROOM = 0.085
/** Metres from her middle to the top of her head, and to where her arms end. */
const HEAD = 0.85
const ARMS = 0.5
/** Shares of the picture at its sides and its top that they never go into while they are with her. */
const SIDES = 0.035
const TOP = 0.075

/** Light that shows on screen as the colours of the game, after everything that the picture goes through at an exposure of 1. */
const PAPER = new T.Color(2.4, 1.77, 0.75)
const GOLD = new T.Color(1.2, 0.54, 0.01)
const TEAL = new T.Color(0.02, 0.68, 1.02)
const NEWS: Record<Exclude<News, 'combo'>, T.Color> = { pace: new T.Color(1.3, 0.16, 0.01), best: GOLD, arrive: TEAL, ultimate: new T.Color(1.4, 0.01, 0.42) }
const STAGES = [PAPER, new T.Color(1.25, 0.31, 0.01), new T.Color(1.32, 0.06, 0.063), new T.Color(0.54, 0.01, 1.26), new T.Color(0.01, 0.6, 1.2), new T.Color(1.33, 0.01, 0.56)] as const

const vertexShader = /* glsl */`
attribute vec4 aPlace;
attribute vec3 aPart;
uniform float uEm;
uniform float uAge;
varying vec2 vAt;
varying float vLayer;
varying float vLine;
varying float vHeight;
void main() {
  // Each letter shoots a little past its size, one after the other.
  float t = clamp((uAge - aPart.z * ${STAGGER.toFixed(3)}) / ${POP.toFixed(3)}, 0.0, 1.0) - 1.0;
  float grown = ${calm ? '1.0' : '1.0 + t * t * (2.9 * t + 1.9)'};
  vec2 cell = vec2(mod(aPlace.w, ${COLUMNS.toFixed(1)}), floor(aPlace.w / ${COLUMNS.toFixed(1)} + 0.001));
  vAt = (cell + vec2(position.x + 0.5, 0.5 - position.y)) / vec2(${COLUMNS.toFixed(1)}, ${ROWS.toFixed(1)});
  vLayer = aPart.x;
  vLine = aPart.y;
  vHeight = position.y;
  vec2 at = aPlace.xy + position.xy * vec2(${FIELD.wide.toFixed(4)}, ${FIELD.high.toFixed(4)}) * aPlace.z * grown;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vec3(at, -aPart.x * ${(THICK / (LAYERS - 1)).toFixed(4)} * aPlace.z) * uEm, 1.0);
}
`

// The layer in front of the others has the colour. The ones behind it reach further and make the outline and the sides.
const fragmentShader = /* glsl */`
varying vec2 vAt;
varying float vLayer;
varying float vLine;
varying float vHeight;
uniform sampler2D uLetters;
uniform vec3 uTints[${LINES}];
uniform float uShow;
uniform float uDark;
uniform float uAge;
uniform float uExposure;
void main() {
  bool front = vLayer < 0.0;
  float away = (0.5 - texture2D(uLetters, vAt).r) / ${FALLS.toFixed(3)}, soft = max(fwidth(away) * 0.7, 0.0005), edge = front ? 0.0 : ${OUTLINE.toFixed(3)};
  float cover = 1.0 - smoothstep(edge - soft, edge + soft, away);
  if (cover < 0.01) discard;
  vec3 tint = uTints[int(vLine + 0.5)];
  vec3 color = tint * (0.9 + 0.36 * vHeight + 0.8 * exp(-uAge * 9.0));
  if (!front) color = mix(vec3(0.03, 0.023, 0.057), vec3(0.075, 0.03, 0.14) + tint * 0.05, vLayer / ${(LAYERS - 1).toFixed(1)});
  // The dark layers lie on top of each other, so each of them has to be fainter for all of them to fade like the one in front.
  gl_FragColor = vec4(color / uExposure, cover * (front ? uShow : 1.0 - pow(1.0 - uShow * uDark, ${(1 / LAYERS).toFixed(3)})));
}
`

type Line = { text: string; size: number; tint: T.Color }
/** What was said about one thing, with small print that may be empty. */
type Saying = { text: string; tint: T.Color; small: string; smallTint: T.Color; news: News | null }
type Room = { left: number; right: number; top: number; bottom: number; em: number }

const SQUARE = new T.PlaneGeometry(1, 1)
const TILT = new T.Quaternion().setFromEuler(new T.Euler(0, calm ? 0 : ASIDE, calm ? 0 : LEANS, 'YXZ'))

/** Everything that was said at the same time: news first, then tricks, and the small print of all in the last line. */
export function together(sayings: readonly Saying[]): readonly Line[] {
  const news = sayings.filter(saying => saying.news), tricks = sayings.filter(saying => !saying.news), all = [...news, ...tricks].slice(0, LINES - 1)
  const small = [...tricks, ...news].map(saying => saying.small).filter(text => text).join(' ')
  const lines = all.map(({ text, tint, news: rare }) => ({ text, tint, size: rare ? LARGE : news.length ? LESS : 1 }))
  return small ? [...lines, { text: small, tint: all.length > 1 ? PAPER : all[0].smallTint, size: SMALL }] : lines
}

/** Breaks a line in two where the halves come closest to each other in width, if it has a gap. */
function broken(line: Line, lettering: Lettering): readonly Line[] {
  const words = line.text.split(' ')
  let best: readonly string[] = [line.text], least = Infinity
  for (let i = 1; i < words.length; i++) {
    const halves = [words.slice(0, i).join(' '), words.slice(i).join(' ')], widest = Math.max(...halves.map(half => lettering.wide(half)))
    if (widest >= least) continue
    best = halves
    least = widest
  }
  return best.map(text => ({ ...line, text }))
}

/** Which way is up for her, to the right in the picture, and out of it. */
class Bearings {
  readonly right = new T.Vector3()
  readonly up = new T.Vector3()
  readonly back = new T.Vector3()
  /** How words stand that face out of the picture. */
  readonly turn = new T.Quaternion()
  private readonly level = new T.Vector3()
  private readonly basis = new T.Matrix4()

  take(upright: T.Vector3, lens: T.PerspectiveCamera): void {
    const { right, up, back, level } = this
    // Level in the picture, even where the lens is not as upright as she is.
    right.setFromMatrixColumn(lens.matrixWorld, 0)
    level.setFromMatrixColumn(lens.matrixWorld, 1)
    up.copy(upright).addScaledVector(right, -upright.dot(right)).normalize()
    up.lerp(level, Math.max(0, 1 - STANDS / up.angleTo(level))).normalize()
    back.crossVectors(right, up)
    this.turn.setFromRotationMatrix(this.basis.makeBasis(right, up, back)).multiply(TILT)
  }
}

/** Words that stand in the world. */
class Sign {
  readonly mesh: T.Mesh<T.InstancedBufferGeometry, T.ShaderMaterial>
  /** Whether it goes along with her. */
  attached = false
  /** Seconds of the player since it appeared, and since it let go. */
  age = 0
  private gone = 0
  /** From 1 to 0 as it goes. */
  private show = 0
  private yields = false
  /** How far down the picture it may go with her. */
  lowest = 1
  /** Its size, in em until it appears and in metres from then on. */
  wide = 0
  high = 0
  /** Where it is, seen from her: to the right, up, and back. */
  private readonly offset = new T.Vector3()
  private readonly late = new T.Vector3()
  private readonly drift = new T.Vector3()
  private readonly places: T.InstancedBufferAttribute
  private readonly parts: T.InstancedBufferAttribute

  constructor() {
    const geometry = new T.InstancedBufferGeometry(), count = MOST * (LAYERS + 1)
    geometry.index = SQUARE.index
    geometry.setAttribute('position', SQUARE.getAttribute('position'))
    geometry.setAttribute('aPlace', this.places = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4))
    geometry.setAttribute('aPart', this.parts = new T.InstancedBufferAttribute(new Float32Array(count * 3), 3))
    // Something to draw for the first picture, which compiles the shaders.
    geometry.instanceCount = 1
    // It covers the world wherever it is, and still counts as solid, because she is drawn after it and stands in front of it.
    this.mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      vertexShader, fragmentShader, depthFunc: T.AlwaysDepth, blending: T.CustomBlending, blendSrcAlpha: T.OneFactor,
      uniforms: {
        uLetters: { value: null }, uTints: { value: Array.from({ length: LINES }, () => PAPER) }, uEm: { value: 1 }, uAge: { value: 0 },
        uShow: { value: 1 }, uDark: { value: 1 }, uExposure: { value: 1 },
      },
    }))
    this.mesh.visible = this.mesh.frustumCulled = false
  }

  /** The share of her speed, in metres per second, that it still has. */
  share(speed: number): number {
    return this.attached ? 1 : clamp(this.drift.length() / Math.max(speed, 1), 0, 1)
  }

  clear(): void {
    this.attached = this.mesh.visible = false
  }

  /** Writes the lines, as large as they fit into a room of some em. Returns how large that is, as a share of the size they should have. */
  write(lines: readonly Line[], lettering: Lettering, room: { wide: number; high: number }): number {
    const measure = (lines: readonly Line[]) => {
      const wide = Math.max(...lines.map(({ text, size }) => lettering.wide(text) * size)), high = lines.reduce((sum, { size }, i) => sum + size * (TALL + (i ? GAP : 0)), 0)
      return { lines, wide, high, scale: Math.min(1, room.wide / wide, room.high / high) }
    }
    const whole = measure(lines), split = lines.length < LINES ? measure([...broken(lines[0], lettering), ...lines.slice(1)]) : whole
    const best = split.scale > whole.scale * 1.12 ? split : whole
    this.wide = best.wide
    this.high = best.high
    this.fill(best.lines, best.lines.map(({ text }) => lettering.lay(text)))
    return best.scale
  }

  private fill(lines: readonly Line[], laid: readonly Laid[]): void {
    const { places, parts, wide, high } = this, { uTints } = this.mesh.material.uniforms, count = Math.min(MOST, laid.reduce((sum, { letters }) => sum + letters.length, 0))
    let top = high / 2, letter = 0
    for (const [i, { size, tint }] of lines.entries()) {
      const { letters, wide: width } = laid[i], base = top - TALL * size
      for (const { cell, x } of letters) {
        if (letter === count) break
        for (let layer = 0; layer <= LAYERS; layer++) {
          // From the back to the front, and the colour last, so that no outline covers the letter next to it.
          const at = layer * count + letter
          places.setXYZW(at, (x + FIELD.x) * size - width * size / 2, base + FIELD.y * size, size, cell)
          parts.setXYZ(at, layer === LAYERS ? -0.12 : LAYERS - 1 - layer, i, (x * size + (wide - width * size) / 2) / wide)
        }
        letter++
      }
      uTints.value[i] = tint
      top = base - GAP * (lines[i + 1]?.size ?? 0)
    }
    places.needsUpdate = parts.needsUpdate = true
    this.mesh.geometry.instanceCount = count * (LAYERS + 1)
  }

  /** Appears at a place seen from her. `em` is the size of what was written, in metres. */
  appear(offset: T.Vector3, em: number, lowest: number, dark: number): void {
    const { uniforms } = this.mesh.material
    this.offset.copy(offset)
    this.lowest = lowest
    this.wide *= em
    this.high *= em
    uniforms.uEm.value = em
    uniforms.uDark.value = dark
    this.age = this.gone = 0
    this.show = 1
    this.attached = this.mesh.visible = true
    this.yields = false
    this.late.set(0, 0, 0)
  }

  /** She goes on without it. It hurries if others need its place. */
  letGo(speed: T.Vector3, up: T.Vector3, yields: boolean): void {
    // Players who want less motion see it fade above her instead.
    this.yields ||= yields || calm
    if (!this.attached || calm) return
    this.attached = false
    // It does not fall with her, because that would take it into the way ahead.
    this.drift.copy(speed).addScaledVector(up, -Math.min(0, speed.dot(up)))
  }

  /** Goes along with her, a little late when she moves aside or jumps, and never out of the picture. */
  follow(from: T.Vector3, { right, up, back, turn }: Bearings, moved: T.Vector3, lens: T.PerspectiveCamera, passed: number): void {
    const { offset, late, mesh: { position, quaternion } } = this
    late.addScaledVector(right, -moved.dot(right)).addScaledVector(up, -moved.dot(up)).multiplyScalar(Math.exp(-passed / LAG)).clampLength(0, this.age ? LATEST : 0)
    position.copy(from).addScaledVector(right, offset.x).addScaledVector(up, offset.y).addScaledVector(back, offset.z).add(late).applyMatrix4(lens.matrixWorldInverse)
    // Where the camera comes closer it looks no larger, because that is for when she leaves it behind.
    const size = Math.min(1, -position.z / AWAY), high = -position.z * Math.tan(lens.fov / 2 * DEG2RAD), half = this.high * size / 2
    const aside = Math.max(0, high * lens.aspect * (1 - 2 * SIDES) - this.wide * size / 2)
    this.mesh.scale.setScalar(size)
    position.x = clamp(position.x, -aside, aside)
    position.y = Math.min(Math.max(position.y, high * (1 - 2 * this.lowest) + half), high * (1 - 2 * TOP) - half)
    position.applyMatrix4(lens.matrixWorld)
    if (this.age) quaternion.slerp(turn, 1 - Math.exp(-TURNS * passed))
    else quaternion.copy(turn)
  }

  /** `dt` are the seconds that pass in the world, and `passed` those of the player. */
  update(up: T.Vector3, lens: T.PerspectiveCamera, exposure: number, dt: number, passed: number): void {
    const { mesh, drift } = this, { uniforms } = mesh.material
    if (!this.attached) {
      mesh.position.addScaledVector(drift, dt).addScaledVector(up, RISES * dt)
      drift.multiplyScalar(Math.exp(-dt / (this.yields ? MAKES_WAY : LETS_GO)))
      this.gone += passed
    }
    if (this.yields || this.gone > LASTS) this.show -= passed / (this.yields && !calm ? HURRIES : FADES)
    const away = -mesh.position.clone().applyMatrix4(lens.matrixWorldInverse).z
    uniforms.uShow.value = Math.min(this.show, smoothstep(away, ...NEAR))
    uniforms.uAge.value = this.age
    uniforms.uExposure.value = exposure
    if (this.show <= 0 || away < NEAR[0]) this.clear()
    this.age += passed
  }
}

/** Names of tricks and news that stand in the world. They go along with her for a moment, then let go, and she leaves them behind. */
export class Words implements Commentary {
  readonly root = new T.Group()
  /** Where the last ones are, for the blur of what rushes past, and which share of her speed they have. */
  readonly spot = new T.Vector4()
  /** Whether there is advice on screen, which needs its place. */
  advised = false
  private readonly lettering: Lettering
  /** The first one is the last that appeared. */
  private readonly signs = [new Sign(), new Sign(), new Sign()]
  /** Seconds for which that one goes along, and whether it belongs to a trick for which time stands still. */
  private holds = 0
  private marvel = false
  private readonly waiting: Saying[] = []
  private readonly bearings = new Bearings()
  /** Where she was in the last picture, in the world and along the course, how far she has come since, and how fast she is. */
  private readonly before = new T.Vector3()
  private x = 0
  private readonly moved = new T.Vector3()
  private readonly speed = new T.Vector3()

  constructor(lettering: Lettering) {
    this.lettering = lettering
    this.root.add(...this.signs.map(sign => sign.mesh))
  }

  /** Call before the first words, and not in the middle of a run, which it would hold up. */
  prepare(): void {
    for (const { mesh } of this.signs) mesh.material.uniforms.uLetters.value = this.lettering.picture
  }

  get visible(): boolean {
    return this.signs.some(sign => sign.mesh.visible)
  }

  reset(): void {
    this.waiting.length = 0
    for (const sign of this.signs) sign.clear()
  }

  trick(name: string, worth = ''): void {
    this.say(name, PAPER, worth, GOLD, null)
  }

  timed(name: string, grade: Grade, row: number): void {
    this.say(name, grade === 'perfect' ? GOLD : TEAL, `${grade}${row > 1 ? ` x${row}` : '!'}`, PAPER, null)
  }

  perform(name: string): void {
    this.trick(name)
  }

  banner(text: string, news: News, worth = '', stage = 0): void {
    this.say(text, news === 'combo' ? STAGES[stage] : NEWS[news], worth, PAPER, news)
  }

  private say(text: string, tint: T.Color, small: string, smallTint: T.Color, news: News | null): void {
    this.waiting.push({ text: text.toUpperCase(), tint, small: small.toUpperCase(), smallTint, news })
  }

  /** `held` is whether time stands still for a trick of hers. `dt` are the seconds that pass in the world, and `passed` those of the player. */
  update(run: Run, { middle, upright }: Performer, lens: T.PerspectiveCamera, held: boolean, exposure: number, dt: number, passed: number): void {
    const { signs, waiting, moved, speed, bearings } = this
    bearings.take(upright, lens)
    moved.subVectors(middle, this.before)
    this.before.copy(middle)
    // Measured by the way and not by the time, which may have slowed down since the last picture.
    if (Math.abs(run.x - this.x) > 1e-3) speed.copy(moved).multiplyScalar(run.speed / (run.x - this.x))
    this.x = run.x
    if (run.crash) waiting.length = 0
    else if (waiting.length && !(signs[0].attached && (signs[0].age < LEAST || held && this.marvel))) this.next(run, middle, lens)
    const [last] = signs, { position } = last.mesh, crowded = this.crowded(lens) && last.lowest > ADVICE
    if (last.attached && (run.crash || !held && last.age > (crowded ? LEAST : this.holds))) last.letGo(speed, upright, crowded)
    for (const sign of signs) {
      if (!sign.mesh.visible) continue
      if (sign.attached) sign.follow(middle, bearings, moved, lens, passed)
      sign.update(upright, lens, exposure, dt, passed)
    }
    this.spot.set(position.x, position.y, position.z, last.mesh.visible ? last.share(speed.length()) : 0)
  }

  /** Shows what waits, all at once. The one before makes way for it. */
  private next(run: Run, her: T.Vector3, lens: T.PerspectiveCamera): void {
    const { signs, waiting, bearings: { right, up, back } } = this
    for (const sign of signs) if (sign.mesh.visible) sign.letGo(this.speed, up, true)
    const sign = signs.pop()!
    signs.unshift(sign)
    for (const [order, { mesh }] of signs.entries()) mesh.renderOrder = -order
    const { room, beside, lowest } = this.room(her, lens), high = 2 * AWAY * Math.tan(lens.fov / 2 * DEG2RAD), wide = high * lens.aspect, em = room.em * high * (run.chill ? QUIET : 1)
    const size = em * sign.write(together(waiting), this.lettering, { wide: (room.right - room.left) * wide / em, high: (room.bottom - room.top) * high / em })
    this.holds = (waiting.some(({ news }) => news) ? HOLDS.news : HOLDS.trick) * (calm ? LONGER : 1)
    this.marvel = waiting.some(({ news }) => news === 'ultimate')
    waiting.length = 0
    // Right above her, or right next to her, as far as the room allows.
    const spot = her.clone().project(lens), half = sign.wide * size / wide / 2, x = beside ? room.left + half : lerp((1 + spot.x) / 2, 0.5, 0.4)
    const y = beside ? (room.top + room.bottom) / 2 : room.bottom - sign.high * size / high / 2
    const at = new T.Vector3((clamp(x, room.left + half, room.right - half) - 0.5) * wide, (0.5 - y) * high, -AWAY).applyMatrix4(lens.matrixWorld).sub(her)
    sign.appear(new T.Vector3(at.dot(right), at.dot(up), at.dot(back)), size, lowest, run.chill ? FAINT : 1)
  }

  /** Whether advice stands where they would be. On an upright screen it is further down. */
  private crowded(lens: T.PerspectiveCamera): boolean {
    return this.advised && lens.aspect >= 1
  }

  /** Where in the picture there is room for them right now. */
  private room(her: T.Vector3, lens: T.PerspectiveCamera): { room: Room; beside: boolean; lowest: number } {
    const { up, right } = this.bearings, shape = lens.aspect < 1 ? 'upright' : 'wide', over = OVER[shape]
    const lowest = this.crowded(lens) ? ADVICE : over.bottom, bottom = Math.min(lowest, (1 - her.clone().addScaledVector(up, HEAD).project(lens).y) / 2)
    if (bottom - over.top >= ROOM) return { room: { ...over, bottom }, beside: false, lowest }
    const left = (1 + her.clone().addScaledVector(right, ARMS).project(lens).x) / 2
    return { room: { ...BESIDE[shape], left: Math.min(left, 0.6) }, beside: true, lowest: LOWEST }
  }
}
