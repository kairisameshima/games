import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { gilding, weather } from './atmosphere.ts'
import { castLightly, lighten, type Detail } from './detail.ts'
import { loadLayers, loadModel, loadTexture } from './library.ts'
import { swim, swimPars, swimSurface, swimSurfacePars } from './swim.ts'

type Finish = {
  /** Image set and metres per repeat, for textured finishes. */
  layer?: string
  tile?: number
  /** Fixed roughness. Textured finishes read it from the image when absent. */
  rough?: number
  metal?: number
  /** Emission by day and what dusk adds. */
  glow?: number
  duskGlow?: number
  /** Thin material that lets low sun through. */
  sheer?: number
  /** Dark glass with rooms behind it. */
  window?: boolean
}

const FINISHES: Readonly<Record<string, Finish>> = {
  planks: { layer: 'planks', tile: 2.1 }, timber: { layer: 'timber', tile: 1 }, siding: { layer: 'siding', tile: 2.4 }, plaster: { layer: 'plaster', tile: 2 },
  metal: { layer: 'metal', tile: 2 }, corrugated: { layer: 'corrugated', tile: 1.2 }, bark: { layer: 'bark', tile: 1.2 }, sand: { layer: 'sand', tile: 2 },
  weave: { layer: 'weave', tile: 0.06, rough: 0.85, sheer: 0.55 },
  paint: { rough: 0.42 }, gloss: { rough: 0.16 }, chrome: { rough: 0.18, metal: 1 }, steel: { rough: 0.38, metal: 1 }, rubber: { rough: 0.7 }, cloth: { rough: 0.85, sheer: 0.45 }, skin: { rough: 0.55, sheer: 0.18 }, hair: { rough: 0.5 },
  glass: { rough: 0.05, window: true }, window: { rough: 0.08, window: true },
  neon: { rough: 0.4, glow: 1.1, duskGlow: 6.5 }, lamp: { rough: 0.4, glow: 0.25, duskGlow: 6 },
  // Skin of the animals in the aquarium: silver scales, wet hide, and the one with dots.
  scales: { rough: 0.24, metal: 0.35 }, hide: { rough: 0.4 }, spotted: { rough: 0.4 },
}
const NAMES = Object.keys(FINISHES)
const LAYERS = [...new Set(NAMES.flatMap(name => FINISHES[name].layer ?? []))]
const COLORLESS: Readonly<Record<string, true>> = { weave: true }
const LAYER_SIZE = 512

// Light reaching the far side of cloth and leaves.
export const sheerLighting = /* glsl */`
float sheer;
void directSheer(const in IncidentLight light, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
  RE_Direct_Physical(light, p, n, v, c, m, r);
  float behind = max(-dot(n, light.direction), 0.0) + 0.6 * pow(max(dot(v, -light.direction), 0.0), 4.0);
  r.directDiffuse += light.color * BRDF_Lambert(m.diffuseColor) * behind * sheer;
}
#undef RE_Direct
#define RE_Direct directSheer
`

// Occlusion is stored per vertex, so contact points darken whole faces. Lift it and let the screen-space pass draw the creases.
// Multisampled edges can extrapolate below zero, hence the clamp.
const openOcclusion = 'occlusion = mix(0.45, 1.0, sqrt(clamp(occlusion, 0.0, 1.0)));'

// Rooms drawn by ray casting into a box behind each pane, so windows have depth without geometry.
const rooms = /* glsl */`
float roomHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
vec3 roomBehind(vec3 world, vec3 n, vec3 ray, vec3 warm) {
  vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), n));
  vec3 size = vec3(3.3, 2.9, 3.8);
  vec2 at = vec2(dot(world, across), world.y + 0.48);
  vec2 cell = floor(at / size.xy);
  vec3 from = vec3(at - cell * size.xy, 0.0);
  vec3 dir = vec3(dot(ray, across), ray.y, -dot(ray, n));
  vec3 far = (step(0.0, dir) * size - from) / dir;
  float t = min(far.x, min(far.y, far.z));
  vec3 hit = from + dir * t;
  float seed = roomHash(vec3(cell, floor(dot(world, n) * 0.5)));
  vec3 wall = mix(vec3(0.75, 0.62, 0.5), vec3(0.5, 0.62, 0.72), step(0.6, seed));
  vec3 color = t == far.y ? (dir.y > 0.0 ? vec3(0.8) : vec3(0.3, 0.2, 0.15)) : wall;
  // A sofa-high block and a picture stop the back wall from reading as empty.
  if (t == far.z) {
    color = mix(color, vec3(0.32, 0.16, 0.22), step(hit.y, 0.85) * step(0.7, hit.x) * step(hit.x, 2.5));
    color = mix(color, vec3(0.9, 0.7, 0.4) * seed, step(1.3, hit.y) * step(hit.y, 1.95) * step(1.1, hit.x) * step(hit.x, 1.9));
  }
  vec2 lampAt = (hit.xz - size.xz * vec2(0.5, 0.45)) / size.xz;
  color *= 0.35 + 1.1 * exp(-3.0 * dot(lampAt, lampAt)) * smoothstep(-0.4, 2.6, hit.y);
  float lit = step(0.32, seed);
  return color * warm * mix(0.07, 2.1 * lit + 0.05, uDusk);
}
`

function finishTables(): Record<string, T.IUniform> {
  const surface = NAMES.map(name => {
    const f = FINISHES[name]
    return new T.Vector4(f.layer ? LAYERS.indexOf(f.layer) : LAYERS.length, 1 / (f.tile ?? 1), f.rough ?? -1, f.metal ?? 0)
  })
  const extra = NAMES.map(name => {
    const f = FINISHES[name]
    return new T.Vector4(f.glow ?? 0, f.duskGlow ?? 0, f.sheer ?? 0, f.window ? 1 : 0)
  })
  return { uFinish: { value: surface }, uFinishExtra: { value: extra } }
}

const FULL_STRIDE = 1.37

// Moves people without a skeleton. `uv1` holds a limb code and a share: reach along a limb for walkers, share of a turn for the rest.
const alivePars = /* glsl */`
attribute vec2 uv1;
uniform vec3 uHero;
// Forward and downward are +z and -y, so a positive angle swings a hanging limb ahead.
vec2 swung(vec2 yz, float height, float angle) {
  vec2 p = vec2(yz.x - height, yz.y);
  float c = cos(angle), s = sin(angle);
  return vec2(p.x * c + p.y * s + height, p.y * c - p.x * s);
}
// Changes a garment's hue, and tints whites and creams toward a pastel.
vec3 dyed(vec3 c, float turn, float pastel) {
  float a = 6.2832 * turn;
  vec3 grey = vec3(0.57735);
  vec3 spun = c * cos(a) + cross(grey, c) * sin(a) + grey * dot(grey, c) * (1.0 - cos(a));
  float high = max(c.r, max(c.g, c.b)), low = min(c.r, min(c.g, c.b));
  float pale = (1.0 - smoothstep(0.25, 0.5, (high - low) / max(high, 1e-4))) * smoothstep(0.3, 0.55, high);
  return max(mix(spun, high * (0.68 + 0.32 * cos(a + vec3(0.0, 4.19, 2.09))), pale * pastel), 0.0);
}
vec2 yawed(vec2 xz, float angle) {
  float c = cos(angle), s = sin(angle);
  return vec2(xz.x * c + xz.y * s, xz.y * c - xz.x * s);
}
`
const alive = /* glsl */`
#ifdef USE_INSTANCING_COLOR
  // The instance colour carries a dye (hue turn, pastel share) for clothes, not a tint for the whole person.
  vColor.rgb = int(finish + 0.5) == ${NAMES.indexOf('cloth')} ? dyed(color.rgb, instanceColor.r, instanceColor.g) : color.rgb;
#endif
int limb = int(uv1.x + 0.5);
float share = 1.0 - uv1.y;
vec3 standing = instanceMatrix[3].xyz;
if (limb >= 1 && limb <= 5) {
  // Phase follows distance walked, so feet do not slide.
  float cycle = standing.z * sign(instanceMatrix[2].z) * ${(2 * Math.PI / FULL_STRIDE).toFixed(3)};
  float side = limb == 1 || limb == 4 ? 0.0 : 3.14159;
  float beat = sin(cycle + side);
  if (limb <= 2) {
    float lift = max(0.0, cos(cycle + side));
    transformed.yz = swung(transformed.yz, 0.47, -1.05 * lift * smoothstep(0.4, 0.62, share));
    transformed.yz = swung(transformed.yz, 0.88, 0.41 * beat * smoothstep(0.0, 0.16, share));
  } else if (limb <= 4) {
    transformed.yz = swung(transformed.yz, 1.05, (0.3 + 0.24 * beat) * smoothstep(0.36, 0.6, share));
    transformed.yz = swung(transformed.yz, 1.3, 0.4 * beat * smoothstep(0.0, 0.3, share));
  }
  transformed.xz = yawed(transformed.xz, 0.07 * sin(cycle) * smoothstep(0.95, 1.35, position.y) * (limb >= 3 ? 1.0 : 0.0));
  // The hips sink when both feet are far apart.
  transformed.y -= 0.86 * (1.0 - cos(0.41 * sin(cycle)));
} else {
  float seed = 6.2832 * fract(sin(dot(standing.xz, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 toHero = transpose(mat3(instanceMatrix)) * (uHero - standing);
  float gaze = atan(toHero.x, toHero.z);
  gaze = clamp(gaze, -1.2, 1.2) * (1.0 - smoothstep(2.3, 3.1, abs(gaze))) * (1.0 - smoothstep(18.0, 34.0, length(toHero.xz)));
  transformed.xz = yawed(transformed.xz, (gaze + 0.13 * sin(uTime * 0.37 + seed)) * share);
  transformed.xz += vec2(sin(uTime * 0.83 + seed), 0.5 * sin(uTime * 0.61 + seed * 1.7)) * 0.014 * smoothstep(0.1, 1.5, position.y);
  if (limb == 6) {
    transformed.x += 0.11 * sin(uTime * 7.4 + seed) * smoothstep(1.4, 1.85, position.y);
    transformed.y += 0.075 * abs(sin(uTime * 3.7 + seed));
  }
}
`

/** The tint of a golden hazard only marks it, and does not colour it. */
const goldenTint = /* glsl */`
vGolden = 0.0;
#ifdef USE_INSTANCING_COLOR
  vGolden = step(instanceColor.b, 0.5);
  vColor.rgb = color.rgb;
#endif
`

type Role = 'scenery' | 'hazard' | 'person' | 'swimmer'

/** What the models of a file are. */
function roleOf(file: string): Role {
  if (file === 'people' || file === 'students') return 'person'
  if (file === 'sealife') return 'swimmer'
  return file.startsWith('track') || file.startsWith('gadgets') ? 'hazard' : 'scenery'
}

/** Hazards dissolve where they would hide the skater, and turn golden with a tint that has little blue in it. People carry a limb map that moves them, and animals swim. */
function kitMaterial(uniforms: Record<string, T.IUniform>, role: Role): T.Material {
  const living = role === 'person', swimming = role === 'swimmer', hazard = role === 'hazard'
  return weather(new T.MeshStandardMaterial({ vertexColors: true }), {
    key: role, parts: hazard, uniforms: { ...uniforms, ...finishTables() },
    vertexPars: `attribute float finish;
      flat varying float vFinish;
      varying vec2 vKitUv;
      ${hazard ? 'flat varying float vGolden;' : ''}
      ${living ? alivePars : ''}
      ${swimming ? swimPars : ''}`,
    displace: `vFinish = finish; vKitUv = uv;
      ${hazard ? goldenTint : ''}
      ${living ? alive : ''}
      ${swimming ? swim : ''}`,
    fragmentPars: /* glsl */`flat varying float vFinish;
      varying vec2 vKitUv;
      ${hazard ? `flat varying float vGolden; ${gilding}` : ''}
      uniform sampler2DArray uAlbedo;
      uniform sampler2DArray uSurface;
      uniform sampler2D uGrunge;
      uniform vec4 uFinish[${NAMES.length}];
      uniform vec4 uFinishExtra[${NAMES.length}];
      ${rooms}
      ${swimming ? swimSurfacePars : ''}`,
    surface: /* glsl */`
      int finishId = int(vFinish + 0.5);
      vec4 finishA = uFinish[finishId];
      vec4 finishB = uFinishExtra[finishId];
      vec3 layerAt = vec3(vKitUv * finishA.y, finishA.x);
      vec3 packed = texture(uSurface, layerAt).rgb;
      vec3 tint = diffuseColor.rgb;
      diffuseColor.rgb *= texture(uAlbedo, layerAt).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vKitUv;
      // Large soft stains tie neighbouring parts together.
      vec3 grime = texture2D(uGrunge, (vWorld.xz + vWorld.y * vec2(0.7, 0.3)) * 0.085).rgb;
      diffuseColor.rgb *= mix(0.84, 1.1, grime.r);
      surfaceRoughness = clamp((finishA.z < 0.0 ? packed.b : finishA.z) + (grime.g - 0.5) * 0.16, 0.04, 1.0);
      surfaceMetal = finishA.w;
      sheer = finishB.z;
      ${openOcclusion}
      glow = tint * (finishB.x + finishB.y * uDusk);
      if (finishB.w > 0.5) {
        vec3 face = inverseTransformDirection(normalize(vNormal), viewMatrix);
        diffuseColor.rgb = vec3(0.02, 0.025, 0.035);
        glow = roomBehind(vWorld, face, normalize(vWorld - cameraPosition), vec3(1.0, 0.74, 0.46));
        surfaceMetal = 0.0;
        occlusion = 1.0;
      }
      ${hazard ? 'if (vGolden > 0.5) gild(diffuseColor.rgb, glow, surfaceRoughness, surfaceMetal, vWorld);' : ''}
      ${swimming ? swimSurface(NAMES.indexOf('spotted'), NAMES.indexOf('scales')) : ''}`,
    lighting: sheerLighting,
  })
}

/** Atlases are pictures for a few surfaces, for example the lettering of shops. One whose name ends in `leaf` has cut-out shapes that move in the wind. */
function atlasMaterial(name: string, atlas: T.Texture): T.Material {
  return name.endsWith('leaf') ? leafMaterial(atlas) : signMaterial(atlas, name.startsWith('gadgets'))
}

/** `inTheWay` dissolves lettering that would hide the skater, and lets it turn golden like the hazard that it is on. */
function signMaterial(signs: T.Texture, inTheWay: boolean): T.Material {
  return weather(new T.MeshStandardMaterial({ map: signs, vertexColors: true, roughness: 0.55 }), {
    key: `signs-${inTheWay}`, parts: inTheWay,
    vertexPars: inTheWay ? 'flat varying float vGolden;' : '',
    displace: inTheWay ? goldenTint : '',
    fragmentPars: inTheWay ? `flat varying float vGolden; ${gilding}` : '',
    surface: `${openOcclusion} glow = diffuseColor.rgb * uDusk * 0.42;
      ${inTheWay ? 'if (vGolden > 0.5) gild(diffuseColor.rgb, glow, surfaceRoughness, surfaceMetal, vWorld);' : ''}`,
  })
}

function leafMaterial(leaves: T.Texture): T.MeshStandardMaterial {
  const material = new T.MeshStandardMaterial({ map: leaves, vertexColors: true, side: T.DoubleSide, alphaTest: 0.42, roughness: 0.5 })
  return weather(material, {
    key: 'leaf',
    // Fronds rock from their base. Height stands in for distance along the trunk.
    displace: /* glsl */`
      #ifdef USE_INSTANCING
        vec3 leafAt = (instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
        vec3 leafAt = transformed;
      #endif
      float bendy = clamp(position.y * 0.09, 0.0, 1.0);
      transformed.x += bendy * (0.09 * sin(uTime * 1.3 + leafAt.z * 0.21) + 0.035 * sin(uTime * 4.7 + leafAt.x * 2.1 + leafAt.y * 1.7));
      transformed.y += bendy * 0.05 * sin(uTime * 3.9 + leafAt.x * 1.9 + leafAt.z * 1.3);`,
    surface: /* glsl */`
      // Sharpen coverage at a distance, where mipmaps blur the cut-out away.
      vec2 leafTexel = vMapUv * vec2(textureSize(map, 0));
      float leafMip = max(0.0, 0.5 * log2(max(dot(dFdx(leafTexel), dFdx(leafTexel)), dot(dFdy(leafTexel), dFdy(leafTexel)))));
      diffuseColor.a *= 1.0 + leafMip * 0.28;
      occlusion = mix(0.62, 1.0, sqrt(clamp(occlusion, 0.0, 1.0)));
      sheer = 0.75;`,
    lighting: sheerLighting,
  })
}

/** Dresses a plain geometry for the kit material. UVs become metres, with the grain along the longest side. */
export function finishGeometry(geometry: T.BufferGeometry, finish: string, tint: number): T.BufferGeometry {
  const id = NAMES.indexOf(finish)
  if (id < 0) throw new Error(`Unknown finish ${finish}`)
  const position = geometry.getAttribute('position'), normal = geometry.getAttribute('normal')
  geometry.computeBoundingBox()
  const size = geometry.boundingBox!.getSize(new T.Vector3()).toArray()
  const long = size.indexOf(Math.max(...size))
  const color = new T.Color(tint)
  const uv = new Float32Array(position.count * 2), colors = new Float32Array(position.count * 4)
  const p = new T.Vector3(), n = new T.Vector3()
  for (let i = 0; i < position.count; i++) {
    const at = p.fromBufferAttribute(position, i).toArray()
    const facing = n.fromBufferAttribute(normal, i).toArray().map(Math.abs)
    const flat = facing.indexOf(Math.max(...facing))
    const axes = [0, 1, 2].filter(axis => axis !== flat)
    const u = axes.includes(long) ? long : axes[0]
    uv.set([at[u], at[axes.find(axis => axis !== u)!]], i * 2)
    colors.set([color.r, color.g, color.b, 1], i * 4)
  }
  const out = new T.BufferGeometry()
  out.setAttribute('position', position)
  out.setAttribute('normal', normal)
  out.setAttribute('uv', new T.BufferAttribute(uv, 2))
  out.setAttribute('color', new T.BufferAttribute(colors, 4))
  out.setAttribute('finish', new T.BufferAttribute(new Float32Array(position.count).fill(id), 1))
  out.setIndex(geometry.index ?? new T.BufferAttribute(Uint32Array.from({ length: position.count }, (_, i) => i), 1))
  return out
}

/** A material for each way of drawing. three.js looks the program of a shared one up again whenever it switches, which cost a quarter of the frame. */
type Skin = { single: T.Material; instanced: T.Material; tinted: T.Material }

export function skin(make: () => T.Material): Skin {
  return { single: make(), instanced: make(), tinted: make() }
}

type Part = {
  geometry: T.BufferGeometry
  detail: Detail
  /** For copies too far away to cast shadows. */
  distant: T.BufferGeometry
  skin: Skin
}

export function part(geometry: T.BufferGeometry, skin: Skin): Part {
  return { geometry, ...lighten(geometry), skin }
}

type Asset = { name: string; parts: Part[]; origin: T.Vector3; data: Record<string, unknown> }

const UNTINTED = new T.Color(1, 1, 1)
/** With this tint a hazard is made of gold. */
export const GOLDEN = new T.Color(1, 1, 0)

/** One asset drawn many times. Copies beyond the shadow range go to a second batch that skips the shadow passes. */
export class Stamp {
  readonly asset: Asset
  /** Place of the model in the one that it is a part of. */
  readonly origin: T.Vector3
  private readonly near: T.InstancedMesh[]
  private readonly far: T.InstancedMesh[]
  private nearCount = 0
  private farCount = 0

  /** A tinted stamp takes a colour with every copy. */
  constructor(asset: Asset, capacity: number, group: T.Object3D, { shadows = true, tinted = false } = {}) {
    this.asset = asset
    this.origin = asset.origin
    const batch = (casts: boolean): T.InstancedMesh[] => asset.parts.map(({ geometry, detail, distant, skin }) => {
      const mesh = new T.InstancedMesh(casts || !shadows ? geometry : distant, tinted ? skin.tinted : skin.instanced, capacity)
      if (tinted) mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(capacity * 3), 3)
      if (casts) castLightly(mesh, detail)
      mesh.name = asset.name
      mesh.renderOrder = casts ? -1 : 0
      mesh.receiveShadow = true
      mesh.frustumCulled = false
      mesh.count = 0
      group.add(mesh)
      return mesh
    })
    this.near = shadows ? batch(true) : []
    this.far = batch(false)
  }

  clear(): void {
    this.nearCount = this.farCount = 0
  }

  add(matrix: T.Matrix4, distant = false, tint = UNTINTED): void {
    const far = distant || this.near.length === 0
    const batch = far ? this.far : this.near
    const index = far ? this.farCount++ : this.nearCount++
    if (index >= batch[0].instanceMatrix.count) throw new Error(`Too many ${batch[0].name}`)
    for (const mesh of batch) {
      mesh.setMatrixAt(index, matrix)
      if (mesh.instanceColor) mesh.setColorAt(index, tint)
    }
  }

  commit(): void {
    for (const [batch, count] of [[this.near, this.nearCount], [this.far, this.farCount]] as const) {
      for (const mesh of batch) {
        mesh.count = count
        mesh.visible = count > 0
        mesh.instanceMatrix.needsUpdate = true
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      }
    }
  }
}

/** The meshes of an asset. Unlike the assets nested below it, these have no name of their own in the file. What several assets share hangs one level deeper. */
function meshesOf(node: T.Object3D): T.Mesh<T.BufferGeometry, T.Material>[] {
  const nested = node.children.filter(child => !child.userData.name).flatMap(meshesOf)
  return node instanceof T.Mesh ? [node, ...nested] : nested
}

/** Joins shapes. How large they are together follows from the sizes in their file, because measuring it point by point would hold up the first picture. */
function join(geometries: readonly T.BufferGeometry[]): T.BufferGeometry {
  if (geometries.length === 1) return geometries[0]
  const joined = mergeGeometries([...geometries]), size = new T.Box3()
  for (const { boundingBox } of geometries) size.union(boundingBox!)
  joined.boundingSphere = size.getBoundingSphere(new T.Sphere())
  return joined
}

/** Merges an asset's meshes into one part per material. */
function gather(meshes: T.Mesh<T.BufferGeometry, T.Material>[], solid: Skin, atlases: ReadonlyMap<string, Skin>): Part[] {
  const batches = new Map<Skin, T.BufferGeometry[]>()
  for (const { geometry, material } of meshes) {
    const target = atlases.get(material.name) ?? solid
    if (target === solid) {
      const finish = NAMES.indexOf(material.name)
      if (finish < 0) throw new Error(`Unknown finish ${material.name}`)
      geometry.setAttribute('finish', new T.BufferAttribute(new Float32Array(geometry.getAttribute('position').count).fill(finish), 1))
    }
    const list = batches.get(target) ?? []
    list.push(geometry)
    batches.set(target, list)
  }
  return [...batches].map(([skin, geometries]) => part(join(geometries), skin))
}

export class Kit {
  readonly assets = new Map<string, Asset>()
  /** Pictures of all atlases. */
  readonly pictures: T.Texture[] = []
  readonly layers = { uAlbedo: { value: null as T.Texture | null }, uSurface: { value: null as T.Texture | null }, uGrunge: { value: null as T.Texture | null } }
  private readonly skins: Readonly<Record<Role, Skin>> = {
    scenery: skin(() => kitMaterial(this.layers, 'scenery')), hazard: skin(() => kitMaterial(this.layers, 'hazard')), person: skin(() => kitMaterial(this.layers, 'person')),
    swimmer: skin(() => kitMaterial(this.layers, 'swimmer')),
  }
  private readonly atlases = new Map<string, Skin>()
  /** Files that are here or on their way. */
  private readonly fetched = new Map<string, Promise<void>>()
  /** What every place needs. */
  private readonly basics = Promise.all([this.paint(), this.take(['track'], [])])

  /** For everything with a finish attribute, including geometry built at run time. */
  get solid(): Skin {
    return this.skins.scenery
  }

  private async paint(): Promise<void> {
    const { uAlbedo, uSurface, uGrunge } = this.layers;
    [uAlbedo.value, uSurface.value, uGrunge.value] = await Promise.all([
      loadLayers([...LAYERS.map(name => COLORLESS[name] ? null : `${name}_c`), null], 'color', LAYER_SIZE, [255, 255, 255]),
      loadLayers([...LAYERS.map(name => `${name}_n`), null], 'data', LAYER_SIZE, [128, 128, 128]),
      loadTexture('grunge', 'data', true),
    ])
  }

  /** Takes in the models of some files, and the atlases that their materials are named after. What is here already is not fetched again. */
  async add(files: readonly string[], atlases: readonly string[]): Promise<void> {
    await Promise.all([this.basics, this.take(files, atlases)])
  }

  private async take(files: readonly string[], atlases: readonly string[]): Promise<void> {
    const painted = Promise.all(atlases.map(name => this.once(name, () => this.addAtlas(name))))
    await Promise.all(files.map(name => this.once(name, () => this.addModels(name, painted))))
    await painted
  }

  private once(name: string, fetch: () => Promise<void>): Promise<void> {
    const known = this.fetched.get(name)
    if (known) return known
    const arriving = fetch()
    this.fetched.set(name, arriving)
    // A failed download may succeed next time.
    arriving.catch(() => this.fetched.delete(name))
    return arriving
  }

  private async addAtlas(name: string): Promise<void> {
    const atlas = await loadTexture(`${name}_c`, 'color')
    this.pictures.push(atlas)
    this.atlases.set(name, skin(() => atlasMaterial(name, atlas)))
  }

  /** The models are split up by material, so their atlases have to be there first. */
  private async addModels(name: string, painted: Promise<unknown>): Promise<void> {
    const [{ scene }] = await Promise.all([loadModel(name), painted])
    scene.updateMatrixWorld(true)
    for (const node of scene.children) this.unpack(node, this.skins[roleOf(name)], true)
  }

  private unpack(node: T.Object3D, solid: Skin, top: boolean): void {
    const parts = gather(meshesOf(node), solid, this.atlases)
    // Top-level placement is only the artist's contact-sheet layout.
    if (parts.length) this.assets.set(node.name, { name: node.name, parts, origin: top ? new T.Vector3() : node.position.clone(), data: node.userData })
    for (const child of node.children) if (child.userData.name) this.unpack(child, solid, false)
  }

  /** Names of all models that match, in the order of the alphabet. */
  named(pattern: RegExp): string[] {
    return [...this.assets.keys()].filter(name => pattern.test(name)).sort()
  }

  asset(name: string): Asset {
    const asset = this.assets.get(name)
    if (!asset) throw new Error(`The kit has no ${name}`)
    return asset
  }

  /** A single movable copy. */
  mesh(name: string): T.Group {
    const group = new T.Group()
    for (const { geometry, detail, skin } of this.asset(name).parts) {
      const mesh = new T.Mesh(geometry, skin.single)
      castLightly(mesh, detail)
      mesh.receiveShadow = true
      group.add(mesh)
    }
    return group
  }
}
