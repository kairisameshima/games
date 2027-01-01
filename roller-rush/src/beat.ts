import * as T from 'three'
import { clamp } from './course.ts'
import { NOTICE, type Run } from './run.ts'

/** Radius of the ring that stays, and by how much the other one is larger for every second that is left. At its largest it still fits on an upright phone. */
const RADIUS = 0.8
const CLOSING = 1.7
/** Radius of the ring that stays on screen, as a share of half the height of the picture: on a wide screen and on an upright phone, from afar and up close. */
const APPARENT = { wide: [0.33, 0.44], upright: [0.215, 0.23] } as const
/** Half the size of the square that both are drawn on. */
const REACH = 1.9
/** Seconds that the answer to a tap stays. */
const ANSWER = 0.45
/** Share of the answer that has to be over before the next ring comes, or the two would look like one prompt. */
const ANSWERED = 0.6
/** Metres of a very first run in which there is enough to learn already. */
const QUIET = 60

/** How much of the ring shows in a chill ride. */
const FAINT = 0.4

/** Colour of the ring while it closes, as light. The lines on tracks, rails and walls are teal, and none has this one. */
const TINT = new T.Vector3(2.7, 0.5, 1.5)

const vertexShader = 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'
const fragmentShader = /* glsl */`
varying vec2 vAt;
uniform float uLeft;
uniform float uShow;
uniform float uAnswer;
uniform float uGrade;
uniform vec3 uTint;
float ring(float r, float at, float width) { return (1.0 - smoothstep(width, width + 0.018, abs(r - at))); }
void main() {
  float r = length(vAt), a = atan(vAt.y, vAt.x);
  // Four gaps in the ring that stays make it a target and not a halo.
  float gaps = smoothstep(0.06, 0.1, abs(fract(a / 1.5707963 + 0.5) - 0.5));
  float target = ring(r, ${RADIUS.toFixed(2)}, 0.015) * gaps * 1.8;
  float closing = ring(r, ${RADIUS.toFixed(2)} + max(uLeft, 0.0) * ${CLOSING.toFixed(2)}, 0.016 + 0.012 * clamp(uLeft, 0.0, 1.0));
  // Turns to gold exactly while a tap would be perfect.
  float now = (1.0 - smoothstep(0.05, 0.1, abs(uLeft)));
  vec3 color = mix(uTint, vec3(3.4, 2.1, 0.5), now) * (target * 0.55 + closing) * uShow;
  // The answer rushes in to her, because a ring that opens looks like the next prompt: a ring for a good tap, rays as well for a
  // perfect one, and for a miss a grey ring that only fades. The first two stay wide and fade fast, or they would hide the trick that they are for.
  float spread = 1.0 - (1.0 - uAnswer) * (1.0 - uAnswer), fade = pow(1.0 - uAnswer, uGrade > 0.75 ? 4.0 : 2.0) * step(0.001, uGrade);
  float wave = ring(r, ${RADIUS.toFixed(2)} - spread * (uGrade > 1.5 ? 0.35 : uGrade > 0.5 ? 0.25 : 0.0), (uGrade > 0.75 ? 0.012 : 0.022) * (1.0 - uAnswer) + 0.003);
  // As wide at every distance, in two lengths.
  float turn = a / 6.2831853 * 14.0, across = (fract(turn) - 0.5) * 6.2831853 * r / 14.0, longer = 0.16 * mod(floor(turn), 2.0);
  float from = 1.05 - spread * 0.42 + longer, until = from + 0.55 * (1.0 - spread) + 0.06;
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
  private readonly toward = new T.Vector3()

  constructor() {
    this.mesh = new T.Mesh(new T.PlaneGeometry(REACH * 2, REACH * 2), new T.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending,
      uniforms: { uLeft: { value: 0 }, uShow: { value: 0 }, uAnswer: { value: 1 }, uGrade: { value: 0 }, uTint: { value: TINT } },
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
  update(run: Run, offered: boolean, middle: T.Vector3, camera: T.PerspectiveCamera, closeness: number, dt: number): void {
    const { mesh } = this, { uniforms } = mesh.material
    const opening = !offered || run.crash || run.distance < QUIET ? null : run.opening, left = opening?.left ?? null
    this.show = T.MathUtils.damp(this.show, left !== null && left < NOTICE && this.answer >= ANSWERED ? 1 : 0, left === null ? 30 : 18, dt)
    this.answer = Math.min(1, this.answer + dt / ANSWER)
    if (opening) uniforms.uLeft.value = opening.left
    uniforms.uShow.value = this.show * (run.chill ? FAINT : 1)
    uniforms.uAnswer.value = this.answer
    uniforms.uGrade.value = this.answer < 1 ? this.grade : 0
    mesh.visible = this.show > 0.01 || this.answer < 1
    mesh.position.copy(middle)
    // The camera comes closer, falls behind and widens its view all the time. The ring keeps its size on screen through all of that, so that it always closes the same way.
    const upright = clamp((1.25 - camera.aspect) / 0.75), depth = this.toward.copy(middle).applyMatrix4(camera.matrixWorldInverse).z
    const apparent = T.MathUtils.lerp(T.MathUtils.lerp(APPARENT.wide[0], APPARENT.upright[0], upright), T.MathUtils.lerp(APPARENT.wide[1], APPARENT.upright[1], upright), closeness)
    mesh.scale.setScalar(apparent * -depth * Math.tan(camera.fov * T.MathUtils.DEG2RAD / 2) / RADIUS)
    mesh.quaternion.copy(camera.quaternion)
  }
}
