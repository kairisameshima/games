import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { groundLighting, LAMP, weather } from './atmosphere.ts'
import { Crowd, VISITORS } from './crowd.ts'
import { handheld } from './device.ts'
import { Edges } from './edges.ts'
import { finishGeometry, part, Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { METER, seeded } from './course.ts'
import { BOARDWALK_CHUNK as CHUNK, jettyAt, type Stretch } from './route.ts'
import { FLOOR, type Frame } from './scenery.ts'
import { SkyRide } from './skyride.ts'
import { sweep } from './sweep.ts'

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
const NEAR_EDGE = 4.16
const PLANK_EDGE = 11.7
const SHOP_LINE = 12.3
const LEFT = Math.PI / 2
const TOWARD_TRACK = -Math.PI / 2

/** Paint jobs for repeated shops and houses. Multiplied over the model's own colours. */
const TINTS = [new T.Color(1, 1, 1), new T.Color(1.22, 0.92, 0.74), new T.Color(0.74, 1.04, 1.16), new T.Color(1.12, 1.06, 0.72), new T.Color(1.12, 0.82, 0.98)]

const SHADES = [new T.Color(1, 1, 1), new T.Color(1.05, 0.97, 0.9), new T.Color(0.92, 1, 1.05), new T.Color(1.04, 1.02, 0.88)]

type Lot = { name: string; width: number; plain?: boolean }
// Front row, repeated with a shuffle per block so neighbours differ from one stretch to the next. Those with a big figure on the roof keep their colours.
const FRONTS: readonly Lot[] = [
  { name: 'shop_surf', width: 8.9 }, { name: 'shop_cream', width: 7.0 }, { name: 'shop_taco', width: 7.0 }, { name: 'shop_arcade', width: 10.1 },
  { name: 'shop_donut', width: 7.4, plain: true }, { name: 'shop_skates', width: 8.0, plain: true }, { name: 'shop_crab', width: 7.8, plain: true }, { name: 'shop_candy', width: 7.3, plain: true },
]
/** The houses behind the shops, one every 14 m. */
const BACKS = ['hotel_ocean', 'pelican_house', 'motel_surf', 'palace', 'flats_beach', 'hotel_ocean', 'motel_surf', 'flats_beach', 'pelican_house', 'palace', 'flats_beach'] as const
const HOUSE = 14
const BACK_LINE = 22

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  shop_surf: 26, shop_cream: 26, shop_taco: 26, shop_arcade: 26, shop_donut: 26, shop_skates: 26, shop_crab: 26, shop_candy: 26, kiosk: 26, ride_booth: 12,
  hotel_ocean: 8, pelican_house: 8, motel_surf: 8, palace: 8, flats_beach: 9,
  palm_fan_a: 52, palm_fan_b: 52, palm_fan_c: 52, palm_date: 52, planter: 40, hedge: 40, lamp_post: 28, bench: 40, bin: 28, bollard: 100, bike: 28, boardrack: 40,
  parasol: 52, cooler: 16, cart: 16, railing: 48, string_pole: 28, tower: 8,
  pier_flag: 28, tide_board: 12, photo_wall: 12, telescope: 20,
}

function timber(width: number, height: number, depth: number, x: number, y: number, z: number, tint: number): T.BufferGeometry {
  return finishGeometry(new T.BoxGeometry(width, height, depth).translate(x, y, z), 'timber', tint)
}

/** Piles, cross-heads and edge beam under one bay of decking, `width` metres across. */
function bay(width: number, length: number, side: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = [timber(0.12, 0.34, length, 0, -0.17, -length / 2, 0x8a6248), timber(0.2, 0.05, length, 0.02 * side, 0.02, -length / 2, 0xb98a5e)]
  for (const x of [0.22, width - 0.3]) {
    const pile = new T.CylinderGeometry(0.15, 0.17, 4.6, 10).translate(side * x, -2.5, -length / 2)
    parts.push(finishGeometry(pile, 'bark', 0x6d5240))
    parts.push(finishGeometry(new T.CylinderGeometry(0.172, 0.176, 0.5, 10).translate(side * x, -2.85, -length / 2), 'paint', 0x2a2f2c))
  }
  parts.push(timber(width, 0.26, 0.2, side * width / 2, -0.36, -length / 2, 0x7a5742))
  return mergeGeometries(parts)
}

/** One swag of bulbs from a lamp post to the pole across the promenade. */
function festoon(span: number, run: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = []
  const at = (t: number): T.Vector3 => new T.Vector3(span * t, -1.05 * 4 * t * (1 - t) + 0.35 * t, -run * t)
  const cable = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 24, 0.012, 4)
  parts.push(finishGeometry(cable, 'rubber', 0x1c1a26))
  const colors = [0xffd9a0, 0xffd9a0, 0xff9a7a, 0xffd9a0, 0x9af0ea]
  for (let i = 1; i < 14; i++) {
    const p = at(i / 14)
    parts.push(finishGeometry(new T.CylinderGeometry(0.02, 0.026, 0.06, 6, 1, true).translate(p.x, p.y - 0.035, p.z), 'rubber', 0x1c1a26))
    parts.push(finishGeometry(new T.OctahedronGeometry(0.052, 1).translate(p.x, p.y - 0.11, p.z), 'lamp', colors[i % colors.length]))
  }
  return mergeGeometries(parts)
}

function groundMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'promenade', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uPlanks;
      uniform sampler2D uPlanksSurface;
      uniform sampler2D uCourt;
      uniform sampler2D uCourtSurface;
      uniform sampler2D uGrunge;
      float rnd(float n) { return fract(sin(n * 91.345) * 47453.5453); }`,
    surface: /* glsl */`
      float o = vDeck.x, along = vDeck.y;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.07, along * 0.05)).rgb;
      vec3 fine = texture2D(uGrunge, vec2(o * 0.31 + 0.2, along * 0.27)).rgb;
      if (o < ${PLANK_EDGE.toFixed(2)}) {
        vec2 plankUv = vec2(o, along) / 2.1;
        // Shift every run of boards so the repeat never lines up.
        float run = floor(along / 2.1);
        plankUv.x += rnd(run) * 0.8;
        vec3 wood = texture2D(uPlanks, plankUv).rgb;
        vec3 packed = texture2D(uPlanksSurface, plankUv).rgb;
        float board = floor(along / 0.14);
        vec3 tone = mix(vec3(0.60, 0.40, 0.255), vec3(0.74, 0.545, 0.385), rnd(board));
        tone = mix(tone, vec3(0.56, 0.48, 0.41), 0.6 * smoothstep(0.45, 0.8, grime.r));
        diffuseColor.rgb = wood * tone * mix(0.78, 1.12, fine.g);
        slope = slopeOf(packed.rg) * 1.15;
        surfaceRoughness = clamp(packed.b * 0.82 + 0.1 * (grime.g - 0.5), 0.2, 1.0);
      } else {
        // Broom-finished concrete slabs behind the decking.
        vec2 slab = vec2((o - ${PLANK_EDGE.toFixed(2)}) / 2.4, along / 2.4);
        vec2 joint = abs(fract(slab) - 0.5) * 2.4 - 1.186;
        float gap = smoothstep(0.0, 0.012, max(joint.x, joint.y));
        vec3 packed = texture2D(uCourtSurface, vDeck / 3.0).rgb;
        diffuseColor.rgb = vec3(0.56, 0.47, 0.405) * texture2D(uCourt, vDeck / 3.0).rgb * mix(0.8, 1.08, rnd(floor(slab.x) * 7.0 + floor(slab.y)) * 0.4 + grime.r * 0.6);
        diffuseColor.rgb *= 1.0 - 0.6 * gap;
        slope = slopeOf(packed.rg) * 1.3;
        surfaceRoughness = clamp(packed.b + 0.1, 0.35, 1.0);
      }
      slopeUv = vDeck;
      // Night damp: hosed-down boards pick up the lights. The wet patches are large and soft, because fine ones would look like frost.
      float damp = uDusk * (0.35 + 0.45 * smoothstep(0.5, 0.85, grime.r));
      surfaceRoughness = mix(surfaceRoughness, 0.14, damp);
      slope *= 1.0 - 0.5 * damp;
      diffuseColor.rgb *= 1.0 - 0.4 * damp;
      occlusion = smoothstep(4.0, 4.5, abs(o)) * 0.25 + 0.75;`,
    lighting: groundLighting,
    mirror: '0.12 + 0.7 * damp',
  })
}

type Bay = { mesh: T.Mesh; chunk: number }

export class Boardwalk {
  readonly root = new T.Group()
  private readonly stamps = new Map<string, Stamp>()
  private readonly ground: T.Material
  private readonly bays: Bay[] = []
  private readonly crowd: Crowd
  private readonly ride: SkyRide
  private readonly edges: Edges
  /** Where the part that is laid out begins, and what it has to stay within. */
  private start = Number.NaN
  private stretch: Stretch = { from: 0, to: 0 }

  constructor(kit: Kit, ground: Record<string, T.IUniform>) {
    this.ground = groundMaterial(ground)
    this.crowd = new Crowd(kit, FLOOR, VISITORS)
    this.root.add(this.crowd.root)
    const painted = new Set<string>([...FRONTS.filter(({ plain }) => !plain).map(({ name }) => name), ...BACKS])
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root, { tinted: painted.has(name) }))
    this.stamps.set('bay', new Stamp({ name: 'bay', parts: [part(bay(8, 3.5, 1), kit.solid)], origin: new T.Vector3(), data: {} }, 112, this.root))
    this.stamps.set('jetty', new Stamp({ name: 'jetty', parts: [part(bay(4.3, 3.5, -1), kit.solid)], origin: new T.Vector3(), data: {} }, 112, this.root))
    this.stamps.set('festoon', new Stamp({ name: 'festoon', parts: [part(festoon(6.15, 7), kit.solid)], origin: new T.Vector3(), data: {} }, 60, this.root, { shadows: false }))
    this.ride = new SkyRide(kit, this.root)
    this.edges = new Edges(kit, this.root, {
      rail: 'rope_rail', across: 4.4, post: 'life_post', sign: 'pier_name', drop: 0.62,
      // On the side of the sea there is only something to stand on where a platform is.
      sides: ({ from, to }) => jettyAt(Math.floor(from / CHUNK)) && jettyAt(Math.floor(to / CHUNK)) ? [-1, 1] : [1],
      others: { no_diving: 26 },
      furnish: ({ from, to }, put) => put('no_diving', (from + to) / 2, 4.62, FLOOR, 0),
    })
  }

  update({ anchor, time, stretch, gaps }: Frame): void {
    const start = Math.floor((anchor - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) this.move(stretch)
    if (start !== this.start) this.lay(start, anchor + AHEAD)
    this.crowd.stroll(Math.max(anchor - BEHIND, stretch.from + MARGIN), Math.min(anchor + AHEAD, stretch.to - MARGIN), time, this.nearEnd)
    this.ride.run(anchor - BEHIND, anchor + AHEAD, stretch, time, this.nearEnd)
    this.edges.update(gaps(), this.start, this.nearEnd, stretch)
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
    for (const stamp of this.stamps.values()) stamp.commit()
    this.crowd.commit()
    this.ride.lay(start, end, this.stretch, this.nearEnd)
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    const strips = [{ x1: NEAR_EDGE, y1: FLOOR, x2: PLANK_EDGE, y2: FLOOR }, { x1: PLANK_EDGE, y1: FLOOR + 0.002, x2: 46, y2: FLOOR + 0.002 }]
    if (jettyAt(k)) strips.push({ x1: -8.5, y1: FLOOR, x2: -4.2, y2: FLOOR })
    const mesh = new T.Mesh(sweep(start * METER, end * METER, () => 0, strips, [0, 0, 0, 0], 3), this.ground)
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

  private furnish(k: number): void {
    const start = k * CHUNK
    const random = seeded(Math.imul(k + 5000, 2654435761))
    const pick = <V>(list: readonly V[]): V => list[Math.floor(random() * list.length)]
    for (let i = 0; i < 8; i++) this.put('bay', start + i * 3.5, NEAR_EDGE)
    for (let i = 0; i < CHUNK / LAMP.spacing; i++) {
      const s = start + LAMP.offset + i * LAMP.spacing
      this.put('lamp_post', s, LAMP.across)
      this.put('pier_flag', s, LAMP.across, TOWARD_TRACK)
      this.put('string_pole', s + LAMP.spacing / 2, 11)
      this.put('festoon', s, LAMP.across, 0, 1, FLOOR + 4.05)
    }
    // Two avenues of palms. Heights vary so the skyline never forms a straight edge.
    const nearPalms: number[] = []
    for (let i = 0; i < 2; i++) {
      nearPalms.push(start + i * 14 + random() * 1.6)
      this.put(pick(['palm_fan_a', 'palm_fan_b', 'palm_fan_b', 'palm_fan_c']), nearPalms[i], 5.75 + random() * 0.4, random() * 6.28, 0.88 + random() * 0.24)
      this.put(pick(['palm_fan_a', 'palm_fan_b', 'palm_fan_c', 'palm_date']), start + i * 14 + 6.4 + random() * 2, 11.1 + random() * 0.5, random() * 6.28, 0.88 + random() * 0.24)
    }
    this.shops(k, random)
    for (const [i, s] of [start + 3.2, start + 17.4].entries()) {
      if (random() < 0.75) {
        this.put('bench', s, 9.9, LEFT)
        if (random() < 0.7) this.crowd.sit(s + (random() < 0.5 ? 0.42 : -0.42), 9.92, TOWARD_TRACK, random, s > this.nearEnd)
      }
      if (random() < 0.5) this.put('bin', s + 1.7, 10)
      if (random() < 0.55) this.put('planter', s - 1.8, 9.95, random() * 6)
      if (random() < 0.4) this.put('bike', s + 3.4, 10.1 + random() * 0.4, LEFT + 0.3 * (random() - 0.5) + (i ? 0.2 : Math.PI))
      if (random() < 0.45) this.put('hedge', s + 6.2, 11.35, LEFT)
    }
    this.attractions(k, start, random)
    for (let i = 0; i < 7; i++) this.put('bollard', start + i * 4 + 1.4, 4.5, 0, 0.72)
    this.gather(start, nearPalms, random)
    if (jettyAt(k)) this.jetty(start, random)
  }

  /** Small groups at the edge of the promenade, watching the track, and one chatting by the shops. */
  private gather(start: number, palms: readonly number[], random: () => number): void {
    for (const at of [start + 3.4 + random() * 2, start + 9.6 + random() * 1.6, start + 17.6 + random() * 2, start + 23.6 + random() * 1.6]) {
      if (random() > 0.5) continue
      const size = random() < 0.4 ? 2 : 1
      const who = Math.floor(random() * 7)
      for (let i = 0; i < size; i++) {
        const s = at + i * 0.85
        if (palms.some(palm => Math.abs(palm - s) < 0.8)) continue
        this.crowd.stand(who + i, s, 5.05 + random() * 0.45, TOWARD_TRACK + (random() - 0.5) * 0.7, random, s > this.nearEnd)
      }
    }
    if (random() < 0.6) this.crowd.chat(start + 11 + random() * 3, 10.05, random, start + 11 > this.nearEnd)
  }

  private shops(k: number, random: () => number): void {
    const start = k * CHUNK
    const order = shuffled(FRONTS, random)
    let cursor = start + 0.6
    let previous = ''
    for (const lot of order) {
      if (cursor + lot.width > start + CHUNK - 0.4 || lot.name === previous) continue
      previous = lot.name
      const s = cursor + lot.width / 2
      const tint = TINTS[Math.floor(random() * TINTS.length)]
      this.put(lot.name, s, SHOP_LINE, TOWARD_TRACK, 1, FLOOR, lot.plain ? undefined : tint)
      if (random() < 0.7) this.put('parasol', s + lot.width * 0.2, SHOP_LINE - 1.5, random() * 6)
      if (lot.name === 'shop_surf' && random() < 0.8) this.put('boardrack', cursor + lot.width - 0.6, SHOP_LINE - 0.9, TOWARD_TRACK + 0.2)
      cursor += lot.width + 0.5 + random() * 1.4
    }
    const spare = start + CHUNK - cursor
    if (spare > 3.4) this.put(k % 2 ? 'ride_booth' : 'kiosk', cursor + spare / 2, SHOP_LINE + 0.6, TOWARD_TRACK)
    else if (spare > 1.8) this.put('cart', cursor + spare / 2, SHOP_LINE + 0.4, TOWARD_TRACK)
    for (let i = 0; i < 2; i++) {
      const house = k * 2 + i, name = BACKS[((house % BACKS.length) + BACKS.length) % BACKS.length]
      this.put(name, start + (i + 0.5) * HOUSE, BACK_LINE + random() * 1.6, TOWARD_TRACK, 1, FLOOR, SHADES[Math.floor(random() * SHADES.length)])
    }
  }

  /** Something to stop for now and then: the report of the waves, or a wall to put one's head through. */
  private attractions(k: number, start: number, random: () => number): void {
    if (k % 3 === 0) this.put('tide_board', start + 13.4, 10.3, -0.55)
    if (k % 3 !== 2) return
    this.put('photo_wall', start + 13.2, 10.4, -0.75)
    this.crowd.stand(Math.floor(random() * 7), start + 11.2, 9.1, Math.PI - 0.7, random, start + 11 > this.nearEnd)
  }

  /** Small platforms on the sea side. They carry the trees whose shadows cross the track. */
  private jetty(start: number, random: () => number): void {
    for (let i = 0; i < 8; i++) this.put('jetty', start + i * 3.5, -4.2)
    for (let i = 0; i < 7; i++) this.put('railing', start + i * 4, -8.35, LEFT)
    this.put(random() < 0.5 ? 'palm_fan_a' : 'palm_fan_b', start + 3 + random() * 2, -6.9, random() * 6.28)
    this.put(random() < 0.6 ? 'palm_date' : 'palm_fan_c', start + 12 + random() * 2, -7.1, random() * 6.28)
    this.put(random() < 0.5 ? 'palm_fan_b' : 'palm_date', start + 22 + random() * 2, -6.8, random() * 6.28)
    this.put('bench', start + 8, -7.3, TOWARD_TRACK)
    this.crowd.sit(start + 8.4, -7.32, LEFT, random, start + 8 > this.nearEnd)
    this.crowd.lean(start + 15.2, -8.05, LEFT, random, start + 15 > this.nearEnd)
    if (random() < 0.6) this.crowd.stand(Math.floor(random() * 7), start + 25.6, -5.4, LEFT + 0.2, random, start + 25 > this.nearEnd)
    this.put('planter', start + 17.6, -7.6)
    if (random() < 0.6) this.put('tower', start + 18.6, -6.2, LEFT)
    else this.put('boardrack', start + 18, -6.6, 0.5)
    this.put('cooler', start + 9.8, -7, LEFT)
    for (const s of [start + 5.6, start + 20.6]) this.put('telescope', s, -7.95, TOWARD_TRACK)
  }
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
