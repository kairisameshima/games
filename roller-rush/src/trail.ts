import * as T from 'three'
import { atmosphere } from './atmosphere.ts'
import type { Outfit } from './outfits.ts'

/** Seconds until the light has faded. */
const LIFE = 0.55
/** Samples per skate, enough for `LIFE` on a display that shows 120 frames per second. */
const LENGTH = 68
/** Metres. A skate that moves further than this in one frame was put somewhere else. */
const LEAP = 2

const vertexShader = /* glsl */`
attribute vec2 edge;
varying vec2 vEdge;
void main() {
  vEdge = edge;
  // She travels away from the camera, so a ribbon that is widened sideways always faces it.
  vec3 at = position + vec3(edge.x * 0.026 * (1.0 - 0.7 * edge.y), 0.016, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
}
`

const fragmentShader = /* glsl */`
varying vec2 vEdge;
uniform vec3 uNear;
uniform vec3 uFar;
uniform float uDusk;
void main() {
  float across = 1.0 - abs(vEdge.x), fade = 1.0 - vEdge.y;
  vec3 color = mix(uFar, uNear, fade) * (1.3 + 2.2 * uDusk) * (1.0 + 1.8 * smoothstep(0.5, 1.0, across));
  gl_FragColor = vec4(color, smoothstep(0.0, 0.75, across) * fade * fade);
}
`

type Sample = { at: T.Vector3; age: number }

/** Light that the wheels leave behind, like a photograph with a long exposure. */
export class Trail {
  readonly mesh: T.Mesh<T.BufferGeometry, T.ShaderMaterial>
  /** Where each skate has been, the latest first. */
  private readonly paths: Sample[][] = [[], []]

  constructor() {
    const geometry = new T.BufferGeometry()
    const index: number[] = []
    for (const foot of this.paths.keys()) {
      for (let i = 0; i < LENGTH - 1; i++) {
        const a = (foot * LENGTH + i) * 2
        index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
      }
    }
    const corners = this.paths.length * LENGTH * 2
    geometry.setIndex(index)
    geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(corners * 3), 3).setUsage(T.DynamicDrawUsage))
    geometry.setAttribute('edge', new T.BufferAttribute(new Float32Array(corners * 2), 2).setUsage(T.DynamicDrawUsage))
    this.mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
      uniforms: { uNear: { value: new T.Color() }, uFar: { value: new T.Color() }, uDusk: atmosphere.uDusk },
    }))
    this.mesh.frustumCulled = false
  }

  /** Call once per frame with the soles of both skates. */
  update(dt: number, feet: readonly T.Vector3[], colors: Outfit['trail']): void {
    this.mesh.visible = colors !== undefined
    if (!colors) {
      for (const path of this.paths) path.length = 0
      return
    }
    const { geometry, material } = this.mesh
    material.uniforms.uNear.value.set(colors[0])
    material.uniforms.uFar.value.set(colors[1])
    const { position, edge } = geometry.attributes as Record<string, T.BufferAttribute>
    for (const [foot, path] of this.paths.entries()) {
      if (path.length && path[0].at.distanceTo(feet[foot]) > LEAP) path.length = 0
      for (const sample of path) sample.age += dt
      const spent = path.length === LENGTH || (path.length > 0 && path[path.length - 1].age > LIFE)
      const latest = spent ? path.pop()! : { at: new T.Vector3(), age: 0 }
      latest.at.copy(feet[foot])
      latest.age = 0
      path.unshift(latest)
      for (let i = 0; i < LENGTH; i++) {
        // Places that are not needed yet repeat the last one, which draws nothing.
        const { at, age } = path[Math.min(i, path.length - 1)]
        const corner = (foot * LENGTH + i) * 2
        for (const side of [0, 1]) {
          position.setXYZ(corner + side, at.x, at.y, at.z)
          edge.setXY(corner + side, side * 2 - 1, Math.min(1, age / LIFE))
        }
      }
    }
    position.needsUpdate = edge.needsUpdate = true
  }
}
