import * as T from 'three'
import { atmosphere, perPlace, TUNNEL_RINGS, weather } from './atmosphere.ts'
import type { Kit } from './kit.ts'
import { CLIMATES } from './moods.ts'
import { center, heading } from './path.ts'
import { tunnelAfter, VENUES, type Venue } from './route.ts'

/** The tube in cross-section, in metres: straight walls and a round vault, down to below the lowest deck. It fits the opening of every entrance. */
const HALF_WIDTH = 4.2
const WALL_TOP = 2.2
const VAULT = 3.7
const BOTTOM = -1.3
const VAULT_STEPS = 18
/** Metres between two rings of vertices along the tube. */
const RESOLUTION = 0.8
/** Metres by which the tube begins inside the entrance, and by which the curtain hangs before its end. */
const OVERLAP = 0.6
const CURTAIN_INSET = 0.4

/** Light inside the tunnel that leads to a place, as radiance of its rings. */
const LIGHTS: Readonly<Record<Venue, T.Color>> = { pier: new T.Color(9.5, 4.6, 2.1), school: new T.Color(9, 5.6, 3.4), aquarium: new T.Color(2, 7.4, 9.4), brooklyn: new T.Color(9.4, 6, 2.2) }

/** Points of the cross-section from the left foot over the top to the right foot, and how far each is along it. */
function profile(): { x: number; y: number; along: number }[] {
  const points: { x: number; y: number; along: number }[] = [{ x: -HALF_WIDTH, y: BOTTOM, along: 0 }]
  for (let i = 0; i <= VAULT_STEPS; i++) {
    const a = Math.PI * (1 - i / VAULT_STEPS)
    points.push({ x: HALF_WIDTH * Math.cos(a), y: WALL_TOP + VAULT * Math.sin(a), along: 0 })
  }
  points.push({ x: HALF_WIDTH, y: BOTTOM, along: 0 })
  for (const [i, point] of points.entries()) if (i) point.along = points[i - 1].along + Math.hypot(point.x - points[i - 1].x, point.y - points[i - 1].y)
  return points
}

/** The inside of the tube, with a floor on both sides of the track. */
function tube(from: number, to: number): T.BufferGeometry {
  const points = profile(), positions: number[] = [], normals: number[] = [], at: number[] = [], faces: number[] = []
  const steps = Math.ceil((to - from) / RESOLUTION), row = points.length + 2
  for (let i = 0; i <= steps; i++) {
    const s = from + (to - from) * i / steps, middle = center(s)
    for (const [j, { x, y, along }] of points.entries()) {
      const before = points[Math.max(0, j - 1)], after = points[Math.min(points.length - 1, j + 1)]
      const normal = new T.Vector2(after.y - before.y, before.x - after.x).normalize()
      positions.push(middle + x, y, from - s)
      normals.push(normal.x, normal.y, 0)
      at.push(along, s)
    }
    for (const side of [1, -1]) {
      positions.push(middle + side * HALF_WIDTH, BOTTOM, from - s)
      normals.push(0, 1, 0)
      at.push(-1, s)
    }
    if (!i) continue
    const a = (i - 1) * row, b = i * row
    for (let j = 0; j < points.length - 1; j++) faces.push(a + j, a + j + 1, b + j, b + j, a + j + 1, b + j + 1)
    const right = points.length, left = right + 1
    faces.push(a + right, b + right, a + left, a + left, b + right, b + left)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('wallAt', new T.Float32BufferAttribute(at, 2))
  geometry.setIndex(faces)
  return geometry
}

/** What the lamps show on the way to each place: sparks that run ahead over the sea, falling confetti, rising bubbles, and the lights of trains in the colours of their lines. */
const SHAPES: Readonly<Record<Venue, string>> = {
  pier: 'ahead = 5.0; grid.y = 2.4; squeeze = vec2(2.6, 0.55);',
  school: 'fall = 1.0;',
  aquarium: 'fall = -1.0; hollow = true;',
  brooklyn: 'ahead = 11.0; grid = vec2(0.7, 5.0); squeeze = vec2(1.7, 0.16);',
}
const COLOURS: Readonly<Record<Venue, string>> = {
  pier: 'color = mix(vec3(1.0, 0.36, 0.16), vec3(1.0, 0.72, 0.3), r.y); tide = vec3(0.1, 0.7, 0.8);',
  school: 'color = r.y < 0.25 ? vec3(1.0, 0.16, 0.12) : r.y < 0.5 ? vec3(1.0, 0.68, 0.08) : r.y < 0.75 ? vec3(0.12, 0.5, 1.0) : vec3(1.0, 0.9, 0.82); tide = vec3(0.9, 0.3, 0.1);',
  aquarium: 'color = mix(vec3(0.05, 0.4, 0.9), vec3(0.3, 1.0, 0.9), r.y); tide = vec3(0.1, 0.5, 1.0);',
  brooklyn: 'color = r.y < 0.25 ? vec3(1.0, 0.62, 0.05) : r.y < 0.5 ? vec3(0.08, 0.3, 1.0) : r.y < 0.75 ? vec3(1.0, 0.1, 0.07) : vec3(0.08, 0.8, 0.26);',
}

/** Dark panels between rings of light, covered with small lamps that show what lies ahead. */
function wallMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial({ side: T.DoubleSide }), {
    key: 'tunnel', uniforms,
    vertexPars: 'attribute vec2 wallAt; varying vec2 vWall;',
    displace: 'vWall = wallAt;',
    fragmentPars: /* glsl */`
      varying vec2 vWall;
      uniform float uNext;
      vec3 random3(vec2 p) { return fract(sin(vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)))) * 43758.5453); }
      // Shapes that drift around the vault, one in every cell of a grid.
      vec3 show(vec2 p) {
        // How fast they fall and run ahead, how large their cells are, and how much a shape is squeezed in both directions.
        float fall = 0.0, ahead = 0.0;
        vec2 grid = vec2(0.95), squeeze = vec2(1.0);
        bool hollow = false;
        ${perPlace(SHAPES, 'uNext')}
        float height = min(p.x, ${(profile().at(-1)!.along).toFixed(3)} - p.x);
        vec2 q = vec2(height + fall * uTime * 1.3, p.y - uTime * ahead) / grid;
        vec2 cell = floor(q);
        vec3 r = random3(cell + step(p.x, ${(profile().at(-1)!.along / 2).toFixed(3)}) * 57.0);
        vec2 d = (fract(q) - 0.5 - (r.xy - 0.5) * 0.5) * grid;
        float size = 0.14 + 0.2 * r.z;
        float disc = length(d * squeeze);
        float shape = hollow ? (1.0 - smoothstep(0.03, 0.075, abs(disc - size))) : (1.0 - smoothstep(size - 0.07, size, disc));
        // The colour of a shape, and of the wave along both walls. Without one there is no wave.
        vec3 color, tide = vec3(0.0);
        ${perPlace(COLOURS, 'uNext')}
        float wave = (1.0 - smoothstep(0.0, 0.2, abs(height - 1.6 - 0.5 * sin(p.y * 0.55 - uTime * 2.4) - 0.25 * sin(p.y * 1.3 - uTime * 3.1))));
        return shape * color + wave * 0.7 * tide;
      }`,
    surface: /* glsl */`
      float around = vWall.x, along = vWall.y - uTunnel.x;
      float ring = abs(fract(along / ${TUNNEL_RINGS.spacing.toFixed(1)} + 0.5) - 0.5) * ${TUNNEL_RINGS.spacing.toFixed(1)};
      // Lights run ahead of her, toward the end.
      float runner = 0.45 + 0.55 * smoothstep(0.55, 1.0, fract(along * 0.055 - uTime * 1.25));
      float strip = (1.0 - smoothstep(0.06, 0.085, ring)) * step(0.0, around);
      float frame = (1.0 - smoothstep(0.2, 0.24, ring));
      vec2 dot2 = vec2(around, along) / 0.115;
      vec2 lampCell = (floor(dot2) + 0.5) * 0.115;
      float bulb = (1.0 - smoothstep(0.24, 0.42, length(fract(dot2) - 0.5)));
      float screen = (1.0 - frame) * step(1.5, around) * step(around, ${(profile().at(-1)!.along - 1.5).toFixed(3)});
      // The single lamps blend into a surface before they are smaller than a pixel.
      float blur = clamp(max(fwidth(dot2.x), fwidth(dot2.y)) * 1.2, 0.0, 1.0);
      vec3 picture = show(lampCell);
      diffuseColor.rgb = mix(vec3(0.035, 0.035, 0.055), vec3(0.3, 0.31, 0.36), frame * (1.0 - strip));
      surfaceMetal = frame;
      surfaceRoughness = mix(0.34, 0.28, frame);
      glow = uTunnelLight * strip * runner * 0.55 + picture * screen * mix(bulb, 0.33, blur) * 2.1;`,
  })
}

/** Daylight at the end, too bright to see through until the place behind it is there. */
function curtainMaterial(): T.ShaderMaterial {
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uColor: { value: new T.Color() }, uShare: { value: 1 } },
    vertexShader: 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      varying vec2 vAt;
      uniform vec3 uColor;
      uniform float uShare;
      void main() {
        float core = (1.0 - smoothstep(0.0, 0.75, length((vAt - vec2(0.5, 0.42)) * vec2(1.0, 0.9))));
        gl_FragColor = vec4(uColor * (0.8 + 0.6 * core), uShare);
      }`,
  })
}

/** Leads from one place to the next: the entrance of the place ahead, a tube with lights, and a curtain of daylight at its end. */
export class Tunnel {
  readonly root = new T.Group()
  private readonly next = { value: 0 }
  private readonly walls: T.Mesh
  private readonly curtain: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>
  /** The entrance of every place that is open. */
  private readonly fronts = new Map<Venue, T.Object3D>()

  constructor() {
    this.walls = new T.Mesh(tube(0, 1), wallMaterial({ uNext: this.next }))
    this.walls.receiveShadow = true
    this.curtain = new T.Mesh(new T.PlaneGeometry(HALF_WIDTH * 2, WALL_TOP + VAULT - BOTTOM).translate(0, (WALL_TOP + VAULT + BOTTOM) / 2, 0), curtainMaterial())
    this.root.add(this.walls, this.curtain)
    this.root.visible = false
  }

  /** Gets the entrance of a place ready. */
  furnish(venue: Venue, kit: Kit): void {
    const front = kit.mesh(`${venue}_facade`)
    front.visible = false
    this.fronts.set(venue, front)
    this.root.add(front)
  }

  /** Builds the tunnel at the end of a leg. */
  build(leg: number, venue: Venue): void {
    const { from, to } = tunnelAfter(leg)
    this.walls.geometry.dispose()
    this.walls.geometry = tube(from + OVERLAP, to)
    this.walls.position.z = -from - OVERLAP
    this.curtain.position.set(center(to), 0, CURTAIN_INSET - to)
    this.curtain.rotation.y = heading(to)
    for (const [place, front] of this.fronts) {
      front.visible = place === venue
      front.position.set(center(from), 0, -from)
      front.rotation.y = heading(from)
    }
    this.next.value = VENUES.indexOf(venue)
    atmosphere.uTunnel.value.set(from, to)
    atmosphere.uTunnelLight.value.copy(LIGHTS[venue])
    const { horizon, lower, exposure } = CLIMATES[venue].day
    this.curtain.material.uniforms.uColor.value.copy(horizon).lerp(lower, 0.5).multiplyScalar(2.6 / exposure)
    this.root.visible = true
  }

  /** `share` is how much of the curtain is left. */
  veil(share: number): void {
    this.curtain.visible = share > 0
    this.curtain.material.uniforms.uShare.value = share
  }

  hide(): void {
    this.root.visible = false
    atmosphere.uTunnel.value.set(1e5, 1e5 + 1)
  }
}
