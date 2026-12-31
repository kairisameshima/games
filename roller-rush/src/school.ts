import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { groundLighting, LAMP, weather } from './atmosphere.ts'
import { Balloons } from './bustle.ts'
import { METER, seeded } from './course.ts'
import { Crowd, STUDENTS } from './crowd.ts'
import { handheld } from './device.ts'
import { Edges } from './edges.ts'
import { finishGeometry, part, Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { banked, Riverside } from './riverside.ts'
import type { Stretch } from './route.ts'
import { clearAt, FLOOR, type Frame, type Peak, type Scenery } from './scenery.ts'
import { sweep } from './sweep.ts'
import { SEA_LEVEL } from './water.ts'

const CHUNK = 28
/** The visible stretch is laid out again each time the skater has covered this many metres. */
const STEP = 14
const BEHIND = 12
/** Metres that stay empty where a tunnel ends or begins. */
const MARGIN = 3
const AHEAD = 252
/** Chunks behind that part which are kept, because she may look back from a loop. */
const KEPT = 2
/** Length of the stretch with full detail and shadows. */
const NEAR = handheld ? 70 : 84
/** The same for people. There are many of them, and nobody makes out a face at that distance. */
const NEAR_PEOPLE = 56
const NEAR_EDGE = 4.16
const KERB_EDGE = 5.2
const PAVER_EDGE = 7.6
const STALL_LINE = 9.6
const STALL_SCALE = 1.12
const BUILD_LINE = 17.5
const MODULE_W = 15
const TOWARD_TRACK = -Math.PI / 2
/** Ropes across the track: metres above the deck at their ends, and by which they sag. And the clear height of a balloon arch. */
const ROPE = { height: 7.5, sag: 1.4 }
const ARCH_CLEAR = 5.6

/** Paint jobs for repeated buildings and stalls. Multiplied over the model's own colours. */
const TINTS = [new T.Color(1, 1, 1), new T.Color(1, 1, 1), new T.Color(1.1, 1.04, 0.86), new T.Color(0.92, 1.0, 1.08), new T.Color(1.06, 0.94, 1.02)]

type Lot = { name: string; width: number }
/** Class stalls, shuffled per chunk so neighbours differ from one stretch to the next. */
const STALLS: readonly Lot[] = [
  { name: 'stall_takoyaki', width: 4.2 }, { name: 'stall_yakisoba', width: 4.6 }, { name: 'stall_crepe', width: 3.8 },
  { name: 'stall_goldfish', width: 5.0 }, { name: 'stall_shooting', width: 5.5 }, { name: 'stall_haunted', width: 6.5 },
  { name: 'stall_cafe', width: 6.0 }, { name: 'stage_live', width: 7.0 },
]
/** The parts of the school, one after the other. All are exactly `MODULE_W` wide, so the row has no gaps. */
const MODULES = ['school_hall', 'school_wing_a', 'school_tower', 'school_wing_b', 'school_wing_c', 'school_gym', 'school_wing_a', 'school_wing_b'] as const
/** In every so many chunks people dance around a drum, in this one of them, and there are only two stalls. */
const DANCE = { every: 4, at: 2, across: 12.6, radius: 3.7, people: 10 }
const FLAGS = ['tall_flag_a', 'tall_flag_b', 'tall_flag_c'] as const

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  school_hall: 4, school_wing_a: 6, school_wing_b: 6, school_wing_c: 4, school_tower: 4, school_gym: 4, drum_tower: 4, embankment: 135, embankment_ladder: 18,
  stall_takoyaki: 12, stall_yakisoba: 12, stall_crepe: 12, stall_goldfish: 12, stall_shooting: 12, stall_haunted: 12, stall_cafe: 12, stage_live: 12,
  tall_flag_a: 12, tall_flag_b: 12, tall_flag_c: 12, festival_map: 18, festival_program: 18,
  ginkgo_a: 36, ginkgo_b: 36, ginkgo_c: 30, maple_a: 24, maple_b: 24,
  school_lamp: 39, yard_pole: 135, tateken: 36, chair_stack: 24, desk_stack: 36, notice_board: 18, vending_machine: 15,
  balloon_arch: 12, flower_arch: 33, chrysanthemum_pot: 120, bin_set: 36,
  queue_post: 60, balloon_bunch: 36, menu_stand: 36,
}

const PENNANT_COLORS = [0xd23b3b, 0xe0a830, 0x3a7fc0, 0xe888a8, 0xfaf6e8, 0x3f8f4f]
const NATION_FLAGS: readonly [number, number][] = [
  [0xd23b3b, 0xfaf6e8], [0x3a7fc0, 0xfaf6e8], [0x3f8f4f, 0xe0a830], [0x241f1a, 0xfaf6e8], [0xe0a830, 0xd23b3b], [0x3a7fc0, 0xd23b3b],
]

/** A string across the yard: triangular pennants, little two-tone "national" rectangles, or a swag
 * of paper lanterns, cycling by `kind` so the overhead sky keeps changing as she passes. Sized to
 * read at speed: 0.5 x 0.6 m pennants, 0.8 x 0.5 m flags, 0.55 m lanterns. */
function overheadString(span: number, run: number, dip: number, kind: 'pennant' | 'nations' | 'lantern', pennantWidth = 0.5): T.BufferGeometry {
  const parts: T.BufferGeometry[] = []
  const at = (t: number): T.Vector3 => new T.Vector3(span * t, -dip * 4 * t * (1 - t), -run * t)
  const cable = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 24, 0.02, 4)
  parts.push(finishGeometry(cable, 'rubber', 0x241f1a))
  const n = kind === 'lantern' ? 8 : 10
  for (let i = 1; i < n; i++) {
    const p = at(i / n)
    if (kind === 'lantern') {
      const colors = [0xd23b3b, 0xe8b52a]
      parts.push(finishGeometry(new T.OctahedronGeometry(0.275, 1).scale(1, 1.25, 1).translate(p.x, p.y - 0.34, p.z), 'lamp', colors[i % 2]))
    } else if (kind === 'nations') {
      const [a, b] = NATION_FLAGS[i % NATION_FLAGS.length]
      const flag = new T.BoxGeometry(0.8, 0.004, 0.5).translate(p.x + 0.4, p.y - 0.26, p.z)
      parts.push(finishGeometry(flag, 'cloth', a))
      parts.push(finishGeometry(new T.BoxGeometry(0.32, 0.006, 0.5).translate(p.x + 0.16, p.y - 0.258, p.z), 'cloth', b))
    } else {
      const flag = new T.ConeGeometry(pennantWidth / 2, pennantWidth * 1.2, 3, 1, true).rotateZ(-Math.PI / 2).rotateY(Math.PI / 2).translate(p.x, p.y - pennantWidth * 0.62, p.z)
      parts.push(finishGeometry(flag, 'cloth', PENNANT_COLORS[i % PENNANT_COLORS.length]))
    }
  }
  return mergeGeometries(parts)
}

/** A balloon arch spanning the whole track for the big moment every 150 m: a clear 8.4 x 5.6 m
 * opening under a garland. */
function trackArch(halfWidth: number, clearHeight: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = []
  const rise = 3.2
  const at = (t: number): T.Vector3 => new T.Vector3(-halfWidth * Math.cos(Math.PI * t), clearHeight + rise * Math.sin(Math.PI * t), 0)
  const spine = Array.from({ length: 25 }, (_, i) => at(i / 24))
  parts.push(finishGeometry(new T.TubeGeometry(new T.CatmullRomCurve3(spine), 48, 0.05, 6), 'metal', 0x9a9a92))
  const colors = [0xd23b3b, 0xe0a830, 0x3a7fc0, 0xe888a8, 0xfaf6e8]
  for (let i = 0; i < 26; i++) {
    const t = (i + 0.5) / 26
    const p = at(t)
    const side = i % 2 === 0 ? 1 : -1
    const balloon = new T.SphereGeometry(0.32, 10, 8).translate(p.x, p.y + side * 0.22, p.z + (i % 3) * 0.12)
    parts.push(finishGeometry(balloon, 'paint', colors[i % colors.length]))
  }
  for (let sx = -1; sx <= 1; sx += 2) {
    const base = at(sx < 0 ? 0.03 : 0.97)
    parts.push(finishGeometry(new T.CylinderGeometry(0.1, 0.14, base.y, 10).translate(base.x, base.y / 2, base.z), 'metal', 0x9a9a92))
  }
  return mergeGeometries(parts)
}

function schoolyardMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'schoolyard', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uGrunge;
      float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }
      // Antialiased coverage of the region where a signed distance is negative.
      float ink(float d) { return 1.0 - smoothstep(-0.015, 0.015, d); }
      float segDist(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * t);
      }`,
    surface: /* glsl */`
      float o = vDeck.x, along = vDeck.y;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.05, along * 0.035)).rgb;
      vec3 fine = texture2D(uGrunge, vec2(o * 0.4 + 0.3, along * 0.33)).rgb;
      vec3 color; float rough;
      // A patch of drifted ginkgo leaves, used along the kerb and scattered through the yard.
      vec2 leafCell = floor(vDeck / 1.1);
      vec2 leafLocal = (fract(vDeck / 1.1) - 0.5) * 1.1;
      float leafSeed = rnd(leafCell + 11.0);
      float leafPatch = 0.0;
      vec3 leafTint = vec3(0.0);
      if (leafSeed > 0.5) {
        vec2 off = (vec2(rnd(leafCell), rnd(leafCell + 3.0)) - 0.5) * 0.75;
        vec2 lp = leafLocal - off;
        float ang = leafSeed * 20.0;
        vec2 lr = vec2(lp.x * cos(ang) - lp.y * sin(ang), lp.x * sin(ang) + lp.y * cos(ang));
        leafPatch = ink(length(lr * vec2(1.0, 1.8)) - 0.16);
        leafTint = mix(vec3(0.82, 0.58, 0.1), vec3(0.7, 0.32, 0.08), rnd(leafCell + 5.0));
      }
      if (o < ${KERB_EDGE.toFixed(2)}) {
        // Kerb at the track edge, taped red and white like the lamp poles.
        float band = mod(floor(along / 0.45), 2.0);
        color = mix(vec3(0.7, 0.14, 0.12), vec3(0.86, 0.82, 0.72), band) * mix(0.8, 1.05, fine.g);
        color = mix(color, leafTint, leafPatch * 0.7);
        rough = 0.6;
      } else if (o < ${PAVER_EDGE.toFixed(2)}) {
        // Worn grey pavers, darker and warmer than raw concrete, with big chalk drawings:
        // flowers, cats, arrows, drawn in white, yellow, pink and light blue.
        vec2 p = vec2(o - ${KERB_EDGE.toFixed(2)}, along);
        vec2 joint = abs(fract(p / 0.6) - 0.5) * 0.6 - 0.27;
        float gap = smoothstep(0.0, 0.01, max(joint.x, joint.y));
        color = mix(vec3(0.4, 0.37, 0.32), vec3(0.32, 0.29, 0.25), gap) * mix(0.84, 1.08, fine.r);
        color = mix(color, leafTint, leafPatch * 0.6);
        vec2 cell = floor(p / 3.0);
        vec2 local = (fract(p / 3.0) - 0.5) * 3.0 / 1.4;
        float seed = rnd(cell);
        float lw = 0.028;
        if (seed > 0.45) {
          float chalk = 0.0;
          int motif = int(floor(fract(seed * 17.0) * 8.0));
          if (motif == 0) {
            // Flower: five outlined petal rings around an outlined centre, no fill.
            for (int k = 0; k < 5; k++) {
              float a = float(k) * 1.2566 + seed * 6.0;
              vec2 petal = local - vec2(cos(a), sin(a)) * 0.26;
              chalk = max(chalk, ink(abs(length(petal) - 0.17) - lw));
            }
            chalk = max(chalk, ink(abs(length(local) - 0.1) - lw));
          } else if (motif == 1) {
            // Pentagram star, drawn as five crossing strokes.
            vec2 pts[5];
            for (int k = 0; k < 5; k++) {
              float a = float(k) * 1.2566 - 1.5708;
              pts[k] = vec2(cos(a), sin(a)) * 0.4;
            }
            for (int k = 0; k < 5; k++) chalk = max(chalk, ink(segDist(local, pts[k], pts[(k + 2) % 5]) - lw));
          } else if (motif == 2) {
            // Heart: two round lobes and a stroked V underneath.
            chalk = max(chalk, ink(abs(length(local - vec2(-0.16, 0.14)) - 0.2) - lw));
            chalk = max(chalk, ink(abs(length(local - vec2(0.16, 0.14)) - 0.2) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(-0.34, 0.08), vec2(0.0, -0.36)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(0.34, 0.08), vec2(0.0, -0.36)) - lw));
          } else if (motif == 3) {
            // A rainbow of four concentric arcs over the hopscotch court.
            float ang = atan(local.y, local.x);
            float open = step(0.0, sin(ang));
            vec3 bandColors[4] = vec3[4](vec3(0.95, 0.4, 0.42), vec3(0.96, 0.84, 0.3), vec3(0.55, 0.78, 0.92), vec3(0.6, 0.85, 0.55));
            for (int k = 0; k < 4; k++) {
              float r = 0.2 + float(k) * 0.07;
              float arc = ink(abs(length(local) - r) - lw) * open;
              color = mix(color, bandColors[k], arc * 0.85);
            }
            chalk = 0.0;
          } else if (motif == 4) {
            // Cat face: round head, two triangular ears and three whisker strokes each side.
            chalk = max(chalk, ink(abs(length(local) - 0.32) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(-0.26, 0.2), vec2(-0.14, 0.48)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(-0.14, 0.48), vec2(-0.02, 0.22)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(0.26, 0.2), vec2(0.14, 0.48)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(0.14, 0.48), vec2(0.02, 0.22)) - lw));
            for (int k = 0; k < 3; k++) {
              float wy = 0.05 - float(k) * 0.08;
              chalk = max(chalk, ink(segDist(local, vec2(-0.08, wy), vec2(-0.4, wy - 0.05)) - lw * 0.7));
              chalk = max(chalk, ink(segDist(local, vec2(0.08, wy), vec2(0.4, wy - 0.05)) - lw * 0.7));
            }
          } else if (motif == 5) {
            // Hopscotch court: six stacked square outlines, single-double-single-double-single.
            float pairRow = mod(floor((local.y + 0.6) / 0.3), 2.0);
            vec2 row = vec2(local.x, mod(local.y + 0.6, 0.3) - 0.15);
            float dx = pairRow > 0.5 ? 0.17 : 0.0;
            vec2 boxp = vec2(abs(row.x - dx), row.y);
            vec2 d2 = abs(boxp) - vec2(0.14, 0.14);
            float boxSdf = length(max(d2, 0.0)) + min(max(d2.x, d2.y), 0.0);
            chalk = max(chalk, ink(abs(boxSdf) - lw) * step(-0.6, local.y) * step(local.y, 0.6));
          } else if (motif == 6) {
            // A loose hand-drawn spiral.
            float r = length(local);
            float a = atan(local.y, local.x);
            float band = fract(r * 2.6 - a / 6.2832);
            chalk = max(chalk, ink((min(band, 1.0 - band)) * max(r, 0.05) * 1.6 - lw) * step(r, 0.5));
          } else {
            // A big arrow pointing along the lane.
            chalk = max(chalk, ink(segDist(local, vec2(-0.4, 0.0), vec2(0.35, 0.0)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(0.12, 0.26), vec2(0.4, 0.0)) - lw));
            chalk = max(chalk, ink(segDist(local, vec2(0.12, -0.26), vec2(0.4, 0.0)) - lw));
          }
          vec3 chalkColors[4] = vec3[4](vec3(0.95, 0.93, 0.88), vec3(0.96, 0.84, 0.3), vec3(0.95, 0.6, 0.72), vec3(0.55, 0.78, 0.92));
          color = mix(color, chalkColors[int(floor(fract(seed * 13.0) * 4.0))], chalk * 0.85);
        }
        rough = 0.75;
      } else {
        // Warm terracotta-and-cream yard paving, with faded sports lines and ginkgo-leaf drifts.
        vec2 p = vec2(o - ${PAVER_EDGE.toFixed(2)}, along);
        float band = mod(floor(p.x / 1.1) + floor(p.y / 1.1), 2.0);
        color = mix(vec3(0.45, 0.31, 0.22), vec3(0.48, 0.41, 0.31), band) * mix(0.85, 1.1, fine.g);
        float laneA = ink(abs(p.x - 2.4) - 0.07);
        float laneB = ink(abs(p.x - 6.4) - 0.07);
        float laneC = ink(abs(mod(p.y, 5.0) - 2.5) - 0.06) * step(abs(p.x - 4.4), 2.0);
        vec3 lineColor = mix(vec3(0.95, 0.93, 0.85), vec3(0.95, 0.78, 0.3), 0.5);
        color = mix(color, lineColor, clamp(laneA + laneB + laneC, 0.0, 1.0) * 0.65);
        color = mix(color, leafTint, leafPatch * 0.85);
        rough = 0.82;
      }
      diffuseColor.rgb = color;
      slope = vec2(0.0);
      // Damp after dark, in large soft patches, because fine ones would look like frost.
      float damp = uDusk * (0.3 + 0.5 * smoothstep(0.5, 0.85, grime.r));
      surfaceRoughness = mix(rough, 0.16, damp);
      diffuseColor.rgb *= 1.0 - 0.35 * damp;
      occlusion = smoothstep(4.0, 4.6, abs(o - 9.4)) * 0.2 + 0.8;`,
    lighting: groundLighting,
    mirror: '0.03 + 0.6 * damp',
  })
}

/** Sorting by a random comparator would change with the browser's sort, and the same stretch has to come out the same every time. */
function shuffled<V>(list: readonly V[], random: () => number): V[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

type Bay = { mesh: T.Mesh; chunk: number }

/** The school side of the festival: the yard, the class stalls, the long school building and
 * its gym, strung with flags and lanterns. The river side belongs to Riverside. */
export class School implements Scenery {
  readonly root = new T.Group()
  private readonly stamps = new Map<string, Stamp>()
  private readonly ground: T.Material
  private readonly bays: Bay[] = []
  private readonly crowd: Crowd
  private readonly river: Riverside
  private readonly balloons: Balloons
  private readonly edges: Edges
  private lift: Frame['lift'] = () => 0
  private peaks: readonly Peak[] = []
  private stretch: Stretch = { from: 0, to: 0 }
  private start = Number.NaN

  private constructor(kit: Kit, river: Riverside) {
    this.river = river
    this.root.add(river.root)
    this.ground = schoolyardMaterial({ uGrunge: kit.layers.uGrunge })
    this.crowd = new Crowd(kit, FLOOR, STUDENTS)
    this.root.add(this.crowd.root)
    this.balloons = new Balloons(kit, this.root)
    this.edges = new Edges(kit, this.root, {
      rail: 'bridge_rail', across: 4.4, post: 'bridge_post', sign: 'bridge_name', drop: 0.62,
      sides: ({ from, to }) => banked(from) && banked(to) ? [-1, 1] : [1],
      others: { float_lantern: 130 },
      // People have set lanterns afloat, and the stream takes them through under the track.
      furnish: ({ from, to }, put) => {
        for (let s = from + 0.9, i = 0; s < to - 0.6; s += 1.7, i++) put('float_lantern', s, 2.6 * Math.sin(s * 1.9 + i), SEA_LEVEL, s)
      },
    })
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root, { tinted: true }))
    this.stamps.set('pennants', new Stamp({ name: 'pennants', parts: [part(overheadString(12.3, 13, 0.9, 'pennant'), kit.solid)], origin: new T.Vector3(), data: {} }, 34, this.root, { shadows: false }))
    this.stamps.set('nations', new Stamp({ name: 'nations', parts: [part(overheadString(12.3, 13, 0.9, 'nations'), kit.solid)], origin: new T.Vector3(), data: {} }, 34, this.root, { shadows: false }))
    this.stamps.set('lanterns', new Stamp({ name: 'lanterns', parts: [part(overheadString(12.3, 13, 0.6, 'lantern'), kit.solid)], origin: new T.Vector3(), data: {} }, 34, this.root, { shadows: false }))
    this.stamps.set('track_bunting', new Stamp({ name: 'track_bunting', parts: [part(overheadString(24.2, 0, ROPE.sag, 'pennant', 0.7), kit.solid)], origin: new T.Vector3(), data: {} }, 44, this.root, { shadows: false }))
    this.stamps.set('track_arch', new Stamp({ name: 'track_arch', parts: [part(trackArch(4.2, ARCH_CLEAR), kit.solid)], origin: new T.Vector3(), data: {} }, 4, this.root, { shadows: false }))
  }

  static async load(kit: Kit): Promise<School> {
    const [river] = await Promise.all([Riverside.load(kit), kit.add(['school', 'students', 'festival'], ['school_signs', 'festival_signs'])])
    return new School(kit, river)
  }

  update(frame: Frame): void {
    this.lift = frame.lift
    const { anchor, time, stretch, gaps, peaks } = frame
    this.river.update(frame)
    const start = Math.floor((anchor - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) this.move(stretch)
    if (start !== this.start) {
      this.peaks = peaks()
      this.lay(start, anchor + AHEAD)
    }
    this.balloons.update(frame)
    this.edges.update(gaps(), this.start, this.nearEnd, stretch)
    this.crowd.stroll(Math.max(anchor - BEHIND, stretch.from + MARGIN), Math.min(anchor + AHEAD, stretch.to - MARGIN), time, this.peopleEnd)
  }

  private move(stretch: Stretch): void {
    this.stretch = stretch
    this.start = Number.NaN
    for (const { mesh } of this.bays.splice(0)) {
      this.root.remove(mesh)
      mesh.geometry.dispose()
    }
  }

  private get nearEnd(): number {
    return this.start + NEAR
  }

  private get peopleEnd(): number {
    return this.start + NEAR_PEOPLE
  }

  private lay(start: number, end: number): void {
    this.start = start
    const { from, to } = this.stretch
    const chunk = Math.floor(Math.max(start, from) / CHUNK), last = Math.floor(Math.min(end, to) / CHUNK)
    for (const stamp of this.stamps.values()) stamp.clear()
    this.crowd.clear(Math.max(start, from + MARGIN), to - MARGIN)
    for (const bay of [...this.bays]) {
      if (bay.chunk >= chunk - KEPT && bay.chunk <= last) continue
      this.root.remove(bay.mesh)
      bay.mesh.geometry.dispose()
      this.bays.splice(this.bays.indexOf(bay), 1)
    }
    for (let k = chunk; k <= last; k++) {
      if (!this.bays.some(bay => bay.chunk === k)) this.pave(k)
      this.furnish(k)
    }
    const moduleFrom = Math.floor(Math.max(start, from) / MODULE_W), moduleTo = Math.floor(Math.min(end, to) / MODULE_W)
    for (let m = moduleFrom; m <= moduleTo; m++) this.buildingAt(m)
    for (const stamp of this.stamps.values()) stamp.commit()
    this.crowd.commit()
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    const strips = [{ x1: NEAR_EDGE, y1: FLOOR, x2: 30, y2: FLOOR }]
    const mesh = new T.Mesh(sweep(start * METER, end * METER, () => 0, strips, [0, 0, 0, 0], 5), this.ground)
    mesh.position.z = -start
    mesh.receiveShadow = true
    this.bays.push({ mesh, chunk: k })
    this.root.add(mesh)
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, height = FLOOR, tint?: T.Color): void {
    if (s < this.start || s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, s > this.nearEnd, tint)
  }

  private buildingAt(m: number): void {
    this.put(MODULES[((m % MODULES.length) + MODULES.length) % MODULES.length], (m + 0.5) * MODULE_W, BUILD_LINE, TOWARD_TRACK, 1, FLOOR, TINTS[Math.floor(seeded(Math.imul(m + 7000, 2654435761))() * TINTS.length)])
  }

  private furnish(k: number): void {
    const start = k * CHUNK
    const random = seeded(Math.imul(k + 6100, 2654435761))
    if (((k % DANCE.every) + DANCE.every) % DANCE.every === DANCE.at) this.dance(start, random)
    else this.stalls(k, random)
    this.kerbDecor(k, random)
    for (let i = 0; i < 3; i++) this.put(FLAGS[i], start + 7.8 + i * 9.2, 5.42, TOWARD_TRACK)
    for (let i = 0; i < CHUNK / 3.5; i++) {
      const s = start + i * 3.5 + 1.75
      this.put(Math.abs(s % 30) < 1.75 ? 'embankment_ladder' : 'embankment', s, NEAR_EDGE, TOWARD_TRACK)
    }
    for (let i = 0; i < CHUNK / 7; i++) {
      const s = start + 3.5 + i * 7
      const onLamp = Math.round((s - LAMP.offset) / LAMP.spacing) * LAMP.spacing + LAMP.offset
      // Every other place is as near to a lamp as to the next one, and takes the first.
      const nearLamp = i % 2 === 0
      const anchorS = nearLamp ? onLamp : s
      this.put(nearLamp ? 'school_lamp' : 'yard_pole', anchorS, LAMP.across)
      this.put('yard_pole', anchorS + 3.5, BUILD_LINE - 1.2)
      const kind = ['pennants', 'nations', 'lanterns'][i % 3]
      this.put(kind, anchorS, LAMP.across, 0, 1, 4.6 + (i % 3) * 0.6)
    }
    for (const s of [start + 7, start + 11, start + 15]) {
      const height = ROPE.height + this.lift(s)
      if (clearAt(this.peaks, s, height - ROPE.sag)) this.put('track_bunting', s, -4.2, 0, 1, height)
    }
    const arch = Math.ceil(start / 150) * 150, foot = FLOOR + this.lift(arch)
    if (Math.floor(start / 150) !== Math.floor((start - CHUNK) / 150) && clearAt(this.peaks, arch, foot + ARCH_CLEAR)) this.put('track_arch', arch, 0, 0, 1, foot)
    this.trees(k, random)
    this.gather(start, random)
  }

  /** One avenue tree every 84 m per row: Riverside's models carry far more detail than a palm,
   * so an avenue this dense already reads richly without breaking the triangle budget. */
  private trees(k: number, random: () => number): void {
    if (k % 3) return
    const start = k * CHUNK
    this.put(['ginkgo_a', 'ginkgo_b', 'ginkgo_c', 'maple_a'][Math.floor(random() * 4)], start + 1.5 + random() * 2, 6.4 + random() * 0.4, random() * 6.28, 0.72 + random() * 0.16)
    this.put(['ginkgo_a', 'ginkgo_b', 'ginkgo_c', 'maple_b'][Math.floor(random() * 4)], start + 14 + random() * 2, 15.4 + random() * 0.4, random() * 6.28, 0.95 + random() * 0.2)
  }

  /** Decorations every 5 m in the strip just past the kerb (across 5.7-7.9), the way a class
   * crowds the edge of its own stall with whatever it can carry down from the classroom. */
  private kerbDecor(k: number, random: () => number): void {
    const start = k * CHUNK
    const kinds = ['tateken', 'desk_stack', 'chair_stack', 'chrysanthemum_row', 'balloon_bunch', 'queue_post', 'bin_set', 'menu_stand', 'notice_board', 'vending_machine', 'festival_map', 'festival_program']
    for (let i = 0; i < CHUNK / 5; i++) {
      const s = start + 1 + i * 5
      const across = 5.7 + random() * 2.2
      const kind = kinds[Math.floor(random() * kinds.length)]
      if (kind === 'chrysanthemum_row') {
        for (let p = 0; p < 5; p++) this.put('chrysanthemum_pot', s + (p - 2) * 0.32, across, random() * 6.28)
      } else {
        this.put(kind, s, across, TOWARD_TRACK + (random() - 0.5) * 1.2, 1, FLOOR, TINTS[Math.floor(random() * TINTS.length)])
      }
    }
  }

  /** Small groups at the edge of the track watching the stalls, and one chatting in the open.
   * Students pack in behind the kerb to cheer: at least a dozen within 40 m of the skater, but
   * nobody beyond 90 m, which is wasted detail the triangle budget cannot afford. */
  private gather(start: number, random: () => number): void {
    const visible = (s: number): boolean => s - this.start < 90
    for (let i = 0; i < CHUNK / 9; i++) {
      const at = start + 1.5 + i * 9 + random() * 1.5
      if (!visible(at)) continue
      const size = 2 + Math.floor(random() * 3)
      const who = Math.floor(random() * 7)
      for (let p = 0; p < size; p++) {
        const s = at + p * 0.75
        this.crowd.stand(who + p, s, 5.35 + random() * 0.25, TOWARD_TRACK + (random() - 0.5) * 0.5, random, s > this.peopleEnd)
      }
    }
    for (const at of [start + 2.6 + random() * 2, start + 16.8 + random() * 2]) {
      if (random() > 0.55 || !visible(at)) continue
      const size = random() < 0.4 ? 2 : 1
      const who = Math.floor(random() * 7)
      for (let i = 0; i < size; i++) {
        const s = at + i * 0.85
        this.crowd.stand(who + i, s, 8.6 + random() * 0.6, TOWARD_TRACK + (random() - 0.5) * 0.7, random, s > this.peopleEnd)
      }
    }
    if (visible(start + 12) && random() < 0.7) this.crowd.chat(start + 12 + random() * 3, STALL_LINE + 0.6, random, start + 12 > this.peopleEnd)
    if (visible(start + 20) && random() < 0.6) this.crowd.lean(start + 20 + random() * 3, STALL_LINE + 0.4, TOWARD_TRACK, random, start + 20 > this.peopleEnd)
    if (visible(start + 6) && random() < 0.5) this.crowd.sit(start + 6 + random() * 2, BUILD_LINE - 1.5, TOWARD_TRACK, random, start + 6 > this.peopleEnd)
  }

  /** A ring of people around the drum, between two stalls. */
  private dance(start: number, random: () => number): void {
    const { across, radius, people } = DANCE, middle = start + CHUNK / 2, distant = middle > this.peopleEnd
    this.put('drum_tower', middle, across, TOWARD_TRACK)
    for (let i = 0; i < people; i++) {
      const a = 2 * Math.PI * (i + 0.3 * random()) / people, ds = radius * Math.cos(a), dx = radius * Math.sin(a)
      this.crowd.stand(i, middle + ds, across + dx, Math.atan2(-dx, ds), random, distant)
    }
    for (const s of [start + 2.9, start + CHUNK - 2.9]) this.put(random() < 0.5 ? 'stall_crepe' : 'stall_takoyaki', s, STALL_LINE, TOWARD_TRACK, STALL_SCALE, FLOOR, TINTS[Math.floor(random() * TINTS.length)])
  }

  /** Stalls shoulder to shoulder, gaps of 0.3-0.8 m, scaled up so they fill the yard. An arch of
   * paper flowers or of balloons frames the entrance of every third one. */
  private stalls(k: number, random: () => number): void {
    const start = k * CHUNK
    const order = shuffled(STALLS, random)
    const width = (lot: Lot): number => lot.width * STALL_SCALE
    let cursor = start + 0.2
    let previous = ''
    let count = 0
    for (const lot of order) {
      if (cursor + width(lot) > start + CHUNK - 0.2 || lot.name === previous) continue
      previous = lot.name
      const s = cursor + width(lot) / 2
      this.put(lot.name, s, STALL_LINE, TOWARD_TRACK, STALL_SCALE, FLOOR, TINTS[Math.floor(random() * TINTS.length)])
      if (count++ % 3 === 0) this.put(k % 2 ? 'balloon_arch' : 'flower_arch', s, STALL_LINE - 0.6, TOWARD_TRACK, Math.min(1.6, width(lot) / 2.4))
      if (random() < 0.5) this.crowd.stand(Math.floor(random() * 7), s, STALL_LINE + 2.6 * STALL_SCALE, TOWARD_TRACK + (random() - 0.5) * 0.3, random, s > this.peopleEnd)
      cursor += width(lot) + 0.3 + random() * 0.5
    }
  }
}
