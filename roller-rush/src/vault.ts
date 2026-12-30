import * as T from 'three'
import { weather } from './atmosphere.ts'
import { HALL, Headroom, KNOT, POWER } from './headroom.ts'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Frame } from './scenery.ts'

/** How far down the glass reaches on the side of the reef, where she sees below the deck. */
const FOOT = -4
/** Metres from one rib to the next, and every so many of them one glows in another colour. */
const RIB = 2 * KNOT
const ACCENT = 4
/** Metres of glass in one pane, and how far the hall is laid out. */
const PANE = 20
const BEHIND = 12
export const AHEAD = 180
const PANES = Math.ceil((BEHIND + AHEAD) / PANE) + 2
/** Ribs that stand closer to the end of the place would show inside a tunnel. */
const MARGIN = 3
/** Points of a pane along the course and across the roof. */
const ROWS = 14
const COLUMNS = 32

/** Points of the arch from the left foot to the right one: metres across, and the height as a share of the highest point. */
const ARCH = Array.from({ length: COLUMNS - 1 }, (_, i) => {
  const a = Math.PI * i / (COLUMNS - 2), c = Math.cos(a)
  return { x: (HALL.left + HALL.right) / 2 - Math.sign(c) * Math.abs(c) ** (2 / POWER) * (HALL.right - HALL.left) / 2, share: Math.sin(a) ** (2 / POWER) }
})

/** Glass that must not hide the sea behind it: clear head-on, a mirror only along the walls, with faint joints and drops. */
function glassMaterial(grunge: T.Texture): T.Material {
  const material = weather(new T.MeshStandardMaterial({ color: 0xcdeeea, roughness: 0.04, metalness: 0, side: T.DoubleSide }), {
    key: 'aquarium-glass', uniforms: { uGrunge: { value: grunge } },
    fragmentPars: 'uniform sampler2D uGrunge;',
    surface: /* glsl */`
      vec3 worldNormal = inverseTransformDirection(normalize(vNormal), viewMatrix);
      vec3 viewDir = normalize(cameraPosition - vWorld);
      float facing = abs(dot(viewDir, worldNormal));
      float fresnel = 0.02 + 0.5 * pow(max(0.0, 1.0 - facing), 5.0);
      vec3 sky = skyGradient(reflect(-viewDir, worldNormal));
      float along = -vWorld.z;
      float rib = 1.0 - smoothstep(0.0, 0.12, abs(mod(along + ${(RIB / 2).toFixed(2)}, ${RIB.toFixed(2)}) - ${(RIB / 2).toFixed(2)}));
      float band = 1.0 - smoothstep(0.0, 0.05, abs(mod(vWorld.y + 0.9, 1.8) - 0.9));
      float joints = max(rib * 0.25, band * 0.12) * (1.0 - smoothstep(12.0, 40.0, distance(vWorld, cameraPosition)));
      vec3 speck = texture2D(uGrunge, vWorld.xz * 1.8 + vWorld.y * 0.6).rgb;
      float drop = smoothstep(0.82, 0.98, speck.g) * 0.4;
      surfaceRoughness = clamp(0.04 + joints * 0.2 + drop * 0.25, 0.02, 0.4);
      occlusion = 1.0;
      glow = ripplesAt(vWorld) * uRipples * vec3(0.55, 0.95, 0.9) * 0.3;
      diffuseColor.rgb = mix(mix(vec3(1.0), vec3(0.86, 0.97, 0.96), joints * 0.6 + drop * 0.3), sky, clamp(fresnel * 1.3 + drop * 0.2, 0.0, 0.7));
      // Real transparency, not the mirror of the picture, which takes the ground for flat.
      diffuseColor.a = clamp(fresnel * 0.7 + joints * 0.12 + drop * 0.1 + 0.05, 0.0, 0.85);
    `,
  })
  material.transparent = true
  material.depthWrite = false
  return material
}

type Pane = { mesh: T.Mesh; chunk: number; start: number; end: number }

/** The glass over the hall. It rises wherever the track does, and swells into a dome above a loop. */
export class Vault {
  readonly root = new T.Group()
  private readonly headroom = new Headroom()
  private readonly panes: readonly Pane[]
  private readonly ribs: readonly [plain: Stamp, accent: Stamp]
  private stretch: Stretch = { from: 0, to: 0 }
  private readonly matrix = new T.Matrix4()
  private readonly at = new T.Vector3()
  private readonly turn = new T.Quaternion()
  private readonly up = new T.Vector3(0, 1, 0)
  private readonly size = new T.Vector3()

  constructor(kit: Kit, grunge: T.Texture) {
    const material = glassMaterial(grunge), faces: number[] = []
    for (let i = 0; i < ROWS - 1; i++) {
      for (let j = 0; j < COLUMNS - 1; j++) {
        const a = i * COLUMNS + j, b = a + COLUMNS
        faces.push(a, b, a + 1, a + 1, b, b + 1)
      }
    }
    const index = new T.BufferAttribute(new Uint16Array(faces), 1)
    this.panes = Array.from({ length: PANES }, () => {
      const geometry = new T.BufferGeometry()
      for (const name of ['position', 'normal']) geometry.setAttribute(name, new T.BufferAttribute(new Float32Array(ROWS * COLUMNS * 3), 3))
      geometry.setIndex(index)
      const mesh = new T.Mesh(geometry, material)
      mesh.renderOrder = 10
      mesh.frustumCulled = false
      this.root.add(mesh)
      return { mesh, chunk: Number.NaN, start: 0, end: 0 }
    })
    const count = Math.ceil((BEHIND + AHEAD + PANE) / RIB)
    this.ribs = [new Stamp(kit.asset('vault_rib'), count, this.root), new Stamp(kit.asset('vault_rib_accent'), Math.ceil(count / ACCENT) + 1, this.root)]
  }

  /** Metres by which the roof is higher than on flat ground. */
  readonly rise = (s: number): number => this.headroom.at(s)

  /** Call it once per frame, and with `fresh` when `start`, from where the hall is laid out, is another one. */
  update(frame: Frame, start: number, nearEnd: number, fresh: boolean): void {
    const { anchor, dt, stretch } = frame, from = Math.max(start, stretch.from), to = Math.min(anchor + AHEAD, stretch.to)
    if (stretch !== this.stretch) {
      this.stretch = stretch
      for (const pane of this.panes) pane.chunk = Number.NaN
    }
    if (fresh) this.headroom.measure(from, to, frame)
    const changed = this.headroom.ease(dt)
    if (!fresh && changed.length === 0) return
    this.lay(from, to, changed)
    this.stand(Math.max(from, stretch.from + MARGIN), Math.min(to, stretch.to - MARGIN), nearEnd)
  }

  private lay(from: number, to: number, changed: readonly number[]): void {
    for (const { mesh } of this.panes) mesh.visible = false
    for (let chunk = Math.floor(from / PANE); chunk * PANE < to; chunk++) {
      const pane = this.panes[((chunk % PANES) + PANES) % PANES], start = Math.max(chunk * PANE, this.stretch.from), end = Math.min((chunk + 1) * PANE, this.stretch.to)
      if (end <= start) continue
      pane.mesh.visible = true
      if (pane.chunk === chunk && !changed.some(s => s > start - 2 * KNOT && s < end + 2 * KNOT)) continue
      Object.assign(pane, { chunk, start, end })
      this.bend(pane)
    }
  }

  private bend({ mesh, start, end }: Pane): void {
    const position = mesh.geometry.getAttribute('position'), normal = mesh.geometry.getAttribute('normal'), along = new T.Vector3(), across = new T.Vector3()
    mesh.position.z = -start
    for (let i = 0; i < ROWS; i++) {
      const s = start + (end - start) * i / (ROWS - 1), high = HALL.apex + this.rise(s), climb = this.rise(s + 0.5) - this.rise(s - 0.5), drift = center(s + 0.5) - center(s - 0.5)
      for (let j = 0; j < COLUMNS; j++) {
        // The first point is the foot below the deck, and the last one stands on the floor of the gallery.
        const n = i * COLUMNS + j, at = Math.max(0, j - 1), { x, share } = ARCH[at], before = ARCH[Math.max(0, at - 1)], after = ARCH[Math.min(ARCH.length - 1, at + 1)]
        position.setXYZ(n, center(s) + x, j === 0 ? FOOT : j === COLUMNS - 1 ? FLOOR : share * high, start - s)
        along.set(drift, share * climb, -1)
        across.set(after.x - before.x, (after.share - before.share) * high, 0)
        // It faces into the hall.
        across.crossVectors(along, across).normalize()
        normal.setXYZ(n, across.x, across.y, across.z)
      }
    }
    position.needsUpdate = normal.needsUpdate = true
  }

  /** Every rib is stretched to the height that the roof has there. */
  private stand(from: number, to: number, nearEnd: number): void {
    for (const stamp of this.ribs) stamp.clear()
    for (let i = Math.ceil(from / RIB); i * RIB < to; i++) {
      const s = i * RIB
      this.turn.setFromAxisAngle(this.up, heading(s))
      this.matrix.compose(this.at.set(center(s), 0, -s), this.turn, this.size.set(1, 1 + this.rise(s) / HALL.apex, 1))
      this.ribs[i % ACCENT ? 0 : 1].add(this.matrix, s > nearEnd)
    }
    for (const stamp of this.ribs) stamp.commit()
  }
}
