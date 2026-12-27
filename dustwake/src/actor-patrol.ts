import * as THREE from 'three'
import { buildMesh, glowMaterial, vertexMaterial, part, xform, geo, clamp01, spike, type ActorAction } from './actor-kit.ts'

const ARMOR = vertexMaterial('patrolArmor', { roughness: 0.58, metalness: 0.21 })

const BASE = 0x265e96
const CERAMIC = 0x89b4c3
const DARK = 0x11212b
/** Small per-squad-member trim/visor variants; every trooper stays cobalt/turquoise overall. */
const TRIM_VARIANTS = [0x35d6c4, 0x2bb8e0, 0x4be0a0]
const VISOR_VARIANTS = [0x49f2e0, 0x49c8f2, 0x6bf2a8]
interface PatrolBuild {
  w: number
  h: number
}
const PATROL_BUILD: PatrolBuild[] = [
  { w: 1.05, h: 1.28 },
  { w: 1.07, h: 1.3 },
  { w: 1.06, h: 1.29 },
]

const HIP_Y = 1.0
const KNEE_Y = 0.52
const ANKLE_Y = 0.12
const THIGH_R = 0.105
const SHIN_R = 0.09
const THIGH_TOTAL = HIP_Y - KNEE_Y
const SHIN_TOTAL = KNEE_Y - ANKLE_Y
const BOOT_H = ANKLE_Y

interface PatrolRig {
  index: number
  hips: THREE.Group
  torso: THREE.Mesh
  head: THREE.Group
  armL: THREE.Group; foreArmL: THREE.Group
  armR: THREE.Group; foreArmR: THREE.Group
  legL: THREE.Group; kneeL: THREE.Group
  legR: THREE.Group; kneeR: THREE.Group
  cannon: THREE.Group
  muzzle: THREE.Mesh
  chestLight: THREE.Mesh
  hipBaseY: number
}

export function makePatrol(index: number): THREE.Group {
  const trim = TRIM_VARIANTS[index % TRIM_VARIANTS.length]
  const visor = VISOR_VARIANTS[index % VISOR_VARIANTS.length]
  const bd = PATROL_BUILD[index % PATROL_BUILD.length]

  const root = new THREE.Group()
  root.name = `patrol-${index}`
  root.userData.kind = 'patrol'

  const scaleGroup = new THREE.Group()
  scaleGroup.scale.set(bd.w, bd.h, bd.w)
  root.add(scaleGroup)

  const hips = new THREE.Group()
  hips.position.y = HIP_Y
  scaleGroup.add(hips)

  const torso = buildMesh([
    part(geo.cyl(0.24, 0.29, 0.4, 8), xform(0, 0.2, 0), BASE),
    part(geo.box(0.62, 0.14, 0.32), xform(0, 0.43, 0), BASE),
    part(geo.cyl(0.112, 0.145, 0.22, 8), xform(0, 0.56, 0), DARK),
    part(geo.cyl(0.16, 0.19, 0.065, 8), xform(0, 0.515, 0), CERAMIC),
    part(geo.box(0.42, 0.16, 0.12), xform(0, 0.38, -0.19), BASE),
    part(geo.box(0.14, 0.12, 0.09), xform(0.18, 0.02, -0.23), CERAMIC),
    part(geo.box(0.4, 0.12, 0.3), xform(0, -0.02, 0), DARK),
    part(geo.ico(0.15, 0), xform(-0.32, 0.47, 0), trim),
    part(geo.box(0.3, 0.34, 0.16), xform(0, 0.22, 0.22), DARK),
    part(geo.box(0.5, 0.05, 0.02), xform(0, 0.3, -0.25), trim),
  ], ARMOR)
  hips.add(torso)

  const chestLight = new THREE.Mesh(geo.sphere(0.05, 6, 5), glowMaterial(visor))
  chestLight.position.set(0, 0.28, -0.27)
  hips.add(chestLight)

  const head = new THREE.Group()
  head.position.y = 0.55
  hips.add(head)
  const helmet = buildMesh([
    part(geo.ico(0.19, 1), xform(0, 0.15, 0), BASE),
    part(geo.cyl(0.135, 0.195, 0.095, 8), xform(0, 0.28, 0), CERAMIC),
    part(geo.box(0.32, 0.134, 0.12), xform(0, 0.155, -0.13), DARK),
    part(geo.box(0.048, 0.31, 0.054), xform(-0.19, 0.25, 0), trim),
  ], ARMOR)
  head.add(helmet)
  const visorSlit = new THREE.Mesh(geo.box(0.22, 0.04, 0.02), glowMaterial(visor))
  visorSlit.position.set(0, 0.16, -0.197)
  head.add(visorSlit)

  function buildArm(side: 1 | -1): { arm: THREE.Group; fore: THREE.Group } {
    const arm = new THREE.Group()
    arm.position.set(0.34 * side, 0.5, 0)
    hips.add(arm)
    const upper = buildMesh([
      part(geo.capsule(0.09, 0.12, 3, 6), xform(0, -0.15, 0), BASE),
      part(geo.cyl(0.11, 0.145, 0.14, 7), xform(0, -0.04, 0), CERAMIC),
    ], ARMOR)
    arm.add(upper)
    const fore = new THREE.Group()
    fore.position.y = -0.3
    arm.add(fore)
    const foreMesh = buildMesh([
      part(geo.capsule(0.08, 0.1, 3, 6), xform(0, -0.13, 0), BASE),
      part(geo.box(0.12, 0.12, 0.12), xform(0, -0.28, 0), DARK),
    ], ARMOR)
    fore.add(foreMesh)
    return { arm, fore }
  }
  const { arm: armL, fore: foreArmL } = buildArm(-1)
  const { arm: armR, fore: foreArmR } = buildArm(1)

  const cannon = new THREE.Group()
  cannon.position.set(0.37, 0.52, -0.02)
  hips.add(cannon)
  const cannonBody = buildMesh([
    part(geo.cyl(0.1, 0.12, 0.1, 8), xform(0, 0, 0, -Math.PI / 2, 0, 0), DARK),
    part(geo.cyl(0.085, 0.085, 0.5, 8), xform(0, 0, -0.27, -Math.PI / 2, 0, 0), DARK),
    part(geo.box(0.04, 0.06, 0.18), xform(0.1, 0.02, -0.15), trim),
  ], ARMOR)
  cannon.add(cannonBody)
  const muzzle = new THREE.Mesh(geo.sphere(0.05, 6, 5), glowMaterial(0xffd27a))
  muzzle.position.set(0, 0, -0.56)
  muzzle.visible = false
  cannon.add(muzzle)

  function buildLeg(side: 1 | -1): { leg: THREE.Group; knee: THREE.Group } {
    const leg = new THREE.Group()
    leg.position.set(0.16 * side, 0, 0)
    hips.add(leg)
    const thigh = buildMesh([
      part(geo.capsule(THIGH_R, THIGH_TOTAL - 2 * THIGH_R, 3, 6), xform(0, -THIGH_TOTAL / 2, 0), BASE),
    ], ARMOR)
    leg.add(thigh)
    const knee = new THREE.Group()
    knee.position.y = -THIGH_TOTAL
    leg.add(knee)
    const shin = buildMesh([
      part(geo.capsule(SHIN_R, SHIN_TOTAL - 2 * SHIN_R, 3, 6), xform(0, -SHIN_TOTAL / 2, 0), DARK),
      part(geo.box(0.17, 0.26, 0.115), xform(0, -0.105, -0.065), BASE),
      part(geo.box(0.17, 0.06, 0.13), xform(0, 0, -0.072), CERAMIC),
      part(geo.box(0.22, BOOT_H, 0.3), xform(0, -(SHIN_TOTAL + BOOT_H / 2), -0.03), DARK),
    ], ARMOR)
    knee.add(shin)
    return { leg, knee }
  }
  const { leg: legL, knee: kneeL } = buildLeg(-1)
  const { leg: legR, knee: kneeR } = buildLeg(1)

  const rig: PatrolRig = {
    index, hips, torso, head, armL, foreArmL, armR, foreArmR, legL, kneeL, legR, kneeR,
    cannon, muzzle, chestLight, hipBaseY: HIP_Y,
  }
  root.userData.rig = rig
  return root
}

function idlePose(rig: PatrolRig, t: number): void {
  const ph = rig.index * 2.1
  rig.hips.position.y = rig.hipBaseY + Math.sin(t * 0.5 + ph) * 0.006
  rig.hips.rotation.z = 0
  rig.torso.rotation.z = Math.sin(t * 0.25 + ph) * 0.01
  rig.head.rotation.y = Math.sin(t * 0.3 + ph) * 0.15
  rig.head.rotation.x = 0
  rig.cannon.rotation.y = Math.sin(t * 0.2 + ph) * 0.1
  rig.cannon.rotation.x = -0.05
  rig.cannon.position.z = 0
  rig.armL.rotation.x = Math.sin(t * 0.4 + ph) * 0.03
  rig.armR.rotation.x = Math.sin(t * 0.4 + ph + Math.PI) * 0.03
  rig.foreArmL.rotation.x = -0.05
  rig.foreArmR.rotation.x = -0.05
  rig.legL.rotation.x = 0
  rig.legR.rotation.x = 0
  rig.kneeL.rotation.x = 0.04
  rig.kneeR.rotation.x = 0.04
  rig.chestLight.scale.setScalar(0.85 + Math.sin(t * 2 + ph) * 0.15)
  rig.muzzle.visible = false
}

function marchPose(rig: PatrolRig, t: number, freq: number, legAmp: number, armAmp: number, bob: number, cannonUp: number): void {
  const w = t * freq * Math.PI * 2
  const raw = Math.sin(w)
  const sharp = Math.sign(raw) * Math.pow(Math.abs(raw), 0.6)
  rig.legL.rotation.x = sharp * legAmp
  rig.legR.rotation.x = -sharp * legAmp
  rig.kneeL.rotation.x = clamp01(sharp) * legAmp * 1.3
  rig.kneeR.rotation.x = clamp01(-sharp) * legAmp * 1.3
  rig.armL.rotation.x = -sharp * armAmp
  rig.armR.rotation.x = sharp * armAmp * 0.5
  rig.foreArmL.rotation.x = -0.1
  rig.foreArmR.rotation.x = -0.1
  rig.hips.position.y = rig.hipBaseY + Math.abs(raw) * bob
  rig.hips.rotation.z = 0
  rig.torso.rotation.z = sharp * 0.02
  rig.head.rotation.y = 0
  rig.head.rotation.x = 0
  rig.cannon.rotation.x = -cannonUp
  rig.cannon.rotation.y = 0
  rig.cannon.position.z = 0
  rig.muzzle.visible = false
  rig.chestLight.scale.setScalar(0.85 + Math.sin(t * 2) * 0.1)
}

function surveilPose(rig: PatrolRig, t: number): void {
  idlePose(rig, t)
  rig.head.rotation.x = 0.25 + Math.sin(t * 0.6) * 0.05
  rig.cannon.rotation.x = -0.25
}

function holdPose(rig: PatrolRig, t: number): void {
  idlePose(rig, t)
  rig.armL.rotation.x = -1.1
  rig.foreArmL.rotation.x = -0.9
  rig.armR.rotation.x = -1.1
  rig.foreArmR.rotation.x = -0.9
}

function attackPose(rig: PatrolRig, t: number): void {
  const tt = Math.min(t, 0.6)
  rig.legL.rotation.x = -0.18
  rig.legR.rotation.x = 0.18
  rig.kneeL.rotation.x = 0.12
  rig.kneeR.rotation.x = 0.12
  rig.hips.position.y = rig.hipBaseY - 0.02
  rig.hips.rotation.z = 0
  rig.torso.rotation.x = -0.05
  rig.torso.rotation.z = 0
  rig.armL.rotation.x = -0.3
  rig.foreArmL.rotation.x = -0.4
  rig.armR.rotation.x = -0.4
  rig.foreArmR.rotation.x = -0.3
  const windup = clamp01(tt / 0.12)
  const kick = spike(tt, 0.16, 0.1)
  rig.cannon.rotation.x = -0.08 * windup - kick * 0.18
  rig.cannon.rotation.y = 0
  rig.cannon.position.z = kick * 0.12
  rig.muzzle.visible = tt > 0.1 && tt < 0.22
  rig.muzzle.scale.setScalar(rig.muzzle.visible ? 1 + spike(tt, 0.14, 0.07) * 1.6 : 0.6)
  rig.head.rotation.x = 0
  rig.head.rotation.y = 0
  rig.chestLight.scale.setScalar(0.9 + Math.sin(t * 7) * 0.15)
}

export function animatePatrol(root: THREE.Group, seconds: number, action: ActorAction): void {
  const rig = root.userData.rig as PatrolRig
  switch (action) {
    case 'idle': idlePose(rig, seconds); break
    case 'walk': marchPose(rig, seconds, 1.7, 0.45, 0.5, 0.03, 0.05); break
    case 'work': surveilPose(rig, seconds); break
    case 'carry': holdPose(rig, seconds); break
    case 'attack': attackPose(rig, seconds); break
    case 'flee': marchPose(rig, seconds, 2.6, 0.5, 0.55, 0.05, 0.15); break
  }
}
