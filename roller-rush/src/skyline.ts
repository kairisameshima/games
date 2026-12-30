import * as T from 'three'
import { atmosphere, skyModel } from './atmosphere.ts'
import { seeded } from './course.ts'

/** Rows of houses, the furthest first: how high they reach above the horizon and how wide one is, as angles, and how much haze lies before them. */
const LAYERS = [{ height: 0.19, width: 0.026, haze: 0.52 }, { height: 0.125, width: 0.034, haze: 0.34 }, { height: 0.06, width: 0.045, haze: 0.18 }] as const

const vertexShader = /* glsl */`
attribute vec2 wallAt;
attribute vec2 house;
varying vec2 vWallAt;
flat varying vec2 vHouse;
varying vec3 vDirection;
void main() {
  vWallAt = wallAt;
  vHouse = house;
  vDirection = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix * modelMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`

const fragmentShader = /* glsl */`
varying vec2 vWallAt;
flat varying vec2 vHouse;
varying vec3 vDirection;
uniform float uDusk;
uniform float uTime;
${skyModel}
float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }
void main() {
  vec3 dir = normalize(vDirection);
  vec3 air = skyGradient(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z)));
  vec3 day = mix(vec3(0.40, 0.27, 0.38), vec3(0.58, 0.40, 0.40), vHouse.y);
  vec3 wall = mix(day * dot(air, vec3(0.4)), vec3(0.018, 0.016, 0.045), uDusk);
  vec2 cell = floor(vWallAt), inside = abs(fract(vWallAt) - 0.5);
  float pane = step(max(inside.x, inside.y), 0.3), lit = step(0.52, rnd(cell + vHouse.y * 61.0));
  // Windows fade into the wall before they are smaller than a pixel.
  float sharp = 1.0 - clamp(max(fwidth(vWallAt.x), fwidth(vWallAt.y)) * 1.3, 0.0, 1.0);
  vec3 warm = mix(vec3(1.0, 0.62, 0.28), vec3(0.75, 0.85, 1.0), step(0.8, rnd(cell * 3.0 + vHouse.y)));
  wall *= 1.0 - 0.14 * pane * sharp * (1.0 - uDusk);
  wall += warm * lit * mix(0.18, pane, sharp) * uDusk * 0.62;
  gl_FragColor = vec4(mix(wall, air, vHouse.x * mix(1.0, 0.62, uDusk)), 1.0);
}
`

/** How high the houses are in a direction: the island with its towers lies across the river to the left, and low roofs all around. */
function rise(angle: number): number {
  const island = Math.exp(-(((angle + 1.05) / 0.62) ** 2)), second = 0.7 * Math.exp(-(((angle + 2.2) / 0.4) ** 2))
  return 0.22 + 0.78 * Math.min(1, island + second)
}

/** The houses on the horizon. They stand at infinity and only turn with the road. */
export function skyline(): T.Mesh {
  const positions: number[] = [], walls: number[] = [], houses: number[] = [], faces: number[] = []
  const random = seeded(1883)
  for (const { height, width, haze } of LAYERS) {
    for (let angle = -Math.PI; angle < Math.PI;) {
      const wide = width * (0.5 + random()), tall = height * rise(angle) * (0.35 + 0.65 * random() ** 1.6), tone = random()
      // Some have a narrower top, and a few a needle.
      const steps = random() < 0.35 ? [[1, 0.72], [0.62, 1]] : random() < 0.2 ? [[1, 0.8], [0.6, 0.93], [0.08, 1.2]] : [[1, 1]]
      let low = -0.03
      for (const [share, until] of steps) {
        const first = positions.length / 3, a = angle + wide * (1 - share) / 2, b = angle + wide * (1 + share) / 2, high = tall * until
        for (const [at, y] of [[a, low], [b, low], [b, high], [a, high]]) {
          positions.push(Math.sin(at), y, -Math.cos(at))
          walls.push((at - angle) / 0.0042, y / 0.0052)
          houses.push(haze, tone)
        }
        faces.push(first, first + 1, first + 2, first, first + 2, first + 3)
        low = high
      }
      angle += wide * (0.86 + random() * 0.3)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('wallAt', new T.Float32BufferAttribute(walls, 2))
  geometry.setAttribute('house', new T.Float32BufferAttribute(houses, 2))
  geometry.setIndex(faces)
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...atmosphere }, side: T.DoubleSide, depthWrite: false }))
  mesh.frustumCulled = false
  mesh.renderOrder = 1001
  return mesh
}
