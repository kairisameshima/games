import * as T from 'three'
import { atmosphere, keyColor, skyModel } from './atmosphere.ts'

const LIMIT = 420
const STILL = new T.Vector3()

type Kind = 'spark' | 'dust' | 'glint' | 'drop' | 'confetti' | 'heart' | 'wind'
// Shape id, gravity, drag, stretch along the velocity.
const KINDS: Readonly<Record<Kind, readonly [shape: number, gravity: number, drag: number, stretch: number]>> = {
  spark: [0, 9, 1.2, 0.028], dust: [1, -0.25, 3.2, 0], glint: [2, 0, 3.4, 0], drop: [3, 9.8, 0.4, 0.022], confetti: [4, 3.2, 2.1, 0],
  heart: [5, -0.9, 1.4, 0], wind: [0, 0, 0, 0.05],
}

type Particle = { kind: Kind; at: T.Vector3; velocity: T.Vector3; carry: T.Vector3; color: T.Color; size: number; age: number; life: number; seed: number }

const vertexShader = /* glsl */`
attribute vec3 at;
attribute vec4 motion;
attribute vec4 tint;
attribute vec4 state;
varying vec2 vPoint;
varying vec4 vTint;
varying vec4 vState;
varying vec3 vWorld;
varying float vFade;
uniform float uFloor;
void main() {
  vPoint = position.xy;
  vTint = tint;
  vState = state;
  vec4 view = viewMatrix * vec4(at, 1.0);
  vec2 corner = position.xy;
  float size = state.x;
  if (motion.w > 0.0) {
    vec3 along = (viewMatrix * vec4(motion.xyz, 0.0)).xyz;
    vec2 dir = length(along.xy) > 1e-3 ? normalize(along.xy) : vec2(0.0, 1.0);
    view.xy += dir * corner.y * (size + length(along) * motion.w) + vec2(dir.y, -dir.x) * corner.x * size;
  } else {
    float a = state.w * 6.2831853 + state.y * (state.w - 0.5) * 9.0;
    if (state.z > 4.5) {
      // Hearts stay upright, sway a little and pop in and out.
      a = 0.3 * sin(state.y * 7.0 + state.w * 20.0);
      size *= smoothstep(0.0, 0.12, state.y) * (1.0 - smoothstep(0.7, 1.0, state.y));
    } else if (state.z > 3.5) corner.x *= cos(state.y * 21.0 + state.w * 20.0);
    view.xy += mat2(cos(a), -sin(a), sin(a), cos(a)) * corner * size;
  }
  vWorld = at;
  // Puffs thin out where they would cut into the ground, and right in front of the lens.
  float height = (inverse(viewMatrix) * view).y - uFloor;
  float near = state.z > 4.5 ? smoothstep(1.2, 2.6, -view.z) : 1.0;
  vFade = state.z > 0.5 && state.z < 1.5 ? smoothstep(-0.02, 0.16, height) * smoothstep(1.4, 3.6, -view.z) : near;
  gl_Position = projectionMatrix * view;
}
`

const fragmentShader = /* glsl */`
varying vec2 vPoint;
varying vec4 vTint;
varying vec4 vState;
varying vec3 vWorld;
varying float vFade;
${skyModel}
void main() {
  float r = length(vPoint);
  float shape = vState.z, age = vState.y;
  float alpha;
  vec3 color = vTint.rgb;
  if (shape < 0.5) alpha = (1.0 - smoothstep(0.1, 1.0, abs(vPoint.x))) * (1.0 - smoothstep(0.3, 1.0, abs(vPoint.y))) * (1.0 - age * age);
  else if (shape < 1.5) {
    // Lobes around the edge, so a puff is not a ball.
    float a = atan(vPoint.y, vPoint.x);
    r *= 1.12 + 0.17 * sin(a * 3.0 + vState.w * 40.0) + 0.11 * sin(a * 5.0 - vState.w * 70.0);
    alpha = pow(max(1.0 - r, 0.0), 1.2) * 0.2 * smoothstep(0.0, 0.12, age) * (1.0 - age);
  }
  else if (shape < 2.5) {
    vec2 p = abs(vPoint);
    alpha = (0.03 / (p.x * p.y * 34.0 + 0.03)) * (1.0 - smoothstep(0.1, 1.0, r)) * (1.0 - age);
  } else if (shape < 3.5) alpha = (1.0 - smoothstep(0.4, 1.0, length(vPoint * vec2(1.0, 0.9)))) * 0.8 * (1.0 - age * age);
  else if (shape < 4.5) alpha = step(max(abs(vPoint.x), abs(vPoint.y) * 1.6), 0.95) * (1.0 - smoothstep(0.8, 1.0, age));
  else {
    // Seven squares wide and six high, with a glint at the top left and shade along the lower right.
    vec2 square = floor(vec2(vPoint.x, -vPoint.y) * 3.6 + vec2(3.5, 3.0));
    float column = abs(square.x - 3.0), widest = min(3.0, 5.0 - square.y);
    alpha = square.y < 0.0 || column > widest || (square.y < 1.0 && (column < 1.0 || column > 2.0)) ? 0.0 : 1.0;
    if (square.y == 1.0 && (square.x == 1.0 || square.x == 2.0)) color = vec3(dot(color, vec3(0.5)));
    else if (square.y > 0.0 && square.x - 3.0 >= widest) color *= vec3(0.55, 0.4, 0.6);
  }
  alpha *= vFade;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(applyHaze(color, vWorld), alpha * vTint.a);
}
`

const shieldVertex = /* glsl */`
varying vec3 vNormalView;
varying vec3 vView;
varying vec3 vLocal;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vView = normalize(-p.xyz);
  vLocal = position;
  gl_Position = projectionMatrix * p;
}
`

const shieldFragment = /* glsl */`
varying vec3 vNormalView;
varying vec3 vView;
varying vec3 vLocal;
uniform float uTime;
uniform float uBreak;
uniform float uStrength;
float cell(vec2 p) {
  const vec2 s = vec2(1.0, 1.7320508);
  vec4 h = vec4(mod(p, s), mod(p - s * 0.5, s)) - vec4(s, s) * 0.5;
  vec2 g = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? h.xy : h.zw;
  g = abs(g);
  return max(dot(g, vec2(0.5, 0.8660254)), g.x);
}
void main() {
  float rim = pow(max(1.0 - abs(dot(normalize(vNormalView), vView)), 0.0), 2.6);
  vec3 dir = normalize(vLocal);
  vec2 around = vec2(atan(dir.x, dir.z) * 3.2, asin(clamp(dir.y, -1.0, 1.0)) * 3.2) * 1.55;
  float line = smoothstep(0.41, 0.49, cell(around));
  float sweep = (1.0 - smoothstep(0.0, 0.22, abs(fract(dir.y * 0.5 - uTime * 0.34) - 0.5)));
  // The middle stays clear so the skater reads through it.
  float body = rim * rim * 0.3 + line * rim * (0.1 * sweep + 0.14 * rim);
  vec3 color = mix(vec3(0.1, 0.85, 1.0), vec3(0.55, 1.0, 0.95), rim) * 2.2;
  gl_FragColor = vec4(color, body * uStrength * (1.0 - uBreak));
}
`

const markerFragment = /* glsl */`
varying vec2 vUv;
uniform float uTime;
uniform float uStrength;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float ring = (1.0 - smoothstep(0.02, 0.05, abs(r - 0.8))) * smoothstep(0.18, 0.3, abs(fract(a / 6.2831853 * 4.0 + uTime * 0.35) - 0.5));
  float inner = (1.0 - smoothstep(0.01, 0.03, abs(r - 0.56 - 0.05 * sin(uTime * 9.0))));
  float fill = (1.0 - smoothstep(0.1, 0.8, r)) * 0.14;
  gl_FragColor = vec4(vec3(0.2, 1.0, 0.95) * 1.7, (ring + inner * 0.6 + fill) * uStrength);
}
`

const rippleFragment = /* glsl */`
varying vec2 vUv;
uniform float uAge;
uniform sampler2D uWaves;
uniform vec3 uUpper;
uniform vec3 uHorizon;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float lace = texture2D(uWaves, vUv * 1.7 + uAge * 0.05).b;
  float front = 0.1 + 0.8 * (1.0 - exp(-uAge * 1.1));
  float ring = 0.0;
  for (int i = 0; i < 3; i++) {
    float at = front - float(i) * (0.1 + 0.05 * uAge);
    float wide = 0.012 + 0.02 * uAge;
    ring += (1.0 - smoothstep(0.0, wide, abs(r - at + (lace - 0.5) * 0.03))) * step(0.0, at) * (1.0 - float(i) * 0.3);
  }
  // Solid froth at first, which tears into a web as it settles.
  float web = max((1.0 - smoothstep(0.02, 0.09, abs(lace - 0.5))), 0.8 * (1.0 - smoothstep(0.02, 0.08, abs(texture2D(uWaves, vUv.yx * 4.3 - uAge * 0.04).b - 0.5))));
  float boil = (1.0 - smoothstep(0.04, min(front, 0.46), r)) * mix(web, 1.0, exp(-uAge * 2.4));
  float alpha = (ring * 0.4 * exp(-uAge * 0.9) + boil * 0.75 * exp(-uAge * 0.7)) * smoothstep(0.0, 0.06, uAge) * (1.0 - smoothstep(0.8, 1.0, r));
  gl_FragColor = vec4(uUpper * 0.7 + uHorizon * 0.45 + 0.05, alpha);
}
`

export class Effects {
  readonly root = new T.Group()
  readonly shield: T.Mesh<T.SphereGeometry, T.ShaderMaterial>
  readonly marker: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>
  private readonly ripple: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>
  private readonly particles: Particle[] = []
  private readonly cloud: T.Mesh<T.InstancedBufferGeometry>
  private next = 0
  /** Height of the surface dust settles on. */
  readonly floor = { value: 0 }

  constructor(waves: T.Texture) {
    const quad = new T.PlaneGeometry(2, 2)
    const shape = new T.InstancedBufferGeometry()
    shape.setAttribute('position', quad.getAttribute('position'))
    shape.setIndex(quad.index)
    for (const [name, width] of [['at', 3], ['motion', 4], ['tint', 4], ['state', 4]] as const) {
      const attribute = new T.InstancedBufferAttribute(new Float32Array(LIMIT * width), width)
      attribute.setUsage(T.DynamicDrawUsage)
      shape.setAttribute(name, attribute)
    }
    this.cloud = new T.Mesh(shape, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...atmosphere, uFloor: this.floor }, transparent: true, depthWrite: false }))
    this.cloud.frustumCulled = false
    this.shield = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.ShaderMaterial({
      vertexShader: shieldVertex, fragmentShader: shieldFragment, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uTime: atmosphere.uTime, uBreak: { value: 0 }, uStrength: { value: 1 } },
    }))
    this.marker = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), new T.ShaderMaterial({
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: markerFragment, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uTime: atmosphere.uTime, uStrength: { value: 0 } },
    }))
    this.marker.rotation.x = -Math.PI / 2
    this.ripple = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), new T.ShaderMaterial({
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: rippleFragment, transparent: true, depthWrite: false, uniforms: { ...atmosphere, uAge: { value: 0 }, uWaves: { value: waves } },
    }))
    this.ripple.rotation.x = -Math.PI / 2
    this.ripple.visible = false
    this.root.add(this.cloud, this.shield, this.marker, this.ripple)
  }

  reset(): void {
    this.particles.length = this.next = 0
    this.ripple.visible = false
  }

  /** `carry` is motion shared with the camera, which must not count as streak length. */
  emit(kind: Kind, at: T.Vector3, velocity: T.Vector3, color: T.Color, size: number, life: number, carry = STILL): void {
    const particle: Particle = { kind, at: at.clone(), velocity: velocity.clone(), carry: carry.clone(), color: color.clone(), size, age: 0, life, seed: Math.random() }
    this.particles[this.next] = particle
    this.next = (this.next + 1) % LIMIT
  }

  /** Hot metal thrown back from the trucks. It falls behind the skater and bounces light off the rail. */
  sparks(at: T.Vector3, travel: T.Vector3, count: number): void {
    const color = new T.Color()
    const carry = travel.clone().multiplyScalar(0.45)
    const from = new T.Vector3()
    for (let i = 0; i < count; i++) {
      const v = travel.clone().multiplyScalar(0.42 + Math.random() * 0.4)
      v.add(new T.Vector3((Math.random() - 0.5) * 2.6, 0.3 + Math.random() ** 2 * 3.4, (Math.random() - 0.5) * 1.4))
      const heat = Math.random()
      color.setRGB(7 + 5 * heat, 2.2 + 4.6 * heat, 0.35 + 1.8 * heat * heat)
      from.copy(at)
      from.x += (Math.random() - 0.5) * 0.08
      from.z += (Math.random() - 0.5) * 0.5
      this.emit('spark', from, v, color, 0.0035 + Math.random() * 0.0035, 0.16 + Math.random() * 0.4, carry)
    }
  }

  dust(at: T.Vector3, travel: T.Vector3, count: number, spread: number): void {
    const color = atmosphere.uUpper.value.clone().lerp(atmosphere.uHorizon.value, 0.5).multiplyScalar(0.8).add(keyColor.clone().multiplyScalar(0.07))
    for (let i = 0; i < count * 2; i++) {
      // Low and wide, thrown out to both sides from under the wheels.
      const side = i % 2 ? 1 : -1, reach = 0.35 + Math.random() * 0.65
      const v = new T.Vector3(side * reach * spread, 0.1 + Math.random() * 0.4, (Math.random() - 0.3) * spread * 0.8).addScaledVector(travel, 0.3 + Math.random() * 0.25)
      const from = new T.Vector3(side * (0.08 + reach * 0.12), 0.02 + Math.random() * 0.06, (Math.random() - 0.5) * 0.5).add(at)
      this.emit('dust', from, v, color, 0.06 + Math.random() * 0.12, 0.26 + Math.random() * 0.34)
    }
  }

  /** A pop that is left behind as the skater moves on. */
  burst(at: T.Vector3, travel: T.Vector3, color: T.Color, count: number): void {
    const drift = travel.clone().multiplyScalar(0.55)
    this.emit('glint', at, drift, color, 0.24, 0.18)
    for (let i = 0; i < count; i++) {
      const v = new T.Vector3().randomDirection().multiplyScalar(1.4 + Math.random() * 2.6).add(drift)
      if (i % 3) this.emit('spark', at, v, color, 0.008, 0.2 + Math.random() * 0.22, drift)
      else this.emit('glint', at, v, color, 0.05 + Math.random() * 0.05, 0.3 + Math.random() * 0.3)
    }
  }

  /** Sparks of light thrown up in a ring around a landing. */
  crown(at: T.Vector3, travel: T.Vector3, colors: readonly T.Color[], count: number, reach: number): void {
    const drift = travel.clone().multiplyScalar(0.93), v = new T.Vector3()
    for (let i = 0; i < count; i++) {
      const a = (i + Math.random()) / count * Math.PI * 2, out = reach * (1 + Math.random() * 0.8)
      v.set(Math.cos(a) * out, 1.2 + Math.random() * 2.6, Math.sin(a) * out).add(drift)
      const color = colors[i % colors.length]
      if (i % 4) this.emit('spark', at, v, color, 0.007 + Math.random() * 0.006, 0.3 + Math.random() * 0.35, drift)
      else this.emit('glint', at, v, color, 0.07 + Math.random() * 0.07, 0.35 + Math.random() * 0.3)
    }
  }

  /** A gleam that rises slowly from where it began. */
  twinkle(at: T.Vector3, color: T.Color): void {
    this.emit('glint', at, new T.Vector3((Math.random() - 0.5) * 0.4, 0.7 + Math.random() * 0.9, 0), color, 0.10 + Math.random() * 0.16, 0.45 + Math.random() * 0.4)
  }

  /** Light that the wheels shed on the way. */
  shed(at: T.Vector3, travel: T.Vector3, color: T.Color): void {
    const v = travel.clone().multiplyScalar(0.45 + Math.random() * 0.25)
    v.add(new T.Vector3((Math.random() - 0.5) * 1.5, 0.35 + Math.random() * 1.3, 0))
    this.emit(Math.random() < 0.3 ? 'glint' : 'spark', at, v, color, 0.012 + Math.random() * 0.012, 0.25 + Math.random() * 0.3, travel.clone().multiplyScalar(0.5))
  }

  /** Streaks of air that she shoots through. They stand still, and look long because she is fast. */
  wind(at: T.Vector3, travel: T.Vector3, count: number): void {
    const color = atmosphere.uHorizon.value.clone().multiplyScalar(0.8).addScalar(0.35), forward = travel.clone().normalize()
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI, out = 1.7 + Math.random() * 1.9
      const from = at.clone().addScaledVector(forward, 9 + Math.random() * 16)
      from.x += Math.cos(a) * out
      from.y += Math.sin(a) * out * 0.9 - 0.3
      this.emit('wind', from, STILL, color, 0.004 + Math.random() * 0.004, 0.55 + Math.random() * 0.4, travel)
    }
  }

  confetti(at: T.Vector3, travel: T.Vector3, count: number): void {
    const color = new T.Color()
    for (let i = 0; i < count; i++) {
      const v = new T.Vector3((Math.random() - 0.5) * 5, 2 + Math.random() * 3.6, (Math.random() - 0.5) * 4).addScaledVector(travel, 0.92)
      color.setHSL([0.13, 0.96, 0.5, 0.03][i % 4], 0.95, 0.55).multiplyScalar(1.5)
      this.emit('confetti', at, v, color, 0.035 + Math.random() * 0.025, 0.7 + Math.random() * 0.6)
    }
  }

  hearts(at: T.Vector3, travel: T.Vector3, count: number): void {
    const color = new T.Color()
    for (let i = 0; i < count; i++) {
      const v = new T.Vector3((Math.random() - 0.5) * 2.8, 0.2 + Math.random() * 1.7, (Math.random() - 0.5) * 1.2).addScaledVector(travel, 0.98)
      color.setRGB(1.35, 0.07 + Math.random() * 0.1, 0.42 + Math.random() * 0.25)
      this.emit('heart', at, v, color, 0.045 + Math.random() * 0.045, 0.55 + Math.random() * 0.45)
    }
  }

  splash(at: T.Vector3): void {
    this.ripple.position.copy(at)
    this.ripple.position.y += 0.14
    this.ripple.visible = true
    this.ripple.material.uniforms.uAge.value = 0
    const color = atmosphere.uUpper.value.clone().multiplyScalar(1.15).add(keyColor.clone().multiplyScalar(0.06))
    const v = new T.Vector3()
    for (let i = 0; i < 230; i++) {
      // A tall narrow column inside a wide low crown.
      const column = i % 3 === 0
      const a = Math.random() * Math.PI * 2, out = column ? Math.random() * 0.7 : 1.3 + Math.random() * 1.9
      v.set(Math.cos(a) * out, column ? 4.5 + Math.random() * 3.8 : 1.6 + Math.random() * 2.6, Math.sin(a) * out - 0.4)
      this.emit('drop', at, v, color, 0.006 + Math.random() ** 3 * 0.026, 0.55 + Math.random() * 0.75)
    }
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2
      v.set(Math.cos(a) * 1.7, 1.1, Math.sin(a) * 1.7)
      this.emit('dust', at, v, color, 0.16 + Math.random() * 0.14, 0.4 + Math.random() * 0.3)
    }
  }

  update(dt: number): void {
    this.ripple.material.uniforms.uAge.value += dt
    const { attributes } = this.cloud.geometry
    const at = attributes.at.array, motion = attributes.motion.array, tint = attributes.tint.array, state = attributes.state.array
    let count = 0
    for (const p of this.particles) {
      p.age += dt
      if (p.age >= p.life) continue
      const [shape, gravity, drag, stretch] = KINDS[p.kind]
      p.velocity.multiplyScalar(Math.exp(-drag * dt * (p.kind === 'dust' ? 1 : 0.4)))
      p.velocity.y -= gravity * dt
      p.at.addScaledVector(p.velocity, dt)
      const t = p.age / p.life
      p.at.toArray(at, count * 3)
      motion.set([p.velocity.x - p.carry.x, p.velocity.y - p.carry.y, p.velocity.z - p.carry.z, stretch], count * 4)
      tint.set([p.color.r, p.color.g, p.color.b, 1], count * 4)
      state.set([p.size * (p.kind === 'dust' ? 1 + 2.4 * t : 1), t, shape, p.seed], count * 4)
      count++
    }
    this.cloud.geometry.instanceCount = count
    for (const name of ['at', 'motion', 'tint', 'state']) attributes[name].needsUpdate = true
  }
}
