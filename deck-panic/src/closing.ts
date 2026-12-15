import * as THREE from 'three'
import { Scenery } from './scenery'

type Update = (elapsed: number, travel: number, cover: number, kick: number) => void

const TAU = Math.PI * 2
const duskColor = new THREE.Color(0xff9a5a)
const eveningColor = new THREE.Color(0xcf6f7a)
const duskPurple = new THREE.Color(0x7a4f86)
const nightColor = new THREE.Color(0x171c3c)

// Where the express lift starts and the floor it reaches before the doors
// open onto the boardroom; the penthouse and helipad build on top of it so
// the whole closing chapter reads as one continuous climb up the tower.
const liftBase = 4
const liftTop = 150

function hash(n: number): number {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}

function smooth(t: number): number {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}

function frame(camera: THREE.PerspectiveCamera, fov: number): void {
  if (camera.near !== .1 || camera.far !== 420 || camera.fov !== fov) {
    camera.near = .1
    camera.far = 420
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
}

// Shared low-poly geometry reused across every mesh for mobile performance.
const geoBox = new THREE.BoxGeometry(1, 1, 1)
const geoCyl = new THREE.CylinderGeometry(1, 1, 1, 14)
const geoCone = new THREE.ConeGeometry(1, 1, 14)
const geoTorus = new THREE.TorusGeometry(1, .14, 6, 28)
const geoSphere = new THREE.SphereGeometry(1, 10, 8)
const geoBlade = new THREE.BoxGeometry(1, .02, .12)

function block(geo: THREE.BufferGeometry, color: number, opacity = 1): THREE.Mesh {
  const material = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity })
  return new THREE.Mesh(geo, material)
}

function landmarkMaterial(color: number, dusk: number): THREE.MeshBasicMaterial {
  const tint = new THREE.Color(color).lerp(nightColor, dusk * .55)
  return new THREE.MeshBasicMaterial({ color: tint })
}

// The six landmarks below are built fresh in every beat at the same world
// coordinates, so the glass lift, the boardroom windows and the rooftop all
// look out on the same distinct London skyline from a different height.

function gherkin(scene: THREE.Scene, x: number, z: number, h: number, dusk: number): void {
  const body = new THREE.Mesh(geoSphere, landmarkMaterial(0x6fdcc0, dusk))
  body.scale.set(h * .27, h * .5, h * .27)
  body.position.set(x, h * .5, z)
  scene.add(body)
  for (let i = 0; i < 4; i++) {
    const ringY = h * (.22 + i * .19)
    const r = Math.sin(Math.PI * Math.min(1, ringY / h)) * h * .27 + .4
    const band = new THREE.Mesh(geoTorus, landmarkMaterial(0x1c2a3a, dusk))
    band.scale.set(r, r, .6)
    band.rotation.x = Math.PI / 2
    band.position.set(x, ringY, z)
    scene.add(band)
  }
}

function shard(scene: THREE.Scene, x: number, z: number, h: number, dusk: number): void {
  const mat = landmarkMaterial(0xdfeef5, dusk)
  for (let i = 0; i < 4; i++) {
    const segH = h * .22
    const width = (1 - i * .21) * h * .26
    const seg = new THREE.Mesh(geoBox, mat)
    seg.scale.set(width, segH, width)
    seg.position.set(x, segH * i + segH / 2, z)
    scene.add(seg)
  }
  const spike = new THREE.Mesh(geoCone, landmarkMaterial(0xaeeeff, dusk))
  spike.scale.set(h * .05, h * .34, h * .05)
  spike.position.set(x, h * .88 + h * .17, z)
  scene.add(spike)
}

function bigBen(scene: THREE.Scene, x: number, z: number, h: number, dusk: number): void {
  const tower = new THREE.Mesh(geoBox, landmarkMaterial(0xd9b97c, dusk))
  tower.scale.set(h * .16, h * .78, h * .16)
  tower.position.set(x, h * .39, z)
  scene.add(tower)
  const clock = new THREE.Mesh(geoBox, landmarkMaterial(0xfff1c2, dusk * .3))
  clock.scale.set(h * .2, h * .12, h * .03)
  clock.position.set(x, h * .72, z + h * .082)
  scene.add(clock)
  const spire = new THREE.Mesh(geoCone, landmarkMaterial(0x435061, dusk))
  spire.scale.set(h * .1, h * .26, h * .1)
  spire.position.set(x, h * .91, z)
  scene.add(spire)
}

function btTower(scene: THREE.Scene, x: number, z: number, h: number, dusk: number): void {
  const shaft = new THREE.Mesh(geoCyl, landmarkMaterial(0x97a2b8, dusk))
  shaft.scale.set(h * .045, h, h * .045)
  shaft.position.set(x, h * .5, z)
  scene.add(shaft)
  const lattice = new THREE.Mesh(geoTorus, landmarkMaterial(0x2a3142, dusk))
  lattice.rotation.x = Math.PI / 2
  lattice.scale.set(h * .09, h * .09, .7)
  lattice.position.set(x, h * .82, z)
  scene.add(lattice)
  const mast = new THREE.Mesh(geoCyl, landmarkMaterial(0xe7e9ee, dusk * .4))
  mast.scale.set(h * .012, h * .16, h * .012)
  mast.position.set(x, h * 1.03, z)
  scene.add(mast)
}

function londonEye(scene: THREE.Scene, x: number, z: number, r: number, dusk: number): void {
  const wheel = new THREE.Mesh(geoTorus, landmarkMaterial(0xdce7ef, dusk * .5))
  wheel.scale.set(r, r, r * .05)
  wheel.position.set(x, r * 1.05, z)
  scene.add(wheel)
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU
    const pod = new THREE.Mesh(geoBox, landmarkMaterial(0xff8fa6, dusk * .3))
    pod.scale.set(r * .09, r * .065, r * .09)
    pod.position.set(x + Math.sin(ang) * r, r * 1.05 + Math.cos(ang) * r, z)
    scene.add(pod)
  }
  const legMat = landmarkMaterial(0x7c8aa0, dusk)
  const legA = new THREE.Mesh(geoBox, legMat)
  legA.scale.set(r * .05, r * 1.2, r * .05)
  legA.rotation.z = .32
  legA.position.set(x - r * .3, r * .55, z)
  scene.add(legA)
  const legB = new THREE.Mesh(geoBox, legMat)
  legB.scale.set(r * .05, r * 1.2, r * .05)
  legB.rotation.z = -.32
  legB.position.set(x + r * .3, r * .55, z)
  scene.add(legB)
}

function towerBridge(scene: THREE.Scene, x: number, z: number, h: number, dusk: number): void {
  const towerMat = landmarkMaterial(0x6b7fae, dusk)
  const capMat = landmarkMaterial(0x3e4b6e, dusk)
  for (const side of [-1, 1]) {
    const t = new THREE.Mesh(geoBox, towerMat)
    t.scale.set(h * .14, h, h * .14)
    t.position.set(x + side * h * .5, h * .5, z)
    scene.add(t)
    const cap = new THREE.Mesh(geoCone, capMat)
    cap.scale.set(h * .09, h * .14, h * .09)
    cap.position.set(x + side * h * .5, h * 1.07, z)
    scene.add(cap)
  }
  const span = new THREE.Mesh(geoBox, landmarkMaterial(0x2c3350, dusk))
  span.scale.set(h, h * .05, h * .08)
  span.position.set(x, h * .62, z)
  scene.add(span)
}

// Dense ring of filler towers plus the six named landmarks; `dusk` nudges
// every tint from warm sunset glass toward cool night-lit silhouettes.
function skyline(s: Scenery, scene: THREE.Scene, dusk: number): void {
  for (let i = 0; i < 42; i++) {
    const angle = (i / 42) * TAU + hash(i) * .12
    const dist = 58 + hash(i * 2.7) * 62
    const h = 8 + hash(i * 5.3) * 30
    const w = 3 + hash(i * 7.9) * 5
    const x = Math.sin(angle) * dist
    const z = -Math.cos(angle) * dist
    const body = new THREE.Color().setHSL(.63 - hash(i * 1.3) * .08, .3, .16 - dusk * .06 + hash(i * 9) * .05)
    s.box(x, h / 2, z, w, h, w, body.getHex())
    if (hash(i * 4.4) > .42) {
      const faceZ = z < 0 ? z + w * .52 : z - w * .52
      s.box(x, h * (.3 + hash(i * 6) * .5), faceZ, w * .72, .5, .08, 0xffdf9c)
    }
  }
  shard(scene, Math.sin(.61) * 140, -Math.cos(.61) * 140, 60, dusk)
  gherkin(scene, Math.sin(-.35) * 150, -Math.cos(-.35) * 150, 42, dusk)
  londonEye(scene, Math.sin(1.4) * 170, -Math.cos(1.4) * 170, 34, dusk)
  bigBen(scene, Math.sin(-1.22) * 160, -Math.cos(-1.22) * 160, 55, dusk)
  btTower(scene, Math.sin(.17) * 190, -Math.cos(.17) * 190, 70, dusk)
  towerBridge(scene, Math.sin(2.6) * 175, -Math.cos(2.6) * 175, 48, dusk)
}

// Beat 1 — glass express lift riding up the outside of the tower, the city
// falling away behind a neighbouring facade of floor markers and signage.
function buildElevator(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const s = new Scenery(scene)
  for (let y = liftBase - 10; y < liftTop + 16; y += 4) {
    s.box(-10, y, -22, 7, 3.6, .7, 0x30405c)
    s.box(-10, y + 1.9, -22, 7.3, .14, .8, 0x0f1420)
    s.box(-13.3, y, -21.6, .16, 3.6, .2, 0xd9c08a)
    s.box(-6.7, y, -21.6, .16, 3.6, .2, 0xd9c08a)
  }
  s.sign('BULL & BEAR TOWER', -10, liftBase + 3, -21.4, 5.4, 1.3, 0x101633, 0xffd27a)
  s.sign('36', -10, liftBase + 46, -21.4, 1.6, 1.2, 0x101633, 0xffe9bf)
  s.sign('58', -10, liftBase + 76, -21.4, 1.6, 1.2, 0x101633, 0xffe9bf)
  s.sign('PENTHOUSE', -10, liftTop - 4, -21.4, 4.2, 1.3, 0x241233, 0xffb0e0)
  skyline(s, scene, .15)
  s.finish()

  const cab = new THREE.Group()
  scene.add(cab)
  const floor = block(geoBox, 0xc7b89a)
  floor.scale.set(3.4, .12, 2.6)
  cab.add(floor)
  const ceiling = block(geoBox, 0x1c2238)
  ceiling.position.y = 2.7
  ceiling.scale.set(3.4, .12, 2.6)
  cab.add(ceiling)
  for (let i = 0; i < 4; i++) {
    const light = block(geoBox, 0xfff1c4)
    light.position.set(-1 + (i % 2) * 2, 2.63, -.7 + Math.floor(i / 2) * 1.4)
    light.scale.set(.6, .04, .5)
    cab.add(light)
  }
  for (const [x, z] of [[-1.7, 1.3], [1.7, 1.3], [-1.7, -1.3], [1.7, -1.3]]) {
    const post = block(geoBox, 0xd9b876)
    post.position.set(x, 1.35, z)
    post.scale.set(.08, 2.7, .08)
    cab.add(post)
  }
  const panelBox = block(geoBox, 0x141a2c)
  panelBox.position.set(1.62, 1.1, -1.25)
  panelBox.scale.set(.1, .7, .4)
  cab.add(panelBox)
  for (let i = 0; i < 5; i++) {
    const button = block(geoBox, i === 2 ? 0x4de3b0 : 0x6c7aa0)
    button.position.set(1.67, .82 + i * .12, -1.36)
    button.scale.set(.02, .06, .06)
    cab.add(button)
  }

  const sky = new THREE.Color()
  const fog = new THREE.Fog(0xff9a5a, 30, 260)
  scene.fog = fog

  return (elapsed, travel, cover, kick) => {
    frame(camera, 58)
    const settle = smooth(travel)
    const climb = smooth(Math.min(1, elapsed / 21))
    const altitude = liftBase + climb * (liftTop - liftBase)
    cab.position.y = altitude
    const duck = cover * 1.1
    camera.position.set(
      -.3 + settle * .3 + Math.sin(elapsed * 53) * kick * .05,
      altitude + 1.55 - duck + Math.sin(elapsed * 1.7) * .05,
      .2 + Math.cos(elapsed * 47) * kick * .04,
    )
    const yaw = .3 * (1 - settle) + .08 * Math.sin(elapsed * .22)
    const tilt = .09 * (1 - climb) - .22 * climb - cover * .14 + kick * .02 * Math.sin(elapsed * 40)
    camera.rotation.set(tilt, yaw, .02 * Math.sin(elapsed * .8), 'YXZ')
    const t = Math.min(1, elapsed / 26)
    sky.lerpColors(duskColor, eveningColor, t)
    scene.background = sky
    fog.color.copy(sky)
  }
}

// Beat 2 — a steadicam sweep down the length of the boardroom toward the
// chairman's seat, floor-to-ceiling windows framing the same skyline.
function buildPenthouse(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const s = new Scenery(scene)
  const roomY = liftTop + 2
  s.box(0, roomY - 1.1, 0, 9, .2, 28, 0x2b2140)
  s.box(0, roomY - 1.08, 0, 7.2, .03, 24, 0x6c3a2e)
  s.box(0, roomY + 3.3, 0, 9, .2, 28, 0x171226)
  for (let z = -9; z <= 9; z += 2) s.box(0, roomY + 3.18, z, 8.6, .06, .08, 0x241a33)
  s.box(0, roomY + .18, 0, 2.4, .14, 18, 0x3b2418)
  s.box(0, roomY + .02, 0, 2.1, .06, 17.4, 0x5a3420)
  for (let z = -8; z <= 8; z += 2.4) {
    for (const side of [-1, 1]) {
      s.box(side * 1.7, roomY - .55, z, .7, 1.1, .7, 0x241a33)
      s.box(side * 1.7, roomY - .02, z, .7, .1, .7, 0xffb347)
    }
  }
  for (const z of [-7, -1.5, 4, 9.5]) {
    for (const side of [-1, 1]) {
      s.box(side * 4.5, roomY + 1.1, z, .4, 4.4, 3.4, 0xc79a4d)
      s.box(side * 4.3, roomY + 1.1, z, .1, 4, 3, 0x11141f)
    }
  }
  s.box(0, roomY + 1.1, -13, 9, 4.4, .3, 0x241a33)
  s.sign('BULL & BEAR — BOARD ROOM', 0, roomY + 2.3, -12.8, 5.2, 1, 0x120f20, 0xffcf7e)
  s.sign('Q4 SYNERGIES +212%', 0, roomY + .6, -12.8, 4.2, 1.3, 0x0d0f1c, 0x6df0c6)
  s.box(0, roomY + 1.1, 13, 9, 4.4, .3, 0x241a33)
  skyline(s, scene, .45)
  s.finish()

  const glassMat = new THREE.MeshBasicMaterial({ color: 0x8fd3ff, transparent: true, opacity: .14 })
  for (const z of [-7, -1.5, 4, 9.5]) {
    for (const side of [-1, 1]) {
      const pane = new THREE.Mesh(geoBox, glassMat)
      pane.position.set(side * 4.35, roomY + 1.1, z)
      pane.scale.set(.02, 4, 3)
      scene.add(pane)
    }
  }

  const chandelier = new THREE.Group()
  chandelier.position.set(0, roomY + 3, 1)
  scene.add(chandelier)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU
    const bulb = block(geoBox, 0xfff0bf)
    bulb.position.set(Math.sin(a) * .9, -.1, Math.cos(a) * .9)
    bulb.scale.set(.12, .12, .12)
    chandelier.add(bulb)
  }
  const chRing = block(geoCyl, 0xcaa24e)
  chRing.scale.set(.9, .04, .9)
  chandelier.add(chRing)

  const sky = new THREE.Color()
  const fog = new THREE.Fog(0xcf6f7a, 10, 240)
  scene.fog = fog

  return (elapsed, travel, cover, kick) => {
    frame(camera, 54)
    const open = smooth(travel)
    const progress = smooth(Math.min(1, elapsed / 24))
    const z = 11 - (1 - open) * 2 - progress * 20
    camera.position.set(
      Math.sin(elapsed * .4) * .5 + Math.sin(elapsed * 53) * kick * .05,
      roomY + .55 - cover + Math.sin(elapsed * 1.1) * .04,
      z + Math.cos(elapsed * 47) * kick * .04,
    )
    const yaw = .16 * Math.sin(elapsed * .35) - cover * .1
    const tilt = .04 + .05 * Math.sin(elapsed * .45) - cover * .1 + kick * .02 * Math.sin(elapsed * 40)
    camera.rotation.set(tilt, yaw, .015 * Math.cos(elapsed * .6), 'YXZ')
    chandelier.rotation.y = elapsed * .05
    const t = Math.min(1, elapsed / 26)
    sky.lerpColors(eveningColor, duskPurple, t)
    scene.background = sky
    fog.color.copy(sky)
  }
}

// Beat 3 — the rooftop helipad; the chopper banks in out of the dusk,
// lands, and the scene then idles indefinitely for the boss encounter.
function buildHelipad(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const roofY = liftTop + 44
  const s = new Scenery(scene)
  s.box(0, roofY - .3, 0, 46, .6, 34, 0x3a4357)
  s.box(0, roofY + .02, 0, 14, .05, 14, 0x20242f)
  s.box(-3, roofY + .03, 0, 1.6, .02, 7, 0xfff6d8)
  s.box(3, roofY + .03, 0, 1.6, .02, 7, 0xfff6d8)
  s.box(0, roofY + .03, 0, 4.6, .02, 1.6, 0xfff6d8)
  for (let a = 0; a < 32; a++) {
    const ang = (a / 32) * TAU
    s.box(Math.sin(ang) * 20, roofY + .9, Math.cos(ang) * 15, .12, 1.4, .12, 0x242c3c)
  }
  s.box(-18, roofY + 2.6, -10, 7, 5.2, 6, 0x2c2440)
  s.sign('BULL & BEAR — EXECUTIVE HELIPAD', -18, roofY + 3.8, -6.9, 5.6, 1, 0x100c20, 0xffd27a)
  s.box(-18, roofY + .4, -7.1, 2.4, .8, .3, 0x1a1725)
  for (let i = 0; i < 6; i++) {
    s.box(14 + hash(i * 3) * 6, roofY + .7, -11 + i * 3.4, 1.4, 1.1, 1.4, 0x475064)
  }
  const mastX = 17
  const mastZ = 9
  s.box(mastX, roofY + 4, mastZ, .18, 8, .18, 0x7b8498)
  skyline(s, scene, .82)
  s.finish()

  const sock = new THREE.Group()
  sock.position.set(mastX, roofY + 8, mastZ)
  scene.add(sock)
  const pole = block(geoCyl, 0x7b8498)
  pole.scale.set(.05, .9, .05)
  pole.position.y = -.5
  sock.add(pole)
  const cone = block(geoCone, 0xff7a4e)
  cone.rotation.z = Math.PI / 2
  cone.scale.set(.22, .7, .22)
  cone.position.x = .5
  sock.add(cone)

  const heli = new THREE.Group()
  scene.add(heli)
  const body = block(geoBox, 0xe3e8f0)
  body.scale.set(2.6, 1, 1.2)
  heli.add(body)
  const nose = block(geoSphere, 0xcfe3ff)
  nose.scale.set(.75, .7, .8)
  nose.position.set(1.5, -.05, 0)
  heli.add(nose)
  const tail = block(geoBox, 0xe3e8f0)
  tail.scale.set(2.6, .3, .3)
  tail.position.set(-2.3, .25, 0)
  heli.add(tail)
  const fin = block(geoBox, 0xff5d6c)
  fin.scale.set(.3, .9, .1)
  fin.position.set(-3.5, .5, 0)
  heli.add(fin)
  const skidL = block(geoBox, 0x30384a)
  skidL.scale.set(2.4, .08, .08)
  skidL.position.set(0, -.65, .55)
  heli.add(skidL)
  const skidR = block(geoBox, 0x30384a)
  skidR.scale.set(2.4, .08, .08)
  skidR.position.set(0, -.65, -.55)
  heli.add(skidR)
  for (const z of [.55, -.55]) {
    for (const x of [-1, 1]) {
      const strut = block(geoBox, 0x30384a)
      strut.scale.set(.06, .4, .06)
      strut.position.set(x, -.35, z)
      heli.add(strut)
    }
  }
  const rotorHub = block(geoCyl, 0x222736)
  rotorHub.scale.set(.12, .1, .12)
  rotorHub.position.set(.2, .62, 0)
  heli.add(rotorHub)
  const rotor = new THREE.Group()
  rotor.position.set(.2, .66, 0)
  heli.add(rotor)
  for (let r = 0; r < 3; r++) {
    const blade = block(geoBlade, 0x1c2030)
    blade.position.x = 1.4
    blade.scale.set(2.8, 1, 1)
    const holder = new THREE.Group()
    holder.rotation.y = r * TAU / 3
    holder.add(blade)
    rotor.add(holder)
  }
  const tailRotor = new THREE.Group()
  tailRotor.position.set(-3.5, .5, .25)
  heli.add(tailRotor)
  for (let r = 0; r < 2; r++) {
    const blade = block(geoBlade, 0x1c2030)
    blade.position.y = .3
    blade.rotation.z = Math.PI / 2
    blade.scale.set(1, .6, .6)
    const holder = new THREE.Group()
    holder.rotation.x = r * Math.PI
    holder.add(blade)
    tailRotor.add(holder)
  }
  const beamMaterial = new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: .3 })
  const beam = new THREE.Mesh(geoCone, beamMaterial)
  beam.rotation.x = Math.PI
  beam.scale.set(.5, 3, .5)
  beam.position.set(0, -2.2, 0)
  heli.add(beam)

  const approachAngle = .22
  const padX = 0
  const padZ = 0

  const sky = new THREE.Color()
  const fog = new THREE.Fog(0x7a4f86, 20, 300)
  scene.fog = fog

  return (elapsed, travel, cover, kick) => {
    frame(camera, 50)
    const arrive = smooth(Math.min(1, elapsed / 13))
    const descend = smooth(Math.min(1, Math.max(0, (elapsed - 9) / 5)))
    const dist = 90 * (1 - arrive)
    const hx = Math.sin(approachAngle) * dist
    const hz = -Math.cos(approachAngle) * dist
    heli.position.set(hx, roofY + 9 * (1 - arrive) + 3 * (1 - descend) + 1.1, hz)
    heli.rotation.set(-.12 * (1 - descend), -approachAngle, .08 * Math.sin(elapsed * 1.3) * (1 - descend * .8), 'YXZ')
    const speed = 7 + 30 * (1 - descend)
    rotor.rotation.y = elapsed * speed
    tailRotor.rotation.x = elapsed * speed * 2.2
    sock.rotation.y = elapsed * .6

    const settle = smooth(travel)
    const camX = -9 + 7 * settle + arrive * 6 - cover * 1.5
    const camZ = 19 - settle * 6 - arrive * 3
    camera.position.set(
      camX + Math.sin(elapsed * 53) * kick * .05,
      roofY + 2.4 - cover * .9 + Math.sin(elapsed * .4) * .06,
      camZ + Math.cos(elapsed * 47) * kick * .04,
    )
    const toPad = Math.atan2(camX - padX - hx, camZ - padZ - hz)
    camera.rotation.set(.04 - descend*.22 - cover * .1 + kick * .02 * Math.sin(elapsed * 40), toPad, .015 * Math.sin(elapsed * .5), 'YXZ')
    const t = Math.min(1, elapsed / 16)
    sky.lerpColors(duskPurple, nightColor, t)
    scene.background = sky
    fog.color.copy(sky)
  }
}

export function closing(scene: THREE.Scene, camera: THREE.PerspectiveCamera, beat: string): Update {
  if (beat === 'penthouse') return buildPenthouse(scene, camera)
  if (beat === 'helipad') return buildHelipad(scene, camera)
  return buildElevator(scene, camera)
}
