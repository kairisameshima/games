import * as T from 'three'
import { atmosphere } from './atmosphere.ts'
import type { Effects } from './effects.ts'
import type { Outfit } from './outfits.ts'
import { center, heading } from './path.ts'
import { HALF_TRACK, HEIGHT, LANE_WIDTH, METER } from './course.ts'
import { comboStage, type Run } from './run.ts'
import { wheelLight } from './skater.ts'
import { Trail, type Ribbon } from './trail.ts'

type Look = Ribbon & {
  /** Light on the road under her. */
  pool: number
  /** Whether the wave that a landing sends out is a ring or a star, its rays, a second line that follows the first, and its reach in metres. */
  star: number
  rays: number
  echo: number
  reach: number
  /** Sparks that a landing throws up, and sparks per second that the wheels shed. */
  crown: number
  shed: number
  /** Light that a landing sends down the lines of the road. */
  wave: number
  hands: boolean
}

/** What a combo lights up, stage by stage. */
const LOOKS: readonly Look[] = [
  { near: 0xffb52e, far: 0xff6a12, width: 0.036, spread: 0.1, length: 1, brightness: 2.2, rainbow: 0, pool: 0.45, star: 0, rays: 0, echo: 0, reach: 1.45, crown: 10, shed: 0, wave: 0, hands: false },
  { near: 0xff2a2a, far: 0xff0048, width: 0.046, spread: 0.25, length: 1, brightness: 2.6, rainbow: 0, pool: 0.65, star: 0, rays: 1, echo: 1, reach: 1.95, crown: 18, shed: 14, wave: 0, hands: false },
  { near: 0xd63cff, far: 0x5a14ff, width: 0.055, spread: 0.38, length: 1, brightness: 3, rainbow: 0, pool: 0.85, star: 1, rays: 0, echo: 0, reach: 2, crown: 26, shed: 26, wave: 0.6, hands: false },
  { near: 0x34e6ff, far: 0x1a3cff, width: 0.06, spread: 0.46, length: 1, brightness: 3.1, rainbow: 0, pool: 1, star: 1, rays: 0.7, echo: 1, reach: 2.3, crown: 36, shed: 40, wave: 1, hands: true },
  { near: 0xffffff, far: 0xffffff, width: 0.065, spread: 0.6, length: 1, brightness: 4, rainbow: 1, pool: 1.2, star: 1, rays: 1, echo: 1, reach: 2.6, crown: 48, shed: 60, wave: 1.4, hands: true },
]
/** Seconds that a wave takes to spread and fade, and metres per second at which its light runs down the road. */
const WAVE_TIME = 0.52
const WAVE_SPEED = 46
/** Share of their width and light that her ribbons lose on a flight, so that they do not cover her tricks. */
const SLIMMER = 0.55
/** Brightness of a spark, and what the last stage throws. */
const SPARK = 5
const RAINBOW = [0, 0.09, 0.15, 0.4, 0.52, 0.66, 0.85].map(hue => new T.Color().setHSL(hue, 1, 0.55).multiplyScalar(SPARK))

const flatShader = 'varying vec2 vPoint; void main() { vPoint = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'

const poolShader = /* glsl */`
varying vec2 vPoint;
uniform vec3 uColor;
uniform float uStrength;
void main() {
  float r = length(vPoint);
  gl_FragColor = vec4(uColor, pow(max(1.0 - r, 0.0), 2.2) * uStrength);
}
`

const waveShader = /* glsl */`
varying vec2 vPoint;
uniform vec3 uNear;
uniform vec3 uFar;
uniform float uAge;
uniform float uStar;
uniform float uRays;
uniform float uEcho;
uniform float uRainbow;
uniform float uDusk;
/** Where the road ends on either side, as shares of the reach. */
uniform vec2 uRoad;
void main() {
  if (vPoint.x < uRoad.x || vPoint.x > uRoad.y) discard;
  // Neither the middle nor the front may be exactly zero. Phones turn that into a pixel that is not a number.
  vec2 p = vPoint + 1e-4;
  float a = atan(p.y, p.x), r = length(p);
  // A star with five points, one of them straight ahead. b is the angle to the nearest one.
  float b = abs(fract((a - 1.5707963) / 1.2566371 + 0.5) - 0.5) * 1.2566371;
  const vec2 notch = 0.5 * vec2(0.809017, 0.587785);
  float shape = mix(1.0, notch.y / (cos(b) * notch.y - sin(b) * (notch.x - 1.0)), uStar);
  float front = 1.02 - exp(-uAge * 4.2), left = 1.0 - uAge;
  float d = r / shape;
  float line = (1.0 - smoothstep(0.0, 0.075, abs(d - front * 0.94))) + 0.7 * uEcho * (1.0 - smoothstep(0.0, 0.055, abs(d - front * 0.62)));
  float inside = (1.0 - smoothstep(front * 0.35, front, d)) * step(d, front);
  float rays = pow(max(0.5 + 0.5 * cos(a * 15.0), 0.0), 9.0) * smoothstep(front * 0.25, front * 0.7, r) * (1.0 - smoothstep(front * 0.8, front * 1.25, r)) * uRays;
  vec3 color = mix(uFar, uNear, clamp(line + 0.3, 0.0, 1.0));
  color = mix(color, max(vec3(0.0), 0.42 + 0.7 * cos(a - uAge * 5.0 + vec3(0.0, 4.2, 2.1))), uRainbow);
  color = mix(color, vec3(1.0), 0.16 * clamp(line, 0.0, 1.0) * left);
  float alpha = (line + 0.4 * inside * left + 0.8 * rays) * left * left * (1.0 - smoothstep(0.86, 1.0, r));
  gl_FragColor = vec4(color * mix(3.0, 1.6, uDusk), alpha);
}
`

type Flat = T.Mesh<T.PlaneGeometry, T.ShaderMaterial>

function flat(fragmentShader: string, uniforms: Record<string, T.IUniform>): Flat {
  const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: flatShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending }))
  mesh.rotation.order = 'YXZ'
  mesh.rotation.x = -Math.PI / 2
  mesh.visible = false
  return mesh
}

/** The light that a combo puts on her skates and on the road. */
export class Glow {
  readonly root = new T.Group()
  private readonly feet = new Trail(2)
  private readonly hands = new Trail(2)
  private readonly pool = flat(poolShader, { uColor: { value: new T.Color() }, uStrength: { value: 0 } })
  private readonly wave = flat(waveShader, {
    uNear: { value: new T.Color() }, uFar: { value: new T.Color() }, uAge: { value: 0 }, uStar: { value: 0 }, uRays: { value: 0 }, uEcho: { value: 0 }, uRainbow: { value: 0 },
    uDusk: atmosphere.uDusk, uRoad: { value: new T.Vector2() },
  })
  /** The one colour that everything without a gradient takes on right now. */
  private readonly tint = new T.Color()
  private stage = 0
  /** Fades in with a combo and out when it is lost. */
  private power = 0
  /** 1 on a flight off a huge ramp, where the camera looks at her through her ribbons. */
  private aloft = 0
  /** Brightens for a moment after a landing or a new stage. */
  private flare = 0
  private waveAge = 1
  /** Sparks the wheels still have to shed. */
  private owed = 0
  private readonly effects: Effects

  constructor(effects: Effects) {
    this.effects = effects
    this.root.add(this.feet.mesh, this.hands.mesh, this.pool, this.wave)
  }

  reset(): void {
    this.feet.reset()
    this.hands.reset()
    this.stage = this.power = this.flare = this.owed = this.aloft = 0
    this.waveAge = 1
  }

  /** What the combo looks like right now, or null before its first stage. */
  get look(): Look | null {
    return this.stage ? LOOKS[this.stage - 1] : null
  }

  /** The colours of its sparks. */
  private sparks(look: Look): readonly T.Color[] {
    return look.rainbow ? RAINBOW : [look.near, look.near, look.far].map(color => new T.Color(color).multiplyScalar(SPARK))
  }

  /** Sends a wave of light out from her skates at `at`. `strength` runs from 0 to 1. */
  land(run: Run, at: T.Vector3, travel: T.Vector3, strength: number): void {
    const { look } = this
    // Right after a lost shield the light is still fading.
    if (!look || !comboStage(run.combo)) return
    this.flare = Math.max(this.flare, 0.5 + 0.5 * strength)
    this.effects.crown(at, travel, this.sparks(look), look.crown, look.reach)
    this.waveAge = 0
    const { uniforms } = this.wave.material, reach = look.reach * (0.8 + 0.2 * strength)
    uniforms.uNear.value.set(look.near)
    uniforms.uFar.value.set(look.far)
    uniforms.uStar.value = look.star
    uniforms.uRays.value = look.rays
    uniforms.uEcho.value = look.echo
    uniforms.uRainbow.value = look.rainbow
    this.wave.scale.setScalar(reach)
    const across = run.lane * LANE_WIDTH
    uniforms.uRoad.value.set((-HALF_TRACK - across) / reach, (HALF_TRACK - across) / reach)
  }

  /** A new stage lights everything up for a moment. */
  reach(at: T.Vector3, travel: T.Vector3, combo: number): void {
    this.stage = comboStage(combo)
    this.flare = 1.6
    this.effects.burst(at, travel, this.sparks(this.look!)[0], 34)
  }

  update(run: Run, dt: number, travel: T.Vector3, feet: readonly T.Vector3[], hands: readonly T.Vector3[], own: Outfit['trail']): void {
    const { pool, wave } = this
    const reached = run.crash ? 0 : comboStage(run.combo)
    if (reached) this.stage = reached
    this.power = T.MathUtils.damp(this.power, reached ? 1 : 0, reached ? 3 : 7, dt)
    if (this.power < 0.02) this.stage = 0
    this.flare = T.MathUtils.damp(this.flare, 0, 5, dt)
    this.aloft = T.MathUtils.damp(this.aloft, run.flight ? 1 : 0, 5, dt)
    const { look, power, flare } = this, slim = 1 - SLIMMER * this.aloft
    const lit = look && { ...look, width: look.width * slim, spread: look.spread * slim, brightness: look.brightness * power * (1 + 0.6 * flare) * slim }
    // Changing a stationary pose or outfit must not draw a streak between the old and new boots.
    this.feet.update(dt, feet, !run.grounded, lit ?? (own && run.speed > 0 ? { near: own[0], far: own[1], width: 0.026, spread: 0, length: 1, brightness: 1, rainbow: 0 } : null))
    this.hands.update(dt, hands, true, lit && look.hands ? { ...lit, width: 0.035, spread: 0, length: 0.32, brightness: lit.brightness * 0.6 } : null)
    if (look?.rainbow) this.tint.setHSL(run.elapsed * 0.7 % 1, 1, 0.55)
    else this.tint.setHex(look?.near ?? 0)
    wheelLight.uHeat.value.copy(this.tint)
    wheelLight.uHeated.value = power * (0.8 + 0.6 * flare)

    const s = run.x / METER, height = -run.y / HEIGHT, rolls = run.grounded && !run.grinding && !run.loop
    pool.visible = look !== null && rolls
    if (look) {
      pool.position.set(center(s) + run.lane * LANE_WIDTH, height + 0.012, -s + 0.25)
      pool.scale.set(1.1 + 0.5 * flare, 1.7 + 0.6 * flare, 1)
      pool.material.uniforms.uColor.value.copy(this.tint)
      pool.material.uniforms.uStrength.value = look.pool * power * (0.5 + 1.1 * flare) * (1 - 0.5 * atmosphere.uDusk.value)
    }
    if (look && power > 0.5 && rolls) {
      this.owed += look.shed * dt
      const colors = this.sparks(look)
      for (; this.owed >= 1; this.owed--) this.effects.shed(feet[Math.random() < 0.5 ? 0 : 1], travel, colors[Math.floor(Math.random() * colors.length)])
    }
    this.waveAge = Math.min(1, this.waveAge + dt / WAVE_TIME)
    wave.visible = look !== null && this.waveAge < 1 && !run.grinding && !run.loop
    if (wave.visible) {
      // It stays with her for the most part, or it would be out of sight at once.
      const at = s - this.waveAge * 0.9
      wave.position.set(center(at) + run.lane * LANE_WIDTH, (run.grounded ? height : wave.position.y - 0.02) + 0.02, -at)
      wave.rotation.y = heading(at)
      wave.material.uniforms.uAge.value = this.waveAge
    }
    const front = this.waveAge * WAVE_TIME * WAVE_SPEED
    atmosphere.uWave.value.set(s + front, look && this.waveAge < 1 ? look.wave * (1 - this.waveAge) : 0)
    atmosphere.uWaveColor.value.copy(this.tint)
  }
}
