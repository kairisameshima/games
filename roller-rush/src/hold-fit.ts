import * as T from 'three'
import { recede, tellDepth } from './recede.ts'
import { SEAM } from './seam.ts'
import { oneSeat } from './seat.ts'
import type { Rig } from './rig.ts'

// art/skater/holds.py: two hip-relative thigh matrices, six handles per side,
// six points across the return of the briefs, then the left and right thigh lifts.
const FEATURES = 18, SHAPE = 30, HANDLES = SHAPE + 2, STRIDE = FEATURES + HANDLES
/** Cloth and skin that turn half as far as a raised thigh sink in behind both the hip and the thigh. In front they move out again, by a
 * share of their distance to a plane through the leg, and less where the thigh already lies against her stomach. The plane `starts` a little
 * ahead of the middle of the thigh, in metres. `tilt` turns it, so that the outside of the thigh fills out more than the centre seam. */
export const FRONT = { fill: 0.70, folded: 0.6, from: 0.30, to: 0.75, starts: -0.012, tilt: 0.35, leg: 0.080 }
/** The same share on the one seat. The shorts lie further out and need less, or garter straps would sink into them. */
const SEAT_FILL = { skin: 0.70, shorts: 0.50 }
const JOINTS = ['hips', 'thighL', 'thighR', 'briefL', 'briefR']
type Surface = 'shorts' | 'briefs' | 'inset'

let shared: Promise<Float32Array> | undefined

export async function readFit(url: URL): Promise<ArrayBuffer> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Cannot load ${url.pathname}: ${response.status}`)
  return response.arrayBuffer()
}

export function loadHolds(): Promise<Float32Array> {
  return shared ??= readFit(new URL('./assets/holds.bin', import.meta.url))
    .then(buffer => new Float32Array(buffer))
    .catch(error => { shared = undefined; throw error })
}

/** Both fitted panels and trousers use the artist's corrections in hip space. */
export class HoldShape {
  readonly pose = new Float64Array(FEATURES)
  readonly handles = new Float32Array(HANDLES)

  thigh(side: number, rotation: T.Matrix4): void {
    let j = 9 * side
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) this.pose[j++] = rotation.elements[4 * c + r]
  }

  sample(keys: Float32Array): void {
    // Compact smooth weights, not a nearest-pose switch. The neutral weight
    // fades the handles out beyond the library, without dropping the support.
    const { handles, pose } = this
    handles.fill(0)
    let total = 0.03
    for (let i = 0; i < keys.length; i += STRIDE) {
      let d = 0
      for (let k = 0; k < FEATURES; k++) d += (pose[k] - keys[i + k]) ** 2
      if (d >= 2) continue
      const w = (1 - 0.5 * d) ** 3 / (0.025 + d) ** 2
      total += w
      for (let k = 0; k < HANDLES; k++) handles[k] += w * keys[i + FEATURES + k]
    }
    for (let k = 0; k < HANDLES; k++) handles[k] /= total
  }
}

export class HoldFit extends HoldShape {
  private readonly frames = JOINTS.map(() => new T.Matrix4())
  private readonly origin = new T.Vector3()
  private readonly snug: boolean

  /** `snug` for a skirt that lies close to the front of the hip. */
  constructor(snug = false) {
    super()
    this.snug = snug
  }

  update(rig: Rig, keys: Float32Array): void {
    for (let i = 0; i < JOINTS.length; i++) {
      const name = JOINTS[i], frame = this.frames[i], turn = rig.turn(name)
      this.origin.copy(rig.rest(name)).applyQuaternion(turn).negate().add(rig.position(name))
      frame.makeRotationFromQuaternion(turn).setPosition(this.origin)
    }
    this.sample(keys)
  }

  shade(material: T.Material, surface: Surface): void {
    const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => `${key}-hold-${surface}`
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.uOneSeat = oneSeat
      shader.uniforms.uJoints = { value: this.frames }
      shader.uniforms.uShape = { value: this.handles.subarray(0, SHAPE) }
      shader.uniforms.uThigh = { value: this.handles.subarray(SHAPE) }
      if (surface === 'inset') {
        shader.uniforms.uSnug = { value: +this.snug }
        shader.vertexShader = shader.vertexShader.replace('#include <skinning_vertex>', `${inlay}\n#include <skinning_vertex>`)
      }
      if (surface === 'inset') tellDepth(shader)
      shader.vertexShader = `#define HOLD_${surface.toUpperCase()}\n` + cage + shader.vertexShader
        .replace('#include <project_vertex>', `${sculpt}\n#include <project_vertex>${surface === 'inset' ? behindPanel : ''}`)
    }
  }
}

// Evaluate the same continuous field on either side of a UV seam and on every
// row of a rolled binding. Model coordinates are metres, +Z towards the back.
const cage = /* glsl */`
  uniform bool uOneSeat;
  uniform mat4 uJoints[5];
  uniform vec3 uShape[10];
  uniform vec2 uThigh;
  #ifdef HOLD_INSET
    #define HIP_EASE 1.0
    #define HIP_BONE 0.022
    uniform bool uBriefs;
    uniform float uSnug;
    varying float vSeatShade;
    float cutDistance, upright;

    float seatCrease(vec3 p, float support) {
      float stand = smoothstep(0.48, 0.99, support);
      float start = mix(0.968, 0.912, stand);
      float height = smoothstep(start, start + 0.048, p.y) * (1.0 - smoothstep(1.016, 1.078, p.y));
      float line = smoothstep(0.0, 0.041, p.z) * (1.0 - smoothstep(0.006, 0.043, abs(p.x)));
      return 0.28 * height * line;
    }
  #endif

  float squareFit(float x) { return x * x; }

  /** Height of the leg opening of the briefs. */
  float briefsOpening(float x) { return 0.938 + 0.115 * smoothstep(0.019, 0.131, x); }

  float sideArc(float x) {
    return smoothstep(0.072, 0.145, x) * (1.0 - smoothstep(0.162, 0.186, x));
  }

  // Undo the sole lift and leg stretch to keep the sculpt in base-mesh space.
  vec3 seatVolume(vec3 p, out float underside) {
    float height = max((p.y - 0.105) / 1.07, p.y - 0.1638);
    float level = smoothstep(0.753, 0.837, height) * (1.0 - smoothstep(0.837, 0.983, height));
    float x = abs(p.x);
    float outerArc = sideArc(x);
    float depth = level * smoothstep(-0.012, 0.060, p.z);
    float crease = exp(-squareFit(x / 0.026));
    float crown = 1.0 - smoothstep(0.067, 0.160, x);
    float cheek = crown * (1.0 - crease);
    float rear = smoothstep(-0.012, 0.030, p.z);
    underside = 0.014 * cheek * (1.0 - smoothstep(0.895, 0.995, p.y)) * rear;
    return vec3(
      sign(p.x) * 0.006 * outerArc * level * smoothstep(-0.065, -0.008, p.z),
      0.003 * depth * cheek,
      depth * (0.022 * crown - 0.025 * crease)
    );
  }

  #ifdef HOLD_INSET
    // The inlaid cuts have no panel spanning the two sides. Keep the upper
    // arc on the hip, but turn the underside with the leg as it lifts.
    vec2 insetVolume(vec3 p, float stance, float extension, inout vec3 shift) {
      float x = abs(p.x);
      float flank = smoothstep(0.067, 0.160, x);
      float height = p.y + mix(-0.009, 0.005, smoothstep(0.012, 0.115, x));
      float roll = smoothstep(0.902, 1.004, height);
      float top = 1.0 - smoothstep(1.004, 1.112, p.y + 0.008 * flank);
      float rear = smoothstep(-0.033 * stance, 0.057, p.z);
      float rise = smoothstep(0.952, 1.014, p.y);
      float fold = exp(-squareFit(x / mix(0.021, 0.025, rise)));
      float contact = mix(0.3, 1.0, stance);
      float release = extension * (1.0 - smoothstep(0.935, 1.042, p.y));

      float crown = roll * (1.0 - flank);
      float center = mix(-0.023 * contact, 0.002, rise);
      float depth = rear * top * mix(0.025 * crown * (1.0 - 0.2 * release), center, fold);
      float lift = 0.012 * rear * (1.0 - rise) * fold * contact;
      shift.x += sign(p.x) * 0.0043 * sideArc(x) * roll * top * smoothstep(-0.065, -0.008, p.z);
      shift.y += 0.003 * rear * top * crown * (1.0 - fold) - 0.015 * rear * release;

      // Close the inner arch only while it is supported. Holding this shape
      // in a split pulls the lower edge across the opposite thigh.
      float arch = stance * exp(-squareFit(x / 0.034) - squareFit((p.y - 0.926) / 0.033));
      shift.x -= 0.35 * p.x * arch * smoothstep(-0.084, -0.015, p.z);
      shift.y += 0.005 * arch;
      return vec2(lift, depth);
    }

    // 1 for a thigh that swings no further than in a sprint, 0 in a deep bend and between the legs.
    // A full thigh would show through a snug skirt as the leg comes up. Give way sooner there, and first where the skirt covers it.
    float striding(float alignment, vec3 p) {
      float covered = smoothstep(0.905, 0.935, p.y) * (1.0 - smoothstep(0.35, 0.55, alignment));
      return (1.0 - uSnug * covered) * smoothstep(-0.25, 0.20, alignment - 0.30 * uSnug) * smoothstep(0.020, 0.060, abs(p.x));
    }

    vec3 insetFill(vec3 p, float side, float pivot, vec3 thigh, vec3 hinge, inout vec3 shift) {
      mat3 hip = mat3(uJoints[0]);
      float alignment = dot(hip[1], thigh);
      float stance = smoothstep(0.10, 0.92, alignment);
      float extension = smoothstep(0.40, 0.985, -dot(hip[2], thigh));
      vec2 arc = insetVolume(p, stance, extension, shift);

      // Ease the inside of the bend about the thigh pivot. A hard cutoff
      // in the pressure folds triangles as one knee passes the waist.
      // A thigh that is raised to the side brings the hip bone and the muscle over it out there, where the blend of the two would leave a dent.
      float aside = smoothstep(0.10, 0.50, -sign(p.x) * dot(hip[0], hinge)) * smoothstep(0.055, 0.115, abs(p.x));
      vec2 bend = vec2(0.66 * (1.0 - HIP_EASE * aside) * dot(hip[0], hinge), dot(hip[2], hinge));
      vec2 radius = p.xz - vec2(0.080 * (2.0 * side - 1.0), -0.012);
      float pressure = -dot(radius, bend);
      float squeeze = 0.25 * (pressure + sqrt(squareFit(pressure) + squareFit(0.040)));
      float highKnee = smoothstep(0.0, 1.0, -alignment) * smoothstep(0.045, 0.110, abs(p.x));
      shift.y -= 0.009 * highKnee * smoothstep(0.950, 1.072, p.y);
      // Only a deep bend needs room as far down as the thigh. In a stride that would dent it.
      squeeze *= mix(smoothstep(0.0, 0.38, pivot), smoothstep(0.22, 0.65, pivot), striding(alignment, p)) * (1.0 + 0.24 * highKnee);
      // Straight ahead it does the same.
      float ahead = 1.0 * smoothstep(0.20, 0.60, dot(hip[2], hinge)) * smoothstep(0.085, 0.135, abs(p.x));
      float bone = max(aside, ahead) * exp(-squareFit((p.y - 1.018) / 0.062)) * smoothstep(-0.060, 0.010, p.z);
      return vec3(bend.x * squeeze + sign(p.x) * HIP_BONE * bone, arc.x + 0.35 * HIP_BONE * bone, arc.y + bend.y * squeeze);
    }
  #endif

  #ifndef HOLD_BRIEFS
    // The skin in front of the hip hangs on her hips and on her thigh, and sinks in between them when the thigh comes up.
    vec3 frontFill(vec3 p) {
      float side = smoothstep(-0.102, 0.102, p.x), t = 1.0 - smoothstep(0.876, 1.116, p.y);
      mat4 hinge = (1.0 - side) * uJoints[3] + side * uJoints[4];
      float raised = squareFit(max(0.0, dot(uJoints[0][2].xyz, hinge[1].xyz)));
      #ifdef HOLD_SHORTS
        float share = ${SEAT_FILL.shorts.toFixed(3)};
      #else
        float share = ${SEAT_FILL.skin.toFixed(3)};
      #endif
      float full = share * raised * (1.0 - ${FRONT.folded.toFixed(3)} * smoothstep(${FRONT.from.toFixed(3)}, ${FRONT.to.toFixed(3)}, raised));
      float ahead = max(0.0, ${FRONT.starts.toFixed(4)} - p.z + ${FRONT.tilt.toFixed(3)} * (abs(p.x) - ${FRONT.leg.toFixed(3)})) * (1.0 - smoothstep(1.050, 1.085, p.y));
      return -hinge[2].xyz * (full * 4.0 * t * (1.0 - t) * ahead);
    }
  #endif

  vec3 heldPoint(vec3 p, out vec3 fill) {
    float x = abs(p.x), back = smoothstep(-0.060, 0.039, p.z);
    float side, t;
    #ifdef HOLD_INSET
      if (!uBriefs) {
        // Let each thigh carry its own lower edge during a stride, then
        // share the pull across the pelvis as the knees rise.
        float height = p.y - mix(0.027, 0.018, upright) * back;
        float share = smoothstep(mix(0.876, 0.884, upright), mix(0.957, 0.999, upright), height);
        side = 0.5 + 0.5 * tanh(1.58 * p.x / mix(0.018, 0.130, share));
        // In a stride the front starts to turn above the leg, or it would sink in behind it.
        float stride = striding(dot(uJoints[0][1].xyz, mix(uJoints[1][1].xyz, uJoints[2][1].xyz, side)), p);
        t = 1.0 - smoothstep(mix(0.838 + 0.038 * back, 0.876, stride), 1.186 - 0.070 * back, p.y);
      } else
    #endif
    {
      side = smoothstep(-0.102, 0.102, p.x);
      t = 1.0 - smoothstep(0.876, 1.116, p.y);
    }
    float pivot = 2.6 * t * (1.0 - t);
    float leg = t - 0.5 * pivot;
    // Follow the arc through the half-angle joints rather than the chord
    // between a thigh and the pelvis, even when the knee itself is straight.
    mat4 hinge = (1.0 - side) * uJoints[3] + side * uJoints[4];
    mat4 thigh = (1.0 - side) * uJoints[1] + side * uJoints[2];
    mat4 carry = uJoints[0] * (1.0 - leg - pivot) + thigh * leg + hinge * pivot;
    vec3 result = (carry * vec4(p, 1.0)).xyz;
    float raised = squareFit(max(0.0, dot(uJoints[0][2].xyz, hinge[1].xyz)));
    float full = ${FRONT.fill.toFixed(3)} * raised * (1.0 - ${FRONT.folded.toFixed(3)} * smoothstep(${FRONT.from.toFixed(3)}, ${FRONT.to.toFixed(3)}, raised));
    float ahead = max(0.0, ${FRONT.starts.toFixed(4)} - p.z + ${FRONT.tilt.toFixed(3)} * (x - ${FRONT.leg.toFixed(3)}));
    // Belts and the hems of suits lie close to the top.
    #ifdef HOLD_SHORTS
      ahead *= 1.0 - smoothstep(1.020, 1.060, p.y);
    #else
      ahead *= 1.0 - smoothstep(1.050, 1.085, p.y);
    #endif
    result -= hinge[2].xyz * (full * 4.0 * t * (1.0 - t) * ahead);
    float upper = back * exp(-squareFit((x - 0.071) / 0.077) - squareFit((p.y - 1.017) / 0.061));
    float lower = back * exp(-squareFit((x - 0.077) / 0.074) - squareFit((p.y - 0.961) / 0.033));
    float edge = 0.0, ease = 0.0;
    #if defined(HOLD_BRIEFS)
      edge = exp(-squareFit((p.y - briefsOpening(x)) / 0.019));
      ease = back * exp(-squareFit((p.y - 1.014) / 0.072));
    #elif defined(HOLD_SHORTS)
      edge = 0.52 * exp(-squareFit((p.y - 0.939) / 0.038));
      ease = 0.85 * back * exp(-squareFit((p.y - 0.990) / 0.084));
    #elif defined(HOLD_INSET)
      if (!uBriefs) {
        edge = 0.32 * exp(-squareFit(cutDistance / 0.017)) * (1.0 - smoothstep(1.019, 1.074, p.y));
        ease = 0.42 * back * smoothstep(-0.012, 0.009, cutDistance);
      }
    #endif
    vec3 shift = upper * mix(vec3(-1.0, 1.0, 1.0) * uShape[0], uShape[2], side);
    #ifdef HOLD_INSET
      if (!uBriefs) {
        fill = mat3(carry) * insetFill(p, side, pivot, thigh[1].xyz, hinge[1].xyz, shift);
      } else
    #endif
    {
      float underside;
      shift += seatVolume(p, underside);
      fill = carry[2].xyz * underside;
    }
    // Carry the thigh up and slightly forward. Release the forward motion
    // before the lift so the panel doesn't double back as the knee rises.
    float front = smoothstep(0.019, 0.084, x) * (1.0 - smoothstep(-0.105, -0.012, p.z));
    float lift = front * mix(uThigh.x, uThigh.y, side);
    shift.y += lift * (1.0 - smoothstep(0.988, 1.086, p.y));
    shift.z -= 0.32 * lift * (1.0 - smoothstep(1.013, 1.052, p.y));
    #ifdef HOLD_BRIEFS
      float along = clamp((p.z + 0.066) / 0.126, 0.0, 1.0);
      vec3 left = mix(mix(uShape[4], uShape[5], along), mix(uShape[5], uShape[6], along), along);
      vec3 right = mix(mix(uShape[7], uShape[8], along), mix(uShape[8], uShape[9], along), along);
      float reach = (1.0 - smoothstep(0.018, 0.064, x)) * smoothstep(-0.099, -0.054, p.z) * (1.0 - smoothstep(0.044, 0.080, p.z));
      shift += reach * mix(left, right, smoothstep(-0.014, 0.014, p.x));
    #endif
    result += mat3(uJoints[0]) * shift + fill;
    for (int i = 0; i < 2; i++) {
      vec3 h = uShape[2 * i + 1];
      mat3 frame = mat3(uJoints[i + 3]);
      vec3 delta = frame[2] * (lower * h.x) + frame[1] * (edge * h.y);
      delta += (frame[2] + uJoints[0][2].xyz) * (0.5 * ease * h.z);
      result += (i == 0 ? 1.0 - side : side) * delta;
    }
    return result;
  }
`

// Apply the lift once in rest space, before the two deformation paths diverge.
const inlay = /* glsl */`
  vSeatShade = 0.0;
  if (!uBriefs) {
    float support = dot(uJoints[0][1].xyz, 0.5 * (uJoints[1][1].xyz + uJoints[2][1].xyz));
    upright = smoothstep(0.0, 0.76, support);
    vSeatShade = seatCrease(position, support);
    float lip = 0.0011 * smoothstep(-0.005, 0.005, cutDistance);
    // Fade the overlap into the intact thigh. A uniform offset through the
    // turn on the inside would leave a ridge in the silhouette.
    float rear = smoothstep(0.4, 0.6, normal.z) * (1.0 - smoothstep(0.064, 0.098, abs(position.x)));
    float lap = mix(0.0028, mix(0.00075, -0.002, rear), smoothstep(0.853, 0.874, position.y));
    // Move the waist tuck above the binding while standing.
    float waist = (smoothstep(1.067, 1.101, position.y) - smoothstep(1.084, 1.123, position.y)) * (1.0 - smoothstep(${SEAM.from.toFixed(4)}, ${SEAM.to.toFixed(4)}, position.y));
    transformed += normal * (lip + 0.011 * upright * waist + lap * (1.0 - smoothstep(0.874, 0.920, position.y)));
  }
  vec3 insetRest = transformed;
`

/** Metres by which the briefs win over the skin below them. */
const PANEL_LEAD = 0.025
// One leg far forward and the other far back turn the seam between them both ways at once, and the blend of the two flattens everything
// there. The skin then lies level with the briefs or in front of them, so it counts as further away wherever they cover it.
const behindPanel = /* glsl */`
  if (uBriefs) {
    float inside = position.y - briefsOpening(abs(position.x));
    float covered = smoothstep(-0.003, 0.004, inside) * (1.0 - smoothstep(1.060, 1.085, position.y));
    ${recede(`${PANEL_LEAD.toFixed(4)} * covered`)}
  }
`

const sculpt = /* glsl */`
  float start = 0.892, top = 0.948, fade = 1.072;
  #ifdef HOLD_INSET
    if (!uBriefs) {
      // Bare skin shows every step in its outline, so the thigh uses all the room above the overlap with the leg.
      start = 0.872;
      top = mix(0.904, 0.948, smoothstep(0.045, 0.098, abs(position.x)));
      fade = 1.075;
    }
  #endif
  float blendHeight = top - start;
  float rise = clamp((position.y - start) / blendHeight, 0.0, 1.0);
  float fit = smoothstep(0.0, 1.0, rise);
  #ifdef HOLD_BRIEFS
    if (fitIndex == 0.0) fit = 0.0;
  #else
    fit *= 1.0 - smoothstep(fade, 1.104, position.y);
  #endif
  #ifndef HOLD_BRIEFS
    if (uOneSeat) transformed += frontFill(position);
  #endif
  if (fit > 0.0 && !uOneSeat) {
    #ifdef HOLD_INSET
      vec3 rest = insetRest;
    #else
      vec3 rest = position;
    #endif
    vec3 fill;
    vec3 point = heldPoint(rest, fill);
    // Include the slope of the blend into the leg, not just the fully fitted surface.
    vec3 ramp = fill * (6.0 * rise * (1.0 - rise) / blendHeight);
    // Transport the two tangents as well. Reusing the skinned normal leaves
    // the original pinched silhouette in specular light on a deep bend.
    vec3 axis = abs(normal.y) < 0.9 ? vec3(0, 1, 0) : vec3(1, 0, 0);
    vec3 a = 0.0005 * normalize(cross(normal, axis));
    vec3 b = cross(normal, a);
    vec3 ta = heldPoint(rest + a, fill) - point;
    vec3 tb = heldPoint(rest + b, fill) - point;
    vec3 n = cross(ta, tb);
    if (dot(n, n) > 1e-20) {
      vec3 turn = (cross(ta + ramp * a.y, tb + ramp * b.y) - n) / length(n);
      vNormal = normalize(mix(vNormal, normalize(normalMatrix * n), fit) + normalMatrix * turn);
    }
    transformed = mix(transformed, point, fit);
  }
`
