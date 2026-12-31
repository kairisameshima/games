import * as T from 'three'
import type { Commentary, Grade, News } from './commentary.ts'
import { HEIGHT, laneOf, LANE_WIDTH, METER, obstacleTop } from './course.ts'
import { calm } from './device.ts'
import { COLUMNS, FALLS, FIELD, ROWS, type Laid, type Lettering } from './lettering.ts'
import { center } from './path.ts'
import type { Performer } from './performer.ts'
import type { Run } from './run.ts'

const { clamp, damp, smoothstep, DEG2RAD } = T.MathUtils

/** Seconds to read before the camera catches up, then seconds to pass a shoulder. */
const HOLDS = { trick: 0.72, news: 0.95 } as const
const PASS = 1.05
/** Reduced motion trades the approach for a longer read and a short fade in place. */
const LONGER = 1.4
const FADES = 0.2
/** Shares of the starting distance to the lens. Stay opaque until the letters have more than doubled. */
const NEAR = 0.2
const FADE_FROM = 0.36
const TURN_OUT = 0.44
/** Seconds in which a letter pops up, and between the first and the last one. */
const POP = 0.17
const STAGGER = 0.09
/** The side view already shows the thickness. Turning further away from the lens exaggerates the lean. */
const LEAN = calm ? 0 : 3 * DEG2RAD
const TILT = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), LEAN)
const RISE = Math.sin(LEAN)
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
/** Size of news and of the small print, in em. */
const LARGE = 1.25
const SMALL = 0.62
/** Size of everything in a chill ride, and how much of the dark around the letters is left there. */
const QUIET = 0.72
const FAINT = 0.8

/** Room at either shoulder, in shares of the picture. The score is in the top corner and the road opens out below. */
const BESIDE = {
  upright: { wide: 0.255, top: 0.215, bottom: 0.38, em: 0.044 },
  wide: { wide: 0.22, top: 0.18, bottom: 0.38, em: 0.08 },
} as const
/** On an upright screen only the pause button is above the names on the right, so one that makes way may go up to there. */
const BELOW_PAUSE = 0.105
/** Vertical positions below each shoulder for consecutive tricks, measured from the top of the picture. */
const ROWS_BELOW = [0.53, 0.735, 0.895] as const
const MAX_HEIGHT = 0.09
const EDGE = 0.035
const ROAD = 0.155
const SHOULDER = 0.265
const ASIDE = 0.045
const SMALLEST = 0.78
const FOLLOW = 12
/** The same while it makes way, which has to be quicker than she changes lanes. */
const MAKES_WAY = 20
/** The prompt sits below the score on a phone and above the words on a wide screen. */
const ADVICE = { upright: 0.318, wide: 0.28 }
/** Metres from her middle to her helmet and to the end of an arm. */
const HEAD = 0.85
const ARMS = 0.74
/** The joints between which she must not be hidden, and metres from there to her outside. */
const LIMBS = [['head', 'hips'], ['hips', 'footL'], ['hips', 'footR']] as const
const FLESH = 0.14
/** Seconds ahead at which an obstacle in her way has to be in plain view. Any later she is already over it or under it. */
const AHEAD = { from: 0.95, until: 0.15 }
/** Share of an obstacle's lane, around its middle, that no name covers. It may touch the edges. */
const PLAIN = 0.6
/** Room between a name and what it makes way for, as a share of the height of the picture. */
const CLEAR = 0.015
/** Shares of the width by which a name goes outwards where there is no such room: up to the edge, and over it once it passes. */
const OUTWARDS = { held: 0.03, passes: 0.1 }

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

const SQUARE = new T.PlaneGeometry(1, 1)

type Layout = { lines: readonly Line[]; wide: number; high: number; widest: number; scale: number }

function measure(lines: readonly Line[], lettering: Lettering, room: { wide: number; high: number }): Layout {
  let wide = 0, high = 0, widest = 0
  for (let i = 0; i < lines.length; i++) {
    const { text, size } = lines[i]
    const width = lettering.wide(text) * size
    if (width > wide) {
      wide = width
      widest = i
    }
    high += size * (TALL + (i ? GAP : 0))
  }
  return { lines, wide, high, widest, scale: Math.min(1, room.wide / wide, room.high / high) }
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

/** A part of the picture, in shares of it. Left and right are measured from the middle, top and bottom from the top. */
class Patch {
  left = 0
  right = 0
  top = 0
  bottom = 0
  visible = false

  start(): void {
    this.left = this.top = Infinity
    this.right = this.bottom = -Infinity
    this.visible = true
  }

  /** Grows to take in a point of the world and `radius` metres around it. The point is lost afterwards. */
  include(point: T.Vector3, lens: T.PerspectiveCamera, radius = 0): void {
    const away = -point.applyMatrix4(lens.matrixWorldInverse).z
    if (away < lens.near) {
      this.visible = false
      return
    }
    const high = radius * lens.projectionMatrix.elements[5] / (2 * away), wide = high / lens.aspect
    const { x, y } = point.applyMatrix4(lens.projectionMatrix)
    this.left = Math.min(this.left, x / 2 - wide)
    this.right = Math.max(this.right, x / 2 + wide)
    this.top = Math.min(this.top, (1 - y) / 2 - high)
    this.bottom = Math.max(this.bottom, (1 - y) / 2 + high)
  }

  /** Whether the middle of this lies between two heights. */
  parts(one: number, other: number): boolean {
    const middle = (this.top + this.bottom) / 2
    return (middle - one) * (middle - other) < 0
  }

  /** Whether a name in the same columns has this in its way with its middle at that height. */
  hides(down: number, half: number): boolean {
    return down + half > this.top && down - half < this.bottom
  }
}

/** The plane through her shoulders facing the lens, in metres. Across is measured from the middle, down from the top. */
class Shoulders {
  private readonly point = new T.Vector3()
  private readonly limbs = LIMBS.map(() => new Patch())
  /** The next obstacle in her lane or in the one she steers to, which no name may hide. */
  private readonly obstacle = new Patch()
  private readonly both: readonly Patch[] = [...this.limbs, this.obstacle]
  private readonly ahead: readonly Patch[] = [this.obstacle]
  private aside = false
  away = 0
  wide = 0
  high = 0
  across = 0
  helmet = 0
  top = 0
  bottom = 0
  belowMeter = 0

  measure(run: Run, { middle, upright, rig, root }: Performer, lens: T.PerspectiveCamera, advised: boolean): void {
    const at = this.point.copy(middle).applyMatrix4(lens.matrixWorldInverse)
    this.away = -at.z
    this.high = 2 * this.away / lens.projectionMatrix.elements[5]
    this.wide = this.high * lens.aspect
    this.across = at.x / this.wide
    this.helmet = (1 - at.copy(middle).addScaledVector(upright, HEAD).project(lens).y) / 2
    const phone = lens.aspect < 1, room = phone ? BESIDE.upright : BESIDE.wide
    this.top = advised && !phone ? ADVICE.wide : room.top
    this.bottom = advised && phone ? ADVICE.upright : room.bottom
    for (const [i, limb] of this.limbs.entries()) {
      limb.start()
      for (const joint of LIMBS[i]) limb.include(at.copy(rig.position(joint)).applyMatrix4(root.matrixWorld), lens, FLESH)
    }
    this.aside = Math.abs(run.lane) > 0.5
    this.lookAhead(run, lens)
  }

  /** What a name has to leave in view. One that goes along in the middle lane is drawn behind her, so only one that passes can hide her there. */
  inView(passes: boolean): readonly Patch[] {
    return passes || this.aside ? this.both : this.ahead
  }

  private lookAhead(run: Run, lens: T.PerspectiveCamera): void {
    const { obstacle, point } = this
    obstacle.visible = false
    if (run.loop || run.flight) return
    let least = AHEAD.from
    for (const hazard of run.course.hazards) {
      const seconds = (hazard.x - run.x) / Math.max(run.speed, 1)
      if (seconds < AHEAD.until || seconds > least || Math.min(Math.abs(hazard.lane - run.lane), Math.abs(hazard.lane - run.targetLane)) >= hazard.span / 2) continue
      // Two that stand side by side are one.
      if (seconds < least) obstacle.start()
      least = seconds
      const s = hazard.x / METER, lane = hazard.span > 1 ? run.targetLane : laneOf(hazard, seconds)
      for (const edge of [-PLAIN / 2, PLAIN / 2]) for (const y of [hazard.y, obstacleTop(hazard)]) {
        obstacle.include(point.set(center(s) + (lane + edge) * LANE_WIDTH, -y / HEIGHT, -s), lens)
      }
    }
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
  private holds = 0
  readonly side: -1 | 1
  readonly row: number
  /** Its size in em until it appears, then in shares of the height of the picture. */
  private wide = 0
  private high = 0
  private above = 0
  private away = 0
  private down = 0
  private inside = 0
  /** Where it is, or is on its way to. */
  readonly patch = new Patch()
  /** How far it has to move down to make way, and how far it has come. */
  private dodge = 0
  private dodged = 0
  private outwards = 0
  private readonly places: T.InstancedBufferAttribute
  private readonly parts: T.InstancedBufferAttribute

  constructor(side: -1 | 1, row: number) {
    this.side = side
    this.row = row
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

  /** How much to protect the letters from the blur of things rushing past. */
  share = 0

  clear(): void {
    this.attached = this.mesh.visible = false
  }

  /** Writes the lines, as large as they fit into a room of some em. Returns how large that is, as a share of the size they should have. */
  private write(lines: readonly Line[], lettering: Lettering, room: { wide: number; high: number }): number {
    let best = measure(lines, lettering, room)
    const { widest } = best
    if (lines.length < LINES && best.scale < 1 && lines[widest].text.includes(' ')) {
      const split = measure([...lines.slice(0, widest), ...broken(lines[widest], lettering), ...lines.slice(widest + 1)], lettering, room)
      if (split.scale > best.scale * 1.12) best = split
    }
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

  appear({ text, tint, small, smallTint, news }: Saying, lettering: Lettering, aspect: number, chill: boolean): void {
    const lines = [{ text, tint, size: news ? LARGE : 1 }]
    if (small) lines.push({ text: small, tint: smallTint, size: SMALL })
    const room = aspect < 1 ? BESIDE.upright : BESIDE.wide, em = room.em * (chill ? QUIET : 1)
    const size = em * this.write(lines, lettering, { wide: room.wide * aspect / em, high: MAX_HEIGHT / em })
    this.wide *= size
    this.high *= size
    // The tilted corner rises above the cap line. Leave another outline for the initial pop.
    this.above = (this.high + this.wide * RISE) / 2 + 2 * OUTLINE * size * lines[0].size
    const { uniforms } = this.mesh.material
    uniforms.uEm.value = size
    uniforms.uDark.value = chill ? FAINT : 1
    this.age = this.gone = this.dodge = 0
    this.holds = (news ? HOLDS.news : HOLDS.trick) * (calm ? LONGER : 1)
    this.share = 1
    this.attached = this.mesh.visible = true
  }

  /** On a bend or in a landing she may move into the space it started in. Give her room without crossing the road. */
  private follow(frame: Shoulders, lens: T.PerspectiveCamera, others: readonly Sign[], passed: number): void {
    const { wide, high, across, helmet, top, bottom } = frame
    const inner = Math.max(ROAD, this.side * across + ARMS / wide)
    const room = 0.5 - EDGE - inner
    const width = this.wide / lens.aspect
    const fit = clamp(room / width, SMALLEST, 1)
    const half = width * fit / 2
    const x = Math.min(0.5 - EDGE - half, Math.max(SHOULDER, inner + half))
    const below = room < width * SMALLEST ? Math.min(bottom, helmet) : bottom
    const down = this.row ? ROWS_BELOW[this.row - 1] : Math.max(top + this.high * fit / 2, Math.min(helmet, below - this.high * fit / 2))
    this.down = this.age ? damp(this.down, down, FOLLOW, passed) : down
    this.inside = x - half
    this.away = frame.away
    this.mesh.scale.setScalar(high * fit)
    this.place(frame, lens, others, x * wide, high, this.away, passed)
  }

  private place(frame: Shoulders, lens: T.PerspectiveCamera, others: readonly Sign[], x: number, high: number, away: number, passed: number): void {
    const { side, patch } = this, { belowMeter } = frame, wide = high * lens.aspect, size = this.mesh.scale.y
    // As it nears the lens the same letter occupies more of the screen. Protect its top edge, not its centre.
    const half = this.above * size / high
    const home = side < 0 && belowMeter && !this.row ? Math.max(this.down, belowMeter + half) : this.down
    patch.left = (side * x - this.wide * size / 2) / wide
    patch.right = (side * x + this.wide * size / 2) / wide
    const highest = (side < 0 ? belowMeter || frame.top : lens.aspect < 1 ? BELOW_PAUSE : frame.top) + half
    const passes = !this.attached && !calm, inWay = frame.inView(passes).filter(other => other.visible && other.left < patch.right && other.right > patch.left)
    this.dodge = this.makeWay(inWay, others, home, half, highest) - home
    this.dodged = this.age ? damp(this.dodged, this.dodge, MAKES_WAY, passed) : this.dodge
    patch.top = home + this.dodge - half
    patch.bottom = home + this.dodge + half
    let out = 0
    for (const other of inWay) {
      if (other.hides(home + this.dodge, half)) out = Math.max(out, side < 0 ? patch.right - other.left : other.right - patch.left)
    }
    out = Math.min(out, passes ? OUTWARDS.passes : OUTWARDS.held)
    this.outwards = this.age ? damp(this.outwards, out, MAKES_WAY, passed) : out
    const down = Math.max(home + this.dodged, side < 0 && belowMeter ? belowMeter + half : 0)
    this.mesh.position.set(side * (x + this.outwards * wide), (0.5 - down) * high, -away).applyMatrix4(lens.matrixWorld)
  }

  /** The nearest height at which it hides neither her nor the next obstacle, and no other name if that is possible. It never gets there across them. */
  private makeWay(inWay: readonly Patch[], others: readonly Sign[], home: number, half: number, highest: number): number {
    const { side } = this, lowest = 1 - half
    const now = this.dodge ? clamp(home + this.dodge, highest, lowest) : home
    if (!inWay.some(other => other.hides(now, half))) return now
    const names = others.filter(other => other !== this && other.side === side && other.mesh.visible).map(other => other.patch)
    let best = now, least = Infinity
    for (const { top, bottom } of [...inWay, ...names]) {
      for (const down of [top - half - CLEAR, bottom + half + CLEAR]) {
        if (down < highest || down > lowest || inWay.some(other => other.hides(down, half) || other.parts(now, down))) continue
        const cost = Math.abs(down - now) + (names.some(other => other.hides(down, half)) ? 1 : 0)
        if (cost >= least) continue
        best = down
        least = cost
      }
    }
    return best
  }

  /** Keep its physical size and bring it nearer. Its inner edge follows a ray beside the rider, even as the lens rolls. */
  private pass(frame: Shoulders, lens: T.PerspectiveCamera, others: readonly Sign[], passed: number): number {
    const t = this.gone / PASS
    const distance = 1 - (1 - NEAR) * t * t * (2 - t)
    const away = this.away * distance
    const high = 2 * away / lens.projectionMatrix.elements[5]
    const out = 1 - smoothstep(distance, NEAR, TURN_OUT)
    const inside = this.inside + (0.5 - this.inside) * out
    const x = inside * high * lens.aspect + this.wide * this.mesh.scale.x / 2
    this.place(frame, lens, others, x, high, away, passed)
    this.share = distance
    return smoothstep(distance, NEAR, FADE_FROM)
  }

  /** A trick's clock belongs to it alone. Reading uses player time and the pass slows with the world. */
  update(frame: Shoulders, lens: T.PerspectiveCamera, others: readonly Sign[], held: boolean, exposure: number, dt: number, passed: number): void {
    const { mesh } = this, { uniforms } = mesh.material
    if (!held && this.age >= this.holds) this.attached = false
    if (!this.attached) {
      this.gone += calm ? passed : dt
      if (this.gone >= (calm ? FADES : PASS)) return this.clear()
    }
    if (this.attached || calm) this.follow(frame, lens, others, passed)
    mesh.quaternion.copy(lens.quaternion).multiply(TILT)
    uniforms.uShow.value = this.attached ? 1 : calm ? 1 - this.gone / FADES : this.pass(frame, lens, others, passed)
    uniforms.uAge.value = this.age
    uniforms.uExposure.value = exposure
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
  belowMeter = 0
  private readonly lettering: Lettering
  /** A flip, a timed trick, a combo and an ultimate can coincide. Allow two such groups before queuing. */
  private readonly signs = Array.from({ length: 2 * (1 + ROWS_BELOW.length) }, (_, i) => new Sign(i % 2 ? -1 : 1, Math.floor(i / 2)))
  private last: Sign | null = null
  private readonly waiting: Saying[] = []
  private readonly frame = new Shoulders()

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
    this.last = null
    this.spot.w = 0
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
  update(run: Run, her: Performer, lens: T.PerspectiveCamera, held: boolean, exposure: number, dt: number, passed: number): void {
    const { waiting, frame, signs } = this
    if (!waiting.length && !this.visible) return
    frame.measure(run, her, lens, this.advised)
    frame.belowMeter = lens.aspect < 1 && !run.chill ? this.belowMeter : 0
    // A burst beyond the available space waits its turn. Never take a name off the screen to make room.
    while (waiting.length) {
      const sign = this.free()
      if (!sign) break
      sign.appear(waiting.shift()!, this.lettering, lens.aspect, run.chill)
      this.last = sign
    }
    for (const sign of signs) {
      if (sign.mesh.visible) sign.update(frame, lens, signs, held, exposure, dt, passed)
    }
    if (this.last?.mesh.visible) {
      const { position } = this.last.mesh
      this.spot.set(position.x, position.y, position.z, this.last.share)
    } else this.spot.w = 0
  }

  private free(): Sign | undefined {
    const { frame, last } = this
    const side = (last?.mesh.visible ? last.side > 0 : frame.across > ASIDE) ? -1 : 1
    let other: Sign | undefined
    for (const sign of this.signs) {
      if (sign.mesh.visible) continue
      if (sign.side === side) return sign
      other ??= sign
    }
    return other
  }
}
