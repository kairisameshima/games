import * as T from 'three'
import { atmosphere } from './atmosphere.ts'

/** Seconds until the light has faded. */
const LIFE = 0.55
/** How much faster it fades in the air, where a loop that her feet drew in a trick would still hang beside her after the landing. */
const FLEETING = 2.6
/** Samples per ribbon, enough for `LIFE` on a display that shows 120 frames per second. */
const LENGTH = 68
/** Seconds between two samples at least. In slow motion there are many more frames than that, and one for each would use them all up on the spot. */
const SPACING = LIFE / LENGTH
/** Metres. Something that moves further than this in one frame was put somewhere else. */
const LEAP = 4

/** How a ribbon of light looks. */
export type Ribbon = {
  /** Colour at the source, and at the far end. */
  near: number
  far: number
  /** Metres to each side of its middle, where it starts. */
  width: number
  /** 0 runs out to a point, 1 fans out over the road like a wake. */
  spread: number
  /** Share of its full length. */
  length: number
  brightness: number
  /** 1 runs through all colours. */
  rainbow: number
}

const vertexShader = /* glsl */`
attribute vec3 edge;
varying vec3 vEdge;
varying float vAlong;
varying float vNear;
uniform float uWidth;
uniform float uSpread;
void main() {
  vEdge = edge;
  vAlong = position.z;
  vec3 eye = position - cameraPosition;
  // She travels away from the camera. On the road a ribbon that is widened sideways faces it. In the air it has to turn, or it would vanish at eye level.
  vec2 facing = vec2(-eye.y, eye.x) / max(length(eye.xy), 1e-3);
  // The two can only cancel out if the lens is exactly level with this point. A hair to the side keeps a length to divide by.
  vec2 side = normalize(mix(vec2(1.0, 0.0), facing.x < 0.0 ? -facing : facing, edge.z) + vec2(1e-5, 0.0));
  float width = uWidth * mix(1.0 - 0.7 * edge.y, 1.0 + 12.0 * edge.y, uSpread * (1.0 - 0.9 * edge.z));
  vNear = smoothstep(0.6, 1.8, length(eye));
  gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(side * edge.x * width, 0.0) + vec3(0.0, 0.016, 0.0), 1.0);
}
`

const fragmentShader = /* glsl */`
varying vec3 vEdge;
varying float vAlong;
varying float vNear;
uniform vec3 uNear;
uniform vec3 uFar;
uniform float uBrightness;
uniform float uRainbow;
uniform float uDusk;
uniform float uTime;
void main() {
  float across = 1.0 - abs(vEdge.x), fade = 1.0 - vEdge.y;
  vec3 hue = max(vec3(0.0), 0.42 + 0.7 * cos(6.2831853 * (vAlong * 0.16 - uTime * 0.6 + vec3(0.0, 0.67, 0.33))));
  vec3 color = mix(mix(uFar, uNear, fade), hue, uRainbow);
  // The core burns towards white.
  color = mix(color, vec3(1.0), 0.32 * smoothstep(0.78, 1.0, across) * fade * clamp(uBrightness - 1.0, 0.0, 1.0));
  // After dark every light looks stronger, so the extra brightness hardly counts there.
  color *= mix(1.3 * uBrightness, 3.5 * (0.88 + 0.12 * uBrightness), uDusk) * (1.0 + 1.8 * smoothstep(0.5, 1.0, across));
  // What her feet draw in the air must not outshine her.
  gl_FragColor = vec4(color, smoothstep(0.0, 0.75, across) * fade * fade * vNear * (1.0 - 0.55 * vEdge.z));
}
`

/** `air` is 1 where the source was in the air, and 0 where it was on the road. */
type Sample = { at: T.Vector3; age: number; air: number }

/** Light that is left behind by something that moves, like a photograph with a long exposure. */
export class Trail {
  readonly mesh: T.Mesh<T.BufferGeometry, T.ShaderMaterial>
  /** Where each source has been, the latest first. */
  private readonly paths: Sample[][]
  private air = 0

  constructor(sources: number) {
    this.paths = Array.from({ length: sources }, () => [])
    const geometry = new T.BufferGeometry()
    const index: number[] = []
    for (const source of this.paths.keys()) {
      for (let i = 0; i < LENGTH - 1; i++) {
        const a = (source * LENGTH + i) * 2
        index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
      }
    }
    const corners = sources * LENGTH * 2
    geometry.setIndex(index)
    for (const name of ['position', 'edge']) geometry.setAttribute(name, new T.BufferAttribute(new Float32Array(corners * 3), 3).setUsage(T.DynamicDrawUsage))
    this.mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
      uniforms: {
        uNear: { value: new T.Color() }, uFar: { value: new T.Color() }, uWidth: { value: 0 }, uSpread: { value: 0 }, uBrightness: { value: 0 }, uRainbow: { value: 0 },
        uDusk: atmosphere.uDusk, uTime: atmosphere.uTime,
      },
    }))
    this.mesh.frustumCulled = false
  }

  /** A cut can put a boot nearby without it having travelled the intervening distance. */
  reset(): void {
    this.mesh.visible = false
    this.air = 0
    for (const path of this.paths) path.length = 0
  }

  /** Call once per frame with where the sources are now. Without a look there is no light. */
  update(dt: number, sources: readonly T.Vector3[], airborne: boolean, look: Ribbon | null): void {
    if (!look) {
      if (this.mesh.visible) this.reset()
      return
    }
    this.mesh.visible = true
    // Turns over a few frames, or a landing would leave a tear in the ribbon.
    this.air = T.MathUtils.damp(this.air, airborne ? 1 : 0, 16, dt)
    const { geometry, material: { uniforms } } = this.mesh
    uniforms.uNear.value.set(look.near)
    uniforms.uFar.value.set(look.far)
    uniforms.uWidth.value = look.width
    uniforms.uSpread.value = look.spread
    uniforms.uBrightness.value = look.brightness
    uniforms.uRainbow.value = look.rainbow
    const { position, edge } = geometry.attributes as Record<string, T.BufferAttribute>
    for (const [source, path] of this.paths.entries()) {
      if (path.length && path[0].at.distanceTo(sources[source]) > LEAP) path.length = 0
      for (const sample of path) sample.age += dt
      if (path.length < 2 || path[1].age >= SPACING) {
        const spent = path.length === LENGTH || (path.length > 0 && path[path.length - 1].age > LIFE)
        path.unshift(spent ? path.pop()! : { at: new T.Vector3(), age: 0, air: 0 })
      }
      // Until the next one is due, the latest goes along with its source.
      const [latest] = path
      latest.at.copy(sources[source])
      latest.age = 0
      latest.air = this.air
      for (let i = 0; i < LENGTH; i++) {
        // Places that are not needed yet repeat the last one, which draws nothing.
        const { at, age, air } = path[Math.min(i, path.length - 1)]
        const corner = (source * LENGTH + i) * 2
        for (const side of [0, 1]) {
          position.setXYZ(corner + side, at.x, at.y, at.z)
          edge.setXYZ(corner + side, side * 2 - 1, Math.min(1, age * (1 + (FLEETING - 1) * air) / (LIFE * look.length)), air)
        }
      }
    }
    position.needsUpdate = edge.needsUpdate = true
  }
}
