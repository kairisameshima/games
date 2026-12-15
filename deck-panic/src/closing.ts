import * as THREE from 'three'
import { Scenery } from './scenery'
import { Furniture } from './office'
import { eveningSky, helipadMarkings, marketBoard, walnut } from './tower-art'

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
export const liftTop = 150

export function liftHeight(elapsed: number): number {
  return liftBase + smooth(elapsed / 21) * (liftTop - liftBase)
}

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

const brass = 0xe4ac5f
const midnight = 0x121831
const ivory = 0xffebbd

function horizon(scene: THREE.Scene): THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial> {
  // Portrait FOV can see above the painted strip. Extend the edge colors
  // rather than stretching the skyline or exposing the scene clear color.
  const map = eveningSky()
  map.repeat.y = 4
  map.offset.y = -1.5
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(620,1240),new THREE.MeshBasicMaterial({map,fog:false}))
  backdrop.position.z = -212
  scene.add(backdrop)
  return backdrop
}

function floorGraphic(scene: THREE.Scene,map: THREE.Texture,y: number,width: number,depth: number): void {
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width,depth),new THREE.MeshBasicMaterial({map}))
  plane.position.y = y
  plane.rotation.x = -Math.PI/2
  scene.add(plane)
}

// Keep the towers at the same heights through the whole ascent. The nearest
// ones cross the horizon before the final approach to the roof.
function skyline(s: Scenery, scene: THREE.Scene, dusk: number): void {
  for (let i = 0; i < 42; i++) {
    const angle = (i / 42) * TAU + hash(i) * .12
    const dist = 58 + hash(i * 2.7) * 62
    const h = 84 + hash(i * 5.3) * 116
    const w = 5 + hash(i * 7.9) * 7
    const x = Math.sin(angle) * dist
    const z = -Math.cos(angle) * dist
    const body = new THREE.Color().setHSL(.63 - hash(i * 1.3) * .08, .3, .16 - dusk * .06 + hash(i * 9) * .05)
    s.box(x, h / 2, z, w, h, w, body.getHex())
    if (z>0) continue
    const faceZ = z+w*.5+.04
    s.box(x,h+1,z,w*.66,2,w*.61,midnight)
    s.box(x-w*.45,h/2,faceZ,.36,h,.08,0x596291)
    s.box(x,h-.5,faceZ,w,.8,.09,0xffb875)
    for (let row=0;row<h-5;row+=5) {
      const light = hash(i*80+row)
      s.box(x,h-4-row,faceZ,w*.77,1.7,.08,light>.68 ? 0xffc886 : 0x52608a)
      if (light>.42) s.box(x+w*.14,h-4-row,faceZ+.05,w*.24,1.8,.09,midnight)
    }
    if (i%3===0) {
      s.box(x,h+5,z,.3,7,.3,midnight)
      s.box(x,h+8.5,z,.64,.6,.64,0xff3359)
      s.glow(x,h+8.6,z+.4,4,4,0xff3442,.85)
    }
  }
  shard(scene, Math.sin(.61) * 140, -Math.cos(.61) * 140, 185, dusk)
  gherkin(scene, Math.sin(-.35) * 150, -Math.cos(-.35) * 150, 157, dusk)
  londonEye(scene, Math.sin(1.4) * 170, -Math.cos(1.4) * 170, 34, dusk)
  bigBen(scene, Math.sin(-1.22) * 160, -Math.cos(-1.22) * 160, 55, dusk)
  btTower(scene, Math.sin(.17) * 190, -Math.cos(.17) * 190, 179, dusk)
  towerBridge(scene, Math.sin(2.6) * 175, -Math.cos(2.6) * 175, 48, dusk)
}

function cabInterior(cab: THREE.Group): void {
  const trim = new Furniture()
  for (const side of [-1,1]) {
    const x = side*1.17
    trim.box(x,1.35,-1.255,.28,2.68,.11,midnight)
    trim.box(x,1.35,-1.18,.22,2.68,.06,0x514053)
    trim.box(x-side*.116,1.35,-1.145,.026,2.68,.04,brass)
    trim.box(x+side*.085,1.35,-1.14,.018,2.68,.04,ivory)
    trim.box(x,1.33,-1.135,.16,.94,.035,midnight)
    trim.box(side*.85,.77,-1.19,.048,.13,.19,midnight)
    if (side===-1) {
      for (let i=0;i<4;i++) trim.box(x+(i-1.5)*.029,1.29,-1.111,.012,.74-.06*i,.012,brass)
      continue
    }
    for (let i=0;i<6;i++) {
      trim.box(x,1.69-i*.14,-1.105,.096,.086,.026,brass)
      trim.box(x,1.69-i*.14,-1.086,.078,.067,.018,i===0 ? 0x56f6d4 : 0x36283d)
      trim.box(x,1.69-i*.14,-1.074,.039,.009,.008,ivory)
    }
    for (let i=0;i<6;i++) trim.box(x,1.95+i*.018,-1.135,.11,.008,.025,midnight)
  }
  trim.box(-1.17,1.85,-1.105,.21,.3,.04,brass)
  trim.box(0,.7,-1.19,3.4,.047,.06,brass)
  trim.box(0,.77,-1.1,3.4,.065,.064,midnight)
  trim.box(0,.796,-1.096,3.4,.014,.081,ivory)
  trim.box(0,2.52,-1.23,3.4,.31,.14,midnight)
  trim.box(0,2.365,-1.2,3.4,.04,.12,brass)
  trim.box(0,2.42,-1.154,1.9,.026,.035,ivory)
  trim.finish(cab)
}

function liftIndicator(cab: THREE.Group): (altitude: number)=>void {
  const canvas = document.createElement('canvas')
  canvas.width = 112
  canvas.height = 160
  const ctx = canvas.getContext('2d')!
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const display = new THREE.Mesh(new THREE.PlaneGeometry(.19,.28),new THREE.MeshBasicMaterial({map}))
  display.position.set(-1.17,1.85,-1.079)
  cab.add(display)
  let previous = -1
  return altitude=>{
    const floor = 1 + Math.round((altitude-liftBase)*.75)
    if (previous===floor) return
    previous = floor
    ctx.fillStyle = '#0b1024'
    ctx.fillRect(0,0,112,160)
    ctx.fillStyle = '#ffcc70'
    ctx.textAlign = 'center'
    ctx.font = 'bold 38px Arial'
    ctx.fillText('▲',56,48)
    ctx.font = 'bold 65px monospace'
    ctx.fillText(String(floor).padStart(2,'0'),56,119,104)
    ctx.fillRect(20,139,72,4)
    map.needsUpdate = true
  }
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
  for (const side of [-1,1]) {
    const x = side*4.85
    s.box(x,84,-7.4,2.6,188,1.45,0x222740)
    s.box(x-side*1.18,84,-6.64,.09,188,.12,brass)
    for (let y=-2;y<172;y+=4) {
      s.box(x,y,-6.58,2.6,.18,.24,0x556179)
      s.box(x-side*.6,y+.28,-6.55,.69,.1,.31,ivory)
      s.glow(x-side*.6,y+.31,-6.36,1.6,.8,0xffca86,.58)
      s.box(x,y+1.97,-6.63,1.82,2.8,.13,0x3d4667)
      for (let i=0;i<3;i++) s.box(x,y+1.4+i*.54,-6.55,1.6,.09,.12,0x151d3a)
    }
  }
  s.sign('BULL & BEAR TOWER', -10, liftBase + 3, -21.4, 5.4, 1.3, 0x101633, 0xffd27a)
  s.sign('36', -10, liftBase + 46, -21.4, 1.6, 1.2, 0x101633, 0xffe9bf)
  s.sign('58', -10, liftBase + 76, -21.4, 1.6, 1.2, 0x101633, 0xffe9bf)
  s.sign('PENTHOUSE', -10, liftTop - 4, -21.4, 4.2, 1.3, 0x241233, 0xffb0e0)
  skyline(s, scene, .15)
  s.finish()

  const cab = new THREE.Group()
  scene.add(cab)
  cabInterior(cab)
  const indicator = liftIndicator(cab)
  const sunset = horizon(scene)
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
  const sky = new THREE.Color()
  const fog = new THREE.Fog(0xff9a5a, 30, 260)
  scene.fog = fog

  return (elapsed, travel, cover, kick) => {
    frame(camera, 58)
    const settle = smooth(travel)
    const climb = smooth(Math.min(1, elapsed / 21))
    const altitude = liftHeight(elapsed)
    cab.position.y = altitude
    indicator(altitude)
    sunset.position.y = altitude-14
    sunset.material.color.setRGB(1,.85+climb*.15,.78+climb*.22)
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

function boardTable(s: Scenery,roomY: number): void {
  const surface = roomY+.126
  for (const side of [-1,1]) {
    s.box(side*1.1,roomY+.06,0,.024,.055,18.02,brass)
    s.box(side*.14,surface,0,.013,.012,17.8,brass)
    for (let z=-8;z<=8;z+=2.4) {
      const x = side*.68
      s.box(x,surface,z,.65,.023,1.36,0x191b32)
      s.box(x,surface+.015,z-.17,.46,.015,.66,0xeee1c9)
      s.box(x,surface+.024,z-.36,.35,.006,.087,0x273e67)
      for (let i=0;i<3;i++) s.box(x,surface+.025,z-.22+i*.065,.31-i*.04,.007,.016,0x7483a1)
      s.box(x-side*.27,surface+.027,z,.023,.032,.49,brass)
      s.box(x,surface+.045,z+.42,.25,.063,.16,0x080f21)
      s.box(x,surface+.08,z+.42,.12,.008,.04,0x63f4de)
      s.box(side*1.7,roomY-.55,z,.24,.93,.24,0x453544)
      s.box(side*1.7,roomY-.21,z,.77,.18,.8,0x211b32)
      s.box(side*2.08,roomY-.04,z,.12,.9,.84,0x241936)
      s.box(side*2.08,roomY+.4,z,.13,.025,.86,brass)
      s.pool(side*1.7,roomY-.987,z,2,1.7,0x0f0e22,.82)
    }
  }
  for (const z of [-6,-2,2,6]) {
    s.box(0,surface,z,.22,.045,.82,midnight)
    for (let i=0;i<6;i++) s.box(0,surface+.027,z-.24+i*.09,.14,.009,.021,0x8792ac)
    s.pool(0,surface+.04,z,2.6,3.4,0xffc780,.19)
  }
}

function boardLighting(s: Scenery,y: number): void {
  for (const side of [-1,1]) {
    for (let i=0;i<9;i++) {
      s.box(side*(1.28+i*.34),y+3.11,0,.24,.13,26,0x573241)
    }
    for (const x of [1.09,4.09]) {
      s.box(side*x,y+3.025,0,.065,.046,26,ivory)
      s.box(side*x,y+2.99,0,.086,.03,26,brass)
    }
    for (let z=-11;z<=12;z+=2.8) {
      s.box(side*4.24,y+1.1,z,.21,4.2,.16,midnight)
      s.box(side*4.11,y+1.1,z,.04,4.2,.035,brass)
      s.box(side*4.04,y+1.46,z,.12,.92,.088,ivory)
      s.glow(side*3.95,y+1.46,z,1.8,3.2,0xffb361,.42)
      s.pool(side*3.65,y-.99,z,3,3.6,0xf79359,.35)
    }
    s.box(side*4.22,y-.56,0,.18,.86,26,0x301d36)
    s.box(side*4.12,y-.14,0,.08,.04,26,brass)
    for (let i=0;i<8;i++) {
      s.box(side*(2.94+i*.19),y+1.1,-12.63,.105,4.12,.22,0x895044)
    }
  }
  for (const z of [-9,-4,1,6]) {
    s.box(0,y+2.6,z,1.76,.1,.18,brass)
    s.box(0,y+2.54,z,1.72,.06,.16,ivory)
    for (const x of [-.67,.67]) s.box(x,y+2.89,z,.017,.55,.017,brass)
    s.glow(0,y+2.48,z+.13,3.6,1.4,0xffcc88,.47)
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
  s.box(0, roomY + .04, 0, 2.2, .14, 18, 0x3b2418)
  s.box(0, roomY - .08, 0, 2.1, .06, 17.4, 0x5a3420)
  floorGraphic(scene,walnut(),roomY+.113,2.2,18)
  boardTable(s,roomY)
  boardLighting(s,roomY)
  const windows = eveningSky()
  for (const side of [-1,1]) {
    s.panel(windows,side*4.47,roomY+.98,0,26,9,-side*Math.PI/2)
    s.box(side*4.34,roomY+2.69,0,.2,.74,26,midnight)
    s.box(side*4.28,roomY+2.32,0,.19,.03,26,brass)
  }
  s.box(0, roomY + 1.1, -13, 9, 4.4, .3, 0x241a33)
  s.box(0,roomY+1.08,-12.7,5.62,2.23,.19,brass)
  s.box(0,roomY+1.08,-12.59,5.55,2.16,.07,midnight)
  s.panel(marketBoard(),0,roomY+1.08,-12.54,5.38,2.02)
  s.box(0, roomY + 1.1, 13, 9, 4.4, .3, 0x241233)
  s.finish()
  scene.fog = new THREE.Fog(0x533650,12,52)
  scene.background = eveningColor

  return (elapsed, travel, cover, kick) => {
    frame(camera, 54)
    const open = smooth(travel)
    const progress = smooth(Math.min(1, elapsed / 24))
    const z = 11 - (1 - open) * 2 - progress * 17
    camera.position.set(
      Math.sin(elapsed * .4) * .5 + Math.sin(elapsed * 53) * kick * .05,
      roomY + .55 - cover + Math.sin(elapsed * 1.1) * .04,
      z + Math.cos(elapsed * 47) * kick * .04,
    )
    const yaw = .06 * Math.sin(elapsed * .35) - cover * .1
    const tilt = .04 + .05 * Math.sin(elapsed * .45) - cover * .1 + kick * .02 * Math.sin(elapsed * 40)
    camera.rotation.set(tilt, yaw, .015 * Math.cos(elapsed * .6), 'YXZ')
  }
}

function roofLights(s: Scenery,y: number): void {
  for (const side of [-1,1]) {
    for (let z=-15;z<=15;z+=3) {
      s.box(side*7.6,y+.12,z,.34,.24,.37,midnight)
      s.box(side*7.6,y+.265,z,.27,.06,.29,0x64fcef)
      s.glow(side*7.6,y+.32,z+.08,1.5,1.35,0x4fffea,.87)
      s.pool(side*7.6,y+.015,z,2.7,2.5,0x4fffea,.43)
    }
    for (const z of [-12,-7,-2,3,8]) {
      s.box(side*11.8,y+1.11,z,3.2,2.22,3.9,0x414760)
      s.box(side*11.8,y+2.26,z,3.36,.12,4,midnight)
      for (let i=0;i<6;i++) {
        s.box(side*10.18,y+.45+i*.24,z,.12,.094,3.41,midnight)
        s.box(side*11.8,y+.45+i*.24,z+1.96,2.63,.094,.13,midnight)
      }
      s.box(side*11.8,y+2.54,z,2.4,.48,1.8,0x2a334b)
    }
    for (const x of [8.45,8.61]) s.box(side*x,y+.014,0,.054,.022,32,brass)
    for (const x of [6.4,13.8]) {
      s.box(side*x,y+3,-12,.15,6,.15,midnight)
      s.box(side*x,y+6.1,-12,1.86,.58,.27,midnight)
      for (const offset of [-.55,0,.55]) s.box(side*x+offset,y+6.1,-11.84,.45,.39,.05,ivory)
      s.glow(side*x,y+6.1,-11.76,5,3.3,0xffdc95,.76)
      s.pool(side*x,y+.02,-10,5.7,8,0xffc87a,.36)
    }
  }
  for (let x=-20;x<=20;x+=2) {
    s.box(x,y+.57,-15.6,.075,1.14,.075,midnight)
    if (x%4===0) {
      s.box(x,y+1.28,-15.6,.21,.27,.21,0xff3654)
      s.glow(x,y+1.4,-15.42,1.8,1.8,0xff3953,.98)
    }
  }
  for (const h of [.42,1.1]) s.box(0,y+h,-15.6,40,.07,.075,0x1b2036)
  s.box(-9,y+2.15,-14.8,6.5,4.3,3.2,0x272840)
  s.box(-9,y+4.34,-14.8,6.8,.17,3.46,midnight)
  s.sign('BULL & BEAR    /    ROOF',-9,y+3.52,-13.16,5.7,.68,midnight,ivory)
  for (const side of [-1,1]) {
    s.box(-9+side*.79,y+1.41,-13.14,1.55,2.8,.11,0x4a4b67)
    s.box(-9+side*.21,y+1.46,-13.04,.07,.72,.12,brass)
  }
}

function helicopterTrim(heli: THREE.Group): void {
  const trim = new Furniture()
  for (const side of [-1,1]) {
    trim.box(0,-.18,side*.606,2.62,.18,.05,midnight)
    trim.box(0,-.29,side*.608,2.62,.045,.064,brass)
    for (const x of [-.87,-.16,.55]) {
      trim.box(x,.21,side*.62,.625,.46,.061,0x10192e)
      trim.box(x,.22,side*.66,.52,.35,.036,0x345477)
      trim.box(x,.33,side*.682,.49,.051,.012,0x77aaba)
    }
    trim.box(.86,-.04,side*.66,.18,.043,.034,brass)
    trim.box(-2.1,.255,side*.16,1.6,.08,.042,midnight)
    trim.box(-3.5,.79,side*.062,.31,.077,.024,ivory)
    trim.box(1.77,.15,side*.54,.49,.39,.18,0x1e3855)
  }
  trim.box(2.03,.17,0,.19,.38,1.02,midnight)
  trim.box(2.16,-.26,0,.13,.13,.34,ivory)
  trim.box(-.46,.55,0,1.03,.17,.72,0x25314c)
  trim.box(-3.49,.98,0,.12,.09,.13,0xff4043)
  trim.finish(heli)
}

// Beat 3 — the rooftop helipad; the chopper banks in out of the dusk,
// lands, and the scene then idles indefinitely for the boss encounter.
function buildHelipad(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const roofY = liftTop + 44
  const s = new Scenery(scene)
  s.box(0, roofY - .3, 0, 46, .6, 34, 0x3a4357)
  floorGraphic(scene,helipadMarkings(),roofY+.04,14,14)
  roofLights(s,roofY)
  const sunset = horizon(scene)
  sunset.position.set(-28,roofY+12,-212)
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
  helicopterTrim(heli)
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
    heli.position.set(hx, roofY + 9 * (1 - arrive) + 3 * (1 - descend) + .76, hz)
    sunset.material.color.setRGB(1-descend*.32,1-descend*.27,1)
    heli.rotation.set(-.12 * (1 - descend), -approachAngle, .08 * Math.sin(elapsed * 1.3) * (1 - descend * .8), 'YXZ')
    const speed = 7 + 30 * (1 - descend)
    rotor.rotation.y = elapsed * speed
    tailRotor.rotation.x = elapsed * speed * 2.2
    sock.rotation.y = elapsed * .6

    const settle = smooth(travel)
    const camX = -9 + 9 * settle - cover * 1.5
    const camZ = 19 - settle * 7.5
    camera.position.set(
      camX + Math.sin(elapsed * 53) * kick * .05,
      roofY + 2.4 - cover * .9 + Math.sin(elapsed * .4) * .06,
      camZ + Math.cos(elapsed * 47) * kick * .04,
    )
    const toPad = Math.atan2(camX - padX, camZ - padZ)
    camera.rotation.set(-.12 - cover * .1 + kick * .02 * Math.sin(elapsed * 40), toPad, .015 * Math.sin(elapsed * .5), 'YXZ')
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
