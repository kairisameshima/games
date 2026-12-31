import * as T from 'three'
import type { Rig } from './rig.ts'

// art/skater/holds.py: two hip-relative thigh matrices, six handles per side,
// six points across the return of the briefs, then the left and right thigh lifts.
const FEATURES = 18, SHAPE = 30, HANDLES = SHAPE + 2, STRIDE = FEATURES + HANDLES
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
  private readonly briefs = { value: false }

  update(rig: Rig, briefs: boolean, keys: Float32Array): void {
    this.briefs.value = briefs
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
      shader.uniforms.uJoints = { value: this.frames }
      shader.uniforms.uShape = { value: this.handles.subarray(0, SHAPE) }
      shader.uniforms.uThigh = { value: this.handles.subarray(SHAPE) }
      if (surface === 'inset') {
        shader.uniforms.uBriefs = this.briefs
        shader.vertexShader = shader.vertexShader.replace('#include <skinning_vertex>', `${inlay}\n#include <skinning_vertex>`)
      }
      shader.vertexShader = `#define HOLD_${surface.toUpperCase()}\n` + cage + shader.vertexShader
        .replace('#include <project_vertex>', `${sculpt}\n#include <project_vertex>`)
    }
  }
}

// Evaluate the same continuous field on either side of a UV seam and on every
// row of a rolled binding. Model coordinates are metres, +Z towards the back.
const cage = /* glsl */`
  uniform mat4 uJoints[5];
  uniform vec3 uShape[10];
  uniform vec2 uThigh;
  #ifdef HOLD_INSET
    uniform bool uBriefs;
  #endif

  float squareFit(float x) { return x * x; }
  vec3 heldPoint(vec3 p) {
    float x = abs(p.x), side = smoothstep(-0.102, 0.102, p.x);
    float t = 1.0 - smoothstep(0.876, 1.116, p.y);
    float pivot = 2.6 * t * (1.0 - t);
    float leg = t - 0.5 * pivot;
    // Follow the arc through the half-angle joints rather than the chord
    // between a thigh and the pelvis, even when the knee itself is straight.
    mat4 hinge = (1.0 - side) * uJoints[3] + side * uJoints[4];
    mat4 thigh = (1.0 - side) * uJoints[1] + side * uJoints[2];
    vec3 result = ((uJoints[0] * (1.0 - leg - pivot) + thigh * leg + hinge * pivot) * vec4(p, 1.0)).xyz;
    float back = smoothstep(-0.060, 0.039, p.z);
    float upper = back * exp(-squareFit((x - 0.071) / 0.077) - squareFit((p.y - 1.017) / 0.061));
    float lower = back * exp(-squareFit((x - 0.077) / 0.074) - squareFit((p.y - 0.961) / 0.033));
    float edge = 0.0, ease = 0.0;
    #if defined(HOLD_BRIEFS)
      float opening = 0.938 + 0.115 * smoothstep(0.019, 0.131, x);
      edge = exp(-squareFit((p.y - opening) / 0.019));
      ease = back * exp(-squareFit((p.y - 1.014) / 0.072));
    #elif defined(HOLD_SHORTS)
      edge = 0.52 * exp(-squareFit((p.y - 0.939) / 0.038));
      ease = 0.85 * back * exp(-squareFit((p.y - 0.990) / 0.084));
    #elif defined(HOLD_INSET)
      if (!uBriefs) {
        edge = 0.32 * exp(-squareFit(uv.x / 0.017)) * (1.0 - smoothstep(1.019, 1.074, p.y));
        ease = 0.42 * back * smoothstep(-0.012, 0.009, uv.x);
      }
    #endif
    vec3 shift = upper * mix(vec3(-1.0, 1.0, 1.0) * uShape[0], uShape[2], side);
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
    result += mat3(uJoints[0]) * shift;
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
  if (!uBriefs) {
    float lip = 0.0016 * smoothstep(-0.001, 0.002, uv.x) + 0.0006 * exp(-squareFit((uv.x - 0.002) / 0.002));
    transformed += normal * lip;
  }
  vec3 insetRest = transformed;
`

const sculpt = /* glsl */`
  float fit = smoothstep(0.892, 0.948, position.y);
  #ifdef HOLD_BRIEFS
    if (fitIndex == 0.0) fit = 0.0;
  #else
    fit *= 1.0 - smoothstep(1.072, 1.104, position.y);
  #endif
  if (fit > 0.0) {
    #ifdef HOLD_INSET
      vec3 rest = insetRest;
    #else
      vec3 rest = position;
    #endif
    vec3 point = heldPoint(rest);
    // Transport the two tangents as well. Reusing the skinned normal leaves
    // the original pinched silhouette in specular light on a deep bend.
    vec3 axis = abs(normal.y) < 0.9 ? vec3(0, 1, 0) : vec3(1, 0, 0);
    vec3 a = 0.0005 * normalize(cross(normal, axis));
    vec3 b = cross(normal, a);
    vec3 n = cross(heldPoint(rest + a) - point, heldPoint(rest + b) - point);
    if (dot(n, n) > 1e-20) vNormal = normalize(mix(vNormal, normalize(normalMatrix * n), fit));
    transformed = mix(transformed, point, fit);
  }
`
