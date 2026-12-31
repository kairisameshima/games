import * as T from 'three'
import { weather } from './atmosphere.ts'
import { CORALS, grow, PATTERN, type Coral } from './corals.ts'
import { seeded } from './course.ts'
import { handheld } from './device.ts'
import { part, sheerLighting, skin, Stamp } from './kit.ts'
import { clearedAt } from './ornaments.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'

const { smoothstep } = T.MathUtils

/** Metres of the course that are built and planted at a time. */
const CHUNK = 20
/** Pieces that are kept behind her, because she may look back from a loop. */
const KEPT = 2
/** Nothing stands this close to the end of the place, or it would show inside a tunnel. */
const MARGIN = 3
/** Metres from the middle of the track to the glass. */
const GLASS = { left: 4.6, right: 11.1 }
const SAND = -4
/** How high the bed is right behind the gallery, where nobody can see the foot of it. */
const LEDGE = -2.2
/** Up to this far ahead every coral is drawn, and beyond it only a share of them, because the water hides the rest. */
const CLEAR = 85
const SHARE = handheld ? { near: 0.6, far: 0.25 } : { near: 1, far: 0.45 }
/** Metres beyond the glass where the bed has a row of points, closer together where the reef climbs. */
const ROWS = { left: [0, 0.8, 1.7, 2.7, 3.7, 4.7, 5.7, 6.7, 7.7, 8.7, 9.7, 10.7, 11.7, 13, 14.6, 16.4, 18.5, 21, 24, 28], right: [0, 0.8, 1.7, 2.7, 3.7, 4.8, 6, 7.6, 10] } as const

function dot(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

/** Soft hills between 0 and 1, about one in every unit. */
function hills(x: number, y: number): number {
  const i = Math.floor(x), j = Math.floor(y), u = smoothstep(x - i, 0, 1), v = smoothstep(y - j, 0, 1)
  const near = dot(i, j) + (dot(i + 1, j) - dot(i, j)) * u, far = dot(i, j + 1) + (dot(i + 1, j + 1) - dot(i, j + 1)) * u
  return near + (far - near) * v
}

/**
 * Height of the sea bed. Behind the glass on both sides a reef climbs up to where she can see it best,
 * and now and then it sinks and opens the view into the blue.
 */
export function bedAt(s: number, across: number): number {
  const left = across < 0, beyond = left ? -across - GLASS.left : across - GLASS.right
  if (beyond < 0) return left ? SAND : LEDGE
  const swell = smoothstep(hills(s / 23, left ? 3 : 57), 0.24, 0.72)
  const lumps = hills(s / 3.4, across / 3.4) * 1.6 + hills(s / 1.5 + 40, across / 1.5) * 0.6 - 1.05
  if (!left) return LEDGE + smoothstep(beyond, 0, 3.2) * (1 - smoothstep(beyond, 6, 10)) * (1.7 + 3 * swell) + lumps * 0.7 * smoothstep(beyond, 0.5, 2.5)
  const climb = smoothstep(beyond, 0.6, 10) * (1 - 0.8 * smoothstep(beyond, 12, 17)), behind = smoothstep(beyond, 18, 26) * (1.5 + 5 * hills(s / 31, 11))
  // Around an ornament the bed is flat sand that rises a little, so that all of it is in sight.
  const cleared = clearedAt(s, across), reef = climb * (2.1 + 3.7 * swell) + lumps * smoothstep(beyond, 1.2, 4.5)
  return SAND + reef + (climb * 1.5 + 0.12 * lumps - reef) * cleared + behind
}

/** How much of the bed is living rock and not sand, from 0 to 1. */
function rockAt(s: number, across: number): number {
  const beyond = across < 0 ? -across - GLASS.left : across - GLASS.right
  return smoothstep(beyond, 0.5, across < 0 ? 2.8 : 1.4) * smoothstep(hills(s / 6.5 + 9, across / 6.5), 0.2, 0.42) * (across < 0 ? 1 - clearedAt(s, across) : 1)
}

/** Colours that grow side by side. Real reefs are patchworks of such families. */
const FAMILIES = [
  [0xff3f8e, 0xff86c4, 0xc93dff], [0xff7a1f, 0xffc21f, 0xff5230], [0x7a4dff, 0x3f7dff, 0xc08cff], [0x1fd69a, 0xb2ea3a, 0x12b8cf], [0xff3a34, 0xffa07c, 0xffe08a],
].map(family => family.map(color => new T.Color(color)))
const WEEDS = [0x9aa62a, 0x6f9a2c, 0xc49a2a].map(color => new T.Color(color))

/** A band of the bed and what grows there: metres beyond the glass, distance between neighbours, and sizes in metres. */
type Garden = { side: -1 | 1; from: number; to: number; spacing: number; small: number; large: number; corals: readonly Coral[] }
const GARDENS: readonly Garden[] = [
  { side: -1, from: 0.9, to: 5.4, spacing: 1.05, small: 0.8, large: 1.35, corals: ['brain', 'staghorn', 'table', 'pipes', 'anemone', 'mushrooms', 'pillows', 'plates', 'fan', 'staghorn', 'anemone'] },
  { side: -1, from: 5.4, to: 12.6, spacing: 1.55, small: 1.3, large: 2.3, corals: ['table', 'staghorn', 'fan', 'barrel', 'whips', 'plates', 'pipes', 'brain', 'fan', 'table', 'pillows'] },
  { side: -1, from: 18, to: 26, spacing: 3.6, small: 2.6, large: 4.4, corals: ['table', 'barrel', 'staghorn', 'fan'] },
  { side: 1, from: 0.6, to: 4.8, spacing: 1.35, small: 1, large: 1.9, corals: ['staghorn', 'fan', 'table', 'pipes', 'whips', 'barrel', 'plates', 'brain'] },
]
/** Most copies of one coral at a time. */
const LIMIT = 420

type Plant = { coral: Coral; matrix: T.Matrix4; color: T.Color; s: number; rank: number }
type Bed = { chunk: number; mesh: T.Mesh; plants: readonly Plant[] }

const grown = /* glsl */`
attribute vec4 traits;
varying vec4 vTraits;
varying vec3 vGrown;
varying float vSeed;
`

function coralMaterial(grunge: T.Texture): T.Material {
  return weather(new T.MeshStandardMaterial({ side: T.DoubleSide }), {
    key: 'coral', uniforms: { uGrunge: { value: grunge } }, vertexPars: grown,
    displace: /* glsl */`
      vTraits = traits;
      vGrown = position;
      #ifdef USE_INSTANCING
        vec3 rooted = instanceMatrix[3].xyz;
      #else
        vec3 rooted = vec3(0.0);
      #endif
      vSeed = fract(sin(dot(rooted.xz, vec2(12.9898, 78.233))) * 43758.5453);
      // One slow swell runs along the reef, so neighbours lean over one after another.
      float swell = uTime * 0.95 + rooted.z * 0.24 + rooted.x * 0.17;
      transformed.x += traits.x * (sin(swell + position.y * 0.5) + 0.35 * sin(swell * 2.3 + vSeed * 6.0));
      transformed.z += traits.x * 0.6 * cos(swell * 0.8 + position.y * 0.45);`,
    fragmentPars: /* glsl */`
      varying vec4 vTraits;
      varying vec3 vGrown;
      varying float vSeed;
      uniform sampler2D uGrunge;`,
    surface: /* glsl */`
      vec3 flesh = diffuseColor.rgb;
      int pattern = int(vTraits.z + 0.5);
      // Multisampled edges read both far outside of the triangle.
      float tip = clamp(vTraits.y, 0.0, 1.0);
      occlusion = clamp(vTraits.w, 0.0, 1.0);
      vec3 grain = texture2D(uGrunge, vGrown.xz * 0.9 + vGrown.y * vec2(0.8, 0.5) + vSeed).rgb;
      // Dark and violet at the foot, its own colour higher up, and pale where it grows.
      float ripe = clamp(tip + (grain.r - 0.5) * 0.35, 0.0, 1.0);
      vec3 growth = mix(flesh, vec3(1.0, 0.97, 0.9), 0.62);
      vec3 body = mix(flesh * vec3(0.26, 0.2, 0.38), flesh, smoothstep(0.0, 0.5, ripe));
      body = mix(body, growth, smoothstep(0.86, 1.0, tip) * (pattern == ${PATTERN.leaf} ? 0.25 : 0.8));
      float relief = 0.0;
      if (pattern == ${PATTERN.polyps}) {
        relief = smoothstep(0.5, 0.72, texture2D(uGrunge, vGrown.xz * 3.1 + vGrown.y * vec2(2.3, 2.9)).g);
        body = mix(body * 0.86, growth, relief * 0.4);
      } else if (pattern == ${PATTERN.maze}) {
        // Lines of equal height of a soft noise wind like the furrows of a brain.
        relief = abs(fract(texture2D(uGrunge, vGrown.xz * 0.42 + vGrown.y * vec2(0.3, 0.24)).r * 8.0) * 2.0 - 1.0);
        body *= mix(0.42, 1.15, smoothstep(0.15, 0.6, relief));
      } else if (pattern == ${PATTERN.ribs}) {
        float rib = abs(fract(atan(vGrown.x, vGrown.y + 0.2) * 8.0 + 0.3 * sin(length(vGrown.xy) * 12.0)) * 2.0 - 1.0);
        relief = smoothstep(0.35, 0.8, rib);
        body = mix(body * 0.55, body * 1.12, relief);
      } else if (pattern == ${PATTERN.rings}) {
        relief = abs(fract(length(vGrown.xz) * 7.0 + grain.r * 0.6) * 2.0 - 1.0);
        body *= mix(0.68, 1.12, smoothstep(0.1, 0.7, relief));
      }
      // Water swallows red first, so what is far away turns blue before the haze takes it.
      float far = smoothstep(8.0, 75.0, distance(vWorld, cameraPosition));
      diffuseColor.rgb = body * mix(vec3(0.92), vec3(0.34, 0.66, 0.86), far);
      surfaceRoughness = 0.62 - 0.12 * relief;
      sheer = pattern == ${PATTERN.leaf} || pattern == ${PATTERN.ribs} ? 0.8 : 0.25;
      // Corals glow a little by themselves in blue light, and at night every other one lights up at its tips.
      glow = mix(diffuseColor.rgb, flesh * flesh, 0.75 * uDusk) * occlusion * (0.1 + uDusk * (0.1 + 2.6 * step(0.5, vSeed) * tip * tip));`,
    lighting: sheerLighting,
  })
}

/** Pale sand that turns into rock overgrown with crusts of every colour. */
function bedMaterial(sand: T.Texture, sandNormal: T.Texture, grunge: T.Texture): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'seabed', uniforms: { uSand: { value: sand }, uSandNormal: { value: sandNormal }, uGrunge: { value: grunge } },
    vertexPars: 'attribute float rock; varying float vRock;', displace: 'vRock = rock;',
    fragmentPars: /* glsl */`
      varying float vRock;
      uniform sampler2D uSand;
      uniform sampler2D uSandNormal;
      uniform sampler2D uGrunge;`,
    surface: /* glsl */`
      vec2 at = vWorld.xz + vWorld.y * vec2(0.6, 0.35);
      vec3 packed = texture2D(uSandNormal, at * 0.5).rgb, wide = texture2D(uGrunge, at * 0.07).rgb, fine = texture2D(uGrunge, at * 0.43).rgb;
      float rock = smoothstep(0.34, 0.62, vRock + (fine.r - 0.5) * 0.8);
      // Crusts of pink, ochre and green, never one colour for long.
      vec3 crust = mix(vec3(0.20, 0.10, 0.19), vec3(0.42, 0.19, 0.17), wide.g);
      crust = mix(crust, vec3(0.55, 0.13, 0.30), smoothstep(0.5, 0.72, fine.g) * 0.75);
      crust = mix(crust, vec3(0.06, 0.32, 0.30), smoothstep(0.5, 0.7, wide.b) * 0.8);
      crust = mix(crust, vec3(0.58, 0.34, 0.10), smoothstep(0.6, 0.8, fine.b) * 0.7);
      vec3 pale = texture2D(uSand, at * 0.5).rgb * vec3(0.95, 0.86, 0.68) * mix(0.8, 1.08, wide.r);
      diffuseColor.rgb = mix(pale, crust * mix(0.6, 1.25, fine.r), rock);
      slope = slopeOf(packed.rg) * mix(1.3, 2.6, rock);
      slopeUv = at * 0.5;
      surfaceRoughness = mix(0.92, 0.7, rock);
      occlusion = mix(0.95, 0.5 + 0.45 * fine.r, rock);
      // The surface far above throws nets of light down here.
      float net = ripplesAt(vec3(vWorld.x, 0.0, vWorld.z)) * uRipples;
      glow = diffuseColor.rgb * net * net * vec3(0.5, 0.95, 0.9) * 0.55;`,
  })
}

/** Pieces of the bed that are built in one frame while she is still in the tunnel. All of them at once would hold up the game. */
const PIECES_PER_FRAME = 2

/** The reef on both sides of the glass. */
export class SeaBed {
  readonly root = new T.Group()
  private readonly material: T.Material
  private readonly stamps: ReadonlyMap<Coral, Stamp>
  private beds: Bed[] = []
  /** Pieces that are still to be built, the nearest first. */
  private missing: number[] = []
  private from = 0
  private stretch: Stretch = { from: 0, to: 0 }

  constructor(sand: T.Texture, sandNormal: T.Texture, grunge: T.Texture) {
    this.material = bedMaterial(sand, sandNormal, grunge)
    const look = skin(() => coralMaterial(grunge))
    this.stamps = new Map(CORALS.map(coral => [coral, new Stamp({ name: coral, parts: [part(grow(coral), look)], origin: new T.Vector3(), data: {} }, LIMIT, this.root, { shadows: false, tinted: true })]))
  }

  /** Fills the course between two points. What stood there before stays as it is. */
  lay(from: number, to: number, stretch: Stretch): void {
    if (stretch !== this.stretch) {
      this.stretch = stretch
      for (const bed of this.beds.splice(0)) this.drop(bed)
    }
    const first = Math.floor(Math.max(from, stretch.from) / CHUNK), last = Math.floor(Math.min(to, stretch.to - 0.01) / CHUNK)
    const keeps = ({ chunk }: Bed): boolean => chunk >= first - KEPT && chunk <= last
    for (const bed of this.beds) if (!keeps(bed)) this.drop(bed)
    this.beds = this.beds.filter(keeps)
    this.missing = []
    for (let chunk = first; chunk <= last; chunk++) if (!this.beds.some(bed => bed.chunk === chunk)) this.missing.push(chunk)
    this.from = from
    // From inside the tunnel nothing of it is in sight yet.
    this.fill(from < stretch.from ? PIECES_PER_FRAME : this.missing.length)
  }

  /** Call once per frame. */
  update(): void {
    if (this.missing.length) this.fill(PIECES_PER_FRAME)
  }

  /** Builds some of what is missing, and puts the plants on all that is there. */
  private fill(pieces: number): void {
    for (const chunk of this.missing.splice(0, pieces)) this.beds.push(this.build(chunk))
    for (const stamp of this.stamps.values()) stamp.clear()
    for (const { plants } of this.beds) {
      for (const { coral, matrix, color, s, rank } of plants) {
        if (s >= this.from && rank < (s - this.from < CLEAR ? SHARE.near : SHARE.far)) this.stamps.get(coral)!.add(matrix, true, color)
      }
    }
    for (const stamp of this.stamps.values()) stamp.commit()
  }

  private drop({ mesh }: Bed): void {
    this.root.remove(mesh)
    mesh.geometry.dispose()
  }

  private build(chunk: number): Bed {
    const start = Math.max(chunk * CHUNK, this.stretch.from), end = Math.min((chunk + 1) * CHUNK, this.stretch.to)
    const mesh = new T.Mesh(ground(start, end), this.material)
    mesh.position.z = -start
    mesh.receiveShadow = true
    this.root.add(mesh)
    return { chunk, mesh, plants: this.plant(chunk) }
  }

  private plant(chunk: number): Plant[] {
    const random = seeded(Math.imul(chunk + 90000, 2654435761)), plants: Plant[] = [], start = chunk * CHUNK
    const set = (coral: Coral, s: number, across: number, size: number, color: T.Color, upright: number): void => {
      if (s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
      plants.push({ coral, matrix: this.stand(s, across, size, coral === 'fan' ? heading(s) + (random() - 0.5) * 1.3 : random() * 6.283, upright), color, s, rank: random() })
    }
    for (const { side, from, to, spacing, small, large, corals } of GARDENS) {
      for (let along = 0; along < CHUNK; along += spacing) {
        for (let beyond = from; beyond < to; beyond += spacing) {
          const s = start + along + random() * spacing, across = side * ((side < 0 ? GLASS.left : GLASS.right) + beyond + random() * spacing * 0.8)
          if (random() > rockAt(s, across) * 0.92) continue
          // Neighbours are often of one kind and one family.
          const patch = hills(s / 4.5 + 20, across / 4.5), family = FAMILIES[Math.floor(hills(s / 9, across / 9 + 60) * 1.4 * FAMILIES.length + (random() < 0.2 ? random() * 5 : 0)) % FAMILIES.length]
          const coral = corals[Math.floor((random() < 0.55 ? patch * 1.3 : random()) * corals.length) % corals.length]
          set(coral, s, across, small + (large - small) * random() ** 1.5, family[Math.floor(random() * family.length)].clone().multiplyScalar(0.8 + 0.35 * random()), 0.45)
        }
      }
    }
    this.weeds(start, random, set)
    return plants
  }

  /** Sea grass on the sand in front of the reef, and forests of kelp that come and go. */
  private weeds(start: number, random: () => number, set: (coral: Coral, s: number, across: number, size: number, color: T.Color, upright: number) => void): void {
    for (let i = 0; i < 34; i++) {
      const s = start + random() * CHUNK, across = -GLASS.left - 0.5 - random() * 6
      if (rockAt(s, across) < 0.4 && hills(s / 5, across / 3 + 31) > 0.42) set('grass', s, across, 0.8 + random() * 0.7, WEEDS[Math.floor(random() * 2)], 1)
    }
    if (hills(start / 47, 77) < 0.52) return
    for (let i = 0; i < 7; i++) {
      const s = start + random() * CHUNK, across = -GLASS.left - 3.2 - random() * 8.5
      set('kelp', s, across, 0.75 + random() * 0.45, WEEDS[Math.floor(random() * WEEDS.length)], 1)
    }
  }

  /** `upright` is 1 for what grows toward the light, and less for what grows out of the slope. */
  private stand(s: number, across: number, size: number, yaw: number, upright: number): T.Matrix4 {
    const up = lean(s, across).lerp(new T.Vector3(0, 1, 0), upright).normalize()
    const turn = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), up).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw))
    return new T.Matrix4().compose(new T.Vector3(center(s) + across, bedAt(s, across) - 0.05 * size, -s), turn, new T.Vector3(size, size, size))
  }
}

/** The direction that the bed faces. */
function lean(s: number, across: number): T.Vector3 {
  const reach = 0.35
  return new T.Vector3((bedAt(s, across - reach) - bedAt(s, across + reach)) / (2 * reach), 1, (bedAt(s + reach, across) - bedAt(s - reach, across)) / (2 * reach)).normalize()
}

/** The bed on both sides between two points of the course, one row of points in every metre. */
function ground(start: number, end: number): T.BufferGeometry {
  const positions: number[] = [], normals: number[] = [], rocks: number[] = [], faces: number[] = [], steps = Math.max(1, Math.ceil(end - start))
  for (const side of [-1, 1] as const) {
    const rows = side < 0 ? ROWS.left : ROWS.right, glass = side < 0 ? GLASS.left : GLASS.right, first = positions.length / 3
    for (let i = 0; i <= steps; i++) {
      const s = start + (end - start) * i / steps, middle = center(s)
      for (const beyond of rows) {
        const across = side * (glass + beyond), { x, y, z } = lean(s, across)
        positions.push(middle + across, bedAt(s, across), start - s)
        normals.push(x, y, z)
        rocks.push(rockAt(s, across))
      }
    }
    for (let i = 0; i < steps; i++) {
      for (let j = 0; j < rows.length - 1; j++) {
        const a = first + i * rows.length + j, b = a + rows.length
        if (side < 0) faces.push(a, b, a + 1, a + 1, b, b + 1)
        else faces.push(a, a + 1, b, a + 1, b + 1, b)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('rock', new T.Float32BufferAttribute(rocks, 1))
  geometry.setIndex(faces)
  return geometry
}
