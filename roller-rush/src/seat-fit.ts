import * as T from 'three'
import { HoldShape } from './hold-fit.ts'
import type { OutfitId } from './outfits.ts'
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
  gym: fitted, cowgirl: fitted, cowgirlnight: fitted, pirate: fitted, disconight: fitted, midnight: fitted, idolnight: fitted,
  dragon: low, dragonnight: low, cat: low, gal: low, cow: low, galnight: low,
  grease: cargo, apres: canvas, pilates: suit, lowbattery: loose, lowbatterynight: fitted, inkrushnight: denim,
  ninetails: loose, primeval: cargo, jackpot: suit, solarflarenight: low, blackoutnight: fitted, sugarcircuit: cargo, mirage: loose, acidrain: fitted, blackbox: fitted,
}

// Two curves, sampled with the four influences already available to skinning.
// This also works for shadow meshes and picking, without a CPU pass over vertices per frame.
const STEPS = 8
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

/** Use one field across the skin, cloth, seams, pockets and trim. Don't pull in
 * hands, hanging panels, or any other independently animated attachments. */
function bind(geometry: T.BufferGeometry, cut: Cut, chain: number[], left: number[], right: number[]): void {
  const { position, skinIndex: joints, skinWeight: weights } = geometry.attributes
  const { waist, leg, spread } = cut
  vertices: for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    if (y <= leg - 0.080 || y >= waist + 0.090) continue
    const x = position.getX(i), z = position.getZ(i)
    if (Math.abs(x) > 0.220 || Math.abs(z) > 0.200) continue
    let l = 0, r = 0
    for (let k = 0; k < 4; k++) {
      const w = weights.getComponent(i, k)
      if (!w) continue
      switch (chain[joints.getComponent(i, k)]) {
        case -1: l += w; break
        case 1: r += w; break
        case 0: break
        default: continue vertices
      }
    }
    if (y >= waist) {
      overlap(joints, weights, i, left[0], smooth(y, waist, waist + 0.090))
      continue
    }
    // The inner edges of loose trouser legs can cross the centre line even at rest.
    const own = l + r ? r / (l + r) : Number(x > 0)
    if (y <= leg) {
      overlap(joints, weights, i, own > 0.5 ? right[STEPS] : left[STEPS], smooth(leg - y, 0, 0.080))
      continue
    }
    // Finish sharing the load before the legs meet at the bottom of the seat.
    const side = T.MathUtils.lerp(own, smooth(x, -spread, spread), smooth(y, 0.865, 0.925))
    // Carry the centre seam closer to the pelvis. Slow down the turn at the
    // front of the fold, where the rising leg would pinch the panel shut.
    const front = smooth(-z, 0.005, 0.090), centre = 1 - smooth(Math.abs(x), 0, 0.085)
    const t = (waist - y) / (waist - leg)
    const bend = t + t * (1 - t) * ((0.18 - 1.82 * front) * (2 * t - 1) + 0.51 * front - 0.28 * centre)
    // Ease into the thigh tangentially. A hard stop here puts a dent above the
    // knee on Tightrope and 50-50. Keep the outside free to fold on high kicks.
    const quad = smooth(-z, -0.030, 0.086) * (1 - smooth(Math.abs(x), 0.093, 0.150))
    const row = STEPS * T.MathUtils.lerp(bend, 1, quad * (1 - smooth(y, 0.845, 0.996)))
    const a = Math.min(STEPS - 1, Math.floor(row)), b = a + 1, mix = row - a
    // The exported weights are normalized bytes. Split integer totals so every
    // copy of a seam gets exactly unit weight after quantization.
    const rw = Math.round(255 * side), lw = 255 - rw
    const rb = Math.round(rw * mix), lb = Math.round(lw * mix)
    joints.setXYZW(i, left[a], left[b], right[a], right[b])
    weights.setXYZW(i, (lw - lb) / 255, lb / 255, (rw - rb) / 255, rb / 255)
  }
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
    name: `thigh${side}`, sign: sideSign(side), turn: new T.Matrix4(), half: new T.Matrix4(), bones: [] as T.Bone[],
  }))

  constructor(scene: T.Object3D, cut: Cut, keys: Float32Array) {
    this.cut = cut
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
      const rail = [hips]
      for (let j = 1; j < STEPS; j++) {
        const bone = new T.Bone()
        bone.name = `${leg.name}Seat${j}`
        bone.matrixAutoUpdate = false
        bones[hips].parent!.add(bone)
        rail.push(bones.length)
        bones.push(bone)
        boneInverses.push(new T.Matrix4())
        leg.bones.push(bone)
      }
      rail.push(bones.findIndex(bone => bone.name === leg.name))
      return rail
    })
    skeleton.init()
    for (const part of ['cloth', 'limbs', 'gear', 'shell']) {
      const mesh = scene.getObjectByName(part) as T.SkinnedMesh
      bind(mesh.geometry, cut, chain, rails[0], rails[1])
    }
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
      const { name, sign, turn, half, bones } = legs[i]
      const pivot = rig.rest(name), a = turn.elements, b = half.elements, k = 6 * i
      const arc = cut.arc - 0.12 * smooth(1 - a[5], 0.85, 1.55)
      const spread = 0.003 * Math.abs(a[4])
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
        matrix.premultiply(pelvis)
        bone.matrixWorldNeedsUpdate = true
      }
    }
  }
}
