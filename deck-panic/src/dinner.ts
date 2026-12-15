import * as THREE from 'three'
import { Scenery } from './scenery'

const eyeHeight = 1.56
const coverDip = .58
const kickTilt = .02
const tiltBase = .03

interface WaiterRig { group: THREE.Group; laneX: number; z0: number; speed: number; offset: number }
interface CartRig { group: THREE.Group; laneX: number; z0: number; speed: number; offset: number; steam: THREE.Mesh }

function faceTarget(px: number, pz: number, tx: number, tz: number): number {
  return Math.atan2(px - tx, pz - tz)
}

function paint(width: number, height: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const sheet = document.createElement('canvas')
  sheet.width = width
  sheet.height = height
  draw(sheet.getContext('2d')!, width, height)
  const texture = new THREE.CanvasTexture(sheet)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function billboard(scene: THREE.Scene, texture: THREE.Texture, x: number, y: number, z: number, w: number, h: number, yaw: number, transparent: boolean): THREE.Mesh {
  const material = transparent
    ? new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false })
    : new THREE.MeshBasicMaterial({ map: texture, alphaTest: .4 })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material)
  mesh.position.set(x, y, z)
  mesh.rotation.y = yaw
  scene.add(mesh)
  return mesh
}

function skylineTexture(): THREE.CanvasTexture {
  return paint(256, 160, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#2c1f4a')
    sky.addColorStop(.6, '#7a3a63')
    sky.addColorStop(1, '#d87a4f')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1b1430'
    const towers: [number, number, number, number][] = [[10,70,26,90],[46,40,20,120],[78,88,30,72],[120,30,24,130],[156,60,34,100],[200,46,22,114],[228,78,24,82]]
    for (const [x,,tw,th] of towers) ctx.fillRect(x, h - th, tw, th)
    ctx.fillStyle = '#ffd98a'
    for (const [x,,tw,th] of towers) {
      for (let wy = h - th + 8; wy < h - 6; wy += 12) {
        for (let wx = x + 4; wx < x + tw - 4; wx += 9) {
          if ((wx + wy) % 23 < 14) ctx.fillRect(wx, wy, 4, 6)
        }
      }
    }
    ctx.fillStyle = '#d6cde6'
    ctx.beginPath()
    ctx.arc(w * .82, h * .22, 14, 0, Math.PI * 2)
    ctx.fill()
  })
}

function laptopTexture(): THREE.CanvasTexture {
  return paint(256, 160, (ctx, w, h) => {
    ctx.fillStyle = '#0d1f3d'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a63ff'
    ctx.fillRect(0, 0, w, 20)
    ctx.fillStyle = '#eaf2ff'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('B&B DEAL ROOM — LIVE', 8, 14)
    ctx.fillStyle = '#9fd8c9'
    ctx.font = '11px monospace'
    const lines = ["Re: Tonight's covenant redline", '> please advise before dessert', 'Attachments: valuation_v14.xlsx']
    lines.forEach((line, i) => ctx.fillText(line, 10, 46 + i * 22))
    ctx.fillStyle = '#ffce55'
    ctx.fillRect(10, 128, 120, 14)
    ctx.fillStyle = '#10142d'
    ctx.font = 'bold 11px sans-serif'
    ctx.fillText('REPLY ALL', 18, 139)
  })
}

function flameTexture(): THREE.CanvasTexture {
  return paint(64, 96, (ctx, w, h) => {
    const gradient = ctx.createRadialGradient(w * .5, h * .64, 4, w * .5, h * .6, w * .56)
    gradient.addColorStop(0, '#fff2c2')
    gradient.addColorStop(.35, '#ffb23d')
    gradient.addColorStop(.7, '#ff5a2b')
    gradient.addColorStop(1, 'rgba(255,40,10,0)')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.moveTo(w * .5, h * .04)
    ctx.quadraticCurveTo(w * .9, h * .5, w * .56, h * .68)
    ctx.quadraticCurveTo(w * .86, h * .82, w * .5, h * .98)
    ctx.quadraticCurveTo(w * .14, h * .82, w * .44, h * .68)
    ctx.quadraticCurveTo(w * .1, h * .5, w * .5, h * .04)
    ctx.fill()
  })
}

function steamTexture(): THREE.CanvasTexture {
  return paint(48, 64, (ctx, w, h) => {
    const gradient = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2)
    gradient.addColorStop(0, 'rgba(255,255,255,.85)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, w, h)
  })
}

// A draped round banquet table, rendered as stacked boxes to match the game's low-poly furniture.
function diningTable(dress: Scenery, x: number, z: number, cloth: number, accent: number): void {
  dress.box(x, .5, z, 1.7, .86, 1.7, cloth)
  dress.box(x, .95, z, 1.9, .05, 1.9, cloth)
  dress.box(x, 1.0, z, .2, .2, .2, accent)
  for (const [ox, oz] of [[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]] as [number, number][]) {
    dress.box(x + ox, .99, z + oz, .26, .02, .26, 0xfbfbf6)
    dress.box(x + ox * .72, 1.08, z + oz * .72, .05, .16, .05, 0xdce9f2)
  }
}

function waiter(jacket: number): THREE.Group {
  const group = new THREE.Group()
  const legs = new THREE.Mesh(new THREE.BoxGeometry(.3, .62, .22), new THREE.MeshBasicMaterial({ color: 0x1c1c22 }))
  legs.position.y = .31
  const body = new THREE.Mesh(new THREE.BoxGeometry(.38, .52, .24), new THREE.MeshBasicMaterial({ color: jacket }))
  body.position.y = .88
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(.16, .3, .02), new THREE.MeshBasicMaterial({ color: 0xffffff }))
  shirt.position.set(0, .9, .13)
  const head = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8b48c }))
  head.position.y = 1.25
  const tray = new THREE.Mesh(new THREE.BoxGeometry(.46, .03, .34), new THREE.MeshBasicMaterial({ color: 0xd9dde3 }))
  tray.position.set(.3, 1.02, .05)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe9e9ef }))
  dome.position.set(.3, 1.06, .05)
  group.add(legs, body, shirt, head, tray, dome)
  group.userData.tray = tray
  return group
}

function cart(): THREE.Group {
  const group = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(.5, .62, .92), new THREE.MeshBasicMaterial({ color: 0xaeb8c2 }))
  body.position.y = .5
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(.46, .03, .88), new THREE.MeshBasicMaterial({ color: 0x7c8893 }))
  shelf.position.y = .34
  const dome1 = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xe8ecef }))
  dome1.scale.y = .7
  dome1.position.set(0, .95, -.22)
  const dome2 = dome1.clone()
  dome2.position.z = .22
  const wheels: THREE.Mesh[] = []
  for (const [wx, wz] of [[-.2,-.32],[.2,-.32],[-.2,.32],[.2,.32]] as [number, number][]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .06, 10), new THREE.MeshBasicMaterial({ color: 0x24262c }))
    wheel.rotation.z = Math.PI / 2
    wheel.position.set(wx, .1, wz)
    wheels.push(wheel)
    group.add(wheel)
  }
  group.add(body, shelf, dome1, dome2)
  group.userData.wheels = wheels
  return group
}

// Round multi-tier turntable with a ring of courses that spins on the spot.
function banquetTurntable(): THREE.Group {
  const group = new THREE.Group()
  const tierColors = [0xd8a93f, 0xf3ede0, 0xd8a93f]
  const tiers = [{ radius: 1.5, height: .14, y: .08 }, { radius: 1.05, height: .12, y: .42 }, { radius: .62, height: .1, y: .72 }]
  tiers.forEach((tier, i) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(tier.radius, tier.radius, tier.height, 10), new THREE.MeshBasicMaterial({ color: tierColors[i] }))
    mesh.position.y = tier.y
    group.add(mesh)
  })
  const dishColors = [0x7fae5d, 0xd9703a, 0xdb5e6a, 0x8a4a33, 0xe8c45d, 0xf1e3d0]
  const ring = 1.25
  dishColors.forEach((color, i) => {
    const angle = (i / dishColors.length) * Math.PI * 2
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(.22, .25, .12, 8), new THREE.MeshBasicMaterial({ color }))
    dish.position.set(Math.sin(angle) * ring, .21, Math.cos(angle) * ring)
    group.add(dish)
  })
  const spire = new THREE.Mesh(new THREE.ConeGeometry(.34, .8, 8), new THREE.MeshBasicMaterial({ color: 0xcfe9ef }))
  spire.position.y = 1.18
  group.add(spire)
  return group
}

function dressDining(scene: THREE.Scene): WaiterRig[] {
  const dress = new Scenery(scene)
  const carpet = 0x4c1a2a
  const wall = 0x241c38
  const trim = 0xcf9a3e
  const cloth = 0xfbf3e4

  dress.box(0, -.02, -3, 11, .04, 24, carpet)
  dress.box(0, -.06, -3, 11.4, .02, 24.4, 0x120c1c)
  dress.box(0, 2.6, -3, 11.4, .08, 24.4, 0x120c1c)
  for (const side of [-1, 1]) {
    dress.box(side * 5.5, 1.3, -3, .2, 2.6, 24, wall)
    dress.box(side * 5.46, 1.3, -3, .06, 2.6, 24, trim)
    for (let z = 2; z > -14; z -= 4) dress.box(side * 5.3, 1.5, z, .04, 1.1, 1.6, trim)
  }
  dress.sign('THE REGENT ROOM', 0, 2.1, -13.3, 4.4, .9, 0x120c1c, trim)
  dress.sign('WINE LIST — 1998 CLARET', -4.6, 1.5, 4.6, 2, .5, 0x1c1430, 0xf3ead0)
  dress.box(0, .5, 4.3, 1.1, .86, .64, 0x201830)
  dress.box(0, .93, 4.3, 1.3, .04, .82, 0x2b2140)

  const tableSpots: [number, number][] = [[-2.6,1],[2.6,-.4],[-2.6,-3],[2.6,-5],[-2.6,-7.4],[2.6,-9.6],[-2.6,-11.6]]
  const accentColors = [0xd8a93f, 0xc1546b, 0x4f8f6a]
  tableSpots.forEach(([x, z], i) => diningTable(dress, x, z, cloth, accentColors[i % accentColors.length]))
  dress.finish()

  const skyline = skylineTexture()
  billboard(scene, skyline, -5.4, 1.55, 2, 1.5, 1.1, Math.PI / 2, false)
  billboard(scene, skyline, 5.4, 1.55, -2, 1.5, 1.1, -Math.PI / 2, false)
  billboard(scene, laptopTexture(), 0, 1.0, 4.02, .62, .4, 0, false)

  const jackets = [0x101418, 0x1b2a44]
  return [
    { group: waiter(jackets[0]), laneX: -1.3, z0: -1, speed: .5, offset: 0 },
    { group: waiter(jackets[1]), laneX: 1.3, z0: -5, speed: .4, offset: 2 },
    { group: waiter(jackets[0]), laneX: -1.1, z0: -9, speed: .6, offset: 4 },
  ].map(rig => { scene.add(rig.group); return rig })
}

function dressCourses(scene: THREE.Scene): THREE.Group {
  const dress = new Scenery(scene)
  const floor = 0x381726
  const wall = 0x281030
  const drape = 0x6e1f36
  const gold = 0xd8a93f
  const cloth = 0xf3ece0

  dress.box(0, -.02, -5, 17, .04, 17, floor)
  dress.box(0, -.06, -5, 17.6, .02, 17.6, 0x160a14)
  dress.box(0, 3.3, -5, 17.6, .08, 17.6, 0x100616)
  dress.box(0, 1.5, -13.3, 17.6, 3, .3, wall)
  dress.box(0, 1.5, 3.3, 17.6, 3, .3, wall)
  dress.box(-8.3, 1.5, -5, .3, 3, 17.6, wall)
  dress.box(8.3, 1.5, -5, .3, 3, 17.6, wall)
  for (let i = -3; i <= 3; i++) {
    dress.box(i * 2.3, 1.5, -13.1, .5, 2.9, .18, drape)
    dress.box(i * 2.3, 3.0, -13.1, .62, .14, .2, gold)
  }
  for (const x of [-8.1, 8.1]) {
    for (let z = -11; z < 2; z += 3.4) dress.box(x, 1.5, z, .18, 2.9, .64, drape)
  }
  dress.sign('SEVEN COURSES — THE AUTUMN TASTING', 0, 2.1, 3.14, 5.2, .8, 0x160a14, gold)

  const ringSpots: [number, number][] = [[-5.1,-9.4],[5.1,-9.4],[-6.1,-5],[6.1,-5],[-5.1,-.8],[5.1,-.8]]
  ringSpots.forEach(([x, z], i) => diningTable(dress, x, z, cloth, i % 2 ? gold : 0xc1546b))

  for (const [x, z] of [[-5.6,-9.4],[5.6,-9.4],[0,-1.1]] as [number, number][]) {
    dress.box(x, 2.95, z, .1, .5, .1, gold)
    dress.box(x, 2.6, z, .9, .08, .9, gold)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      dress.box(x + Math.sin(angle) * .42, 2.4, z + Math.cos(angle) * .42, .05, .3, .05, 0xfff3cf)
    }
  }
  dress.finish()

  const turntable = banquetTurntable()
  turntable.position.set(0, 0, -5)
  scene.add(turntable)
  return turntable
}

function dressKitchen(scene: THREE.Scene): { carts: CartRig[]; flames: THREE.Mesh[]; fog: THREE.Fog } {
  const dress = new Scenery(scene)
  const floor = 0x20262b
  const steel = 0x9aa7b0
  const steelDark = 0x4a545c
  const wall = 0x16211f

  dress.box(0, -.02, -4, 6.6, .04, 20, floor)
  for (let z = 6; z > -14; z -= 1.4) dress.box(0, .001, z, 6.6, .004, .05, 0x171b1e)
  dress.box(0, 2.9, -4, 6.8, .08, 20, 0x0e1413)
  for (const side of [-1, 1]) {
    dress.box(side * 3.3, 1.3, -4, .2, 2.6, 20, wall)
    dress.box(side * 2.7, .55, -4, .9, 1.0, 19, steel)
    dress.box(side * 2.7, 1.05, -4, .94, .06, 19, steelDark)
    dress.box(side * 3.1, 2.2, -4, .16, .7, 19, 0x272b2e)
    for (let z = 5; z > -13; z -= 2.6) {
      dress.box(side * 2.7, 1.5, z, .74, .5, .6, steelDark)
      dress.box(side * 2.85, 2.05, z, .5, .06, .5, 0x2b2f33)
    }
  }
  dress.sign('EXPEDITE — FIRE TABLE 12', 0, 2.2, -12.6, 3.4, .7, 0x10100f, 0xffce55)
  dress.sign('HEAD CHEF', 0, 2.2, 5.6, 1.6, .5, 0x10100f, 0xd9dde3)
  dress.finish()

  const flamePositions: [number, number][] = [[-2.7,5],[2.7,5],[-2.7,2.4],[2.7,2.4],[-2.7,-.2],[2.7,-.2],[-2.7,-2.8],[2.7,-2.8],[-2.7,-5.4],[2.7,-5.4]]
  const flameMap = flameTexture()
  const flames = flamePositions.map(([x, z]) => billboard(scene, flameMap, x, 1.86, z, .34, .5, 0, true))

  const steamMap = steamTexture()
  const cartDefs = [
    { z0: 2, laneX: -.9, speed: .55, offset: 0 },
    { z0: -4, laneX: .9, speed: .4, offset: 2.4 },
    { z0: -9, laneX: -.9, speed: .48, offset: 4.5 },
  ]
  const carts: CartRig[] = cartDefs.map(def => {
    const group = cart()
    scene.add(group)
    const steam = billboard(scene, steamMap, def.laneX, 1.3, def.z0, .5, .7, 0, true)
    return { group, laneX: def.laneX, z0: def.z0, speed: def.speed, offset: def.offset, steam }
  })

  return { carts, flames, fog: scene.fog as THREE.Fog }
}

function diningBeat(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  camera.near = .1
  camera.far = 40
  camera.fov = 52
  camera.updateProjectionMatrix()
  scene.background = new THREE.Color(0x241735)
  scene.fog = new THREE.Fog(0x4a2440, 6, 26)

  const waiters = dressDining(scene)
  const entry = { x: 0, y: eyeHeight + 1.3, z: 11.6 }
  const seat = { x: 0, y: eyeHeight, z: 5.15 }
  const lookEntry = { x: 0, z: 1 }
  const lookSteady = { x: 0, z: -11 }

  return (elapsed, travel, cover, kick) => {
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const drift = Math.sin(elapsed * .3) * 2.1
    const px = THREE.MathUtils.lerp(entry.x, seat.x, smooth)
    const py = THREE.MathUtils.lerp(entry.y, seat.y, smooth) + Math.sin(elapsed * 1.1) * .018 - cover * coverDip
    const pz = THREE.MathUtils.lerp(entry.z, seat.z, smooth)
    const lx = THREE.MathUtils.lerp(lookEntry.x, lookSteady.x + drift, smooth)
    const lz = THREE.MathUtils.lerp(lookEntry.z, lookSteady.z, smooth)
    camera.position.set(px, py, pz)
    camera.rotation.set(tiltBase + kick * kickTilt - cover * .12, faceTarget(px, pz, lx, lz), Math.sin(elapsed * .5) * .012, 'YXZ')
    camera.updateMatrixWorld()

    waiters.forEach(w => {
      const phase = elapsed * w.speed + w.offset
      const z = w.z0 + Math.sin(phase) * 2.5
      const velocity = Math.cos(phase)
      w.group.position.set(w.laneX, Math.abs(Math.sin(elapsed * 6 + w.offset)) * .03, z)
      w.group.rotation.y = velocity >= 0 ? Math.PI : 0
      ;(w.group.userData.tray as THREE.Mesh).position.y = 1.02 + Math.sin(elapsed * 6 + w.offset) * .012
    })
  }
}

function coursesBeat(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  camera.near = .1
  camera.far = 40
  camera.fov = 50
  camera.updateProjectionMatrix()
  scene.background = new THREE.Color(0x2c0f1e)
  scene.fog = new THREE.Fog(0x5c2436, 7, 28)

  const turntable = dressCourses(scene)
  const center = { x: 0, z: -5 }
  const seatRadius = 3.2
  const seatAngle = .5
  const entryRadius = 6.4
  const entryAngle = -1.3

  return (elapsed, travel, cover, kick) => {
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    turntable.rotation.y = elapsed * .32
    const arc = Math.sin(elapsed * .17) * .3
    const angle = THREE.MathUtils.lerp(entryAngle, seatAngle + arc, smooth)
    const radius = THREE.MathUtils.lerp(entryRadius, seatRadius, smooth)
    const px = center.x + Math.sin(angle) * radius
    const pz = center.z + Math.cos(angle) * radius
    const py = THREE.MathUtils.lerp(eyeHeight + 1.9, eyeHeight, smooth) + Math.sin(elapsed * 1.15) * .016 - cover * coverDip
    camera.position.set(px, py, pz)
    camera.rotation.set(tiltBase + kick * kickTilt - cover * .12, faceTarget(px, pz, center.x, center.z), Math.sin(elapsed * .42) * .01, 'YXZ')
    camera.updateMatrixWorld()
  }
}

function kitchenBeat(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  camera.near = .1
  camera.far = 40
  camera.fov = 58
  camera.updateProjectionMatrix()
  scene.background = new THREE.Color(0x121d1c)
  scene.fog = new THREE.Fog(0x6b3a26, 5, 19)

  const { carts, flames, fog } = dressKitchen(scene)
  const entry = { x: 0, y: eyeHeight + 1.4, z: 9.4 }
  const seat = { x: 0, y: eyeHeight, z: 3.2 }

  return (elapsed, travel, cover, kick) => {
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const jitter = Math.sin(elapsed * 5.6) * .02 + Math.sin(elapsed * 2.1) * .03
    const px = THREE.MathUtils.lerp(entry.x, seat.x, smooth) + jitter
    const py = THREE.MathUtils.lerp(entry.y, seat.y, smooth) + Math.sin(elapsed * 2.4) * .022 - cover * coverDip
    const pz = THREE.MathUtils.lerp(entry.z, seat.z, smooth)
    const driftX = Math.sin(elapsed * .7) * .6
    camera.position.set(px, py, pz)
    camera.rotation.set(tiltBase + .01 + kick * kickTilt * 1.3 - cover * .14, faceTarget(px, pz, driftX, -11), jitter * .3, 'YXZ')
    camera.updateMatrixWorld()

    const flicker = Math.sin(elapsed * 9) * .08 + Math.sin(elapsed * 23) * .05
    flames.forEach((flame, i) => flame.scale.set(1, 1 + flicker + Math.sin(elapsed * 13 + i) * .06, 1))
    fog.color.setRGB(.42 + flicker * .1, .23 + flicker * .05, .15)

    carts.forEach(c => {
      const phase = elapsed * c.speed + c.offset
      const z = c.z0 + Math.sin(phase) * 3.2
      const velocity = Math.cos(phase)
      c.group.position.set(c.laneX, 0, z)
      c.group.rotation.y = velocity >= 0 ? 0 : Math.PI
      for (const wheel of c.group.userData.wheels as THREE.Mesh[]) wheel.rotation.x += Math.abs(velocity) * .3
      const t = (elapsed * .4 + c.offset) % 1
      c.steam.position.set(c.laneX, 1.3 + t * .4, z)
      ;(c.steam.material as THREE.MeshBasicMaterial).opacity = Math.sin(t * Math.PI) * .5
    })
  }
}

export function dinner(scene: THREE.Scene, camera: THREE.PerspectiveCamera, beat: string): (elapsed: number, travel: number, cover: number, kick: number) => void {
  if (beat === 'courses') return coursesBeat(scene, camera)
  if (beat === 'kitchen') return kitchenBeat(scene, camera)
  return diningBeat(scene, camera)
}
