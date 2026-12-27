import * as THREE from 'three'
import {
  buildMesh, glowMaterial, vertexMaterial, part, xform, geo, clamp01, spike, tick,
  type ActorAction, type PartSpec,
} from './actor-kit.ts'

const GEAR = vertexMaterial('raiderGear', { roughness: 0.62, metalness: 0.22 })
const SAIL = vertexMaterial('raiderSail', { roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide })

const HULL = 0xb3402a
const HULL_TRIM = 0xe8d8ad
const METAL = 0x2a211c
const RIDER_BASE = 0x8f2a1e
const RIDER_DARK = 0x4a160f
/** Small per-rider lens/size variants so a pack of raiders doesn't read as identical clones. */
const GOGGLE_VARIANTS = [0xffb347, 0x8be27a, 0xff6f6f]
const RAIDER_SCALE = [0.97, 1.03, 1.0]

interface RaiderRig {
  index: number
  hull: THREE.Group
  mast: THREE.Group
  sail: THREE.Group
  turbine: THREE.Group
  rider: THREE.Group
  riderHead: THREE.Group
  armR: THREE.Group
  foreArmR: THREE.Group
  muzzle: THREE.Mesh
  baseHullY: number
}

/** A single hand-painted triangular wing-sail: bone luff fading to red at the swept wingtip. */
function sailGeometry(): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry()
  const top = new THREE.Color(HULL_TRIM)
  const bottom = new THREE.Color(HULL)
  const positions = new Float32Array([
    0, 0.4, 0,
    0, -1.2, 0.15,
    2.0, -0.3, -0.5,
  ])
  const colors = new Float32Array([
    top.r, top.g, top.b,
    bottom.r, bottom.g, bottom.b,
    bottom.r, bottom.g, bottom.b,
  ])
  g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  g.setIndex([0, 1, 2])
  g.computeVertexNormals()
  return g
}

export function makeRaider(index: number): THREE.Group {
  const goggle = GOGGLE_VARIANTS[index % GOGGLE_VARIANTS.length]
  const scale = RAIDER_SCALE[index % RAIDER_SCALE.length]

  const root = new THREE.Group()
  root.name = `raider-${index}`
  root.userData.kind = 'raider'

  const hull = new THREE.Group()
  hull.scale.setScalar(scale)
  root.add(hull)

  const hullMesh = buildMesh([
    part(geo.box(0.08, 0.08, 3.9), xform(-0.42, 0.06, 0), METAL),
    part(geo.box(0.08, 0.08, 3.9), xform(0.42, 0.06, 0), METAL),
    part(geo.box(1.0, 0.22, 3.6), xform(0, 0.21, 0), HULL),
    part(geo.cone(0.55, 1.5, 4), xform(0, 0.26, -1.8, -Math.PI / 2, 0, 0), HULL),
    part(geo.box(0.08, 0.5, 0.5), xform(0, 0.46, 2.0), HULL_TRIM),
    part(geo.box(1.02, 0.04, 3.2), xform(0, 0.32, 0), HULL_TRIM),
  ], GEAR)
  hull.add(hullMesh)

  const mast = new THREE.Group()
  mast.position.set(0, 0.32, 0.3)
  hull.add(mast)
  const mastPole = buildMesh([part(geo.cyl(0.045, 0.045, 2.0, 6), xform(0, 1.0, 0), METAL)], GEAR)
  mast.add(mastPole)
  const sail = new THREE.Group()
  sail.position.y = 1.85
  mast.add(sail)
  const sailMesh = new THREE.Mesh(sailGeometry(), SAIL)
  sailMesh.castShadow = true
  sail.add(sailMesh)

  const turbine = new THREE.Group()
  turbine.position.set(0, 0.55, -2.15)
  hull.add(turbine)
  const bladeParts: PartSpec[] = []
  for (let i = 0; i < 3; i++) {
    bladeParts.push(part(geo.box(0.035, 0.26, 0.025), xform(0, 0.13, 0, 0, 0, (i * Math.PI * 2) / 3), HULL_TRIM))
  }
  bladeParts.push(part(geo.cyl(0.04, 0.04, 0.06, 6), xform(0, 0, 0, -Math.PI / 2, 0, 0), METAL))
  const turbineMesh = buildMesh(bladeParts, GEAR)
  turbine.add(turbineMesh)

  const rider = new THREE.Group()
  rider.position.set(0, 0.32, -0.3)
  hull.add(rider)
  const riderBody = buildMesh([
    part(geo.capsule(0.16, 0.28, 3, 6), xform(0, 0.38, 0), RIDER_BASE),
    part(geo.box(0.32, 0.22, 0.5), xform(0, 0.14, 0.08), RIDER_DARK),
    part(geo.box(0.14, 0.1, 0.22), xform(-0.1, 0.05, 0.25), METAL),
    part(geo.box(0.14, 0.1, 0.22), xform(0.1, 0.05, 0.25), METAL),
    part(geo.capsule(0.05, 0.22, 3, 6), xform(-0.2, 0.42, -0.15, 0, 0, 0.5), RIDER_BASE),
  ], GEAR)
  rider.add(riderBody)

  const riderHead = new THREE.Group()
  riderHead.position.y = 0.62
  rider.add(riderHead)
  const headWrap = buildMesh([part(geo.ico(0.14, 0), xform(0, 0, 0, 0, 0, 0, 1, 0.9, 1), RIDER_BASE)], GEAR)
  riderHead.add(headWrap)
  const goggleGlow = new THREE.Mesh(geo.box(0.16, 0.045, 0.02), glowMaterial(goggle))
  goggleGlow.position.set(0, 0, -0.13)
  riderHead.add(goggleGlow)

  const armR = new THREE.Group()
  armR.position.set(0.18, 0.5, -0.05)
  rider.add(armR)
  const upperArm = buildMesh([part(geo.capsule(0.055, 0.12, 3, 6), xform(0, -0.11, 0), RIDER_BASE)], GEAR)
  armR.add(upperArm)
  const foreArmR = new THREE.Group()
  foreArmR.position.y = -0.22
  armR.add(foreArmR)
  const foreArmWeapon = buildMesh([
    part(geo.capsule(0.05, 0.1, 3, 6), xform(0, -0.08, 0), RIDER_BASE),
    part(geo.box(0.06, 0.06, 0.12), xform(0, -0.18, 0.02), RIDER_DARK),
    part(geo.cyl(0.025, 0.025, 0.5, 6), xform(0, -0.2, -0.2, -Math.PI / 2, 0, 0), METAL),
  ], GEAR)
  foreArmR.add(foreArmWeapon)
  const muzzle = new THREE.Mesh(geo.sphere(0.035, 6, 5), glowMaterial(0xffd27a))
  muzzle.position.set(0, -0.2, -0.47)
  muzzle.visible = false
  foreArmR.add(muzzle)

  const rig: RaiderRig = { index, hull, mast, sail, turbine, rider, riderHead, armR, foreArmR, muzzle, baseHullY: 0 }
  root.userData.rig = rig
  return root
}

function idlePose(rig: RaiderRig, w: number): void {
  const ph = rig.index * 1.3
  rig.hull.position.y = rig.baseHullY + Math.sin(w * 0.8 + ph) * 0.03
  rig.hull.rotation.z = Math.sin(w * 0.5 + ph) * 0.03
  rig.hull.rotation.x = 0
  rig.mast.rotation.z = Math.sin(w * 1.1 + ph) * 0.08
  rig.sail.rotation.y = Math.sin(w * 0.9 + ph) * 0.1
  rig.turbine.rotation.z = w * 6
  rig.rider.rotation.x = -0.15 + Math.sin(w * 0.7 + ph) * 0.02
  rig.riderHead.rotation.y = Math.sin(w * 0.4 + ph) * 0.3
  rig.armR.rotation.x = -0.3
  rig.foreArmR.rotation.x = -0.2
  rig.muzzle.visible = false
}

function cruisePose(rig: RaiderRig, w: number, throttle: number): void {
  rig.hull.position.y = rig.baseHullY + Math.abs(Math.sin(w * 2.4)) * 0.035 * throttle
  rig.hull.rotation.x = -0.03 * throttle + Math.sin(w * 1.1) * 0.012
  rig.hull.rotation.z = Math.sin(w * 1.7 + rig.index) * 0.04 * throttle
  rig.mast.rotation.z = Math.sin(w * 1.4) * 0.12
  rig.sail.rotation.y = 0.1 + Math.sin(w * 1.0) * 0.15
  rig.turbine.rotation.z = w * (6 + throttle * 6)
  rig.rider.rotation.x = -0.18 - 0.14 * throttle
  rig.riderHead.rotation.y = Math.sin(w * 0.5) * 0.15
  rig.armR.rotation.x = -0.25
  rig.foreArmR.rotation.x = -0.2
  rig.muzzle.visible = false
}

function bankPose(rig: RaiderRig, w: number): void {
  rig.hull.rotation.z = 0.25 + Math.sin(w * 0.6) * 0.15
  rig.hull.rotation.x = -0.15
  rig.hull.position.y = rig.baseHullY + 0.05 + Math.sin(w * 3) * 0.02
  rig.mast.rotation.z = 0.3
  rig.sail.rotation.y = 0.4
  rig.turbine.rotation.z = w * 16
  rig.rider.rotation.x = -0.45
  rig.riderHead.rotation.y = 0
  rig.armR.rotation.x = -1.1
  rig.foreArmR.rotation.x = -0.9
  rig.muzzle.visible = false
}

function attackPose(rig: RaiderRig, t: number, w: number): void {
  const tt = Math.min(t, 0.6)
  const kick = spike(tt, 0.15, 0.09)
  rig.hull.rotation.x = -0.05 - kick * 0.08
  rig.hull.rotation.z = Math.sin(w * 1.2) * 0.05
  rig.hull.position.y = rig.baseHullY - kick * 0.04
  rig.mast.rotation.z = Math.sin(w * 1.2) * 0.08
  rig.sail.rotation.y = Math.sin(w * 0.9) * 0.1
  rig.turbine.rotation.z = w * 8
  rig.rider.rotation.x = -0.25
  rig.riderHead.rotation.y = 0
  rig.armR.rotation.x = -0.6 - clamp01(tt / 0.1) * 0.3 + kick * 0.35
  rig.foreArmR.rotation.x = -0.3 - kick * 0.5
  rig.muzzle.visible = tt > 0.1 && tt < 0.2
  rig.muzzle.scale.setScalar(rig.muzzle.visible ? 1 + spike(tt, 0.14, 0.07) * 1.8 : 0.6)
}

export function animateRaider(root: THREE.Group, seconds: number, action: ActorAction): void {
  const rig = root.userData.rig as RaiderRig
  const w = tick(root, seconds)
  switch (action) {
    case 'idle': idlePose(rig, w); break
    case 'walk': cruisePose(rig, w, 1); break
    case 'work': cruisePose(rig, w, 0.3); break
    case 'carry': cruisePose(rig, w, 0.5); break
    case 'flee': bankPose(rig, w); break
    case 'attack': attackPose(rig, seconds, w); break
  }
}
