import * as THREE from 'three'
import {
  buildMesh, glowMaterial, vertexMaterial, tintMaterial, part, xform, geo, clamp01, lerp,
  type ActorAction, type PartSpec,
} from './actor-kit.ts'

const SUIT = vertexMaterial('crewSuit', { roughness: 0.75, metalness: 0.08 })
const GLASS = tintMaterial('crewGlass', { color: 0x153444, roughness: 0.16, metalness: 0.28 })

const GLOVE = 0x2b2b27
const BOOT = 0x242420

interface SalvagerPalette {
  suit: number
  dark: number
  accent: number
  tool: number
}
/** index 0/1/2 = teal/gold/coral, each with a distinct build and signature tool. */
const PALETTE: SalvagerPalette[] = [
  { suit: 0x2f9e8f, dark: 0x1d6358, accent: 0x8be8db, tool: 0xb7472a }, // teal — stout, wrench
  { suit: 0xe2a93b, dark: 0x9c6f1f, accent: 0xffe9a8, tool: 0x4fb8c4 }, // gold — lanky, scanner
  { suit: 0xe2654f, dark: 0x9b3a2a, accent: 0xffc9ba, tool: 0x6c7a89 }, // coral — sturdy, magnet grab
]
interface SalvagerBuild {
  width: number
  height: number
}
const BUILD: SalvagerBuild[] = [
  { width: 1.1, height: 0.94 },
  { width: 0.88, height: 1.1 },
  { width: 1.0, height: 1.02 },
]

const HIP_Y = 0.88
const KNEE_Y = 0.48
const ANKLE_Y = 0.1
const THIGH_R = 0.082
const SHIN_R = 0.07
const THIGH_TOTAL = HIP_Y - KNEE_Y
const SHIN_TOTAL = KNEE_Y - ANKLE_Y
const BOOT_H = ANKLE_Y
const TORSO_H = 0.46
const SHOULDER_Y = TORSO_H - 0.04
const HEAD_Y = TORSO_H + 0.05

interface SalvagerRig {
  index: number
  hips: THREE.Group
  torso: THREE.Mesh
  head: THREE.Group
  armL: THREE.Group; foreArmL: THREE.Group
  armR: THREE.Group; foreArmR: THREE.Group
  legL: THREE.Group; kneeL: THREE.Group
  legR: THREE.Group; kneeR: THREE.Group
  cargo: THREE.Mesh
  hipBaseY: number
}

export function makeSalvager(index: number): THREE.Group {
  const pal = PALETTE[index % PALETTE.length]
  const bd = BUILD[index % BUILD.length]

  const root = new THREE.Group()
  root.name = `salvager-${index}`
  root.userData.kind = 'salvager'

  const scaleGroup = new THREE.Group()
  scaleGroup.scale.set(bd.width, bd.height, bd.width)
  root.add(scaleGroup)

  const hips = new THREE.Group()
  hips.position.y = HIP_Y
  scaleGroup.add(hips)

  const torso = buildMesh([
    part(geo.cyl(0.17, 0.22, TORSO_H, 8), xform(0, TORSO_H / 2, 0), pal.suit),
    part(geo.cyl(0.154, 0.16, 0.09, 10), xform(0, TORSO_H + 0.02, 0), pal.dark),
    part(geo.cyl(0.164, 0.169, 0.043, 10), xform(0, TORSO_H - 0.018, 0), pal.accent),
    part(geo.box(0.32, 0.34, 0.17), xform(0, 0.25, 0.2), pal.dark),
    part(geo.box(0.26, 0.26, 0.07), xform(0, 0.25, 0.294), 0x614837),
    part(geo.box(0.20, 0.054, 0.038), xform(0, 0.31, 0.343), pal.accent),
    part(geo.cyl(0.055, 0.055, 0.34, 8), xform(0, 0.44, 0.21, 0,0,Math.PI/2), 0xdec190),
    part(geo.cyl(0.009,0.016,0.31,6),xform(.14,.53,.23,.15),GLOVE),
    part(geo.box(0.42, 0.07, 0.26), xform(0, 0.03, 0), pal.dark),
    part(geo.box(0.08, 0.06, 0.02), xform(0, 0.32, -0.16), pal.accent),
  ], SUIT)
  hips.add(torso)

  const head = new THREE.Group()
  head.position.y = HEAD_Y
  torso.add(head)
  const helmet = buildMesh([
    part(geo.ico(.246,1),xform(0,.17,0,0,0,0,1,.95,1),0xffe8be),
    part(geo.cyl(.201,.155,.078,12),xform(0,.013,0),pal.suit),
    part(geo.cyl(.093,.093,.518,10),xform(0,.157,.03,0,0,Math.PI/2),pal.dark),
    part(geo.cyl(.065,.065,.534,10),xform(0,.157,.03,0,0,Math.PI/2),pal.accent),
    part(geo.box(.32,.062,.18),xform(0,.31,-.111,-.12),pal.suit),
    part(geo.box(.099,.09,.075),xform(0,.335,-.187),GLOVE),
    part(geo.box(.055,.123,.048),xform(0,.223,.207,.28),pal.suit),
  ],SUIT)
  const dome = new THREE.Mesh(geo.sphere(.204,12,8), GLASS)
  dome.position.set(0,.16,-.101)
  dome.scale.set(1,.75,.9)
  dome.receiveShadow = true
  head.add(helmet,dome)
  const lamp = new THREE.Mesh(geo.sphere(0.037, 6, 5), glowMaterial(pal.accent))
  lamp.position.set(0, 0.335, -0.231)
  head.add(lamp)

  function buildArm(side: 1 | -1): { arm: THREE.Group; fore: THREE.Group } {
    const arm = new THREE.Group()
    arm.position.set(0.24 * side, SHOULDER_Y, 0)
    torso.add(arm)
    const upper = buildMesh([
      part(geo.capsule(0.082, 0.17, 3, 6), xform(0, -0.15, 0), pal.suit),
      part(geo.cyl(.085,.085,.042,8),xform(0,-.18,0),pal.accent),
    ], SUIT)
    arm.add(upper)
    const fore = new THREE.Group()
    fore.position.y = -0.3
    arm.add(fore)
    const foreMesh = buildMesh([
      part(geo.capsule(0.06, 0.14, 3, 6), xform(0, -0.13, 0), pal.suit),
      part(geo.sphere(0.065, 6, 5), xform(0, -0.27, 0), GLOVE),
    ], SUIT)
    fore.add(foreMesh)
    return { arm, fore }
  }
  const { arm: armL, fore: foreArmL } = buildArm(-1)
  const { arm: armR, fore: foreArmR } = buildArm(1)

  // personality tool, mounted on the right hand
  const toolParts: PartSpec[][] = [
    [
      part(geo.box(0.03, 0.22, 0.035), xform(0, -0.11, 0, 0, 0, 0.3), 0x3a3a38),
      part(geo.box(0.1, 0.06, 0.04), xform(0, -0.21, 0.01, 0, 0, 0.3), pal.tool),
    ],
    [part(geo.cyl(0.018, 0.018, 0.24, 6), xform(0, -0.12, 0), 0x3a3a38)],
    [
      part(geo.cyl(0.02, 0.02, 0.22, 6), xform(0, -0.11, 0), 0x3a3a38),
      part(geo.cyl(0.09, 0.09, 0.03, 8), xform(0, -0.23, 0), pal.tool),
    ],
  ]
  const tool = buildMesh(toolParts[index % toolParts.length], SUIT)
  tool.position.y = -.235
  foreArmR.add(tool)
  if (index % 3 === 1) {
    const tip = new THREE.Mesh(geo.sphere(0.03, 6, 5), glowMaterial(pal.accent))
    tip.position.set(0, -0.26, 0)
    tool.add(tip)
  }

  function buildLeg(side: 1 | -1): { leg: THREE.Group; knee: THREE.Group } {
    const leg = new THREE.Group()
    leg.position.set(0.1 * side, 0, 0)
    hips.add(leg)
    const thigh = buildMesh([
      part(geo.capsule(THIGH_R, THIGH_TOTAL - 2 * THIGH_R, 3, 6), xform(0, -THIGH_TOTAL / 2, 0), pal.suit),
    ], SUIT)
    leg.add(thigh)
    const knee = new THREE.Group()
    knee.position.y = -THIGH_TOTAL
    leg.add(knee)
    const shin = buildMesh([
      part(geo.capsule(SHIN_R, SHIN_TOTAL - 2 * SHIN_R, 3, 6), xform(0, -SHIN_TOTAL / 2, 0), pal.suit),
      part(geo.box(0.15, BOOT_H, 0.24), xform(0, -(SHIN_TOTAL + BOOT_H / 2), -0.02), BOOT),
    ], SUIT)
    knee.add(shin)
    return { leg, knee }
  }
  const { leg: legL, knee: kneeL } = buildLeg(-1)
  const { leg: legR, knee: kneeR } = buildLeg(1)

  const cargo = buildMesh([
    part(geo.box(.46,.33,.32),xform(0,0,0),0x51433b),
    part(geo.box(.49,.065,.35),xform(0,.132,0),0xb88255),
    part(geo.box(.059,.35,.36),xform(.135,0,0),0xe8d6a6),
    part(geo.box(.059,.35,.36),xform(-.135,0,0),0xe8d6a6),
    part(geo.box(.137,.084,.026),xform(0,.06,-.162),pal.accent),
  ], SUIT)
  cargo.position.set(0, 0.25, -0.404)
  cargo.visible = false
  hips.add(cargo)

  const rig: SalvagerRig = {
    index, hips, torso, head, armL, foreArmL, armR, foreArmR, legL, kneeL, legR, kneeR, cargo, hipBaseY: HIP_Y,
  }
  root.userData.rig = rig
  return root
}

function gait(rig: SalvagerRig, t: number, freq: number, legAmp: number, armAmp: number, bob: number, lean: number): void {
  const w = t * freq * Math.PI * 2
  const swing = Math.sin(w)
  rig.legL.rotation.x = swing * legAmp
  rig.legR.rotation.x = -swing * legAmp
  rig.kneeL.rotation.x = -clamp01(Math.cos(w)) * legAmp * 1.25
  rig.kneeR.rotation.x = -clamp01(-Math.cos(w)) * legAmp * 1.25
  rig.armL.rotation.set(-swing * armAmp,0,0)
  rig.armR.rotation.set(swing * armAmp,0,0)
  rig.foreArmL.rotation.x = 0.15 + clamp01(-swing) * 0.3
  rig.foreArmR.rotation.x = 0.15 + clamp01(swing) * 0.3
  rig.hips.position.y = rig.hipBaseY + Math.abs(swing) * bob
  rig.hips.rotation.z = swing * 0.05
  rig.torso.rotation.z = -swing * 0.04
  rig.torso.rotation.x = lean
  rig.head.rotation.y = Math.sin(t * 0.8) * 0.12
  rig.head.rotation.x = -lean * 0.4
  rig.cargo.visible = false
}

function idlePose(rig: SalvagerRig, t: number): void {
  const ph = rig.index * 1.7
  rig.hips.position.y = rig.hipBaseY + Math.sin(t * 1.1 + ph) * 0.012
  rig.hips.rotation.z = 0
  rig.torso.rotation.z = Math.sin(t * 0.6 + ph) * 0.02
  rig.torso.rotation.x = Math.sin(t * 0.5 + ph) * 0.015
  rig.head.rotation.y = Math.sin(t * 0.35 + ph) * 0.3
  rig.head.rotation.x = Math.sin(t * 0.5 + ph * 1.3) * 0.08
  rig.armL.rotation.x = Math.sin(t * 0.9 + ph) * 0.05 - 0.05
  rig.armR.rotation.x = Math.sin(t * 0.9 + ph + Math.PI) * 0.05 - 0.05
  rig.foreArmL.rotation.x = -0.1
  rig.foreArmR.rotation.x = -0.1
  rig.legL.rotation.x = 0
  rig.legR.rotation.x = 0
  rig.kneeL.rotation.x = 0.05
  rig.kneeR.rotation.x = 0.05
  rig.cargo.visible = false
}

function workPose(rig: SalvagerRig, t: number): void {
  rig.hips.position.y = rig.hipBaseY - 0.1
  rig.hips.rotation.z = 0
  rig.torso.rotation.z = 0
  rig.torso.rotation.x = -.52
  rig.legL.rotation.x = .7
  rig.legR.rotation.x = .25
  rig.kneeL.rotation.x = -1
  rig.kneeR.rotation.x = -.8
  rig.head.rotation.x = -.24
  rig.cargo.visible = false
  if (rig.index % 3 === 0) {
    const w = t * 5.0
    rig.armL.rotation.x = 1.1
    rig.foreArmL.rotation.x = .38
    rig.armR.rotation.x = 1.4 + Math.sin(w) * .39
    rig.foreArmR.rotation.x = .32 + Math.sin(w) * .22
    rig.head.rotation.y = 0
  } else if (rig.index % 3 === 1) {
    rig.armL.rotation.x = .95
    rig.foreArmL.rotation.x = .5
    rig.armR.rotation.x = 1.36
    rig.armR.rotation.z = Math.sin(t * 1.4) * 0.45
    rig.foreArmR.rotation.x = .35
    rig.head.rotation.y = Math.sin(t * 1.4) * 0.3
  } else {
    const pull = clamp01(Math.sin(t * 2.2))
    rig.armL.rotation.x = lerp(1.52, .92, pull)
    rig.armR.rotation.x = lerp(1.52, .92, pull)
    rig.foreArmL.rotation.x = .42
    rig.foreArmR.rotation.x = .42
    rig.hips.position.y = rig.hipBaseY - 0.1 - pull * 0.07
    rig.head.rotation.y = 0
  }
}

function carryPose(rig: SalvagerRig, t: number, freq: number): void {
  const w = t * freq * Math.PI * 2
  const swing = Math.sin(w) * 0.45
  rig.legL.rotation.x = swing * 0.5
  rig.legR.rotation.x = -swing * 0.5
  rig.kneeL.rotation.x = -clamp01(swing) * 0.6
  rig.kneeR.rotation.x = -clamp01(-swing) * 0.6
  rig.hips.position.y = rig.hipBaseY - 0.03 + Math.abs(swing) * 0.03
  rig.hips.rotation.z = swing * 0.02
  rig.torso.rotation.x = -.08
  rig.torso.rotation.z = 0
  rig.armL.rotation.set(.73, 0, .06)
  rig.armR.rotation.set(.73, 0, -.06)
  rig.foreArmL.rotation.x = 1.16
  rig.foreArmR.rotation.x = 1.16
  rig.head.rotation.x = -0.05
  rig.head.rotation.y = 0
  rig.cargo.visible = true
  rig.cargo.rotation.z = swing * 0.05
}

function fleePose(rig: SalvagerRig, t: number): void {
  gait(rig, t, 3.4, 0.85, 1.05, 0.065, 0.3)
  rig.head.rotation.x = -0.15
}

function attackPose(rig: SalvagerRig, t: number): void {
  const duck = clamp01(Math.min(t, 0.6) / 0.15)
  rig.hips.position.y = rig.hipBaseY - 0.12 * duck
  rig.hips.rotation.z = 0
  rig.torso.rotation.x = 0.5 * duck
  rig.torso.rotation.z = 0
  rig.armL.rotation.set(-1.6 * duck, 0, 0.1 * duck)
  rig.armR.rotation.set(-1.6 * duck, 0, -0.1 * duck)
  rig.foreArmL.rotation.x = -1.2 * duck
  rig.foreArmR.rotation.x = -1.2 * duck
  rig.legL.rotation.x = -0.1 * duck
  rig.legR.rotation.x = -0.1 * duck
  rig.kneeL.rotation.x = 0.3 * duck
  rig.kneeR.rotation.x = 0.3 * duck
  rig.head.rotation.x = 0.3 * duck
  rig.head.rotation.y = 0
  rig.cargo.visible = false
}

export function animateSalvager(root: THREE.Group, seconds: number, action: ActorAction): void {
  const rig = root.userData.rig as SalvagerRig
  switch (action) {
    case 'idle': idlePose(rig, seconds); break
    case 'walk': gait(rig, seconds, 1.95 + rig.index * 0.08, 0.5, 0.45, 0.04, 0.05); break
    case 'work': workPose(rig, seconds); break
    case 'carry': carryPose(rig, seconds, 1.85 + rig.index * 0.05); break
    case 'attack': attackPose(rig, seconds); break
    case 'flee': fleePose(rig, seconds); break
  }
}
