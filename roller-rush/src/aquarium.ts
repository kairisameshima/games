import * as T from 'three'
import { atmosphere, LAMP, weather } from './atmosphere.ts'
import { METER, seeded } from './course.ts'
import { Crowd, VISITORS } from './crowd.ts'
import { Edges } from './edges.ts'
import { Exhibits } from './exhibits.ts'
import { HALL } from './headroom.ts'
import { Jellies, type Tank } from './jellies.ts'
import { Stamp, type Kit } from './kit.ts'
import { loadTexture } from './library.ts'
import { ornamentsBetween } from './ornaments.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Frame, type Scenery } from './scenery.ts'
import { bedAt, SeaBed } from './seabed.ts'
import { SeaLife } from './sealife.ts'
import { sweep } from './sweep.ts'
import { AHEAD, Vault } from './vault.ts'

const CHUNK = 20
/** Metres of the wall below the gallery in one piece, and of the foot of the glass. */
const WALL = 3.5
const PLINTH = 4
const STEP = 10
const BEHIND = 12
const MARGIN = 3
/** Chunks behind the part that is laid out which are kept, because she may look back from a loop. */
const KEPT = 2
const NEAR = 64

/** The floor of the gallery, in metres from the middle of the track. */
const GALLERY_NEAR = 4.16
const GALLERY_FAR = HALL.right
const LEFT = Math.PI / 2
const TOWARD_TRACK = -Math.PI / 2
/** By how much the strollers keep closer to the track than elsewhere, because shops stand behind them. */
const SHIFT = -0.85
/** The line of the shops, and of the foot of the glass behind them. */
const SHOPS = 8.35
const PLINTHS = 10.42

/** What stands in the gallery, one line for every chunk, and then all over again: metres along the chunk and from the track, and the turn. */
type Spot = readonly [name: string, along: number, across?: number, yaw?: number]
const PLAN: readonly (readonly Spot[])[] = [
  [['octo_shop', 5.2], ['blub_table', 11.4, 7.9, 0.4], ['blub_table', 14.2, 8.9, 2]],
  [['penguin_house', 6.4, 7.95], ['wave_bench', 13.4, 8.9], ['screen_pillar', 11.2, 7.6, 0]],
  [['photo_shark', 4.4, 8.7], ['wave_bench', 11.6, 8.9], ['poster_stand', 15.2, 9.4]],
  [['sushi_bar', 4.8, 8.6], ['screen_pillar', 9.4, 7.6, 0], ['blub_table', 13.4, 8.6, 1.2]],
  [['octo_wall', 5.4, 9.3], ['wave_bench', 12.4, 8.9], ['poster_stand', 15.4, 9.4]],
  [['blub_bar', 4.4, 8.6], ['blub_table', 9.2, 7.9, 0.2], ['blub_table', 11.8, 8.9, 1.4], ['blub_table', 14.4, 7.8, 2.6]],
]
/** In this chunk of the plan a whale hangs from the roof, if that is not higher than its wires are long. */
const BONES = { chunk: 2, along: 9, across: 6.4, height: 6.4, slack: 0.8 }

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  lamp_jelly: 26, cylinder_tank: 18, starfish: 60, octo_shop: 4, blub_table: 16, penguin_house: 4, wave_bench: 10, screen_pillar: 7, photo_shark: 4, poster_stand: 7, sushi_bar: 4, octo_wall: 4, blub_bar: 4,
  whale_bones: 4, sea_plinth_a: 32, sea_plinth_b: 32, tank_castle: 3, treasure_chest: 4, galleon: 3, old_diver: 3, temple: 3,
}

/** Where the tank in chunk `k` stands, independent of any other random draw in that chunk. */
function tankPosition(k: number): { s: number; across: number } {
  const random = seeded(Math.imul(k + 71000, 2654435761))
  return { s: k * CHUNK + 17.5 + random() * 2, across: 9.9 + random() * 0.4 }
}

/** The floor of the gallery: stone in dark and light waves, as on an old promenade by the sea, polished until it mirrors everything. After dark a line of light runs along every wave. */
function galleryMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial({ roughness: 0.2 }), {
    key: 'aquarium-gallery', uniforms,
    vertexPars: 'attribute vec2 deckAt; varying vec2 vDeck;',
    displace: 'vDeck = deckAt;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      uniform sampler2D uGrunge;
      float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }`,
    surface: /* glsl */`
      float o = vDeck.x - ${GALLERY_NEAR.toFixed(2)}, along = vDeck.y;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.08, along * 0.055)).rgb;
      // The waves come in time with the ribs above them.
      float wave = (o + 0.42 * sin(along * ${(2 * Math.PI / 7).toFixed(4)}) + 0.14 * sin(along * ${(6 * Math.PI / 7).toFixed(4)} + 1.0)) / 1.62;
      float side = abs(fract(wave) - 0.5) * 2.0, blur = max(fwidth(wave) * 2.0, 0.02);
      float light = smoothstep(0.5 - blur, 0.5 + blur, side);
      vec2 chip = floor(vDeck / 0.09);
      float grain = mix(rnd(chip), 0.5, clamp(fwidth(along) * 14.0, 0.0, 1.0));
      vec3 dark = mix(vec3(0.012, 0.070, 0.095), vec3(0.020, 0.110, 0.130), grain), pale = mix(vec3(0.42, 0.50, 0.48), vec3(0.60, 0.66, 0.61), grain);
      float caustic = ripplesAt(vec3(vWorld.x, 0.0, vWorld.z)) * uRipples;
      diffuseColor.rgb = mix(dark, pale, light) * mix(0.8, 1.12, grime.r) * (1.0 + 0.25 * caustic);
      surfaceRoughness = clamp(0.06 + grime.g * 0.1 + 0.05 * light, 0.03, 0.24);
      occlusion = 0.72 + 0.28 * smoothstep(0.0, 0.5, o);
      slope = vec2(0.0);
      float line = 1.0 - smoothstep(0.03, 0.03 + blur * 1.5, abs(side - 0.5)), pulse = 0.55 + 0.45 * sin(along * 0.45 - uTime * 1.6 + floor(wave) * 2.1);
      vec3 neon = mix(vec3(0.25, 1.0, 0.95), vec3(1.0, 0.35, 0.8), mod(floor(wave + 0.5), 2.0));
      glow = neon * line * pulse * (0.10 + 1.15 * uDusk) + caustic * 0.08 * vec3(0.4, 0.9, 1.0);`,
    mirror: '0.34',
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
  private readonly vault: Vault
  private readonly gallery: T.Material
  private readonly stamps = new Map<string, Stamp>()
  private readonly galleryPanels: Panel[] = []
  private readonly crowd: Crowd
  private readonly life: SeaLife
  private readonly exhibits: Exhibits
  private readonly edges: Edges
  private readonly jellies: Jellies
  private readonly bed: SeaBed
  private readonly shaftMesh: T.Mesh
  private readonly shaftTop: T.InstancedBufferAttribute
  private readonly shaftBottom: T.InstancedBufferAttribute
  private readonly shaftWidth: T.InstancedBufferAttribute
  private readonly shaftPhase: T.InstancedBufferAttribute
  private start = Number.NaN
  private stretch: Stretch = { from: 0, to: 0 }

  private constructor(kit: Kit, sand: T.Texture, sandNormal: T.Texture, grunge: T.Texture) {
    this.vault = new Vault(kit, grunge)
    this.gallery = galleryMaterial({ uGrunge: { value: grunge } })
    this.bed = new SeaBed(sand, sandNormal, grunge)
    this.crowd = new Crowd(kit, FLOOR, VISITORS, SHIFT)
    this.exhibits = new Exhibits(kit)
    this.life = new SeaLife(kit, this.vault.rise)
    this.jellies = new Jellies(tanksBetween, this.vault.rise)
    this.root.add(this.vault.root, this.bed.root, this.life.root, this.jellies.root, this.crowd.root, this.exhibits.root)
    this.edges = new Edges(kit, this.root, {
      // On the side of the reef there is only glass.
      rail: 'hall_rail', across: 4.4, post: 'hall_post', sign: 'hall_name', drop: 0.62, sides: () => [1],
      others: { pool_wall: 200, pool_wall_marks: 60 },
      furnish: ({ from, to }, put) => {
        const count = Math.ceil((to - from) / WALL) + 1
        for (let i = 0; i < count; i++) put(i === 1 ? 'pool_wall_marks' : 'pool_wall', (from + to) / 2 + (i - (count - 1) / 2) * WALL, GALLERY_NEAR + 0.04, FLOOR, TOWARD_TRACK)
      },
    })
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
    const [, sand, sandNormal, grunge] = await Promise.all([
      kit.add(['aquarium', 'oceanarium', 'sealife', 'people'], ['aquarium_signs', 'oceanarium_signs']),
      loadTexture('sand_c', 'color', true),
      loadTexture('sand_n', 'data', true),
      loadTexture('grunge', 'data', true),
    ])
    return new Aquarium(kit, sand, sandNormal, grunge)
  }

  update(frame: Frame): void {
    const { anchor, time, stretch } = frame
    const start = Math.floor((anchor - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) this.move(stretch)
    const fresh = start !== this.start
    if (fresh) this.lay(start, anchor + AHEAD)
    else this.bed.update()
    this.vault.update(frame, start, this.nearEnd, fresh)
    this.edges.update(frame.gaps(), start, this.nearEnd, stretch)
    this.exhibits.update(frame)
    // Both keep above the roof.
    this.life.update(frame)
    this.jellies.update(frame)
    this.crowd.stroll(Math.max(anchor - BEHIND, stretch.from + MARGIN), Math.min(anchor + AHEAD, stretch.to - MARGIN), time, this.nearEnd)
    this.placeShafts(frame.s)
  }

  private move(stretch: Stretch): void {
    this.stretch = stretch
    this.start = Number.NaN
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
    this.keep(this.galleryPanels, chunk - KEPT, last)
    for (let k = chunk; k <= last; k++) {
      if (!this.galleryPanels.some(p => p.chunk === k)) this.pave(k)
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
    const gallery = new T.Mesh(sweep(start * METER, end * METER, () => 0, [{ x1: GALLERY_NEAR, y1: FLOOR, x2: GALLERY_FAR, y2: FLOOR }], [0, 0, 0, 0], 2), this.gallery)
    gallery.position.z = -start
    gallery.receiveShadow = true
    this.galleryPanels.push({ mesh: gallery, chunk: k })
    this.root.add(gallery)
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, height = FLOOR): void {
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
    const start = k * CHUNK, random = seeded(Math.imul(k + 70000, 2654435761)), plan = ((k % PLAN.length) + PLAN.length) % PLAN.length
    for (let i = 0; i < CHUNK / LAMP.spacing; i++) this.put('lamp_jelly', start + LAMP.offset + i * LAMP.spacing, LAMP.across)
    for (const [name, along, across = SHOPS, yaw = TOWARD_TRACK] of PLAN[plan]) this.put(name, start + along, across, yaw)
    if (plan === BONES.chunk && this.vault.rise(start + BONES.along) < BONES.slack) this.put('whale_bones', start + BONES.along, BONES.across, TOWARD_TRACK, 1, FLOOR + BONES.height)
    const tank = tankPosition(k)
    this.put('cylinder_tank', tank.s, tank.across)
    for (let i = 0; i < CHUNK / PLINTH; i++) this.put(i % 2 ? 'sea_plinth_a' : 'sea_plinth_b', start + (i + 0.5) * PLINTH, PLINTHS, TOWARD_TRACK)
    this.visitors(start, PLAN[plan], random)
    for (let i = 0; i < 4; i++) {
      const s = start + random() * CHUNK, across = -5.2 - random() * 3
      this.put('starfish', s, across, random() * 6.28, 1 + random() * 0.8, bedAt(s, across) - 0.15)
    }
    for (const { name, s, across, yaw, size } of ornamentsBetween(start, start + CHUNK)) this.put(name, s, across, yaw, size, bedAt(s, across) - 0.12)
  }

  /** People at everything that there is to see, and some on the benches. */
  private visitors(start: number, spots: readonly Spot[], random: () => number): void {
    const far = (s: number): boolean => s > this.nearEnd
    for (const [name, along, across = SHOPS] of spots) {
      const s = start + along
      if (name === 'wave_bench') {
        for (const seat of [-0.8, 0.5]) if (random() < 0.7) this.crowd.sit(s + seat, across, TOWARD_TRACK, random, far(s))
        continue
      }
      if (name === 'blub_table' || name === 'screen_pillar' || name === 'poster_stand') continue
      // They look at it, and one of them has turned around for whoever comes by on skates.
      for (const [i, beside] of [-1.5, -0.2, 1.2].entries()) if (random() < 0.62) this.crowd.stand(Math.floor(random() * 7) + i, s + beside, across - 0.95 - random() * 0.35, (i === 1 ? TOWARD_TRACK : LEFT) + (random() - 0.5) * 0.6, random, far(s))
    }
    if (random() < 0.7) this.crowd.stand(Math.floor(random() * 7), start + 16.4, 5.4 + random() * 0.3, TOWARD_TRACK, random, far(start + 16))
    if (random() < 0.6) this.crowd.chat(start + 16.6, 8.4, random, far(start + 16))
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
  { acrossMin: -22, acrossMax: -7, topY: HALL.apex + 1.5, spacing: 20, count: 5 },
  { acrossMin: 13, acrossMax: 20, topY: HALL.apex + 1.5, spacing: 20, count: 5 },
  { acrossMin: -2, acrossMax: 4, topY: HALL.apex + 8, spacing: 34, count: 4 },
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
