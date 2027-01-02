import * as T from 'three'
import { HIPS_Z, hipGirth, SEAT_BOTTOM, SEAT_DEPTH, SEAT_TOP, seatFullness } from './hips.ts'
import { SIDES, sideSign, type Rig } from './rig.ts'

const SKIRT_BOTTOM = 0.815, SKIRT_TOP = 1.157, SKIRT_WIDTH = 5

function skirtRoom(x: number, y: number, z: number): number {
  const smooth = T.MathUtils.smoothstep
  const height = smooth(y, SKIRT_BOTTOM, 1.025) * (1 - smooth(y, 1.054, SKIRT_TOP))
  const around = smooth(z, -0.070, 0.032) * (1 - smooth(Math.abs(x), 0.100, 0.236))
  return 0.021 * height * around
}

/** Moves the points of a garment between two heights as `move` says, which changes the vector it is given, and turns the normals along. */
function reshape(geometry: T.BufferGeometry, bottom: number, top: number, move: (at: T.Vector3) => void, stays?: (i: number) => boolean): void {
  const { position, normal } = geometry.attributes, h = 0.0005
  const at = new T.Vector3(), moved = new T.Vector3(), n = new T.Vector3(), jacobian = new T.Matrix3()
  const steps = [new T.Vector3(h, 0, 0), new T.Vector3(0, h, 0), new T.Vector3(0, 0, h)], ahead = new T.Vector3(), behind = new T.Vector3()
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    if (y <= bottom || y >= top || stays?.(i)) continue
    move(moved.copy(at.fromBufferAttribute(position, i)))
    if (moved.equals(at)) continue
    position.setXYZ(i, moved.x, moved.y, moved.z)
    // Preserve the authored normal splits at pleats and trim.
    for (let k = 0; k < 3; k++) {
      move(ahead.copy(at).add(steps[k]))
      move(behind.copy(at).sub(steps[k]))
      ahead.sub(behind).divideScalar(2 * h).toArray(jacobian.elements, 3 * k)
    }
    n.fromBufferAttribute(normal, i).applyNormalMatrix(jacobian.invert().transpose())
    normal.setXYZ(i, n.x, n.y, n.z)
  }
}

function widen(at: T.Vector3): void {
  const room = skirtRoom(at.x, at.y, at.z)
  at.x *= 1 + SKIRT_WIDTH * room
  at.z += room
}

/** The fabric between the waistband and the first swinging row cannot dodge
 * the fitted seat. Fit it and its trim once, before skinning, for all cuts. */
export function fitWaist(geometry: T.BufferGeometry): void {
  reshape(geometry, SKIRT_BOTTOM, SKIRT_TOP, widen, fitted(geometry))
}

/** The panel of the briefs is fitted already. */
function fitted({ attributes: { fitIndex } }: T.BufferGeometry): (i: number) => boolean {
  return i => !!fitIndex?.getX(i)
}

/** Rounds her seat together with all that she wears over it, once and before skinning. A skirt is laid on it afterwards. */
export function roundSeat(geometry: T.BufferGeometry, kind: keyof typeof SEAT_DEPTH): void {
  reshape(geometry, SEAT_BOTTOM, SEAT_TOP, at => { at.z += SEAT_DEPTH[kind] * seatFullness(at.x, at.y, at.z) })
}

const HANGING = /^(skirt|flapHips_(front|behind))/
/** Stockings lie inside of a skirt, and her arms hang beside it in the model. Neither has a part in its fit. */
const LIMBS = /^(thigh|shin|foot|arm|fore|hand|thumb|index|middle|ring|pinky)/
/** These hang from further up and keep their room over whatever is below them. */
const CAPES = /^(cape|veil)/

/** Metres between her hips and the lowest layer of a skirt that lies on them, and the most that a skirt is drawn in. */
const SEAT_GAP = 0.003, TAKE_IN = 0.020
const FIT_BOTTOM = 0.79, FIT_ROW = 0.02, FIT_ROWS = 16, FIT_WAYS = 24
/** The most room that layers keep between them on a raised thigh. */
const LAYERS = 0.016
/** The least that it gets wider below the hips. */
const LEAST_SLOPE = 0.12

/** Whether any of the `chosen` bones moves a point by more than `least`. */
function movedBy({ geometry: { attributes: { skinIndex, skinWeight } } }: T.SkinnedMesh, chosen: readonly boolean[], i: number, least: number): boolean {
  for (let k = 0; k < 4; k++) if (chosen[skinIndex.getComponent(i, k)] && skinWeight.getComponent(i, k) > least) return true
  return false
}

/** How far out the lowest layer of a skirt is and how far it has to move, by height and then by direction from her front over her right. */
function measureSkirt(cloth: T.SkinnedMesh): { lowest: Float32Array; moves: Float32Array } {
  const { smoothstep, clamp, lerp } = T.MathUtils
  const { index, attributes: { position } } = cloth.geometry, corners = index!.array
  const hangs = cloth.skeleton.bones.map(({ name }) => HANGING.test(name))
  const lowest = new Float32Array(FIT_ROWS * FIT_WAYS).fill(Infinity)
  const loose = new Uint8Array(position.count), rows = new Float64Array(position.count)
  for (let i = 0; i < position.count; i++) {
    loose[i] = +movedBy(cloth, hangs, i, 0.02)
    rows[i] = (position.getY(i) - FIT_BOTTOM) / FIT_ROW
  }
  const x = [0, 0, 0], z = [0, 0, 0]
  for (let t = 0; t < index!.count; t += 3) {
    const a = corners[t], b = corners[t + 1], c = corners[t + 2]
    if (!loose[a] && !loose[b] && !loose[c]) continue
    const top = Math.min(FIT_ROWS - 1, Math.floor(Math.max(rows[a], rows[b], rows[c])))
    // Where the cloth crosses a height, not where it has a point: layers have their rows at different heights.
    for (let r = Math.max(0, Math.ceil(Math.min(rows[a], rows[b], rows[c]))); r <= top; r++) {
      let found = 0
      for (let k = 0; k < 3 && found < 2; k++) {
        const from = corners[t + k], to = corners[t + (k + 1) % 3], along = (r - rows[from]) / (rows[to] - rows[from])
        if (!(along >= 0 && along <= 1)) continue
        x[found] = lerp(position.getX(from), position.getX(to), along)
        z[found++] = lerp(position.getZ(from), position.getZ(to), along) - HIPS_Z
      }
      if (found < 2) continue
      for (let share = 0; share <= 1; share += 0.5) {
        const across = lerp(x[0], x[1], share), back = lerp(z[0], z[1], share), i = r * FIT_WAYS + Math.round(turnOf(across, back)) % FIT_WAYS
        lowest[i] = Math.min(lowest[i], Math.hypot(across, back))
      }
    }
  }
  const moves = new Float32Array(lowest.length).fill(NaN), reached = new Float32Array(FIT_ROWS), widest = new Float32Array(FIT_ROWS)
  for (let way = 0; way < FIT_WAYS; way++) {
    const turn = way / FIT_WAYS * 2 * Math.PI
    let above = 0, radius = 0
    reached.fill(0)
    for (let r = FIT_ROWS - 1; r >= 0; r--) {
      const i = r * FIT_WAYS + way, y = FIT_BOTTOM + FIT_ROW * r
      if (lowest[i] === Infinity) continue
      // A petticoat that begins further down lies inside of this, and the skirt over it goes on as it was.
      radius = Math.max(radius, lowest[i])
      const least = hipGirth(Math.sin(turn), y, -Math.cos(turn)) + SEAT_GAP
      const drawn = radius - TAKE_IN * smoothstep(1.095 - y, 0, 0.045) * smoothstep(y, 0.80, 0.95)
      // Cloth that hangs from the widest point of her hips does not turn back in to her below it.
      above = Math.max((drawn + least + Math.hypot(drawn - least, 0.004)) / 2, above + FIT_ROW * LEAST_SLOPE)
      reached[r] = above
      widest[r] = radius
    }
    // From the fullest point of her seat cloth falls in a straight line to its hem. If it went in under the seat and out again, the seat
    // would stand out as a bulge below the belt.
    const behind = smoothstep(-Math.cos(turn), 0.1, 0.8)
    for (let r = 0; r < FIT_ROWS; r++) {
      if (!reached[r]) continue
      let out = reached[r]
      for (let low = 0; low < r; low++) if (reached[low]) for (let high = r + 1; high < FIT_ROWS; high++) if (reached[high]) out = Math.max(out, lerp(reached[low], reached[high], (r - low) / (high - low)))
      moves[r * FIT_WAYS + way] = clamp(lerp(reached[r], out, behind) - widest[r], -TAKE_IN, 0.030)
    }
  }
  // Next to a panel the belt goes along with it, and further away it stays as it was made. How far out a panel hangs says nothing about her side.
  const measured = moves.slice()
  for (let i = 0; i < moves.length; i++) {
    if (!Number.isNaN(measured[i])) continue
    const row = i - i % FIT_WAYS, near = [1, -1].map(step => measured[row + (i - row + step + FIT_WAYS) % FIT_WAYS]).filter(move => !Number.isNaN(move))
    moves[i] = near.length ? near.reduce((sum, move) => sum + move, 0) / 2 : 0
  }
  // Pleats reach in and out from one direction to the next, and the cloth moves as a whole.
  for (let pass = 0; pass < 3; pass++) moves.set(moves.map((move, i) => {
    const row = i - i % FIT_WAYS
    return move / 2 + (moves[row + (i + 1) % FIT_WAYS] + moves[row + (i + FIT_WAYS - 1) % FIT_WAYS]) / 4
  }))
  return { lowest, moves }
}

/** Remembers for every point how far above the lowest layer it lies, so that the thigh it lies on keeps the layers and the pleats apart. */
function markLayers(geometry: T.BufferGeometry, lowest: Float32Array): void {
  const { position } = geometry.attributes, layers = new Float32Array(position.count)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i) - HIPS_Z, row = Math.round((position.getY(i) - FIT_BOTTOM) / FIT_ROW)
    if (row < 0 || row >= FIT_ROWS) continue
    const turn = turnOf(x, z), w = Math.floor(turn) % FIT_WAYS, r = row * FIT_WAYS
    const inner = T.MathUtils.lerp(lowest[r + w], lowest[r + (w + 1) % FIT_WAYS], turn % 1)
    if (Number.isFinite(inner)) layers[i] = T.MathUtils.clamp(Math.hypot(x, z) - inner, 0, LAYERS)
  }
  geometry.setAttribute('clothLayer', new T.BufferAttribute(layers, 1))
}

function restOf({ bones, boneInverses }: T.Skeleton): ReadonlyMap<string, T.Vector3> {
  const bind = new T.Matrix4()
  return new Map(bones.map(({ name }, i) => [name, new T.Vector3().setFromMatrixPosition(bind.copy(boneInverses[i]).invert())]))
}

function turnOf(x: number, z: number): number {
  return (Math.atan2(x, -z) / (2 * Math.PI) + 1) % 1 * FIT_WAYS
}

/** Skirts are cut with room for a raised thigh right up to the belt, and while she is upright it stands off her like a shelf.
 * Draw the cloth in until its lowest layer lies on her hips and falls from their widest point, and let it out where it is too narrow.
 * All layers and what hangs on them move together. `SkirtFit` and `Strands` make the room when a thigh comes up. */
export function tailorSkirt(cloth: T.SkinnedMesh, others: readonly T.SkinnedMesh[]): void {
  const { smoothstep, lerp } = T.MathUtils, { lowest, moves } = measureSkirt(cloth)
  markLayers(cloth.geometry, lowest)
  const fit = (at: T.Vector3): void => {
    const { x, y } = at, z = at.z - HIPS_Z, radius = Math.hypot(x, z)
    const row = T.MathUtils.clamp((y - FIT_BOTTOM) / FIT_ROW, 0, FIT_ROWS - 1.001), r = Math.floor(row) * FIT_WAYS
    const turn = turnOf(x, z), w = Math.floor(turn) % FIT_WAYS, next = (w + 1) % FIT_WAYS, around = turn - Math.floor(turn)
    let move = lerp(lerp(moves[r + w], moves[r + next], around), lerp(moves[r + FIT_WAYS + w], moves[r + FIT_WAYS + next], around), row % 1)
    if (move > 0) move *= smoothstep(SKIRT_TOP - y, 0, 0.05)
    // Whatever she wears below the skirt stays outside of her.
    else move = Math.max(move, Math.min(0, hipGirth(x, y, z) + 0.002 - radius))
    at.x += x * move / radius
    at.z += z * move / radius
  }
  for (const mesh of [cloth, ...others]) {
    const limbs = mesh.skeleton.bones.map(({ name }) => LIMBS.test(name)), capes = mesh.skeleton.bones.map(({ name }) => CAPES.test(name)), panel = fitted(mesh.geometry)
    reshape(mesh.geometry, FIT_BOTTOM, SKIRT_TOP, fit, i => panel(i) || movedBy(mesh, limbs, i, 0.3) || movedBy(mesh, capes, i, 0.3))
    if (capes.includes(true)) reshape(mesh.geometry, SKIRT_BOTTOM, SKIRT_TOP, widen, i => panel(i) || !movedBy(mesh, capes, i, 0.3))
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

/** A returning shin folds the hem back toward the waist, even when the foot
 * rises behind the head. The fourth component of `shin` fades it out when
 * the leg hangs straight down. */
export class LegSupport {
  readonly shin = new T.Vector4()
  readonly across = new T.Vector3()
  private readonly axis = new T.Vector3()
  private readonly normal = new T.Vector3()

  place(waist: T.Vector3, up: T.Vector3, hip: T.Vector3, knee: T.Vector3, ankle: T.Vector3): void {
    const { axis, normal, across } = this
    axis.subVectors(knee, hip).normalize()
    const lift = T.MathUtils.smoothstep(axis.dot(up), -0.85, -0.63)

    axis.subVectors(ankle, knee)
    const fold = T.MathUtils.smoothstep(axis.dot(up) / axis.length(), -0.77, -0.4)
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

/** Where her seat stops cloth that an arm presses on: the middle of its left half, seen from her hips, and how far from there the cloth stays. */
export const SEAT = { x: 0.07, y: -0.03, z: 0.024, room: 0.108 }

// A ruffle can reach well past its last bone. Fit the actual skinned surface
// without driving the entire panel down or pushing a fold through a bent leg.
const contact = /* glsl */`
  attribute float clothContact;
  attribute float clothLayer;
  attribute vec4 clothArc; // the two chains it hangs between, and how far it lies from each on the way around her
  uniform vec3 uArc[12];
  uniform vec3 uFront;
  uniform vec3 uSide;
  uniform vec2 uLegRoom; // left and right, 0 for a leg that hangs straight down
  uniform vec3 uWaist;
  uniform vec4 uSleeveStart[6]; // origin and radius
  uniform vec4 uSleeveSpan[6];  // axis and inverse squared length
  uniform vec3 uInside[6];
  uniform vec3 uLegJoint[6];
  uniform vec3 uSeat[2];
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

  vec3 drapeLegs(vec3 p, float freedom, float pressed) {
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
      // While the leg hangs the cloth may lie on it. Her thigh is flat on the outside and full in front, and behind its top is her seat.
      float ahead = dot(offset.xyz, uFront) * inversesqrt(max(dot(offset.xyz, offset.xyz), 1e-8));
      float slim = 0.086 + 0.018 * smoothstep(0.0, 0.8, ahead) + 0.019 * smoothstep(0.6, 1.0, -ahead) * (1.0 - smoothstep(0.0, 0.22, offset.w));
      slim -= 0.026 * smoothstep(0.2, 0.75, offset.w);
      // Under her hand it lies on the shorts, all the way down.
      slim = max(slim, mix(slim, 0.098, pressed));
      float radius = mix(slim, mix(0.11, 0.096, smoothstep(0.18, 0.92, offset.w)), uLegRoom[i]);
      // Beside the top of her thigh it is the hip that holds the cloth, and a skirt is cut to lie on that.
      float side = abs(dot(offset.xyz, uSide)) * inversesqrt(max(dot(offset.xyz, offset.xyz), 1e-8));
      radius *= 1.0 - 0.27 * smoothstep(0.4, 0.9, side) * (1.0 - smoothstep(0.0, 0.25, offset.w));
      radius += clothLayer;
      p = clearLeg(p, offset.xyz, radius);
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
    // Gather a long train earlier so lifting it cannot catch the fingertips.
    float train = 1.0 - smoothstep(0.6, 0.87, position.y);
    float edge = mix(0.083, 0.22, train), pressed = 0.0;
    for (int pass = 0; pass < 2; ++pass) {
      vec3 start = p;
      // An arm presses cloth onto her thigh. Any deeper, and the nearest way out again would be anywhere.
      float free = min(length(legOffset(p, uLegJoint[0], uLegJoint[1]).xyz), length(legOffset(p, uLegJoint[3], uLegJoint[4]).xyz)) - 0.098;
      free = min(free, min(distance(p, uSeat[0]), distance(p, uSeat[1])) - ${SEAT.room.toFixed(3)});
      // Below the belt it lies on her hips already.
      free = min(free, mix(1.0, 0.004, smoothstep(0.93, 0.99, position.y)));
      for (int i = 0; i < 6; ++i) {
        vec4 span = uSleeveSpan[i];
        vec3 delta = p - uSleeveStart[i].xyz;
        delta -= span.xyz * clamp(dot(delta, span.xyz) * span.w, 0.0, 1.0);
        float depth = dot(delta, uInside[i]);
        float radius = uSleeveStart[i].w * (1.0 + 0.12 * train);
        if (depth >= radius) continue;
        float across = length(delta - depth * uInside[i]);
        float weight = 1.0 - smoothstep(radius, radius + edge, across);
        float push = min(weight * (radius - depth), max(free, 0.0));
        p += uInside[i] * push;
        free -= push;
        pressed = max(pressed, weight);
      }
      p = drapeLegs(p, freedom, pressed);
      if (all(equal(start, p))) break;
    }
    return p;
  }
`

export function hasSkirt(scene: T.Object3D): boolean {
  let found = false
  scene.traverse(node => { found ||= node instanceof T.Bone && HANGING.test(node.name) })
  return found
}

/** Skirt panels and sleeves share a mesh and material but yield in opposite directions. */
/** How much of its full room a thigh needs when it is turned this far from straight down, in radians, 0 to 1. */
export function legRoom(angle: number): number {
  return T.MathUtils.smoothstep(angle, 0.2, 0.8)
}

/** The same for the seat, which only fills out once the thigh is well up. */
export function seatRoom(angle: number): number {
  return T.MathUtils.smoothstep(angle, 0.6, 1.3)
}

/** The chains of a whole skirt, one after the other around her. */
const CHAINS = 12

/** Tells every point between which two chains of a ring it hangs and how far from both, more toward the hem. Skinning leads the cloth straight
 * from one chain to the next, and a skirt that is spread wide would get a corner at each of them. */
function markArcs({ geometry, skeleton: { bones } }: T.SkinnedMesh, rest: ReadonlyMap<string, T.Vector3>): void {
  const { position, skinIndex, skinWeight } = geometry.attributes, arcs = new Float32Array(4 * position.count), share = new Float32Array(CHAINS)
  const chains = bones.map(({ name }) => Number(/^skirt(\d+)_\d$/.exec(name)?.[1] ?? 0)), top = rest.get('skirt1_1')!.y, hem = 2 * rest.get('skirt1_4')!.y - rest.get('skirt1_3')!.y
  const gap = (a: number, b: number): number => rest.get(`skirt${a + 1}_4`)!.distanceTo(rest.get(`skirt${b + 1}_4`)!)
  for (let i = 0; i < position.count; i++) {
    share.fill(0)
    for (let k = 0; k < 4; k++) {
      const chain = chains[skinIndex.getComponent(i, k)]
      if (chain) share[chain - 1] += skinWeight.getComponent(i, k)
    }
    let first = 0
    for (let c = 1; c < CHAINS; c++) if (share[c] > share[first]) first = c
    const after = (first + 1) % CHAINS, before = (first + CHAINS - 1) % CHAINS, second = share[after] > share[before] ? after : before
    const both = share[first] + share[second]
    if (both < 0.5 || !share[second]) continue
    // The weights follow a smooth step, so its inverse gives the way.
    const weight = share[second] / both, way = 0.5 - Math.sin(Math.asin(1 - 2 * weight) / 3)
    const length = gap(first, second) * (second === after ? 1 : -1) * T.MathUtils.clamp((top - position.getY(i)) / (top - hem), 0, 1)
    arcs.set([first, second, (1 - weight) * way * length, -weight * (1 - way) * length], 4 * i)
  }
  geometry.setAttribute('clothArc', new T.BufferAttribute(arcs, 4))
}

export class SkirtFit {
  private readonly parts = sleeves()
  private readonly legs = SIDES.map(side => ({
    hip: `thigh${side}`, knee: `shin${side}`, ankle: `foot${side}`, support: new LegSupport(),
  }))
  private readonly up = new T.Vector3()
  private readonly starts = new Float32Array(6 * 4)
  private readonly spans = new Float32Array(6 * 4)
  private readonly joints = new Float32Array(6 * 3)
  private readonly seat = SIDES.map(() => new T.Vector3())
  private readonly waist = new T.Vector3()
  private readonly room = new T.Vector2()
  private readonly front = new T.Vector3()
  private readonly side = new T.Vector3()
  private readonly leg = new T.Vector3()
  private readonly depth = new T.MeshDepthMaterial()
  /** How much further the cloth turns and stretches around her at each chain than its bones do. */
  private readonly arcs = Array.from({ length: CHAINS }, () => new T.Vector3())
  private readonly tips = Array.from({ length: CHAINS }, () => new T.Vector3())
  private ring = false

  static attach(mesh: T.SkinnedMesh): SkirtFit | undefined {
    // 0: fixed cloth, 1: skirt, 2/3: left/right cuff, 4/5: left/right warmer.
    const contacts = mesh.skeleton.bones.map(({ name }) => {
      if (HANGING.test(name)) return 1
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
    fit.ring = mesh.skeleton.bones.filter(({ name }) => /^skirt\d+_4$/.test(name)).length === CHAINS
    if (fit.ring) markArcs(mesh, restOf(mesh.skeleton))
    else mesh.geometry.setAttribute('clothArc', new T.BufferAttribute(new Float32Array(4 * indices.count), 4))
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
      shader.uniforms.uArc = { value: this.arcs }
      shader.uniforms.uFront = { value: this.front }
      shader.uniforms.uSide = { value: this.side }
      shader.uniforms.uLegRoom = { value: this.room }
      shader.uniforms.uSleeveStart = { value: this.starts }
      shader.uniforms.uSleeveSpan = { value: this.spans }
      shader.uniforms.uInside = { value: this.parts.map(part => part.inside) }
      shader.uniforms.uLegJoint = { value: this.joints }
      shader.uniforms.uSeat = { value: this.seat }
      shader.uniforms.uShinFold = { value: this.legs.map(leg => leg.support.shin) }
      shader.uniforms.uShinAcross = { value: this.legs.map(leg => leg.support.across) }
      shader.vertexShader = contact + shader.vertexShader.replace('#include <project_vertex>', `
        transformed += uArc[int(clothArc.x)] * clothArc.z + uArc[int(clothArc.y)] * clothArc.w;
        if (clothContact == 1.0) transformed = fitPanel(transformed);
        else if (clothContact >= 4.0) transformed = fitWarmer(transformed, clothContact == 4.0 ? 0 : 3);
        else if (clothContact > 1.0) transformed = fitCuff(transformed, clothContact == 2.0 ? 1 : 4);
        #include <project_vertex>`)
    }
  }

  update(rig: Rig): void {
    if (this.ring) this.round(rig)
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
    this.front.set(0, 0, -1).applyQuaternion(turn)
    this.side.set(1, 0, 0).applyQuaternion(turn)
    for (let i = 0; i < this.legs.length; i++) {
      const leg = this.legs[i]
      this.seat[i].set(SEAT.x * sideSign(SIDES[i]), SEAT.y, SEAT.z).applyQuaternion(turn).add(this.waist)
      const hip = rig.position(leg.hip), knee = rig.position(leg.knee), ankle = rig.position(leg.ankle)
      hip.toArray(this.joints, 9 * i)
      knee.toArray(this.joints, 9 * i + 3)
      ankle.toArray(this.joints, 9 * i + 6)
      leg.support.place(this.waist, this.up, hip, knee, ankle)
      this.room.setComponent(i, legRoom(this.up.angleTo(this.leg.subVectors(hip, knee))))
    }
  }

  /** The way around her at a chain leads from the one before it to the one after. */
  private round(rig: Rig): void {
    const { arcs, tips, leg: step } = this
    for (let c = 0; c < CHAINS; c++) {
      const last = `skirt${c + 1}_4`
      tips[c].subVectors(rig.rest(last), rig.rest(`skirt${c + 1}_3`)).applyQuaternion(rig.turn(last)).add(rig.position(last))
    }
    for (let c = 0; c < CHAINS; c++) {
      const after = (c + 1) % CHAINS, before = (c + CHAINS - 1) % CHAINS, name = `skirt${c + 1}_4`
      step.subVectors(rig.rest(`skirt${after + 1}_4`), rig.rest(`skirt${before + 1}_4`))
      const length = step.length()
      arcs[c].subVectors(tips[after], tips[before]).sub(step.applyQuaternion(rig.turn(name))).divideScalar(length)
    }
  }

  dispose(): void {
    this.depth.dispose()
  }
}
