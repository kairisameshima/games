import * as T from 'three'
import { SIDES, type Rig } from './rig.ts'

const SKIRT_BOTTOM = 0.815, SKIRT_TOP = 1.157, SKIRT_WIDTH = 5

function skirtRoom(x: number, y: number, z: number): number {
  const smooth = T.MathUtils.smoothstep
  const height = smooth(y, SKIRT_BOTTOM, 1.025) * (1 - smooth(y, 1.054, SKIRT_TOP))
  const around = smooth(z, -0.070, 0.032) * (1 - smooth(Math.abs(x), 0.100, 0.236))
  return 0.021 * height * around
}

/** The fabric between the waistband and the first swinging row cannot dodge
 * the fitted seat. Fit it and its trim once, before skinning, for all cuts. */
export function fitWaist(geometry: T.BufferGeometry): void {
  const { position, normal, fitIndex } = geometry.attributes
  const n = new T.Vector3(), jacobian = new T.Matrix3()
  const h = 0.0005
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    if (y <= SKIRT_BOTTOM || y >= SKIRT_TOP || fitIndex?.getX(i)) continue
    const x = position.getX(i), z = position.getZ(i), room = skirtRoom(x, y, z)
    if (!room) continue
    const width = 1 + SKIRT_WIDTH * room, side = SKIRT_WIDTH * x
    position.setXYZ(i, x * width, y, z + room)
    // Preserve the authored normal splits at pleats and trim.
    const dx = (skirtRoom(x + h, y, z) - skirtRoom(x - h, y, z)) / (2 * h)
    const dy = (skirtRoom(x, y + h, z) - skirtRoom(x, y - h, z)) / (2 * h)
    const dz = (skirtRoom(x, y, z + h) - skirtRoom(x, y, z - h)) / (2 * h)
    jacobian.set(width + side * dx, side * dy, side * dz, 0, 1, 0, dx, dy, 1 + dz)
    n.fromBufferAttribute(normal, i).applyNormalMatrix(jacobian.invert().transpose())
    normal.setXYZ(i, n.x, n.y, n.z)
  }
}

/** Garter straps hang on the leg alone, so in a bend the full thigh of the low cuts would swallow them.
 * Move them away from it once, between the hem of the corset and the leg. */
export function easeGarters({ geometry, skeleton }: T.SkinnedMesh): void {
  const { position, skinIndex, skinWeight, fitIndex } = geometry.attributes, smooth = T.MathUtils.smoothstep
  const thighs = new Set(skeleton.bones.flatMap(({ name }, i) => name.startsWith('thigh') ? [i] : []))
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    if (y < 0.84 || y > 0.985 || z > -0.07 || Math.abs(x) < 0.06 || Math.abs(x) > 0.14 || fitIndex.getX(i)) continue
    let hung = 0
    for (let k = 0; k < 4; k++) if (thighs.has(skinIndex.getComponent(i, k))) hung += skinWeight.getComponent(i, k)
    if (hung < 0.5) continue
    const outX = x - 0.08 * Math.sign(x), outZ = z + 0.012
    const room = 0.005 * smooth(y, 0.84, 0.90) * (1 - smooth(y, 0.955, 0.985)) / Math.hypot(outX, outZ)
    position.setXYZ(i, x + room * outX, y, z + room * outZ)
  }
}

/** `room` gathers the moving chains. `radius` also covers trim between them. */
export function sleeves() {
  return SIDES.flatMap(side => {
    const part = (joint: string, end: string, room: number, radius: number, thumb?: string) => ({
      joint: joint + side, end: end + side, thumb, room, radius,
      from: new T.Vector3(), along: new T.Vector3(), inside: new T.Vector3(), inverseLengthSq: 0,
    })
    return [part('arm', 'fore', 0.088, 0.086), part('fore', 'hand', 0.073, 0.088), part('hand', 'middleTip', 0.085, 0.092, `thumbTip${side}`)]
  })
}

/** Push toward the waist even if a fast reach has already crossed the cloth.
 * A nearest-point push would trap the arm on the wrong side of the skirt. */
export function placeSleeves(parts: ReturnType<typeof sleeves>, rig: Rig, facing?: T.Quaternion): void {
  const hips = rig.position('hips')
  for (const part of parts) {
    const { from, along, inside, joint, end, thumb } = part
    from.copy(rig.position(joint))
    along.copy(rig.position(end))
    if (thumb) along.lerp(rig.position(thumb), 0.54)
    along.sub(from)
    part.inverseLengthSq = 1 / along.lengthSq()
    inside.subVectors(hips, from)
    inside.addScaledVector(along, -T.MathUtils.clamp(inside.dot(along) * part.inverseLengthSq, 0, 1)).normalize()
    if (facing) {
      from.applyQuaternion(facing)
      along.applyQuaternion(facing)
      inside.applyQuaternion(facing)
    }
  }
}

/** A thigh carries the skirt up. A returning shin folds the hem back toward
 * the waist, even when the foot rises behind the head. The fourth component
 * fades each support out when the leg hangs straight down. */
export class LegSupport {
  readonly thigh = new T.Vector4()
  readonly train = new T.Vector4()
  readonly shin = new T.Vector4()
  readonly across = new T.Vector3()
  private readonly axis = new T.Vector3()
  private readonly normal = new T.Vector3()

  place(waist: T.Vector3, up: T.Vector3, back: T.Vector3, hip: T.Vector3, knee: T.Vector3, ankle: T.Vector3): void {
    const { axis, normal, across } = this
    axis.subVectors(knee, hip).normalize()
    const lift = T.MathUtils.smoothstep(axis.dot(up), -0.85, -0.63)
    const sweep = T.MathUtils.smoothstep(axis.dot(back), -0.1, 0.2)
    normal.copy(up).addScaledVector(axis, -0.62).normalize()
    this.thigh.set(normal.x, normal.y, normal.z, lift)

    axis.subVectors(ankle, knee)
    const fold = T.MathUtils.smoothstep(axis.dot(up) / axis.length(), -0.77, -0.4)
    // A long train can catch the back of a folding knee before the thigh
    // lifts. Carry it out and up, handing off as the thigh takes its weight.
    normal.addVectors(up, back).multiplyScalar(Math.SQRT1_2)
    this.train.set(normal.x, normal.y, normal.z, (1 - lift) * fold * sweep)
    normal.subVectors(waist, knee).addScaledVector(up, 0.14)
    normal.addScaledVector(axis, -T.MathUtils.clamp(normal.dot(axis) / axis.lengthSq(), 0, 1))
    normal.normalize().add(up).normalize()
    this.shin.set(normal.x, normal.y, normal.z, Math.max(lift, fold))

    // Measure along the shin in the plane of the fold. Sliding the fabric
    // toward the waist must not change which part of the shin supports it.
    across.copy(axis).addScaledVector(normal, -axis.dot(normal))
    across.divideScalar(Math.max(across.lengthSq(), 1e-7))
  }
}

// A ruffle can reach well past its last bone. Fit the actual skinned surface
// without driving the entire panel down or pushing a fold through a bent leg.
const contact = /* glsl */`
  attribute float clothContact;
  uniform vec3 uWaist;
  uniform vec4 uSleeveStart[6]; // origin and radius
  uniform vec4 uSleeveSpan[6];  // axis and inverse squared length
  uniform vec3 uInside[6];
  uniform vec3 uLegJoint[6];
  uniform vec4 uThighLift[2];
  uniform vec4 uTrainLift[2];
  uniform vec4 uShinFold[2];
  uniform vec3 uShinAcross[2];

  vec4 legOffset(vec3 p, vec3 a, vec3 b) {
    vec3 axis = b - a;
    float t = clamp(dot(p - a, axis) / dot(axis, axis), 0.0, 1.0);
    return vec4(p - a - t * axis, t);
  }

  vec3 clearLeg(vec3 p, vec3 offset, float radius) {
    float d = max(dot(offset, offset), 1e-8);
    if (d < radius * radius) p += offset * (radius * inversesqrt(d) - 1.0);
    return p;
  }

  // A nearest-point push alone sends adjacent vertices to opposite sides
  // of a knee. Carry the whole fold to one side before fitting its edges.
  vec3 supportPanel(vec3 p, vec3 a, vec3 b, vec3 offset, vec3 delta, vec4 guide, float radius, float freedom) {
    float depth = dot(delta, guide.xyz);
    if (guide.w > 0.0 && depth < radius) {
      float across = length(delta - guide.xyz * depth);
      float contact = 1.0 - smoothstep(radius * 0.8, radius + 0.085, across);
      if (contact > 0.0) {
        p += guide.xyz * (guide.w * freedom * contact * (radius - depth));
        offset = legOffset(p, a, b).xyz;
      }
    }
    return clearLeg(p, offset, radius);
  }

  vec3 drapeLegs(vec3 p, float freedom, float rear) {
    // Gather both returning shins first so the thighs can support the result.
    for (int i = 0; i < 2; ++i) {
      vec3 knee = uLegJoint[3*i+1], ankle = uLegJoint[3*i+2];
      vec4 offset = legOffset(p, knee, ankle);
      float t = clamp(dot(p - knee, uShinAcross[i]), 0.0, 1.0);
      vec3 delta = p - knee - t * (ankle - knee);
      float radius = mix(0.092, 0.08, smoothstep(0.34, 0.97, offset.w));
      p = supportPanel(p, knee, ankle, offset.xyz, delta, uShinFold[i], radius, freedom);
    }
    for (int i = 0; i < 2; ++i) {
      vec3 hip = uLegJoint[3*i], knee = uLegJoint[3*i+1];
      vec4 offset = legOffset(p, hip, knee);
      float radius = mix(0.11, 0.096, smoothstep(0.18, 0.92, offset.w));
      vec4 lift = uThighLift[i];
      float carry = rear * uTrainLift[i].w;
      if (carry > 0.0) {
        lift.xyz = normalize(mix(lift.xyz, uTrainLift[i].xyz, carry));
        lift.w += carry;
      }
      p = supportPanel(p, hip, knee, offset.xyz, offset.xyz, lift, radius, freedom);
    }
    return p;
  }

  // A bell cuff folds against the wrist under pressure. Keep its open side
  // flared and leave the hand and the elbow seam where the rig put them.
  vec3 fitCuff(vec3 p, int arm) {
    vec3 offset = p - uSleeveStart[arm].xyz;
    vec4 span = uSleeveSpan[arm];
    float along = dot(offset, span.xyz) * span.w;
    offset -= along * span.xyz;
    float width = length(offset);
    if (width > 0.05) {
      float press = 1.0 - smoothstep(0.30, 0.43, distance(p, uWaist));
      for (int i = 0; i < 6; i += 3) {
        float thigh = length(legOffset(p, uLegJoint[i], uLegJoint[i+1]).xyz);
        float shin = length(legOffset(p, uLegJoint[i+1], uLegJoint[i+2]).xyz);
        press = max(press, 1.0 - smoothstep(0.091, 0.14, min(thigh, shin)));
      }
      p -= offset * ((1.0 - 0.05 / width) * press * smoothstep(0.08, 0.31, along));
    }
    for (int i = 0; i < 6; i += 3) {
      vec4 thigh = legOffset(p, uLegJoint[i], uLegJoint[i+1]);
      p = clearLeg(p, thigh.xyz, mix(0.11, 0.084, smoothstep(0.18, 0.92, thigh.w)));
      vec4 shin = legOffset(p, uLegJoint[i+1], uLegJoint[i+2]);
      p = clearLeg(p, shin.xyz, mix(0.084, 0.067, smoothstep(0.34, 0.97, shin.w)));
    }
    return p;
  }

  // Thick leg warmers also compress when the ankle tucks into the skirt.
  vec3 fitWarmer(vec3 p, int leg) {
    vec4 offset = legOffset(p, uLegJoint[leg+1], uLegJoint[leg+2]);
    float radius = mix(0.075, 0.055, smoothstep(0.34, 0.97, offset.w));
    float width = length(offset.xyz);
    if (width <= radius) return p;
    float left = length(legOffset(p, uSleeveStart[1].xyz, uSleeveStart[2].xyz).xyz);
    float right = length(legOffset(p, uSleeveStart[4].xyz, uSleeveStart[5].xyz).xyz);
    float press = 1.0 - smoothstep(0.103, 0.15, min(left, right));
    press = max(press, 1.0 - smoothstep(0.34, 0.49, distance(p, uWaist)));
    return p - offset.xyz * ((1.0 - radius / width) * press);
  }

  vec3 fitPanel(vec3 p) {
    // Keep the sewn edge stable. A short tutu still has a free outer rim.
    float freedom = max(1.0 - 0.8 * smoothstep(0.76, 0.94, position.y), smoothstep(0.28, 0.37, length(position.xz)));
    // Only the free fabric behind the legs follows a backward knee sweep.
    float rear = smoothstep(0.0, 0.08, position.z) * (1.0 - smoothstep(0.78, 0.88, position.y));
    // Gather a long train earlier so lifting it cannot catch the fingertips.
    float train = 1.0 - smoothstep(0.6, 0.87, position.y);
    float edge = mix(0.083, 0.22, train);
    for (int pass = 0; pass < 2; ++pass) {
      vec3 start = p;
      for (int i = 0; i < 6; ++i) {
        vec4 span = uSleeveSpan[i];
        vec3 delta = p - uSleeveStart[i].xyz;
        delta -= span.xyz * clamp(dot(delta, span.xyz) * span.w, 0.0, 1.0);
        float depth = dot(delta, uInside[i]);
        float radius = uSleeveStart[i].w * (1.0 + 0.12 * train);
        if (depth >= radius) continue;
        float across = length(delta - depth * uInside[i]);
        float weight = 1.0 - smoothstep(radius, radius + edge, across);
        p += uInside[i] * (weight * (radius - depth));
      }
      p = drapeLegs(p, freedom, rear);
      if (all(equal(start, p))) break;
    }
    return p;
  }
`

/** Skirt panels and sleeves share a mesh and material but yield in opposite directions. */
export class SkirtFit {
  private readonly parts = sleeves()
  private readonly legs = SIDES.map(side => ({
    hip: `thigh${side}`, knee: `shin${side}`, ankle: `foot${side}`, support: new LegSupport(),
  }))
  private readonly up = new T.Vector3()
  private readonly back = new T.Vector3()
  private readonly starts = new Float32Array(6 * 4)
  private readonly spans = new Float32Array(6 * 4)
  private readonly joints = new Float32Array(6 * 3)
  private readonly waist = new T.Vector3()
  private readonly depth = new T.MeshDepthMaterial()

  static attach(mesh: T.SkinnedMesh): SkirtFit | undefined {
    // 0: fixed cloth, 1: skirt, 2/3: left/right cuff, 4/5: left/right warmer.
    const contacts = mesh.skeleton.bones.map(({ name }) => {
      if (/^(skirt|flapHips_(front|behind))/.test(name)) return 1
      if (name.startsWith('fore')) return name.endsWith('L') ? 2 : 3
      if (name.startsWith('shin') || name.startsWith('foot')) return name.endsWith('L') ? 4 : 5
      return 0
    })
    if (!contacts.includes(1)) return
    const indices = mesh.geometry.getAttribute('skinIndex')
    const mask = new Uint8Array(indices.count)
    for (let i = 0; i < mask.length; i++) mask[i] = contacts[indices.getX(i)]
    mesh.geometry.setAttribute('clothContact', new T.BufferAttribute(mask, 1))
    const fit = new SkirtFit()
    fit.shade(mesh.material as T.Material)
    // The usual depth material is shared by every skinned object.
    mesh.customDepthMaterial = fit.depth
    fit.shade(fit.depth)
    return fit
  }

  private shade(material: T.Material): void {
    const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => `${key}-skirt`
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.uWaist = { value: this.waist }
      shader.uniforms.uSleeveStart = { value: this.starts }
      shader.uniforms.uSleeveSpan = { value: this.spans }
      shader.uniforms.uInside = { value: this.parts.map(part => part.inside) }
      shader.uniforms.uLegJoint = { value: this.joints }
      shader.uniforms.uThighLift = { value: this.legs.map(leg => leg.support.thigh) }
      shader.uniforms.uTrainLift = { value: this.legs.map(leg => leg.support.train) }
      shader.uniforms.uShinFold = { value: this.legs.map(leg => leg.support.shin) }
      shader.uniforms.uShinAcross = { value: this.legs.map(leg => leg.support.across) }
      shader.vertexShader = contact + shader.vertexShader.replace('#include <project_vertex>', `
        if (clothContact == 1.0) transformed = fitPanel(transformed);
        else if (clothContact >= 4.0) transformed = fitWarmer(transformed, clothContact == 4.0 ? 0 : 3);
        else if (clothContact > 1.0) transformed = fitCuff(transformed, clothContact == 2.0 ? 1 : 4);
        #include <project_vertex>`)
    }
  }

  update(rig: Rig): void {
    placeSleeves(this.parts, rig)
    this.waist.copy(rig.position('hips'))
    for (let i = 0; i < this.parts.length; i++) {
      const { from, along, radius, inverseLengthSq } = this.parts[i]
      from.toArray(this.starts, 4 * i)
      this.starts[4 * i + 3] = radius
      along.toArray(this.spans, 4 * i)
      this.spans[4 * i + 3] = inverseLengthSq
    }
    const turn = rig.turn('hips')
    this.up.set(0, 1, 0).applyQuaternion(turn)
    this.back.set(0, 0, 1).applyQuaternion(turn)
    for (let i = 0; i < this.legs.length; i++) {
      const leg = this.legs[i]
      const hip = rig.position(leg.hip), knee = rig.position(leg.knee), ankle = rig.position(leg.ankle)
      hip.toArray(this.joints, 9 * i)
      knee.toArray(this.joints, 9 * i + 3)
      ankle.toArray(this.joints, 9 * i + 6)
      leg.support.place(this.waist, this.up, this.back, hip, knee, ankle)
    }
  }

  dispose(): void {
    this.depth.dispose()
  }
}
