import * as T from 'three'
import { FRONT, HoldShape } from './hold-fit.ts'
import type { OutfitId } from './outfits.ts'
import { addRecession } from './recede.ts'
import { halfHipTurn, SIDES, sideSign, type Rig } from './rig.ts'

// Heights and spread in skater metres. The waistband follows the pelvis, the
// lower end the thigh. Stiffer fabrics carry more of the sculpt across the fold.
type Cut = { waist: number; leg: number; spread: number; arc: number; sculpt: number }
const denim = { waist: 1.128, leg: 0.820, spread: 0.111, arc: 0.63, sculpt: 0.94 }
const loose = { waist: 1.116, leg: 0.816, spread: 0.112, arc: 0.60, sculpt: 1.00 }
const cargo = { waist: 1.146, leg: 0.811, spread: 0.120, arc: 0.61, sculpt: 1.10 }
const canvas = { waist: 1.150, leg: 0.789, spread: 0.120, arc: 0.65, sculpt: 1.00 }
const suit = { waist: 1.140, leg: 0.824, spread: 0.111, arc: 0.68, sculpt: 0.82 }
const fitted = { waist: 1.100, leg: 0.825, spread: 0.110, arc: 0.67, sculpt: 0.83 }
const low = { waist: 1.087, leg: 0.817, spread: 0.114, arc: 0.66, sculpt: 0.76 }

export const seatCuts: Partial<Record<OutfitId, Cut>> = {
  classic: denim, punk: denim, pinup: denim,
  matsuri: loose, shark: loose, mainstage: loose, parade: loose,
  army: cargo, fire: cargo, diver: canvas, pearldiver: canvas, deconoir: canvas,
  sea: suit, disco: suit, stunt: suit, neon: suit, jelly: suit, spy: suit, spynight: suit, cybernight: suit, velvetthorn: suit,
  vampire: suit,
  gym: fitted, cowgirl: fitted, cowgirlnight: fitted, pirate: fitted, disconight: fitted, midnight: fitted, idolnight: fitted,
  dragon: low, dragonnight: low, cat: low, gal: low, cow: low, galnight: low,
  grease: cargo, apres: canvas, pilates: suit, lowbattery: loose, lowbatterynight: fitted, inkrushnight: denim,
  bunny: low, angel: low, angelnight: low, aerobics: low, cyber: low, devil: low, succubus: low, showgirl: low, wonder: low, bond: low, tide: low,
  ninetails: loose, primeval: cargo, jackpot: suit, solarflarenight: low, blackoutnight: fitted, sugarcircuit: cargo, mirage: loose, acidrain: fitted,
}

// Two curves, sampled with the four influences already available to skinning.
// This also works for shadow meshes and picking, without a CPU pass over vertices per frame.
const STEPS = 8
/** How far the front of the hip stands out, in metres. */
const FRONT_DEPTH = 0.105
/** Stretched cloth spans a bent hip in one curve from the waistband to the thigh, and cuts the corner by a share. It does as long as the
 * thigh points down, which these cosines of its angle say. Above that, in a deep squat or a split, the cloth folds between thigh and stomach. */
const SPAN = { cuts: 0.25, all: 0.32, none: -0.16 }
const smooth = T.MathUtils.smoothstep
type Attribute = T.BufferAttribute | T.InterleavedBufferAttribute

/** Ease back to the authored torso and lower-leg twist outside the two ends. */
function overlap(joints: Attribute, weights: Attribute, i: number, target: number, keep: number): void {
  let slot = 0
  for (let k = 0; k < 4; k++) {
    if (joints.getComponent(i, k) === target) { slot = k; break }
    if (weights.getComponent(i, k) < weights.getComponent(i, slot)) slot = k
  }
  let remaining = 255
  for (let k = 0; k < 4; k++) if (k !== slot) {
    const share = Math.round(255 * keep * weights.getComponent(i, k))
    weights.setComponent(i, k, share / 255)
    remaining -= share
  }
  joints.setComponent(i, slot, target)
  weights.setComponent(i, slot, remaining / 255)
}

/** The bones from the hips to one thigh. Those for its front also fill it out, and agree with the others where it `starts`. */
type Rails = { back: number[]; front: number[] }

/** How far a point has gone over from the hips to the thigh, in steps along the bones between them. */
function rowAt({ waist, leg }: Cut, x: number, y: number, z: number): number {
  // Carry the centre seam closer to the pelvis. Slow down the turn at the
  // front of the fold, where the rising leg would pinch the panel shut.
  const front = smooth(-z, 0.005, 0.090), centre = 1 - smooth(Math.abs(x), 0, 0.085)
  const t = (waist - y) / (waist - leg)
  const bend = t + t * (1 - t) * ((0.18 - 0.90 * front) * (2 * t - 1) + 0.51 * front - 0.28 * centre)
  // Ease into the thigh tangentially. A hard stop here puts a dent above the
  // knee on Tightrope and 50-50. Keep the outside free to fold on high kicks.
  const quad = smooth(-z, -0.030, 0.086) * (1 - smooth(Math.abs(x), 0.093, 0.150))
  return STEPS * T.MathUtils.lerp(bend, 1, quad * (1 - smooth(y, 0.880, 1.040)))
}

/** Use one field across the skin, cloth, seams, pockets and trim. Don't pull in
 * hands, hanging panels, or any other independently animated attachments. */
function bind(geometry: T.BufferGeometry, cut: Cut, chain: number[], left: Rails, right: Rails): void {
  const { position, skinIndex: joints, skinWeight: weights } = geometry.attributes
  const { waist, leg, spread } = cut
  vertices: for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    if (y <= leg - 0.080 || y >= waist + 0.090) continue
    const x = position.getX(i), z = position.getZ(i)
    if (Math.abs(x) > 0.220 || Math.abs(z) > 0.200) continue
    let ownLeft = 0, ownRight = 0
    for (let k = 0; k < 4; k++) {
      const w = weights.getComponent(i, k)
      if (!w) continue
      switch (chain[joints.getComponent(i, k)]) {
        case -1: ownLeft += w; break
        case 1: ownRight += w; break
        case 0: break
        default: continue vertices
      }
    }
    if (y >= waist) {
      overlap(joints, weights, i, left.back[0], smooth(y, waist, waist + 0.090))
      continue
    }
    // The inner edges of loose trouser legs can cross the centre line even at rest.
    const own = ownLeft + ownRight ? ownRight / (ownLeft + ownRight) : Number(x > 0)
    if (y <= leg) {
      overlap(joints, weights, i, (own > 0.5 ? right : left).back[STEPS], smooth(leg - y, 0, 0.080))
      continue
    }
    // Finish sharing the load before the legs meet at the bottom of the seat.
    const side = T.MathUtils.lerp(own, smooth(x, -spread, spread), smooth(y, 0.865, 0.925))
    const row = rowAt(cut, x, y, z), a = Math.min(STEPS - 1, Math.floor(row)), b = a + 1, mix = row - a
    // The exported weights are normalized bytes. Split integer totals so every
    // copy of a seam gets exactly unit weight after quantization.
    const rw = Math.round(255 * side), lw = 255 - rw
    const rb = Math.round(rw * mix), lb = Math.round(lw * mix)
    const part = z < FRONT.starts ? 'front' : 'back', l = left[part], r = right[part]
    joints.setXYZW(i, l[a], l[b], r[a], r[b])
    weights.setXYZW(i, (lw - lb) / 255, lb / 255, (rw - rb) / 255, rb / 255)
  }
}

/** How far from skin the cloth that covers it lies at most, and by how much it wins over that skin, both in metres. */
const NEAR = 0.0125, CROTCH_LEAD = 0.040

/** Stores for every point of her skin between the legs whether cloth lies on it, as the attribute `covered`. */
function findCovered(skin: T.BufferGeometry, cloth: T.BufferGeometry): void {
  const between = ({ position: p }: T.BufferGeometry['attributes'], i: number) => Math.abs(p.getX(i)) < 0.09 && p.getY(i) > 0.79 && p.getY(i) < 1.01
  const { position: q, normal: m } = cloth.attributes, { position: p, normal: n } = skin.attributes
  const near = Array.from({ length: q.count }, (_, i) => i).filter(i => between(cloth.attributes, i))
  const covered = new Uint8Array(p.count)
  for (let i = 0; i < p.count; i++) {
    if (!between(skin.attributes, i)) continue
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = n.getX(i), ny = n.getY(i), nz = n.getZ(i)
    if (near.some(j => (x - q.getX(j)) ** 2 + (y - q.getY(j)) ** 2 + (z - q.getZ(j)) ** 2 < NEAR * NEAR && nx * m.getX(j) + ny * m.getY(j) + nz * m.getZ(j) > 0.3)) covered[i] = 255
  }
  skin.setAttribute('covered', new T.BufferAttribute(covered, 1, true))
}

export class SeatFit {
  private readonly cut: Cut
  private readonly keys: Float32Array
  private readonly shape = new HoldShape()
  private readonly pelvis = new T.Matrix4()
  private readonly inverse = new T.Quaternion()
  private readonly relative = new T.Quaternion()
  private readonly origin = new T.Vector3()
  private readonly legs = SIDES.map(side => ({
    name: `thigh${side}`, sign: sideSign(side), turn: new T.Matrix4(), half: new T.Matrix4(), bones: [] as T.Bone[], front: [] as T.Bone[],
  }))

  /** Heights at the front of the thigh where each bone holds the cloth alone. */
  private readonly heights: number[]
  private readonly waist = new T.Vector3()
  private readonly thigh = new T.Vector3()
  private readonly corner = new T.Vector3()
  private readonly held = new T.Vector3()
  private readonly spot = new T.Vector3()
  private readonly along = new T.Vector3()

  constructor(scene: T.Object3D, cut: Cut, keys: Float32Array) {
    this.cut = cut
    this.heights = Array.from({ length: STEPS + 1 }, (_, row) => {
      let low = cut.leg, high = cut.waist
      for (let i = 0; i < 20; i++) {
        const middle = (low + high) / 2
        if (rowAt(cut, FRONT.leg, middle, -FRONT_DEPTH) > Math.min(row, STEPS - 0.02)) low = middle
        else high = middle
      }
      return (low + high) / 2
    })
    this.keys = keys
    const { skeleton } = scene.getObjectByName('cloth') as T.SkinnedMesh
    const { bones, boneInverses } = skeleton
    const hips = bones.findIndex(bone => bone.name === 'hips')
    const chain = bones.map(({ name }) => {
      if (name === 'hips' || name === 'spine' || name === 'chest') return 0
      if (name === 'thighL' || name === 'thighTwistL') return -1
      if (name === 'thighR' || name === 'thighTwistR') return 1
      return 2
    })
    // Siblings of the hips, not descendants: replay still records just the
    // actual rig. Each support matrix maps a rest point into skater space.
    const rails = this.legs.map(leg => {
      const thigh = bones.findIndex(bone => bone.name === leg.name)
      const line = (part: string, own: T.Bone[]): number[] => {
        const slots = [hips]
        for (let j = 1; j < STEPS; j++) {
          const bone = new T.Bone()
          bone.name = `${leg.name}${part}${j}`
          bone.matrixAutoUpdate = false
          bones[hips].parent!.add(bone)
          slots.push(bones.length)
          bones.push(bone)
          boneInverses.push(new T.Matrix4())
          own.push(bone)
        }
        return [...slots, thigh]
      }
      return { back: line('Seat', leg.bones), front: line('Front', leg.front) }
    })
    skeleton.init()
    for (const part of ['cloth', 'limbs', 'gear', 'shell']) {
      const mesh = scene.getObjectByName(part) as T.SkinnedMesh
      bind(mesh.geometry, cut, chain, rails[0], rails[1])
    }
    findCovered((scene.getObjectByName('limbs') as T.SkinnedMesh).geometry, (scene.getObjectByName('cloth') as T.SkinnedMesh).geometry)
  }

  /** One leg far forward and the other far back flatten everything between them, as under the briefs in `hold-fit.ts`. */
  shade(skin: T.Material): void {
    addRecession(skin, { name: 'crotch', pars: 'attribute float covered;', metres: `${CROTCH_LEAD.toFixed(4)} * covered * (1.0 - smoothstep(0.060, 0.085, abs(position.x)))` })
  }

  update(rig: Rig): void {
    const { shape, legs, pelvis, inverse, relative, origin, cut } = this
    const hips = rig.turn('hips')
    inverse.copy(hips).invert()
    origin.copy(rig.rest('hips')).applyQuaternion(hips).negate().add(rig.position('hips'))
    pelvis.makeRotationFromQuaternion(hips).setPosition(origin)
    for (let i = 0; i < legs.length; i++) {
      const { name, turn, half } = legs[i]
      relative.multiplyQuaternions(inverse, rig.turn(name))
      turn.makeRotationFromQuaternion(relative)
      shape.thigh(i, turn)
      half.makeRotationFromQuaternion(halfHipTurn(relative))
    }
    shape.sample(this.keys)
    const h = shape.handles
    for (let i = 0; i < legs.length; i++) {
      const { name, sign, turn, half, bones, front } = legs[i]
      const pivot = rig.rest(name), a = turn.elements, b = half.elements, k = 6 * i
      const arc = cut.arc - 0.12 * smooth(1 - a[5], 0.85, 1.55)
      const spread = 0.003 * Math.abs(a[4])
      const forward = Math.max(0, b[6]), down = a[5], full = FRONT.fill * forward ** 2 * (1 - FRONT.folded * smooth((1 - down) / 2, FRONT.from, FRONT.to))
      // Her front and the raised thigh meet at an angle. The cloth leaves one and arrives on the other along it, and rounds the corner.
      const { waist, thigh, corner, held, spot, along, heights } = this, x = sign * FRONT.leg, [top, bottom] = [heights[0], heights[STEPS]]
      const spans = smooth(forward, 0, 0.15) * smooth(down, SPAN.none, SPAN.all), rise = (FRONT_DEPTH + pivot.z) * forward / Math.max(b[5], 0.5)
      const meets = Math.min(pivot.y + rise, top), onThigh = Math.max(2 * pivot.y - meets, bottom)
      waist.set(x, top, -FRONT_DEPTH)
      thigh.set(x, bottom, -FRONT_DEPTH).sub(pivot).applyMatrix4(turn).add(pivot)
      corner.set(x, onThigh, -FRONT_DEPTH).sub(pivot).applyMatrix4(turn).add(pivot).add(spot.set(x, meets, -FRONT_DEPTH)).multiplyScalar(0.5)
      corner.lerp(spot.addVectors(waist, thigh).multiplyScalar(0.5), SPAN.cuts)
      for (let j = 0; j < bones.length; j++) {
        const bone = bones[j], matrix = bone.matrix, m = matrix.elements
        const t = (j + 1) / STEPS, bend = 4 * t * (1 - t), bow = arc * bend
        // Replace part of the straight chord by the half-turn about the same
        // thigh head. At the ends the correction and all sculpt handles vanish.
        for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) {
          const n = c * 4 + r, rest = Number(c === r)
          m[n] = rest + (a[n] - rest) * t + (b[n] - (a[n] + rest) * 0.5) * bow
        }
        const upper = bend * (1.32 - t) * cut.sculpt, fold = bend * (t + 0.08) * cut.sculpt * h[k + 3]
        const lift = bend * h[30 + i]
        m[12] = pivot.x - m[0] * pivot.x - m[4] * pivot.y - m[8] * pivot.z + sign * (upper * h[k] - bend * spread) + b[8] * fold
        m[13] = pivot.y - m[1] * pivot.x - m[5] * pivot.y - m[9] * pivot.z + upper * h[k + 1] + b[9] * fold + 0.44 * lift
        m[14] = pivot.z - m[2] * pivot.x - m[6] * pivot.y - m[10] * pivot.z + upper * (h[k + 2] + h[k + 5]) + b[10] * fold - 0.32 * 0.44 * lift
        // Lift the front of the thigh, not the entire band, on low grinds.
        m[9] -= lift / 0.17
        m[10] += 0.32 * lift / 0.17
        const ahead = front[j], f = ahead.matrix.copy(matrix).elements
        // The shortest way out to the curve for the point that this bone holds alone. Along the curve it stays where the bone takes it.
        held.set(x, heights[j + 1], -FRONT_DEPTH).applyMatrix4(matrix)
        let u = (top - heights[j + 1]) / (top - bottom)
        for (let step = 0; step < 4; step++) {
          const v = 1 - u
          spot.copy(waist).multiplyScalar(v * v).addScaledVector(corner, 2 * u * v).addScaledVector(thigh, u * u).sub(held)
          along.copy(corner).multiplyScalar(2 * (v - u)).addScaledVector(waist, -2 * v).addScaledVector(thigh, 2 * u)
          u = T.MathUtils.clamp(u - spot.dot(along) / along.lengthSq(), 0, 1)
        }
        for (let r = 0; r < 3; r++) {
          const out = T.MathUtils.lerp(-b[8 + r] * full * bend, spot.getComponent(r) / (FRONT.starts + FRONT_DEPTH), spans)
          f[8 + r] -= out
          f[12 + r] += out * FRONT.starts
        }
        matrix.premultiply(pelvis)
        ahead.matrix.premultiply(pelvis)
        bone.matrixWorldNeedsUpdate = ahead.matrixWorldNeedsUpdate = true
      }
    }
  }
}
