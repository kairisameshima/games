import * as T from 'three'
import { atmosphere, LAMP, weather } from './atmosphere.ts'
import { METER, seeded } from './course.ts'
import { Crowd, VISITORS } from './crowd.ts'
import { Jellies, type Tank } from './jellies.ts'
import { Stamp, type Kit } from './kit.ts'
import { loadTexture } from './library.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Frame, type Scenery } from './scenery.ts'
import { bedAt, SeaBed } from './seabed.ts'
import { SeaLife } from './sealife.ts'
import { sweep } from './sweep.ts'

const CHUNK = 20
const STEP = 10
const BEHIND = 12
const MARGIN = 3
const AHEAD = 180
const NEAR = 64

/** Cross-section of the hall, metres across the middle of the track and up from the deck. */
const LEFT_EDGE = -4.6
const GALLERY_NEAR = 4.16
const GALLERY_FAR = 10.8
const VAULT_APEX = 9.0
const VAULT_FOOT = -0.5
const RIB_SPACING = 7
const LEFT = Math.PI / 2
const TOWARD_GLASS = -Math.PI / 2

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  rib_arch: 40, lamp_jelly: 26, gallery_bench: 28, info_pillar: 22, touch_pool: 8, cylinder_tank: 18,
  penguin_window: 6, souvenir_cart: 6, low_wall_rail: 110, rope_post: 60, planter_gallery: 16,
  banner_shark: 10, banner_ray: 10, banner_jelly: 10, banner_tank: 10,
  starfish: 60, rock_arch: 14,
  shipwreck: 6, ruin_gate: 6, sub_pod: 6, clam_giant: 10,
}

/** Where the tank in chunk `k` stands, independent of any other random draw in that chunk. */
function tankPosition(k: number): { s: number; across: number } {
  const random = seeded(Math.imul(k + 71000, 2654435761))
  return { s: k * CHUNK + 17.5 + random() * 2, across: 9.9 + random() * 0.4 }
}

/** The vault's cross-section, left foot to right foot: a half-ellipse, flattened at both feet. */
function vaultProfile(): { x: number; y: number }[] {
  const mid = (LEFT_EDGE + GALLERY_FAR) / 2, half = (GALLERY_FAR - LEFT_EDGE) / 2
  const points: { x: number; y: number }[] = [{ x: LEFT_EDGE, y: VAULT_FOOT }]
  const steps = 22
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI * i / steps
    points.push({ x: mid - Math.cos(a) * half, y: Math.max(Math.sin(a) * VAULT_APEX, VAULT_FOOT) })
  }
  points.push({ x: GALLERY_FAR, y: FLOOR })
  return points
}

function stripsOf(points: readonly { x: number; y: number }[]): { x1: number; y1: number; x2: number; y2: number }[] {
  const strips: { x1: number; y1: number; x2: number; y2: number }[] = []
  for (let i = 0; i < points.length - 1; i++) strips.push({ x1: points[i].x, y1: points[i].y, x2: points[i + 1].x, y2: points[i + 1].y })
  return strips
}

const VAULT_STRIPS = stripsOf(vaultProfile())

/** Glass that must not hide the sea behind it: a fresnel sheet that reflects the water above and the ribs,
 * with faint panel joints, bubbles and drops. Colour and fog come from the shared sky model. */
function glassMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  const material = weather(new T.MeshStandardMaterial({ color: 0xcdeeea, roughness: 0.04, metalness: 0.0, side: T.DoubleSide }), {
    key: 'aquarium-glass', uniforms,
    fragmentPars: 'uniform sampler2D uGrunge;',
    surface: /* glsl */`
      vec3 worldNormal = inverseTransformDirection(normalize(vNormal), viewMatrix);
      vec3 viewDir = normalize(cameraPosition - vWorld);
      float facing = clamp(dot(viewDir, worldNormal), 0.0, 1.0);
      // Almost clear head-on; only the steepest grazing angles turn it into a mirror.
      float fresnel = 0.02 + 0.55 * pow(1.0 - facing, 7.0);
      vec3 reflected = reflect(-viewDir, worldNormal);
      vec3 sky = skyGradient(reflected);
      float along = -vWorld.z;
      float rib = (1.0 - smoothstep(0.0, 0.12, abs(mod(along + ${(RIB_SPACING / 2).toFixed(2)}, ${RIB_SPACING.toFixed(2)}) - ${(RIB_SPACING / 2).toFixed(2)})));
      float band = (1.0 - smoothstep(0.0, 0.06, abs(mod(vWorld.y + 0.9, 1.8) - 0.9)));
      float joints = max(rib * 0.25, band * 0.12);
      vec3 speck = texture2D(uGrunge, vWorld.xz * 1.8 + vWorld.y * 0.6).rgb;
      float drop = smoothstep(0.82, 0.98, speck.g) * 0.4;
      // A faint tint only, so the reef beyond stays the main thing in view.
      diffuseColor.rgb = mix(vec3(1.0), vec3(0.86, 0.97, 0.96), joints * 0.6 + drop * 0.3);
      surfaceRoughness = clamp(0.04 + joints * 0.2 + drop * 0.25, 0.02, 0.4);
      occlusion = 1.0;
      glow = ripplesAt(vWorld) * uRipples * vec3(0.55, 0.95, 0.9) * 0.3;
      diffuseColor.rgb = mix(diffuseColor.rgb, sky, clamp(fresnel * 1.3 + drop * 0.2, 0.0, 0.7));
      // Real transparency, not the screen-space mirror (that one assumes flat horizontal ground).
      diffuseColor.a = clamp(fresnel * 0.7 + joints * 0.12 + drop * 0.1 + 0.05, 0.0, 0.85);
    `,
  })
  material.transparent = true
  material.depthWrite = false
  return material
}

/** Dark polished floor with glowing guide lines toward the glass, and the gentle play of caustics. */
function galleryMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial({ color: 0x08121a, roughness: 0.2 }), {
    key: 'aquarium-gallery', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uGrunge;
      float rnd(float n) { return fract(sin(n * 91.345) * 47453.5453); }`,
    surface: /* glsl */`
      float o = vDeck.x - ${GALLERY_NEAR.toFixed(2)};
      float along = vDeck.y;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.08, along * 0.055)).rgb;
      vec2 tile = vec2(o, along) / 1.7;
      vec2 seam = abs(fract(tile) - 0.5) * 1.7 - 0.82;
      float gap = smoothstep(0.0, 0.025, max(seam.x, seam.y));
      float caustic = ripplesAt(vec3(vWorld.x, 0.0, vWorld.z)) * uRipples;
      // Near-black and glossy, never flat grey: it should read as polished stone reflecting the tanks above.
      diffuseColor.rgb = mix(vec3(0.018, 0.03, 0.038), vec3(0.01, 0.018, 0.024), gap) * mix(0.82, 1.2, grime.r) * (1.0 + 0.18 * caustic);
      surfaceRoughness = clamp(0.05 + grime.g * 0.08 - gap * 0.03, 0.02, 0.22);
      occlusion = 0.8 + 0.2 * grime.b;
      slope = vec2(0.0);
      // Two glowing lanes guide visitors toward the glass, pulsing gently along their length.
      float laneA = abs(o - 1.1), laneB = abs(o - 4.3);
      float pulse = 0.55 + 0.45 * sin(along * 0.85 - uTime * 1.6);
      float lineA = (1.0 - smoothstep(0.0, 0.065, laneA)) * pulse;
      float lineB = (1.0 - smoothstep(0.0, 0.065, laneB)) * (1.0 - pulse);
      // Inlaid glowing animal icons set into the lane every few metres: a simple body and tail fin.
      float spacing = 6.0;
      float cell = floor(along / spacing);
      float cy = cell * spacing + spacing * 0.5 + (rnd(cell) - 0.5) * 1.6;
      float lane = rnd(cell + 30.0) > 0.5 ? 1.1 : 4.3;
      vec2 iconP = vec2(o - lane, along - cy) * vec2(1.5, 1.0) * (rnd(cell + 10.0) > 0.5 ? 1.0 : -1.0);
      float body = length(iconP) - 0.42;
      float tail = length((iconP - vec2(0.55, 0.0)) * vec2(1.7, 1.0)) - 0.2;
      float icon = (1.0 - smoothstep(-0.02, 0.07, min(body, tail)));
      vec3 iconColor = mix(vec3(1.0, 0.55, 0.2), vec3(0.3, 1.0, 0.9), step(0.5, rnd(cell + 50.0)));
      glow = vec3(0.3, 1.0, 0.95) * lineA * 1.3 + vec3(1.0, 0.35, 0.78) * lineB * 1.3 + icon * iconColor * 1.1 + caustic * 0.08 * vec3(0.4, 0.9, 1.0);`,
    mirror: '0.38 + 0.12 * gap',
  })
}

type Panel = { mesh: T.Mesh; chunk: number }

function disposePanels(root: T.Group, panels: Panel[]): void {
  for (const { mesh } of panels.splice(0)) {
    root.remove(mesh)
    mesh.geometry.dispose()
  }
}

/** She skates through the biggest tank in the world: a vaulted glass tunnel with a visitors' gallery
 * to the right, a reef outside the glass to the left, and the open sea pressing in from every side. */
export class Aquarium implements Scenery {
  readonly root = new T.Group()
  private readonly glass: T.Material
  private readonly gallery: T.Material
  private readonly stamps = new Map<string, Stamp>()
  private readonly vaultPanels: Panel[] = []
  private readonly galleryPanels: Panel[] = []
  private readonly crowd: Crowd
  private readonly life: SeaLife
  private readonly jellies = new Jellies(tanksBetween)
  private readonly bed: SeaBed
  private readonly shaftMesh: T.Mesh
  private readonly shaftTop: T.InstancedBufferAttribute
  private readonly shaftBottom: T.InstancedBufferAttribute
  private readonly shaftWidth: T.InstancedBufferAttribute
  private readonly shaftPhase: T.InstancedBufferAttribute
  private start = Number.NaN
  private stretch: Stretch = { from: 0, to: 0 }

  private constructor(kit: Kit, life: SeaLife, sand: T.Texture, sandNormal: T.Texture, grunge: T.Texture) {
    this.glass = glassMaterial({ uGrunge: { value: grunge } })
    this.gallery = galleryMaterial({ uGrunge: { value: grunge } })
    this.bed = new SeaBed(sand, sandNormal, grunge)
    this.crowd = new Crowd(kit, FLOOR, VISITORS)
    this.life = life
    this.root.add(this.bed.root, life.root, this.jellies.root, this.crowd.root)
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root))
    this.shaftMesh = shaftField()
    const geometry = this.shaftMesh.geometry
    this.shaftTop = geometry.attributes.iTop as T.InstancedBufferAttribute
    this.shaftBottom = geometry.attributes.iBottom as T.InstancedBufferAttribute
    this.shaftWidth = geometry.attributes.iWidth as T.InstancedBufferAttribute
    this.shaftPhase = geometry.attributes.iPhase as T.InstancedBufferAttribute
    this.root.add(this.shaftMesh)
  }

  static async load(kit: Kit): Promise<Aquarium> {
    const [life, , sand, sandNormal, grunge] = await Promise.all([
      SeaLife.load(kit),
      kit.add(['aquarium', 'people'], ['aquarium_signs', 'aquarium_leaf']),
      loadTexture('sand_c', 'color', true),
      loadTexture('sand_n', 'data', true),
      loadTexture('grunge', 'data', true),
    ])
    return new Aquarium(kit, life, sand, sandNormal, grunge)
  }

  update(frame: Frame): void {
    const { s, time, stretch } = frame
    this.life.update(frame)
    this.jellies.update(frame)
    const start = Math.floor((s - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) this.move(stretch)
    if (start !== this.start) this.lay(start, s + AHEAD)
    else this.bed.update()
    this.crowd.stroll(Math.max(s - BEHIND, stretch.from + MARGIN), Math.min(s + AHEAD, stretch.to - MARGIN), time, this.nearEnd)
    this.placeShafts(s)
  }

  private move(stretch: Stretch): void {
    this.stretch = stretch
    this.start = Number.NaN
    disposePanels(this.root, this.vaultPanels)
    disposePanels(this.root, this.galleryPanels)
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
    this.bed.lay(start, end, this.stretch)
    this.keep(this.vaultPanels, chunk, last)
    this.keep(this.galleryPanels, chunk, last)
    for (let k = chunk; k <= last; k++) {
      if (!this.vaultPanels.some(p => p.chunk === k)) this.pave(k)
      this.furnish(k)
    }
    for (const stamp of this.stamps.values()) stamp.commit()
    this.crowd.commit()
  }

  private keep(panels: Panel[], chunk: number, last: number): void {
    for (const panel of [...panels]) {
      if (panel.chunk >= chunk && panel.chunk <= last) continue
      this.root.remove(panel.mesh)
      panel.mesh.geometry.dispose()
      panels.splice(panels.indexOf(panel), 1)
    }
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    if (end <= start) return
    const vault = new T.Mesh(sweep(start * METER, end * METER, () => 0, VAULT_STRIPS, [0, 0, 0, 0], 1), this.glass)
    vault.position.z = -start
    vault.renderOrder = 10
    this.vaultPanels.push({ mesh: vault, chunk: k })
    this.root.add(vault)
    const gallery = new T.Mesh(sweep(start * METER, end * METER, () => 0, [{ x1: GALLERY_NEAR, y1: FLOOR, x2: GALLERY_FAR, y2: FLOOR }], [0, 0, 0, 0], 2), this.gallery)
    gallery.position.z = -start
    gallery.receiveShadow = true
    this.galleryPanels.push({ mesh: gallery, chunk: k })
    this.root.add(gallery)
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, height = 0): void {
    if (s < this.start || s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, s > this.nearEnd)
  }

  /** The 14 light shafts resettle, slot by slot, as the skater moves: each slot keeps the same place
   * in the world (so it never jumps) but the whole field reaches no farther than it has to. */
  private placeShafts(s: number): void {
    let i = 0
    for (const zone of SHAFT_ZONES) {
      for (let j = 0; j < zone.count; j++, i++) {
        const slot = Math.floor(s / zone.spacing) + j - Math.floor(zone.count / 2)
        const at = slot * zone.spacing + zone.spacing / 2
        const random = seeded(Math.imul(slot * 131 + i * 9973 + 61000, 2654435761))
        const across = zone.acrossMin + random() * (zone.acrossMax - zone.acrossMin)
        const tilt = (12 + random() * 6) * Math.PI / 180
        const azimuth = random() * Math.PI * 2
        const dx = Math.sin(tilt) * Math.cos(azimuth) * SHAFT_LENGTH
        const dz = Math.sin(tilt) * Math.sin(azimuth) * SHAFT_LENGTH
        const dy = -Math.cos(tilt) * SHAFT_LENGTH
        const cx = center(at) + across, cz = -at
        this.shaftTop.setXYZ(i, cx, zone.topY, cz)
        this.shaftBottom.setXYZ(i, cx + dx, zone.topY + dy, cz + dz)
        this.shaftWidth.setX(i, 1.2 + random() * 2.3)
        this.shaftPhase.setX(i, random() * Math.PI * 2)
      }
    }
    this.shaftTop.needsUpdate = true
    this.shaftBottom.needsUpdate = true
    this.shaftWidth.needsUpdate = true
    this.shaftPhase.needsUpdate = true
  }

  private furnish(k: number): void {
    const start = k * CHUNK
    const random = seeded(Math.imul(k + 70000, 2654435761))
    for (let i = 0; i < CHUNK / RIB_SPACING; i++) this.put('rib_arch', start + i * RIB_SPACING, 0)
    for (let i = 0; i < CHUNK / LAMP.spacing; i++) this.put('lamp_jelly', start + LAMP.offset + i * LAMP.spacing, LAMP.across)
    this.gallery_(k, start, random)
    this.reef(start, random)
  }

  /** Gallery furniture at a steady rhythm: a bench and a pillar in every chunk, a low wall and rail
   * along the outer glass, rope and brass posts at the edge of the track, and a warm shine every 20 m. */
  private gallery_(k: number, start: number, random: () => number): void {
    this.put('gallery_bench', start + 3 + random() * 3, 5.9 + random() * 0.4, LEFT)
    this.crowd.sit(start + 3.4, 5.95, TOWARD_GLASS, random, start + 3 > this.nearEnd)
    this.put('info_pillar', start + 9 + random() * 3, 9.0 + random() * 0.6)
    this.put('gallery_bench', start + 14 + random() * 3, 6.2 + random() * 0.4, LEFT)
    const tank = tankPosition(k)
    this.put('cylinder_tank', tank.s, tank.across)
    if (k % 3 === 0) this.put('touch_pool', start + 9, 6.6)
    if (k % 4 === 1) this.put('penguin_window', start + 12, 10.5)
    if (k % 4 === 2) this.put('souvenir_cart', start + 7, 7.2, TOWARD_GLASS)
    if (k % 4 === 2) this.put('planter_gallery', start + 7.8, 6.3)
    for (let i = 0; i < CHUNK / 2; i++) this.put('low_wall_rail', start + i * 2 + 1, 10.65, LEFT)
    for (let i = 0; i < CHUNK / 4; i++) this.put('rope_post', start + i * 4 + 1, 4.4, LEFT)
    const banners = ['banner_shark', 'banner_ray', 'banner_jelly', 'banner_tank'] as const
    this.put(banners[((k % banners.length) + banners.length) % banners.length], start + 10, 10.55, 0, 1, 2.4)
    for (const s of [start + 1.5, start + 6, start + 11, start + 16]) {
      if (random() > 0.6) continue
      this.crowd.stand(Math.floor(random() * 7), s, 6.4 + random() * 3, TOWARD_GLASS + (random() - 0.5) * 0.6, random, s > this.nearEnd)
    }
    if (random() < 0.6) this.crowd.chat(start + 14, 8.2, random, start + 14 > this.nearEnd)
  }

  /** What lies on the sea bed: something big now and then, where the reef leaves room for it, and small things near the glass. */
  private reef(start: number, random: () => number): void {
    const lies = (name: string, across: number, size: number): void => {
      const s = start + random() * CHUNK
      this.put(name, s, across, random() * 6.28, size, bedAt(s, across) - 0.15)
    }
    const feature = random()
    if (feature < 0.12) lies('shipwreck', -21 - random() * 3, 1)
    else if (feature < 0.24) lies('ruin_gate', -20 - random() * 3, 1.2)
    else if (feature < 0.36) lies('sub_pod', -20 - random() * 4, 1)
    if (random() < 0.25) lies('rock_arch', -23 - random() * 4, 1.3 + random() * 0.8)
    if (random() < 0.4) lies('clam_giant', -8 - random() * 4, 0.9 + random() * 0.4)
    for (let i = 0; i < 4; i++) lies('starfish', -5.2 - random() * 3, 1 + random() * 0.8)
  }
}

/** The tanks of the gallery between two points of the course. */
function tanksBetween(from: number, to: number): Tank[] {
  const tanks: Tank[] = []
  for (let k = Math.floor(from / CHUNK); k * CHUNK < to; k++) {
    const { s, across } = tankPosition(k)
    tanks.push({ position: new T.Vector3(center(s) + across, FLOOR, -s), radius: 0.85, height: 4.1 })
  }
  return tanks
}

const SHAFT_COUNT = 14
const SHAFT_LENGTH = 16

/** Where the light shafts live: outside the near and far glass, and a few above the roof. Never
 * inside the hall itself, so they never compete with the reef or the gallery for attention. */
const SHAFT_ZONES: readonly { acrossMin: number; acrossMax: number; topY: number; spacing: number; count: number }[] = [
  { acrossMin: -22, acrossMax: -7, topY: VAULT_APEX + 1.5, spacing: 20, count: 5 },
  { acrossMin: 13, acrossMax: 20, topY: VAULT_APEX + 1.5, spacing: 20, count: 5 },
  { acrossMin: -2, acrossMax: 4, topY: VAULT_APEX + 8, spacing: 34, count: 4 },
]

/** One instanced mesh, one draw call: 14 flat quads that turn around their own long axis to always
 * face the camera, like true light shafts seen from any angle, each fading at both ends, across its
 * width, and within 7 m of the camera so it never washes out the view when she skates through one. */
const shaftShader = {
  vertexShader: /* glsl */`
    attribute vec3 iTop;
    attribute vec3 iBottom;
    attribute float iWidth;
    attribute float iPhase;
    varying float vAcross;
    varying float vAlong;
    varying float vPhase;
    varying vec3 vWorldPos;
    void main() {
      vec3 axis = iBottom - iTop;
      vec3 axisN = axis / max(length(axis), 0.001);
      vec3 mid = mix(iTop, iBottom, 0.5);
      vec3 toCam = cameraPosition - mid;
      vec3 crossV = cross(axisN, toCam);
      float crossLen = length(crossV);
      vec3 side = crossLen > 0.001 ? crossV / crossLen : vec3(1.0, 0.0, 0.0);
      float t = position.y + 0.5;
      vec3 base = mix(iTop, iBottom, t);
      vec3 worldPos = base + side * (position.x * iWidth);
      vAcross = position.x;
      vAlong = t;
      vPhase = iPhase;
      vWorldPos = worldPos;
      gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
    }`,
  fragmentShader: /* glsl */`
    varying float vAcross;
    varying float vAlong;
    varying float vPhase;
    varying vec3 vWorldPos;
    uniform float uTime;
    uniform float uDusk;
    void main() {
      float widthFade = exp(-vAcross * vAcross * 10.0) * (1.0 - smoothstep(0.3, 0.5, abs(vAcross)));
      float lengthFade = smoothstep(0.0, 0.18, vAlong) * (1.0 - smoothstep(0.55, 1.0, vAlong));
      float flicker = 0.85 + 0.15 * sin(uTime * 0.35 + vPhase);
      float camFade = smoothstep(0.0, 7.0, length(cameraPosition - vWorldPos));
      vec3 dayColor = vec3(0.78, 0.97, 0.95);
      vec3 nightColor = vec3(0.62, 0.5, 0.96);
      vec3 color = mix(dayColor, nightColor, uDusk);
      float peak = mix(0.16, 0.053, uDusk);
      float alpha = peak * widthFade * lengthFade * flicker * camFade;
      gl_FragColor = vec4(color, alpha);
    }`,
}

function shaftField(): T.Mesh {
  const base = new T.PlaneGeometry(1, 1, 1, 10)
  const geometry = new T.InstancedBufferGeometry()
  geometry.index = base.index
  geometry.attributes.position = base.attributes.position
  geometry.instanceCount = SHAFT_COUNT
  geometry.setAttribute('iTop', new T.InstancedBufferAttribute(new Float32Array(SHAFT_COUNT * 3), 3))
  geometry.setAttribute('iBottom', new T.InstancedBufferAttribute(new Float32Array(SHAFT_COUNT * 3), 3))
  geometry.setAttribute('iWidth', new T.InstancedBufferAttribute(new Float32Array(SHAFT_COUNT), 1))
  geometry.setAttribute('iPhase', new T.InstancedBufferAttribute(new Float32Array(SHAFT_COUNT), 1))
  geometry.boundingSphere = new T.Sphere(new T.Vector3(), 1e4)
  const material = new T.ShaderMaterial({
    ...shaftShader, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    uniforms: { uTime: atmosphere.uTime, uDusk: atmosphere.uDusk },
  })
  const mesh = new T.Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 20
  return mesh
}
