import * as T from 'three'
import { atmosphere, keyColor, keyDirection, skyModel } from './atmosphere.ts'
import type { Effects } from './effects.ts'
import { NOTICE, type Run } from './run.ts'

/** What shows when to tap for an extra trick: the circle on the screen, or a hoop around her. */
export const TIMINGS = ['original', 'hoop'] as const
export type Timing = typeof TIMINGS[number]

/** Metres from her middle to the rim of the hoop, half the thickness of that, and the number of lamps on it. */
const RADIUS = 0.95
const THICK = 0.027
const LAMPS = 48
/** With the camera right behind her a hoop as wide would leave the picture of an upright phone. */
const SNUG = 0.78
/** By how much the hoop is wider half a second before the moment, from afar and up close. It tightens until then, so that it is seen without a look at it. */
const WIDER = [0.45, 0.2] as const
/** Share by which it leans toward a camera above or below her. */
const LEANS = 0.6
/** Seconds after its moment from which on a hoop without a tap goes out. */
const PAST = 0.1
/** Seconds in the world that it still lights up after a tap, from afar and up close, where the lens would soon pass through it. Short, so that all eyes are on her trick. */
const ANSWER = [0.18, 0.1] as const
/** Seconds in which it loses the speed that it had with her. Any sooner, and at the highest pace the lens would get to it while it still shows. */
const LETS_GO = 0.28
/** Metres of a very first run in which there is enough to learn already. */
const QUIET = 60
/** How much of a hoop shows in a chill ride. */
const FAINT = 0.7

const PERFECT = 2
const GOLD = new T.Color(7, 3.6, 0.7)

const vertexShader = /* glsl */`
varying vec2 vAt;
varying vec2 vRound;
varying vec3 vNormalWorld;
varying vec3 vWorld;
void main() {
  vAt = position.xy;
  vRound = uv;
  vNormalWorld = mat3(modelMatrix) * normal;
  vec4 p = modelMatrix * vec4(position, 1.0);
  vWorld = p.xyz;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`

// A dark hoop with a strip of lamps along the side that faces the camera. Two lights run up in it, and they meet at the top exactly when a tap is perfect.
const fragmentShader = /* glsl */`
varying vec2 vAt;
varying vec2 vRound;
varying vec3 vNormalWorld;
varying vec3 vWorld;
uniform vec3 uKey;
uniform vec3 uShine;
uniform float uLeft;
uniform float uShow;
uniform float uAnswer;
uniform float uGrade;
${skyModel}
void main() {
  float up = abs(atan(vAt.x, -vAt.y)) / 3.1415927;
  float along = fract(up * ${(LAMPS / 2).toFixed(1)}) - 0.5, number = floor(up * ${(LAMPS / 2).toFixed(1)}), across = (vRound.y - 0.29) / 0.17;
  float lamp = (1.0 - smoothstep(0.3, 0.4, abs(along))) * (1.0 - smoothstep(0.75, 1.0, abs(across)));
  float run = 1.0 - clamp(uLeft / ${NOTICE.toFixed(2)}, 0.0, 1.0), lit = 1.0 - smoothstep(run - 0.01, run + 0.01, up);
  float head = exp(-pow((up - run) * 22.0, 2.0)) * step(0.001, run);
  float now = 1.0 - smoothstep(0.05, 0.1, abs(uLeft));
  vec3 light = mix(vec3(0.3, 0.05, 0.2), vec3(5.6, 0.7, 2.9), lit) + vec3(6.0, 4.2, 5.4) * head;
  light = mix(light, vec3(7.0, 3.9, 0.8), now);
  if (uGrade > 0.0) {
    // The lamps go out one after the other in no order.
    float out_ = fract(sin(number * 12.9898 + sign(vAt.x) * 4.1) * 43758.5453);
    light = (uGrade > 1.5 ? vec3(8.0, 4.6, 1.1) : uGrade > 0.5 ? vec3(0.6, 3.6, 3.2) : vec3(0.3, 0.26, 0.36)) * step(uAnswer, out_ + 0.12);
  }
  vec3 n = normalize(vNormalWorld), view = normalize(cameraPosition - vWorld);
  float gloss = pow(max(dot(n, normalize(uShine + view)), 0.0), 60.0);
  vec3 body = vec3(0.075, 0.03, 0.12) * (mix(uLower, uUpper, n.y * 0.5 + 0.5) * 1.3 + uKey * max(dot(n, uShine), 0.0) * 0.32) + uKey * gloss * 0.12;
  // What the lamps throw on their own rim.
  body += light * 0.05 * (1.0 - smoothstep(0.8, 2.2, abs(across)));
  vec3 color = mix(body, light * (0.6 + 0.55 * (1.0 - across * across)), lamp);
  gl_FragColor = vec4(applyHaze(color, vWorld), uShow * (1.0 - smoothstep(0.35, 1.0, uAnswer)));
}
`

type Ring = T.Mesh<T.TorusGeometry, T.ShaderMaterial>

/** A hoop of lamps that hovers around her and tightens until a tap makes an extra trick. After the tap it lets go of her, and she skates out of it. */
export class Hoop {
  readonly root = new T.Group()
  private readonly effects: Effects
  /** The one around her, and the last one that let go. */
  private rings: [Ring, Ring]
  private show = 0
  private grade = 0
  private answer = 1
  /** Metres per second at which each of them moves. */
  private readonly speed = new T.Vector3()
  private readonly drift = new T.Vector3()
  private readonly matrix = new T.Matrix4()
  private readonly right = new T.Vector3()
  private readonly up = new T.Vector3()
  private readonly back = new T.Vector3()

  constructor(effects: Effects) {
    this.effects = effects
    const geometry = new T.TorusGeometry(1, THICK / RADIUS, 14, 96)
    const ring = (): Ring => {
      const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
        vertexShader, fragmentShader, transparent: true,
        uniforms: { ...atmosphere, uKey: { value: keyColor }, uShine: { value: keyDirection }, uLeft: { value: 0 }, uShow: { value: 0 }, uAnswer: { value: 0 }, uGrade: { value: 0 } },
      }))
      mesh.visible = mesh.frustumCulled = false
      mesh.castShadow = true
      this.root.add(mesh)
      return mesh
    }
    this.rings = [ring(), ring()]
  }

  /** Metres around her within which it is, or 0 without one. */
  get reach(): number {
    const [near] = this.rings
    return near.visible ? near.scale.x + THICK : 0
  }

  reset(): void {
    this.show = 0
    this.answer = 1
    for (const ring of this.rings) ring.visible = false
  }

  /** Answers a tap: 2 was perfect, 1 good, and 0.5 a miss. */
  judge(grade: number): void {
    const [near, last] = this.rings
    if (!near.visible) return
    this.rings = [last, near]
    last.visible = false
    last.position.copy(near.position)
    this.show = this.answer = 0
    this.grade = grade
    this.drift.copy(this.speed)
    if (grade === PERFECT) this.effects.shatter(near.matrixWorld, this.drift, GOLD, 34)
  }

  /** `closeness` is 1 with the camera right behind her. `dt` are the seconds that pass in the world, and `passed` those of the player. */
  update(run: Run, offered: boolean, middle: T.Vector3, upright: T.Vector3, lens: T.Vector3, closeness: number, dt: number, passed: number): void {
    const { lerp, damp } = T.MathUtils, { right, up, back, speed, drift } = this, [near, last] = this.rings
    const opening = !offered || run.crash || run.distance < QUIET ? null : run.opening, left = opening?.left ?? null
    this.show = damp(this.show, left !== null && left < NOTICE && left > -PAST ? 1 : 0, 18, passed)
    if (dt > 0) speed.subVectors(middle, near.position).divideScalar(dt)
    near.position.copy(middle)
    back.subVectors(lens, middle)
    back.addScaledVector(upright, -back.dot(upright) * (1 - LEANS)).normalize()
    up.copy(upright).addScaledVector(back, -upright.dot(back)).normalize()
    near.quaternion.setFromRotationMatrix(this.matrix.makeBasis(right.crossVectors(up, back), up, back))
    const { uniforms } = near.material
    if (left !== null) {
      uniforms.uLeft.value = left
      near.scale.setScalar(RADIUS * lerp(1, SNUG, closeness) * (1 + lerp(WIDER[0], WIDER[1], closeness) * T.MathUtils.clamp(left / NOTICE, 0, 1)))
    }
    uniforms.uShow.value = this.show * (run.chill ? FAINT : 1)
    uniforms.uGrade.value = uniforms.uAnswer.value = 0
    near.visible = this.show > 0.02
    this.answer = Math.min(1, this.answer + dt / lerp(ANSWER[0], ANSWER[1], closeness))
    last.visible = this.answer < 1
    last.position.addScaledVector(drift, dt)
    drift.multiplyScalar(Math.exp(-dt / LETS_GO))
    last.material.uniforms.uGrade.value = this.grade
    last.material.uniforms.uAnswer.value = this.answer
  }
}
