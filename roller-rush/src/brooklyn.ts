import * as T from 'three'
import { groundLighting, LAMP, weather } from './atmosphere.ts'
import { METER, seeded } from './course.ts'
import { Crowd, VISITORS } from './crowd.ts'
import { handheld } from './device.ts'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Frame, type Gap, type Scenery } from './scenery.ts'
import { skyline } from './skyline.ts'
import { sweep } from './sweep.ts'
import { SEA_LEVEL } from './water.ts'

/** A chunk is four lots long, and after a whole block of chunks the street starts over. */
const LOT = 7
const CHUNK = 4 * LOT
const BLOCK = 8
/** The visible stretch is laid out again each time the skater has covered this many metres. */
const STEP = 14
const BEHIND = 12
/** Metres that stay empty where a tunnel ends or begins. */
const MARGIN = 3
const AHEAD = 252
/** Length of the stretch with full detail and shadows. */
const NEAR = handheld ? 70 : 84

/** Cross-section, in metres from the middle of the track. The street lies to the left, and behind it more houses or the river. */
const EDGE = 4.16
const FRONTS = 11.5
const BACKS = 24
const MEDIAN = -6.2
const FAR_KERB = -16.8
const LEFT_FRONTS = -20.5
const QUAY = -23
const REACH = 60
const LEFT = Math.PI / 2
const TOWARD_TRACK = -Math.PI / 2

/** Fronts of one chunk with their lots. Without a name a street crosses there. */
type Row = readonly { name?: string; lots: 1 | 2 }[]
const one = (name: string): Row[number] => ({ name, lots: 1 })
const two = (name: string): Row[number] => ({ name, lots: 2 })
const CROSSING: Row[number] = { lots: 2 }
const ROWS: readonly Row[] = [
  [two('theatre'), one('shop_deli'), one('shop_pizza')],
  [one('brownstone_a'), one('brownstone_b'), one('brownstone_a'), one('brownstone_b')],
  [two('loft'), one('shop_records'), one('shop_coffee')],
  [one('shop_deli'), CROSSING, one('shop_pizza')],
  [two('works'), one('brownstone_b'), one('brownstone_a')],
  [two('mural_house'), one('shop_coffee'), one('shop_records')],
  [one('brownstone_a'), one('brownstone_b'), two('loft')],
  [one('shop_coffee'), CROSSING, one('shop_records')],
]
/** Chunks of a block that have a street across them, the first ones that are open to the river, and how far the left side is behind the right one. */
const CROSSED = 4
const OPEN_FROM = 5
const SHIFT = 4
const OFFICES = ['office_a', 'office_b', 'office_c'] as const
const TREES = ['ginkgo_green', 'ginkgo_a', 'ginkgo_b', 'ginkgo_c'] as const
/** The models come from the autumn at school. Here it is early summer. */
const LEAVES = [new T.Color(0.5, 1.12, 0.9), new T.Color(0.62, 1.16, 0.8), new T.Color(0.42, 1, 0.95)]

/** Paint jobs for repeated houses. Multiplied over the model's own colours. */
const TINTS = [new T.Color(1, 1, 1), new T.Color(1.12, 0.94, 0.86), new T.Color(0.88, 0.96, 1.06), new T.Color(1.08, 1.04, 0.84), new T.Color(0.92, 0.82, 0.84)]
const PAINTED: ReadonlySet<string> = new Set([...ROWS.flat().flatMap(({ name }) => name ?? []), ...OFFICES, ...TREES])
const CAR_PAINTS = [new T.Color(1, 1, 1), new T.Color(0.12, 0.13, 0.16), new T.Color(0.62, 0.08, 0.07), new T.Color(0.1, 0.24, 0.5), new T.Color(0.36, 0.38, 0.42), new T.Color(0.1, 0.36, 0.3)]

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  theatre: 5, loft: 9, works: 5, mural_house: 5, brownstone_a: 18, brownstone_b: 18, shop_deli: 10, shop_pizza: 10, shop_records: 10, shop_coffee: 10,
  office_a: 26, office_b: 26, office_c: 26, big_bridge: 3, spire: 3,
  bk_lamp: 32, signal: 8, subway_entrance: 8, hydrant: 16, mailbox: 16, news_boxes: 16, hotdog_cart: 8, trash_bags: 24, traffic_drum: 24,
  bench: 40, bin: 24, planter: 40, bike: 24, hedge: 40, railing: 60, ginkgo_green: 48, ginkgo_a: 56, ginkgo_b: 48, ginkgo_c: 48,
}
/** What belongs to the entrances of the subway, which are laid out with the gaps in the track. */
const STATION: Readonly<Record<string, number>> = { subway_rail: 420, subway_globe: 100, station_sign: 26, station_plate: 60, ticket_machine: 30 }
const PANEL = 2
/** Metres from the middle of the track to the railing of an entrance. */
const RAILING = 4.38

/** Lanes of the street: metres across, and metres per second along the course. */
const LANES = [{ across: -7.7, pace: 7.5 }, { across: -10.2, pace: 11 }, { across: -12.8, pace: -10.5 }, { across: -15.4, pace: -7 }] as const
const VEHICLES = { taxi: 40, car: 48, bus: 14 } as const
const CAR_SPACING = 17
const TRAFFIC = 0.72
/** Metres that a bus needs before a tunnel. */
const CAR_MARGIN = 8

const wrap = (value: number, size: number): number => ((value % size) + size) % size

/** Sidewalks, the street with its lines, and crossings. */
function streetMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'street', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uCourt;
      uniform sampler2D uCourtSurface;
      uniform sampler2D uGrunge;
      float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }
      float ink(float d) { return 1.0 - smoothstep(-0.75, 0.75, d / max(fwidth(d), 1e-4)); }`,
    surface: /* glsl */`
      float o = vDeck.x, along = vDeck.y, a = -o;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.06, along * 0.045)).rgb;
      vec3 fine = texture2D(uGrunge, vec2(o * 0.37 + 0.2, along * 0.31)).rgb;
      vec3 packed = texture2D(uCourtSurface, vDeck / 3.0).rgb;
      vec3 grain = texture2D(uCourt, vDeck / 3.0).rgb;
      float chunk = floor(along / ${CHUNK.toFixed(1)}), local = along - chunk * ${CHUNK.toFixed(1)};
      bool crossed = mod(chunk, ${CROSSED.toFixed(1)}) > ${(CROSSED - 1.5).toFixed(1)};
      // Metres into the street that crosses here, below zero beside it.
      float within = crossed ? min(local - ${LOT.toFixed(1)}, ${(3 * LOT).toFixed(1)} - local) : -1.0;
      bool road = a > ${(-MEDIAN).toFixed(1)} && a < ${(-FAR_KERB).toFixed(1)};
      bool lane = within > 1.0 && (o > 9.4 || a > ${(-FAR_KERB).toFixed(1)});
      vec3 color; float rough;
      if (road || lane) {
        // Asphalt with patches from forty years of repairs.
        vec2 patchAt = floor(vDeck / vec2(2.7, 5.3));
        color = vec3(0.088, 0.084, 0.10) * mix(0.9, 1.12, grime.r) * mix(0.86, 1.0, step(0.16, rnd(patchAt)));
        rough = 0.62 + 0.2 * fine.r;
        vec3 white = vec3(0.74, 0.71, 0.66), yellow = vec3(0.86, 0.50, 0.06);
        float worn = 1.0 - 0.8 * smoothstep(0.52, 0.86, grime.g * 0.6 + fine.g * 0.5);
        if (road) {
          float dash = abs(fract(along / 6.0) - 0.5) * 6.0 - 1.5;
          float open = step(within, -2.6);
          color = mix(color, yellow, ink(abs(abs(a - 11.5) - 0.13) - 0.055) * worn * open);
          color = mix(color, white, ink(max(abs(abs(a - 11.5) - 2.55) - 0.055, dash)) * worn * open);
          color = mix(color, white, ink(abs(abs(a - 11.5) - 5.12) - 0.05) * worn * open);
          // Bars of the crosswalks on both sides of the street that crosses.
          float walk = abs(within + 1.1) - 1.2;
          color = mix(color, white, ink(max(walk, abs(fract(a / 1.1) - 0.5) * 1.1 - 0.3)) * worn * float(crossed));
          float cover = length(vec2(a - 10.2, mod(along, 19.0) - 8.0));
          color = mix(color, vec3(0.05, 0.05, 0.058) * (0.8 + 0.5 * step(0.5, fract(cover * 9.0))), ink(cover - 0.36));
        } else {
          color = mix(color, white, ink(max(abs(o - 11.0) - 1.1, abs(fract(along / 1.1) - 0.5) * 1.1 - 0.3)) * worn * step(0.0, o));
        }
      } else if (abs(o) < 4.75 || (a > ${(-MEDIAN - 0.28).toFixed(2)} && a < ${(-MEDIAN + 0.01).toFixed(2)}) || (a > ${(-FAR_KERB - 0.01).toFixed(2)} && a < ${(-FAR_KERB + 0.28).toFixed(2)})) {
        // Kerbs of granite.
        float joint = abs(fract(along / 1.8) - 0.5) * 1.8;
        color = vec3(0.47, 0.43, 0.41) * mix(0.8, 1.12, fine.b) * (1.0 - 0.55 * smoothstep(0.885, 0.895, joint));
        rough = 0.55;
      } else {
        // Flags of concrete, with one here and there that was replaced.
        vec2 flag = vDeck / 1.5, cell = floor(flag);
        vec2 joint = abs(fract(flag) - 0.5) * 1.5;
        float gap = smoothstep(0.732, 0.742, max(joint.x, joint.y)) * (1.0 - clamp(fwidth(along) * 6.0, 0.0, 1.0));
        float tone = rnd(cell);
        color = mix(vec3(0.44, 0.385, 0.36), vec3(0.54, 0.475, 0.43), tone) * mix(0.8, 1.1, grime.r);
        color = mix(color, vec3(0.30, 0.31, 0.37), step(0.88, tone) * 0.6);
        color *= 1.0 - 0.55 * gap;
        vec2 gum = (fract(vDeck / 0.83) - 0.5 - (vec2(rnd(floor(vDeck / 0.83)), rnd(floor(vDeck / 0.83) + 7.0)) - 0.5) * 0.7) * 0.83;
        color *= 1.0 - 0.3 * ink(length(gum) - 0.028) * step(0.6, rnd(floor(vDeck / 0.83) + 3.0));
        rough = 0.7;
      }
      // The grain comes from a painted court, and more of it would show the chips in that paint.
      color *= mix(1.0, grain.g, 0.2);
      slope = slopeOf(packed.rg) * 0.16;
      slopeUv = vDeck;
      // After dark everything is a little damp and picks up the lights, with a few puddles. They are large and soft, because fine patches would look like frost.
      float puddle = smoothstep(0.55, 0.85, texture2D(uGrunge, vec2(o * 0.05 + 0.4, along * 0.028)).r);
      float damp = uDusk * (0.35 + 0.45 * puddle);
      diffuseColor.rgb = color * (1.0 - 0.45 * damp);
      surfaceRoughness = mix(rough, 0.1, damp);
      slope *= 1.0 - 0.8 * uDusk * puddle;
      occlusion = 0.76 + 0.24 * smoothstep(4.1, 4.7, abs(o));`,
    lighting: groundLighting,
    mirror: '0.03 + 0.8 * damp',
  })
}

/** The hall of the subway below the track: tiles on the walls with a band in the colours of the lines, and a floor that shines under its lamps. */
function hallMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'subway', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uGrunge;
      float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }`,
    surface: /* glsl */`
      float along = vDeck.y, up = vWorld.y - ${SEA_LEVEL.toFixed(2)};
      vec3 grime = texture2D(uGrunge, vec2(vDeck.x * 0.09 + up * 0.11, along * 0.06)).rgb;
      // Lamps hang over the middle of the hall, one every seven metres.
      float beat = abs(fract(along / 7.0) - 0.5) * 7.0;
      vec3 lamp = vec3(1.0, 0.80, 0.52);
      if (abs(vDeck.x) > ${(EDGE - 0.02).toFixed(2)}) {
        vec2 brick = vec2(along / 0.3, up / 0.15);
        brick.x += 0.5 * mod(floor(brick.y), 2.0);
        vec2 joint = abs(fract(brick) - 0.5);
        float far = clamp(fwidth(along) * 9.0, 0.0, 1.0);
        float gap = max(smoothstep(0.465, 0.485, joint.x), smoothstep(0.43, 0.47, joint.y)) * (1.0 - far);
        diffuseColor.rgb = vec3(0.80, 0.76, 0.66) * mix(0.9, 1.04, rnd(floor(brick))) * mix(0.72, 1.05, grime.r) * (1.0 - 0.45 * gap);
        float band = 1.0 - smoothstep(0.24, 0.25, abs(up - 2.35));
        vec2 chip = floor(vec2(along, up) / 0.085);
        vec3 mosaic = mix(vec3(0.03, 0.19, 0.30), vec3(0.62, 0.36, 0.05), step(0.18, abs(up - 2.35)));
        mosaic = mix(mosaic, vec3(0.42, 0.05, 0.07), step(0.82, rnd(chip)));
        diffuseColor.rgb = mix(diffuseColor.rgb, mosaic * mix(0.8, 1.2, rnd(chip + 9.0)), band);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.16, 0.11), 1.0 - smoothstep(0.30, 0.31, up));
        surfaceRoughness = 0.2 + 0.25 * grime.g;
        glow = diffuseColor.rgb * lamp * exp(-beat * beat * 0.16) * (0.26 + 0.3 * uDusk) * smoothstep(0.0, 1.6, up);
      } else {
        vec2 tile = vDeck / 0.6, cell = floor(tile);
        vec2 joint = abs(fract(tile) - 0.5);
        float gap = smoothstep(0.48, 0.49, max(joint.x, joint.y)) * (1.0 - clamp(fwidth(along) * 6.0, 0.0, 1.0));
        diffuseColor.rgb = mix(vec3(0.34, 0.29, 0.27), vec3(0.17, 0.14, 0.17), mod(cell.x + cell.y, 2.0)) * mix(0.75, 1.1, grime.r) * (1.0 - 0.4 * gap);
        // The yellow strips that everybody keeps behind.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.50, 0.05), 1.0 - smoothstep(0.15, 0.16, abs(abs(vDeck.x) - 3.2)));
        surfaceRoughness = 0.16 + 0.3 * grime.g;
        glow = diffuseColor.rgb * lamp * exp(-(beat * beat + vDeck.x * vDeck.x * 0.5) * 0.16) * (0.4 + 0.4 * uDusk);
      }
      occlusion = 0.55 + 0.45 * smoothstep(0.0, 3.0, up);`,
  })
}

/** Everything that drives by on the left. A place in the column always holds the same car, so none pops in or out. */
class Traffic {
  private readonly stamps: Record<keyof typeof VEHICLES, Stamp>

  constructor(kit: Kit, root: T.Group) {
    this.stamps = Object.fromEntries(Object.entries(VEHICLES).map(([name, limit]) => [name, new Stamp(kit.asset(name), limit, root, { tinted: true })])) as typeof this.stamps
  }

  drive(from: number, to: number, time: number, nearEnd: number): void {
    const matrix = new T.Matrix4(), turn = new T.Quaternion(), up = new T.Vector3(0, 1, 0), size = new T.Vector3(1, 1, 1), at = new T.Vector3()
    for (const stamp of Object.values(this.stamps)) stamp.clear()
    for (const [file, { across, pace }] of LANES.entries()) {
      const drift = pace * time
      for (let place = Math.ceil((from - drift) / CAR_SPACING); place * CAR_SPACING + drift < to; place++) {
        const random = seeded(Math.imul(place * 4 + file + 31000, 2654435761))
        if (random() > TRAFFIC) continue
        const s = place * CAR_SPACING + drift + random() * 4, roll = random()
        if (s > to) continue
        // Buses keep to the outer lanes.
        const name = roll < 0.42 ? 'taxi' : roll > 0.86 && (file === 0 || file === 3) ? 'bus' : 'car'
        turn.setFromAxisAngle(up, heading(s) + (pace > 0 ? Math.PI : 0))
        this.stamps[name].add(matrix.compose(at.set(center(s) + across, FLOOR, -s), turn, size), s > nearEnd, name === 'car' ? CAR_PAINTS[Math.floor(random() * CAR_PAINTS.length)] : undefined)
      }
    }
    for (const stamp of Object.values(this.stamps)) stamp.commit()
  }
}

type Bay = { meshes: T.Mesh[]; chunk: number }

/** An avenue in Brooklyn. Shops and row houses stand to the right, cars drive to the left, and now and then the houses there make way for the river with its bridge. The track runs above a subway station, so every gap is an entrance to it. */
export class Brooklyn implements Scenery {
  readonly root = new T.Group()
  private readonly stamps = new Map<string, Stamp>()
  private readonly station = new Map<string, Stamp>()
  private readonly street: T.Material
  private readonly hall: T.Material
  private readonly bays: Bay[] = []
  private readonly crowd: Crowd
  private readonly traffic: Traffic
  private readonly skyline = skyline()
  private stretch: Stretch = { from: 0, to: 0 }
  private start = Number.NaN
  private entrances = ''

  private constructor(kit: Kit, ground: Record<string, T.IUniform>) {
    this.street = streetMaterial(ground)
    this.hall = hallMaterial(ground)
    this.crowd = new Crowd(kit, FLOOR, VISITORS)
    this.root.add(this.crowd.root, this.skyline)
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root, { tinted: PAINTED.has(name) }))
    for (const [name, limit] of Object.entries(STATION)) this.station.set(name, new Stamp(kit.asset(name), limit, this.root))
    this.traffic = new Traffic(kit, this.root)
  }

  static async load(kit: Kit, ground: Record<string, T.IUniform>): Promise<Brooklyn> {
    await kit.add(['brooklyn', 'skyline', 'props', 'autumn', 'people'], ['brooklyn_signs', 'leaf', 'autumn_leaf'])
    return new Brooklyn(kit, ground)
  }

  update({ s, time, stretch, gaps }: Frame): void {
    const start = Math.floor((s - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) this.move(stretch)
    if (start !== this.start) this.lay(start, s + AHEAD)
    this.dig(gaps())
    this.skyline.rotation.y = heading(s)
    const from = Math.max(s - BEHIND, stretch.from + MARGIN), to = Math.min(s + AHEAD, stretch.to - MARGIN)
    this.crowd.stroll(from, to, time, this.nearEnd)
    this.traffic.drive(Math.max(s - BEHIND * 2, stretch.from + CAR_MARGIN), Math.min(s + AHEAD, stretch.to - CAR_MARGIN), time, this.nearEnd)
  }

  private move(stretch: Stretch): void {
    this.stretch = stretch
    this.start = Number.NaN
    for (const bay of this.bays.splice(0)) this.clear(bay)
  }

  private clear({ meshes }: Bay): void {
    for (const mesh of meshes) {
      this.root.remove(mesh)
      mesh.geometry.dispose()
    }
  }

  private get nearEnd(): number {
    return this.start + NEAR
  }

  private lay(start: number, end: number): void {
    this.start = start
    const { from, to } = this.stretch
    const chunk = Math.floor(Math.max(start, from) / CHUNK), last = Math.floor(Math.min(end, to) / CHUNK)
    for (const stamp of this.stamps.values()) stamp.clear()
    this.crowd.clear(Math.max(start, from + MARGIN), to - MARGIN)
    for (const bay of [...this.bays]) {
      if (bay.chunk >= chunk && bay.chunk <= last) continue
      this.clear(bay)
      this.bays.splice(this.bays.indexOf(bay), 1)
    }
    for (let k = chunk; k <= last; k++) {
      if (!this.bays.some(bay => bay.chunk === k)) this.pave(k)
      this.furnish(k)
    }
    this.landmarks(start, end)
    for (const stamp of this.stamps.values()) stamp.commit()
    this.crowd.commit()
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    if (end <= start) return
    const flat = (x1: number, x2: number): { x1: number; y1: number; x2: number; y2: number } => ({ x1, y1: FLOOR, x2, y2: FLOOR })
    const street = [flat(EDGE, REACH), flat(this.opens(k) ? QUAY : -REACH, -EDGE)]
    const hall = [
      { x1: -EDGE, y1: FLOOR, x2: -EDGE, y2: SEA_LEVEL }, { x1: -EDGE, y1: SEA_LEVEL, x2: EDGE, y2: SEA_LEVEL }, { x1: EDGE, y1: SEA_LEVEL, x2: EDGE, y2: FLOOR },
    ]
    const meshes = ([[street, this.street], [hall, this.hall]] as const).map(([strips, material]) => {
      const mesh = new T.Mesh(sweep(start * METER, end * METER, () => 0, strips, [0, 0, 0, 0], 3), material)
      mesh.position.z = -start
      mesh.receiveShadow = true
      this.root.add(mesh)
      return mesh
    })
    this.bays.push({ meshes, chunk: k })
  }

  /** Whether the left side is open to the river there. */
  private opens(k: number): boolean {
    return wrap(k, BLOCK) >= OPEN_FROM
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, tint?: T.Color): void {
    if (s < this.start || s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
    this.place(this.stamps.get(name)!, s, across, FLOOR, yaw, new T.Vector3(size, size, size), tint)
  }

  private place(stamp: Stamp, s: number, across: number, height: number, yaw: number, size: T.Vector3, tint?: T.Color): void {
    const turn = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw)
    stamp.add(new T.Matrix4().compose(new T.Vector3(center(s) + across, height, -s), turn, size), s > this.nearEnd, tint)
  }

  private landmarks(start: number, end: number): void {
    const length = BLOCK * CHUNK
    for (let n = Math.floor(start / length) - 1; n * length < end + length; n++) {
      const bridge = (n + 1) * length + 6, spire = n * length + length / 2
      if (bridge > start - 40 && bridge < Math.min(end + 60, this.stretch.to - MARGIN)) this.place(this.stamps.get('big_bridge')!, bridge, LEFT_FRONTS - 16, SEA_LEVEL, 0, new T.Vector3(1, 1, 1))
      if (spire > start && spire < Math.min(end + 60, this.stretch.to - MARGIN)) this.put('spire', spire, 78)
    }
  }

  private furnish(k: number): void {
    const start = k * CHUNK, random = seeded(Math.imul(k + 8800, 2654435761)), opens = this.opens(k)
    const kind = wrap(k, BLOCK), crossed = kind % CROSSED === CROSSED - 1
    this.houses(ROWS[kind], start, FRONTS, TOWARD_TRACK, random)
    if (!opens) this.houses(ROWS[(kind + SHIFT) % BLOCK], start, LEFT_FRONTS, LEFT, random)
    for (let i = 0; i < 2; i++) {
      const s = start + 7 + i * 14
      if (!crossed) this.put(OFFICES[Math.floor(random() * 3)], s, BACKS + random() * 3, TOWARD_TRACK, 0.86 + random() * 0.14, TINTS[Math.floor(random() * TINTS.length)])
      if (!crossed && !opens) this.put(OFFICES[Math.floor(random() * 3)], s, LEFT_FRONTS - 13 - random() * 3, LEFT, 0.7 + random() * 0.24, TINTS[Math.floor(random() * TINTS.length)])
    }
    // Whoever looks down a street that crosses sees that it goes on.
    if (crossed) {
      this.put('office_c', start + CHUNK / 2, 58, TOWARD_TRACK)
      if (!opens) this.put('office_a', start + CHUNK / 2, -62, LEFT)
      for (const s of [start + LOT - 0.8, start + CHUNK - LOT + 0.8]) this.put('signal', s, -5.55)
    }
    for (let s = start + LAMP.offset; s < start + CHUNK; s += LAMP.spacing) {
      this.put('bk_lamp', s, LAMP.across, TOWARD_TRACK)
      this.put('bk_lamp', s + LAMP.spacing / 2, FAR_KERB - 0.7, LEFT)
    }
    this.plant(start, opens, crossed, random)
    this.sidewalk(kind, start, random)
    if (opens) this.quay(start, random)
  }

  private houses(row: Row, start: number, across: number, yaw: number, random: () => number): void {
    // Along the left side the row runs the other way, so that every front keeps its lots.
    let s = start
    for (const { name, lots } of row) {
      if (name) this.put(name, s + lots * LOT / 2, across, yaw, 1, TINTS[Math.floor(random() * TINTS.length)])
      s += lots * LOT
    }
  }

  /** Trees along both kerbs. Their crowns keep clear of the track, so that nothing hides what comes. */
  private plant(start: number, opens: boolean, crossed: boolean, random: () => number): void {
    const tree = (s: number, across: number, size: number, kind: string = TREES[Math.floor(random() * TREES.length)]): void => this.put(kind, s, across, random() * 6.28, size, LEAVES[Math.floor(random() * LEAVES.length)])
    for (let i = 0; i < 2; i++) {
      tree(start + i * 14 + 0.4 + random() * 1.4, 6.0 + random() * 0.3, 0.66 + random() * 0.14)
      tree(start + i * 14 + 5 + random() * 2, FAR_KERB - 1.6, 0.8 + random() * 0.24)
    }
    for (let i = 0; i < 3; i++) {
      const s = start + 2.4 + i * 9.4 + random() * 1.6
      if (crossed && s > start + LOT - 1 && s < start + CHUNK - LOT + 1) continue
      tree(s, -5.5, 0.58 + random() * 0.14)
      this.put(random() < 0.5 ? 'planter' : 'hedge', s + 3.4, -5.45, LEFT, random() < 0.5 ? 0.9 : 1)
    }
    if (opens) for (let i = 0; i < 2; i++) tree(start + 9 + i * 14 + random() * 2, QUAY + 1.6, 0.7 + random() * 0.2, 'ginkgo_a')
  }

  private sidewalk(kind: number, start: number, random: () => number): void {
    const near = (s: number): boolean => s > this.nearEnd
    // Between the strollers and the houses there is room only where no stoop leads down.
    const free = kind === 2 || kind === 5
    if (free) {
      this.put('subway_entrance', start + 9.5, 9.7, TOWARD_TRACK)
      this.put('hotdog_cart', start + 3.4, 9.6, TOWARD_TRACK)
      this.crowd.stand(Math.floor(random() * 7), start + 3.9, 8.75, LEFT, random, near(start))
      this.put('bench', start + 16, 10.1, LEFT)
      this.crowd.sit(start + 16.4, 10.12, TOWARD_TRACK, random, near(start + 16))
    }
    if (kind === 4) for (let i = 0; i < 5; i++) this.put('traffic_drum', start + 1.6 + i * 2.7, 8.4)
    const things = ['hydrant', 'mailbox', 'news_boxes', 'trash_bags', 'bike', 'planter', 'bin'] as const
    for (let i = 0; i < 4; i++) {
      const thing = things[Math.floor(random() * things.length)]
      this.put(thing, start + 3 + i * 7 + random() * 1.4, 5.55, thing === 'bike' ? LEFT + 0.2 : TOWARD_TRACK)
    }
    for (const at of [start + 1.8 + random() * 2, start + 10.4 + random() * 1.4, start + 17.8 + random() * 2, start + 24 + random() * 1.4]) {
      if (random() > 0.62) continue
      const who = Math.floor(random() * 7)
      for (let i = 0; i < (random() < 0.45 ? 2 : 1); i++) this.crowd.stand(who + i, at + i * 0.85, 5.35 + random() * 0.4, TOWARD_TRACK + (random() - 0.5) * 0.7, random, near(at))
    }
    // The queue under the marquee.
    if (kind === 0) for (let i = 0; i < 5; i++) this.crowd.stand(i, start + 3.5 + i * 1.3, 9.6 + random() * 0.4, LEFT + (random() - 0.5) * 0.8, random, near(start))
    else if (random() < 0.6) this.crowd.chat(start + 12 + random() * 3, 8.7, random, near(start + 12))
  }

  /** The bank of the river: a railing, benches, and people who look at the bridge. */
  private quay(start: number, random: () => number): void {
    for (let i = 0; i < CHUNK / 4; i++) this.put('railing', start + i * 4, QUAY + 0.3, LEFT)
    for (let i = 0; i < 2; i++) {
      const s = start + 5 + i * 13
      this.put('bench', s, QUAY + 2.1, TOWARD_TRACK)
      if (random() < 0.7) this.crowd.sit(s + 0.4, QUAY + 2.1, LEFT, random, s > this.nearEnd)
      this.crowd.stand(Math.floor(random() * 7), s + 4, QUAY + 1.1, TOWARD_TRACK, random, s > this.nearEnd)
    }
  }

  /** Railings, globes and signs around every gap in the track, and what stands down there. */
  private dig(gaps: readonly Gap[]): void {
    const { from, to } = this.stretch, key = `${from} ${this.start} ${gaps.map(gap => gap.from.toFixed(1)).join()}`
    if (key === this.entrances) return
    this.entrances = key
    for (const stamp of this.station.values()) stamp.clear()
    const size = new T.Vector3(1, 1, 1)
    const add = (name: string, s: number, across: number, height: number, yaw: number): void => this.place(this.station.get(name)!, s, across, height, yaw, size)
    for (const gap of gaps) {
      if (gap.from < Math.max(this.start, from) + MARGIN || gap.to > to - MARGIN) continue
      const length = gap.to - gap.from, panels = Math.max(1, Math.round(length / PANEL))
      for (const side of [-1, 1] as const) {
        const yaw = side > 0 ? TOWARD_TRACK : LEFT
        add('station_plate', gap.from + length / 2, side * (EDGE - 0.03), SEA_LEVEL + 1.55, yaw)
        // The wall that she rides stands where the railing would be.
        if (gap.wall === side) continue
        size.x = length / panels / PANEL
        for (let i = 0; i < panels; i++) add('subway_rail', gap.from + (i + 0.5) * length / panels, side * RAILING, FLOOR, yaw)
        size.x = 1
        for (const s of [gap.from - 0.1, gap.to + 0.1]) add('subway_globe', s, side * RAILING, FLOOR, yaw)
      }
      add('station_sign', gap.to - 0.1, 0, gap.height - 0.68, 0)
      if (length > 5) add('ticket_machine', gap.from + 2, -EDGE + 0.55, SEA_LEVEL, LEFT)
    }
    for (const stamp of this.station.values()) stamp.commit()
  }
}
