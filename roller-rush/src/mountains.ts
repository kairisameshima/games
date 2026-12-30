import * as T from 'three'
import { atmosphere, skyModel } from './atmosphere.ts'

/** The great mountain: which way it lies, as an angle to the left of straight ahead, and how high and how wide it is, as angles too. */
const PEAK = { at: -0.17, high: 0.215, half: 0.5 }
/** Wooded hills in front of it: 1 is the nearest row and 0 the furthest, and how high they reach. */
const ROWS = [[0, 0.075], [0.5, 0.062], [1, 0.05]] as const

/** Hills around the horizon, with a mountain that wears snow. They stand at infinity, like the sky. */
export function mountains(): T.Mesh {
  const positions: number[] = [], rows: number[] = [], faces: number[] = []
  const wave = (a: number, f: number, p: number): number => Math.sin(a * f + p)
  const ridge = (row: number, from: number, to: number, count: number, crest: (a: number) => number): void => {
    const first = positions.length / 3
    for (let i = 0; i <= count; i++) {
      const a = from + (to - from) * i / count
      for (const y of [-0.02, crest(a)]) {
        positions.push(Math.sin(a), y, -Math.cos(a))
        rows.push(row)
      }
      if (i === count) continue
      const v = first + i * 2
      faces.push(v, v + 2, v + 1, v + 1, v + 2, v + 3)
    }
  }
  const { at, high, half } = PEAK
  // Its sides get steeper toward the top, and the top is a crater.
  ridge(-1, at - half, at + half, 90, a => {
    const side = Math.max(0, 1 - Math.abs(a - at) / half)
    return high * (Math.min(0.94, side ** 1.9 * 1.06) + 0.012 * wave(a, 130, 0) * side)
  })
  for (const [row, base] of ROWS) {
    // Tallest over the far bank to the left, but never flat, so that the way ahead always ends in hills.
    ridge(row, -Math.PI, Math.PI, 260, a => {
      const land = 0.55 + 0.75 * Math.max(0, -Math.sin(a + 0.5))
      return base * land * (0.72 + 0.24 * wave(a, 7, row * 4) + 0.15 * wave(a, 17, row * 7 + 1) + 0.06 * wave(a, 47, row * 2) + 0.03 * wave(a, 131, row))
    })
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('row', new T.Float32BufferAttribute(rows, 1))
  geometry.setIndex(faces)
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...atmosphere }, side: T.DoubleSide, depthWrite: false }))
  mesh.frustumCulled = false
  mesh.renderOrder = 1001
  return mesh
}

const vertexShader = /* glsl */`
attribute float row;
flat varying float vRow;
varying vec3 vDirection;
void main() {
  vRow = row;
  vDirection = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`

const fragmentShader = /* glsl */`
flat varying float vRow;
varying vec3 vDirection;
uniform float uDusk;
${skyModel}
float rnd(vec2 n) { return fract(sin(dot(n, vec2(41.3, 289.1))) * 43758.5453); }
float soft(vec2 p) {
  vec2 cell = floor(p), t = fract(p);
  t = t * t * (3.0 - 2.0 * t);
  return mix(mix(rnd(cell), rnd(cell + vec2(1.0, 0.0)), t.x), mix(rnd(cell + vec2(0.0, 1.0)), rnd(cell + 1.0), t.x), t.y);
}
void main() {
  vec3 dir = normalize(vDirection);
  vec3 air = skyGradient(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z)));
  float bright = dot(air, vec3(0.34));
  vec2 at = vec2(atan(dir.x, -dir.z), dir.y);
  vec3 land;
  float haze;
  if (vRow < -0.5) {
    float up = at.y / ${PEAK.high.toFixed(3)}, along = (at.x - ${PEAK.at.toFixed(2)}) / ${PEAK.half.toFixed(2)};
    // Gullies run down from the crater, and the snow reaches further down in them.
    float fan = along / max(0.12, 1.1 - up);
    float gully = soft(vec2(fan * 11.0, up * 1.6)) * 0.65 + soft(vec2(fan * 27.0, up * 3.0 + 5.0)) * 0.35;
    float snow = smoothstep(-0.05, 0.05, up - 0.80 + 0.44 * gully);
    float turned = smoothstep(-0.25, 0.3, along + (gully - 0.5) * 0.28);
    vec3 rock = mix(vec3(0.42, 0.52, 0.76), vec3(0.30, 0.38, 0.62), turned) * (0.86 + 0.28 * gully);
    vec3 white = mix(vec3(1.52, 1.46, 1.38), vec3(0.98, 1.08, 1.34), turned);
    land = mix(mix(rock, white, snow) * bright, mix(vec3(0.030, 0.040, 0.105), vec3(0.150, 0.180, 0.330), snow) * (1.15 - 0.4 * turned), uDusk);
    // It stands in mist, as in every old print.
    haze = mix(0.20, 1.0, 1.0 - smoothstep(0.02, 0.44, up));
  } else {
    // Crowns of trees, and slopes that have turned at different times.
    vec2 wood = at * vec2(210.0, 300.0) * mix(1.5, 0.8, vRow);
    float crown = soft(wood) * 0.6 + soft(wood * 2.3 + 7.0) * 0.4;
    float turned = soft(at * vec2(34.0, 60.0) + vRow * 9.0) * 0.7 + 0.3 * soft(wood * 0.5 + 3.0);
    vec3 leaves = mix(vec3(0.20, 0.36, 0.19), vec3(0.66, 0.43, 0.13), smoothstep(0.42, 0.62, turned));
    leaves = mix(leaves, vec3(0.60, 0.22, 0.11), smoothstep(0.62, 0.78, turned));
    land = mix(leaves * (0.62 + 0.72 * crown) * bright * 1.05, vec3(0.020, 0.026, 0.070) * (0.8 + 0.4 * crown), uDusk);
    haze = mix(0.62, 0.22, vRow) + 0.25 * (1.0 - smoothstep(0.0, 0.03, at.y));
  }
  gl_FragColor = vec4(mix(land, air, clamp(haze, 0.0, 1.0) * mix(1.0, 0.7, uDusk)), 1.0);
}`
