import * as T from 'three'
import { BEAT, type Run } from './run.ts'

/** Metres of the ring that stays, and by how much the other one is larger for every second that is left. */
const RADIUS = 0.8
const CLOSING = 3.1
/** How much smaller it is for the close camera. */
const CLOSE_SHRINK = 0.28
/** Half the size of the square that both are drawn on. */
const REACH = 2.4
/** Seconds before its moment at which a ring comes into view, and that the answer to a tap stays. */
const AHEAD = 0.42
/** The same on curved track and in huge jumps, where everything around her moves, and how fast the ring closes there. */
const AHEAD_BIG = 0.6
const CLOSING_BIG = 2.1
const ANSWER = 0.45
/** Share of the answer that has to be over before the next ring comes, or the two would look like one prompt. */
const ANSWERED = 0.6
/** Metres of a very first run in which there is enough to learn already. */
const QUIET = 60

/** Colour of the ring while it closes, as light. In a slide it looks different from the others. */
const TINT = new T.Vector3(0.55, 1.5, 1.7), SLIDE_TINT = new T.Vector3(0.7, 1.9, 0.6)
/** Nothing on curved track has this colour. Its own lines are teal. */
const BIG_TINT = new T.Vector3(3, 1.1, 2.1)

const vertexShader = 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'
const fragmentShader = /* glsl */`
varying vec2 vAt;
uniform float uLeft;
uniform float uShow;
uniform float uAnswer;
uniform float uGrade;
uniform vec3 uTint;
uniform float uClosing;
uniform float uBold;
float ring(float r, float at, float width) { return (1.0 - smoothstep(width, width + 0.018, abs(r - at))); }
void main() {
  float r = length(vAt), a = atan(vAt.y, vAt.x);
  // Four gaps in the ring that stays make it a target and not a halo.
  float gaps = smoothstep(0.06, 0.1, abs(fract(a / 1.5707963 + 0.5) - 0.5));
  float target = ring(r, ${RADIUS.toFixed(2)}, 0.012 + 0.012 * uBold) * gaps * (1.0 + 0.8 * uBold);
  float closing = ring(r, ${RADIUS.toFixed(2)} + max(uLeft, 0.0) * uClosing, 0.011 + 0.02 * clamp(uLeft, 0.0, 1.0) + 0.016 * uBold) * (1.0 - 0.9 * clamp(uLeft, 0.0, 0.5) * (1.0 - uBold));
  // Turns to gold exactly while a tap would be perfect.
  float now = (1.0 - smoothstep(0.05, 0.1, abs(uLeft)));
  vec3 color = mix(uTint, vec3(3.4, 2.1, 0.5), now) * (target * 0.55 + closing) * uShow;
  // The answer rushes in to her, because a ring that opens looks like the next prompt: a ring for a good tap, rays as well for a
  // perfect one, and for a miss a grey ring that only fades.
  float spread = 1.0 - (1.0 - uAnswer) * (1.0 - uAnswer), fade = (1.0 - uAnswer) * (1.0 - uAnswer) * step(0.001, uGrade);
  float wave = ring(r, ${RADIUS.toFixed(2)} - spread * (uGrade > 1.5 ? 0.7 : uGrade > 0.5 ? 0.5 : 0.0), 0.022 * (1.0 - uAnswer) + 0.003);
  // As wide at every distance, in two lengths.
  float turn = a / 6.2831853 * 14.0, across = (fract(turn) - 0.5) * 6.2831853 * r / 14.0, longer = 0.16 * mod(floor(turn), 2.0);
  float from = 1.05 - spread * 0.85 + longer, until = from + 0.55 * (1.0 - spread) + 0.06;
  float rays = (1.0 - smoothstep(0.012, 0.03, abs(across))) * smoothstep(from, from + 0.05, r) * (1.0 - smoothstep(until - 0.05, until, r)) * step(1.5, uGrade);
  color += (uGrade > 1.5 ? vec3(3.4, 2.1, 0.5) : uGrade > 0.5 ? vec3(0.6, 2.1, 1.9) : vec3(0.35, 0.3, 0.42)) * (wave * 0.6 + rays) * fade;
  gl_FragColor = vec4(color, 1.0);
}
`

/** Shows when a tap makes an extra trick: a ring closes around her, and when it meets the other one it is time. */
export class Beat {
  readonly mesh: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>
  private show = 0
  private answer = 1
  private grade = 0

  constructor() {
    this.mesh = new T.Mesh(new T.PlaneGeometry(REACH * 2, REACH * 2), new T.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending,
      uniforms: { uLeft: { value: 0 }, uShow: { value: 0 }, uAnswer: { value: 1 }, uGrade: { value: 0 }, uTint: { value: TINT }, uClosing: { value: CLOSING }, uBold: { value: 0 } },
    }))
    this.mesh.renderOrder = 1100
  }

  reset(): void {
    this.show = this.grade = 0
    this.answer = 1
  }

  /** Answers a tap: 2 was perfect, 1 good, and 0.5 a miss. */
  judge(grade: number): void {
    this.answer = this.show = 0
    this.grade = grade
  }

  /** `closeness` is 1 with the camera right behind her, where everything about her is larger. */
  update(run: Run, offered: boolean, middle: T.Vector3, camera: T.Camera, closeness: number, dt: number): void {
    const { mesh } = this, { uniforms } = mesh.material
    const opening = !offered || run.crash || run.distance < QUIET ? null : run.opening, left = opening?.left ?? null, big = run.loop !== null || run.flight !== null
    const ahead = big ? AHEAD_BIG : run.grinding || run.riding ? BEAT / 2 : AHEAD
    this.show = T.MathUtils.damp(this.show, left !== null && left < ahead && this.answer >= ANSWERED ? 1 : 0, left === null ? 30 : 18, dt)
    this.answer = Math.min(1, this.answer + dt / ANSWER)
    if (opening) {
      uniforms.uLeft.value = opening.left
      uniforms.uTint.value = big ? BIG_TINT : opening.stage === 'slide' ? SLIDE_TINT : TINT
      uniforms.uClosing.value = big ? CLOSING_BIG : CLOSING
      uniforms.uBold.value = Number(big)
    }
    uniforms.uShow.value = this.show
    uniforms.uAnswer.value = this.answer
    uniforms.uGrade.value = this.answer < 1 ? this.grade : 0
    mesh.visible = this.show > 0.01 || this.answer < 1
    mesh.position.copy(middle)
    mesh.scale.setScalar(1 - CLOSE_SHRINK * closeness)
    mesh.quaternion.copy(camera.quaternion)
  }
}
