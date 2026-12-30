import * as T from 'three'

/** Additional depth over the exported bind shape, in millimetres. */
export const DEFAULT_BUST_MM = 35
export const MAX_BUST_MM = 50

// Shared bind coordinates in metres, facing -Z. The fullest part settles
// 19 mm at maximum depth. The collar, back and waist stay fixed.
const HEIGHT = 1.303, BOTTOM = 1.195, TOP = 1.395, DRAPE = 0.035
const WIDTH_GAIN = 3.4, HEIGHT_GAIN = 2.25, DROP = 0.38
const smooth = T.MathUtils.smoothstep

function verticalGain(y: number): number {
  return HEIGHT_GAIN * (y - HEIGHT) - DROP
}

function fullness(x: number, y: number, z: number): number {
  const side = Math.abs(x)
  if (side >= 0.145 || z >= -0.045) return 0

  // Fitted tops sit about 13 cm forward of the bind origin. Looser fabric
  // takes up some of the added volume and hangs further down the ribs.
  const slack = smooth(-z, 0.13, 0.175)
  const bottom = BOTTOM - DRAPE * slack
  if (y <= bottom || y >= TOP) return 0

  // A broad arc at the front, with a long upper slope and a rounder turn
  // underneath. Both ends meet the original surface with zero slope.
  const above = y > HEIGHT
  const rise2 = ((y - HEIGHT) / (above ? TOP - HEIGHT : HEIGHT - bottom)) ** 2
  const arc = (1 - rise2) ** 2 * (1 + (above ? 1.15 : 0.8) * rise2)
  const across = (0.91 + 0.09 * smooth(side, 0, 0.054)) * (1 - smooth(side, 0.054, 0.145))
  return arc * across * smooth(-z, 0.045, 0.1) * (1 - 0.24 * slack)
}

// The sternum stays nearer the ribs as the two inner curves fill out. The
// hollow opens up and fades towards the collarbones. Only skin follows it;
// the binding and the fabric bridging it keep the continuous outer profile.
function hollow(x: number, y: number): number {
  const spread = smooth(y, 1.312, 1.38)
  const width = 0.016 + 0.027 * spread
  return (1 - smooth(Math.abs(x), 0, width)) * smooth(y, 1.25, 1.31) * (1 - spread)
}

function skinFullness(x: number, y: number, z: number): number {
  return fullness(x, y, z) * (1 - 0.29 * hollow(x, y))
}

type Point = { x: number; y: number; z: number; weight: number; gx: number; gy: number; gz: number }
type Vertex = { index: number; point: Point; normal: T.Vector3 }
type Fit = { geometry: T.BufferGeometry; vertices: Vertex[]; depth: number }
const fits = new WeakMap<T.BufferGeometry, Fit>()

function expand(out: T.Vector3, { x, y, z, weight }: Point, depth: number): void {
  const d = depth * weight
  out.set(x + WIDTH_GAIN * x * d, y + verticalGain(y) * d, z - d)
}

// A long, thin triangle (e.g. one side of a zipper on the lite model) can
// fold through itself even when the continuous surface is smooth. At maximum
// fit, project its three weights back towards a positive signed area. Do this
// once in bind space, never in the slider or animation loop.
function protectTrim(geometry: T.BufferGeometry, points: Point[]): void {
  const indices = geometry.index!.array, { position } = geometry.attributes
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3()
  const rest = new T.Vector3(), edge = new T.Vector3(), other = new T.Vector3()
  const max = MAX_BUST_MM / 1000
  // Change in signed area per metre of forward displacement at this corner.
  function slope(p: Point | undefined, start: T.Vector3, end: T.Vector3): number {
    if (!p) return 0
    edge.subVectors(end, start).cross(rest)
    return edge.x * WIDTH_GAIN * p.x + edge.y * verticalGain(p.y) - edge.z
  }
  for (let i = 0; i < indices.length; i += 3) {
    const u = indices[i], v = indices[i + 1], w = indices[i + 2]
    const p = points[u], q = points[v], r = points[w]
    if (!p && !q && !r) continue
    a.fromBufferAttribute(position, u)
    b.fromBufferAttribute(position, v)
    c.fromBufferAttribute(position, w)
    rest.crossVectors(edge.subVectors(b, a), other.subVectors(c, a))
    if (p) expand(a, p, max)
    if (q) expand(b, q, max)
    if (r) expand(c, r, max)
    const area = edge.subVectors(b, a).cross(other.subVectors(c, a)).dot(rest)
    const original = rest.lengthSq()
    if (area >= 0.15 * original) continue
    const da = slope(p, c, b), db = slope(q, a, c), dc = slope(r, b, a)
    const scale = (0.4 * original - area) / (max * (da * da + db * db + dc * dc))
    if (p) p.weight = T.MathUtils.clamp(p.weight + scale * da, 0, 1)
    if (q) q.weight = T.MathUtils.clamp(q.weight + scale * db, 0, 1)
    if (r) r.weight = T.MathUtils.clamp(r.weight + scale * dc, 0, 1)
  }
}

// The baked skin atlas has no shadow for this new hollow. Interpolate the
// same bind-space field across the actual skin, so the neckline clips the
// shadow naturally and skinning carries it through a pose.
function shadeNeckline(fit: Fit, material: T.Material): void {
  let mask: T.BufferAttribute | undefined
  for (const { index, point } of fit.vertices) {
    const amount = hollow(point.x, point.y)
    if (!amount) continue
    mask ??= new T.BufferAttribute(new Uint8Array(fit.geometry.attributes.position.count), 1, true)
    mask.setX(index, amount)
  }
  if (!mask) return
  fit.geometry.setAttribute('neckline', mask)
  const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
  material.customProgramCacheKey = () => `${key}-neckline`
  material.onBeforeCompile = (shader, renderer) => {
    compile.call(material, shader, renderer)
    shader.uniforms.uBust = { get value() { return fit.depth * 1000 / MAX_BUST_MM } }
    shader.vertexShader = 'attribute float neckline; varying float vHollow;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHollow = neckline;')
    shader.fragmentShader = 'uniform float uBust; varying float vHollow;\n' + shader.fragmentShader
      .replace('#include <normal_fragment_begin>', `
        float cavity = smoothstep(0.0, 1.0, vHollow);
        occlusion *= 1.0 - uBust * cavity * (0.5 + 0.15 * cavity);
        #include <normal_fragment_begin>`)
  }
  material.needsUpdate = true
}

function measure(mesh: T.SkinnedMesh, seams: Map<string, Point>): Fit {
  const { geometry } = mesh, skin = mesh.name === 'limbs'
  const { position, normal } = geometry.attributes
  const shape = skin ? skinFullness : fullness
  const vertices: Vertex[] = [], points: Point[] = []
  const h = 0.0005
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    if (y <= BOTTOM - DRAPE || y >= TOP) continue
    const x = position.getX(i), z = position.getZ(i), weight = shape(x, y, z)
    if (!weight) continue
    // UV and material splits must move together but keep independent normals.
    const key = `${x},${y},${z}`
    let point = seams.get(key)
    if (!point) {
      point = {
        x, y, z, weight,
        gx: (shape(x + h, y, z) - shape(x - h, y, z)) / (2 * h),
        gy: (shape(x, y + h, z) - shape(x, y - h, z)) / (2 * h),
        gz: (shape(x, y, z + h) - shape(x, y, z - h)) / (2 * h),
      }
      seams.set(key, point)
    }
    points[i] = point
    vertices.push({ index: i, point, normal: new T.Vector3().fromBufferAttribute(normal, i) })
  }
  if (vertices.length) protectTrim(geometry, points)
  const fit = { geometry, vertices, depth: 0 }
  if (skin) shadeNeckline(fit, mesh.material as T.Material)
  return fit
}

/** Fit the skin, clothing and fastenings before skinning, so picking, shadows
 * and animation all use the same surface. The closet may reuse or evict it. */
export function fitBust(root: T.Object3D, millimetres = DEFAULT_BUST_MM): void {
  const depth = millimetres / 1000
  const changed: Fit[] = []
  let seams: Map<string, Point> | undefined
  root.traverse(mesh => {
    if (!(mesh instanceof T.SkinnedMesh)) return
    if (mesh.name !== 'limbs' && mesh.name !== 'cloth' && mesh.name !== 'gear' && mesh.name !== 'shell') return
    const { geometry } = mesh
    let fit = fits.get(geometry)
    if (!fit) {
      if (!depth) return
      fit = measure(mesh, seams ??= new Map())
      fits.set(geometry, fit)
    }
    if (fit.depth !== depth && fit.vertices.length) changed.push(fit)
  })
  if (!changed.length) return
  const jacobian = new T.Matrix3(), v = new T.Vector3()
  for (const fit of changed) {
    const { position, normal } = fit.geometry.attributes
    for (const { index, point, normal: original } of fit.vertices) {
      expand(v, point, depth)
      position.setXYZ(index, v.x, v.y, v.z)
      v.copy(original)
      if (depth) {
        // Inverse transpose of the local stretch preserves the authored folds
        // and hard edges instead of averaging across disconnected triangles.
        const d = depth * point.weight, dx = WIDTH_GAIN * point.x, dy = verticalGain(point.y)
        const gx = depth * point.gx, gy = depth * point.gy, gz = depth * point.gz
        jacobian.set(
          1 + WIDTH_GAIN * d + dx * gx, dx * gy, dx * gz,
          dy * gx, 1 + HEIGHT_GAIN * d + dy * gy, dy * gz,
          -gx, -gy, 1 - gz,
        )
        v.applyNormalMatrix(jacobian.invert().transpose())
      }
      normal.setXYZ(index, v.x, v.y, v.z)
    }
    position.needsUpdate = normal.needsUpdate = true
    fit.depth = depth
  }
}
