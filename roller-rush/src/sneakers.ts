import * as T from 'three'
import { addLightSurface, castLightly } from './detail.ts'
import { SIDES, sideSign, type Rig } from './rig.ts'
import { DECK_HEIGHT } from './skateboard.ts'

/** Remove the whole skates, including the shell of each boot, its stops, axles and any rigid trim. */
export function removeSkates({ geometry, skeleton }: T.SkinnedMesh): void {
  const { skinIndex, skinWeight } = geometry.attributes
  const boot = skeleton.bones.map(bone => /^(foot|wheelF|wheelB)[LR]$/.test(bone.name))
  const onBoot = (i: number) => boot[skinIndex.getX(i)] && skinWeight.getX(i) === 1
  const index = geometry.index!.array
  let kept = 0
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i], b = index[i + 1], c = index[i + 2]
    if (onBoot(a) && onBoot(b) && onBoot(c)) continue
    index[kept++] = a
    index[kept++] = b
    index[kept++] = c
  }
  geometry.setIndex(new T.BufferAttribute(index.subarray(0, kept), 1))
}

// The last is measured in mm, back from the tip and up from the road-facing surface of the rubber.
// Waterlines: height, front, back and the half widths at the ball and at the heel.
type Level = readonly [height: number, toe: number, back: number, ball: number, heel: number]
const UPPER: Level[] = [
  [17, 5, 247, 47, 39], [27, 4, 248, 48, 40], [36, 6, 248, 48, 40], [44, 11, 247, 47, 40],
  [51, 22, 246, 46, 39], [56, 42, 245, 44, 39], [59, 66, 244, 43, 39],
  [62, 77, 244, 42, 39], [66, 88, 244, 41, 39], [72, 99, 244, 40, 39], [79, 109, 244, 39, 40],
  [87, 118, 244, 39, 41], [96, 126, 243, 40, 42], [104, 133, 242, 41, 42],
  [109, 138, 239, 41, 40], [112, 142, 236, 39, 38], [112, 147, 232, 36, 35],
  [109, 151, 228, 33, 32], [103, 153, 226, 32, 31], [80, 153, 224, 30, 29],
]
const RUBBER: Level[] = [
  [0, 5, 247, 46, 39], [1.8, 2, 250, 49, 42], [4, 0, 252, 51, 43], [7, 0, 252, 51, 43],
  [9, 0.5, 251.5, 50.5, 42.5], [19, 1, 251, 50, 42], [22, 1.4, 250, 49.5, 41.5], [23, 3, 248, 48, 40], [22, 6, 245, 46, 38],
]
const smooth = T.MathUtils.smoothstep
const TAU = 2 * Math.PI
const TOE = 183

/** Across the last (positive on the outside), above the sole, along it; atlas coordinates and occlusion. */
type Point = [x: number, h: number, z: number]
type Vertex = [...Point, u: number, v: number, shade?: number, shin?: number]

function outline([h, toe, back, ball, heel]: Level, angle: number): Point {
  const s = Math.sin(angle), t = (1 - Math.cos(angle)) / 2, z = toe + (back - toe) * t
  const width = T.MathUtils.lerp(ball, heel, smooth(t, 0.28, 0.62))
  const waist = s < 0 ? 1 - 0.115 * Math.exp(-(((z - 139) / 29) ** 2)) : 1
  // The big toe sits slightly to the inside. Heel edges come in under the padded collar.
  const x = Math.sign(s) * width * waist * Math.min(1, 1.19 * Math.abs(s) ** 0.81) - 4.5 * (1 - smooth(z, 30, 121))
  return [x, h, z]
}

function leather(row: number, angle: number): Point {
  const [x, h, z] = outline(UPPER[row], angle)
  return [x, h - 20 * smooth(h, 70, 110) * Math.sin(angle) ** 2, z]
}

/** Unfold the sides, leaving extra room on the print for the toe and the heel to turn the corner. */
function around(x: number, z: number): number {
  return 34 + z + (1 - Math.min(1, Math.abs(x) / 48)) * (25 * smooth(z, 210, 252) - 27 * (1 - smooth(z, 0, 44)))
}

// The tongue follows the top of the vamp, then curves out of the collar and rolls back over itself.
const TONGUE = [6, 7, 8, 9, 10, 11, 12, 13, 14]
function instep(row: number, side: number, lift: number): Point {
  const [x, h, z] = leather(row, side * (0.33 + 0.13 * smooth(row, 7, 13)))
  const pitch = 0.25 + 0.67 * smooth(row, 6, 13)
  return [x, h + lift * Math.cos(pitch), z - lift * Math.sin(pitch)]
}

/** One skin and draw call for both shoes. The four local joints are rebound to each outfit when it is worn. */
function last(rig: Rig, lite: boolean) {
  const positions: number[] = [], uv: number[] = [], indices: number[] = [], tones: number[] = [], joints: number[] = [], weights: number[] = []
  for (const side of SIDES) {
    const sign = sideSign(side), foot = side === 'L' ? 0 : 2
    const ankle = rig.rest(`foot${side}`)
    const along = new T.Vector3().subVectors(rig.rest(`wheelB${side}`), rig.rest(`wheelF${side}`)).setY(0).normalize()
    function vertex([x, h, z, u, v, shade = 1, shin = 0]: Vertex): void {
      const across = sign * x, back = z - TOE
      positions.push(ankle.x + (across * along.z + back * along.x) / 1000, DECK_HEIGHT + h / 1000, ankle.z + (back * along.z - across * along.x) / 1000)
      uv.push(0.5 + u / 640, v / 640)
      tones.push(shade, shade, shade)
      joints.push(foot, foot + 1, 0, 0)
      weights.push(1 - shin, shin, 0, 0)
    }

    function grid(columns: number, rows: number, at: (i: number, j: number) => Vertex, wrap = false, reverse = false): void {
      const start = positions.length / 3, stride = wrap ? columns : columns + 1
      for (let j = 0; j <= rows; j++) for (let i = 0; i < stride; i++) {
        vertex(at(i, j))
        if (j === rows || i === columns) continue
        const a = start + j * stride + i, b = start + j * stride + (i + 1) % stride
        if (reverse === (sign < 0)) indices.push(a, b, b + stride, b + stride, a + stride, a)
        else indices.push(a, a + stride, b + stride, b + stride, b, a)
      }
    }

    const n = lite ? 28 : 52
    grid(n, UPPER.length - 1, (i, j) => {
      const [x, h, z] = leather(j, TAU * i / n)
      const shade = j >= 17 ? 0.18 : j >= 15 ? 0.54 : j < 2 ? 0.66 : 1
      // Project the perforations from above, then unfold into the side panels around the toe.
      const vamp = smooth(h, 38, 50) * (1 - smooth(z, 66, 94))
      const u = T.MathUtils.lerp(around(x, z), 34 + z, vamp)
      const v = T.MathUtils.lerp(130 - h, 55 + Math.abs(x + 4.5) * 0.68, vamp)
      return [x, h, z, u, v, shade, 0.38 * smooth(h, 69, 112)]
    }, true, true)

    // Raised toe bumper, foxing and bevelled gum edge. The tread is flat under the ball and heel.
    const rocker = (z: number) => 8 * Math.max(0, 1 - z / 53) ** 2 + 2.5 * smooth(z, 225, 252)
    grid(n, RUBBER.length - 1, (i, j) => {
      const [x, h, z] = outline(RUBBER[j], TAU * i / n)
      return [x, h + rocker(z), z, around(x, z), 180 - h, j === 0 ? 0.68 : 1]
    }, true, true)
    grid(n, 1, (i, j) => {
      const [x, , z] = outline(RUBBER[0], TAU * i / n)
      const across = j ? x : 0
      return [across, rocker(z), z, z + 34, 255 + across, 0.85]
    }, true, true)

    // Ribbed liner bridges the missing ankle under the exported boots. The cuff tucks back inside the shin.
    const sock = [[50, 24, 30], [71, 31, 35], [91, 34, 36], [110, 32, 34], [130, 31, 34], [160, 33, 35], [181, 34, 36],
      [196, 36, 37], [207, 37, 39], [218, 39, 41], [226, 40, 42], [232, 40, 42], [234, 37, 39], [231, 19, 21], [206, 16, 18]]
    const ribs = lite ? 16 : 32
    grid(ribs, sock.length - 1, (i, j) => {
      const [h, rx, rz] = sock[j], a = TAU * i / ribs, t = smooth(h, 85, 210)
      return [rx * Math.sin(a) + 12 * t, h, TOE + 9 * t - rz * Math.cos(a), 16 + 288 * i / ribs, Math.min(460, 568 - h),
        0.38 + 0.62 * smooth(h, 78, 122), smooth(h, 69, 120)]
    }, false, true)

    const steps = lite ? 6 : 12
    grid(steps, TONGUE.length + 4, (i, j) => {
      const t = i / steps * 2 - 1, row = TONGUE[Math.min(j, TONGUE.length - 1)]
      const [x, h, z] = instep(row, t * 1.26, 4.5 - 4 * t * t)
      const [rise, inset] = j < TONGUE.length ? [0, 0] : [[10, 3], [16, 8], [17, 13], [14, 18], [-16, 21]][j - TONGUE.length]
      return [x, h + rise, z + inset, 44 + t * 31, 591 - j * 10, j === 0 ? 0.7 : 1, 0.36 * smooth(h + rise, 76, 129)]
    }, false, true)

    // Two strips of suede with punched eyelets. The laces cross above them, not on the print.
    for (const edge of [-1, 1]) {
      grid(4, 8, (i, j) => {
        const [x, h, z] = instep(6 + j, edge * (0.64 + i * 0.19), [1, 4.8, 5.4, 4.9, 0.4][i])
        return [x, h, z, 100 + 5 * i, 589 - 13 * j, 1, 0.38 * smooth(h, 69, 112)]
      }, false, edge > 0)
    }
    function lace(row: number, direction: number): void {
      const width = lite ? 4 : 8, facets = lite ? 4 : 6
      grid(facets, width, (i, j) => {
        const t = j / width, across = direction === 0 ? 2 * t - 1 : (2 * t - 1) * direction
        const angle = TAU * i / facets, swell = 1 - across * across
        const depth = 5.3 + swell * (direction > 0 ? 7.4 : 4.5) + 1.45 * Math.cos(angle)
        const start = instep(row, across, depth), end = instep(row + 1, across, depth)
        const u = (direction ? t : 0) + 0.32 * Math.sin(angle)
        return [T.MathUtils.lerp(start[0], end[0], u), T.MathUtils.lerp(start[1], end[1], u), T.MathUtils.lerp(start[2], end[2], u),
          142 + 9 * Math.sin(angle), 489 + t * 90, 0.8 + 0.2 * Math.cos(angle), 0.38 * smooth(start[1], 69, 112)]
      }, true, direction < 0)
    }
    lace(7, 0)
    for (let row = 7; row < 13; row++) for (const direction of [-1, 1]) lace(row, direction)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setAttribute('color', new T.Float32BufferAttribute(tones, 3))
  geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
  geometry.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return { geometry, detail: addLightSurface(geometry) }
}

let pattern: ReturnType<typeof last> | undefined

/** Keep one last across the closet. Bind its four joints, not a copy of the whole mesh, to the current rig. */
export function laceUp(rig: Rig, gear: T.SkinnedMesh, material: T.Material, lite: boolean): T.SkinnedMesh {
  pattern ??= last(rig, lite)
  const indices = ['footL', 'shinL', 'footR', 'shinR'].map(name => gear.skeleton.bones.findIndex(bone => bone.name === name))
  const skeleton = new T.Skeleton(indices.map(i => gear.skeleton.bones[i]), indices.map(i => gear.skeleton.boneInverses[i]))
  const shoes = new T.SkinnedMesh(pattern.geometry, material)
  shoes.name = 'sneakers'
  shoes.receiveShadow = true
  shoes.frustumCulled = false
  shoes.bind(skeleton, gear.bindMatrix)
  castLightly(shoes, pattern.detail)
  gear.parent!.add(shoes)
  return shoes
}
