import * as THREE from 'three'
import { Scenery } from './scenery'
import { extra } from './figures'

type Update = (elapsed: number, travel: number, cover: number, kick: number) => void

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const calm = (): boolean => reducedMotion.matches
const hazardTimes = [9, 21, 33]

const navy = 0x15233f
const ink = 0x1a2133
const gold = 0xffce54
const teal = 0x1cb79f
const warm = 0xe9c9a0
const ivory = 0xfffbea
const steel = 0x8d97ab
const crimson = 0xd1495b
const azure = 0x2e86ab


function osc(t: number, rate: number, amount: number): number {
  return calm() ? 0 : Math.sin(t * rate) * amount
}

function concourse(art: Scenery, length: number): void {
  const apron = apronTexture()
  const bays = Math.ceil(length/6)
  apron.wrapS = THREE.RepeatWrapping
  apron.repeat.x = bays
  apron.anisotropy = 4
  for (const side of [-1,1]) {
    art.panel(apron,side*4.75,2.21,-bays*3,bays*6,2.44,-side*Math.PI/2)
    art.box(side*4.49,1.16,-bays*3,.06,.034,bays*6,ivory)
  }
  for (let z = 0; z > -length; z -= 6) {
    art.box(0,3.38,z,9.6,.15,.2,navy)
    art.box(0,.012,z,9.6,.012,.038,steel)
    for (const side of [-1,1]) {
      art.box(side*1.7,3.39,z-3,.35,.12,4.7,0xffffff)
      art.box(side*4.6,1.75,z,.24,3.5,.25,navy)
      art.box(side*4.6,.6,z-3,.22,1.2,6,azure)
      art.box(side*4.6,1.25,z-3,.25,.12,6,navy)
      art.box(side*4.59,2.8,z-3,.23,.12,6,steel)
      art.box(side*3.8,.31,z-3,.74,.2,2.4,navy)
      art.box(side*4.12,.59,z-3,.18,.74,2.4,teal)
      for (const offset of [2,4]) art.box(side*3.8,.16,z-offset,.55,.32,.1,steel)
      art.glow(side*4.3,2.5,z-3,1.4,1.8,0xffe3a8,.4)
    }
  }
  for (const x of [-3.2,-1.6,1.6,3.2]) art.box(x,.013,-length/2,.034,.012,length,steel)
}

function hazards(duration: number): number[] {
  return hazardTimes.filter(t => t < duration)
}

// Final camera placement shared by every beat: cover ducks and dims the shot, kick adds a recoil nod.
function drive(camera: THREE.PerspectiveCamera, x: number, y: number, z: number, pitch: number, yaw: number, roll: number, cover: number, kick: number): void {
  camera.position.set(x, y - cover * .62, z)
  camera.rotation.set(pitch - cover * .09 + kick * .018, yaw, roll, 'YXZ')
}

function canvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function treadTexture(stripe: number, base: number): THREE.Texture {
  const texture = canvasTexture(16, 64, ctx => {
    ctx.fillStyle = '#' + base.toString(16).padStart(6, '0')
    ctx.fillRect(0, 0, 16, 64)
    ctx.fillStyle = '#' + stripe.toString(16).padStart(6, '0')
    ctx.fillRect(0, 0, 16, 9)
  })
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 14)
  return texture
}

// Shared apron backdrop seen through the concourse windows: sky, tarmac and parked jets.
function apronTexture(): THREE.CanvasTexture {
  return canvasTexture(512, 288, ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 200)
    sky.addColorStop(0, '#bcdff5')
    sky.addColorStop(1, '#eef8fb')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 512, 200)
    ctx.fillStyle = '#ffffff'
    for (const spot of [[70, 60, 34], [150, 80, 26], [340, 50, 30], [430, 90, 24]]) {
      ctx.beginPath()
      ctx.ellipse(spot[0], spot[1], spot[2], spot[2] * .45, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#5c6c78'
    ctx.fillRect(0, 150, 512, 10)
    ctx.fillRect(0, 170, 90, 18)
    ctx.fillRect(140, 162, 60, 26)
    ctx.fillRect(230, 174, 40, 14)
    ctx.fillStyle = '#7d8c97'
    ctx.fillRect(0, 196, 512, 92)
    ctx.strokeStyle = '#f4d35e'
    ctx.setLineDash([22, 18])
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(0, 250)
    ctx.lineTo(512, 250)
    ctx.stroke()
    ctx.setLineDash([])
    function jet(x: number, y: number, scale: number, livery: string): void {
      ctx.fillStyle = '#e7ebee'
      ctx.beginPath()
      ctx.ellipse(x, y, 70 * scale, 16 * scale, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = livery
      ctx.fillRect(x - 70 * scale, y - 4 * scale, 140 * scale, 6 * scale)
      ctx.beginPath()
      ctx.moveTo(x + 55 * scale, y - 14 * scale)
      ctx.lineTo(x + 72 * scale, y - 46 * scale)
      ctx.lineTo(x + 66 * scale, y - 12 * scale)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(x - 10 * scale, y - 14 * scale)
      ctx.lineTo(x - 36 * scale, y - 30 * scale)
      ctx.lineTo(x - 4 * scale, y - 12 * scale)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#9aa7af'
      ctx.fillRect(x - 56 * scale, y + 10 * scale, 10 * scale, 14 * scale)
      ctx.fillRect(x + 20 * scale, y + 10 * scale, 10 * scale, 14 * scale)
    }
    jet(130, 236, 1, '#2e86ab')
    jet(380, 250, .76, '#d1495b')
    ctx.fillStyle = '#c7cdd1'
    ctx.fillRect(170, 236, 26, 40)
  })
}

// Taller apron backdrop for the escalator atrium's floor-to-ceiling glazing.
function apronTextureTall(): THREE.CanvasTexture {
  return canvasTexture(420, 640, ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 640)
    sky.addColorStop(0, '#8fc8ea')
    sky.addColorStop(.55, '#cfe9f2')
    sky.addColorStop(1, '#eef8fb')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 420, 640)
    ctx.fillStyle = '#ffffff'
    for (const spot of [[70, 150, 40], [160, 210, 30], [260, 170, 36]]) {
      ctx.beginPath()
      ctx.ellipse(spot[0], spot[1], spot[2], spot[2] * .4, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.save()
    ctx.translate(230, 430)
    ctx.rotate(-.28)
    ctx.fillStyle = '#e7ebee'
    ctx.beginPath()
    ctx.ellipse(0, 0, 94, 20, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffce54'
    ctx.fillRect(-94, -5, 188, 8)
    ctx.beginPath()
    ctx.moveTo(70, -18)
    ctx.lineTo(96, -60)
    ctx.lineTo(86, -16)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
    ctx.fillStyle = '#6b7882'
    ctx.fillRect(0, 560, 420, 12)
    ctx.fillRect(0, 578, 420, 62)
    ctx.fillStyle = '#4b5660'
    ctx.fillRect(0, 578, 60, 62)
    ctx.fillRect(140, 578, 90, 40)
    ctx.fillRect(300, 578, 70, 50)
  })
}

// Recessed ceiling light coves shared by the three concourse-style beats.
function ceilingLights(art: Scenery, length: number, bottom: number, trim: number): void {
  for (let z = -5; z > -length; z -= 10) {
    art.box(0, bottom - .015, z, 2.6, .05, 2.6, trim)
    art.box(0, bottom - .045, z, 2.15, .04, 2.15, 0xfffbea)
    art.glow(0,bottom-.1,z,4,1.25,0xfff2cf,.38)
    art.pool(0,.024,z,7.2,6.1,0xfff7e1,.46)
  }
}

// Suspended departures board — a focal wayfinding fixture for the check-in hall.
function departureBoard(): THREE.Texture {
  return canvasTexture(640, 420, ctx => {
    ctx.fillStyle = '#0d1730'
    ctx.fillRect(0, 0, 640, 420)
    ctx.fillStyle = '#ffce54'
    ctx.font = 'bold 34px monospace'
    ctx.fillText('DEPARTURES', 24, 46)
    ctx.strokeStyle = '#2a3a5c'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(24, 62)
    ctx.lineTo(616, 62)
    ctx.stroke()
    const rows = [
      ['A14', 'ZURICH', 'B12', '08:40'],
      ['C22', 'SINGAPORE', 'A4', '09:05'],
      ['B61', 'NEW YORK JFK', 'C7', '09:30'],
      ['D38', 'LONDON', 'B2', '09:55'],
      ['F87', 'TOKYO HND', 'F9', '10:20'],
    ]
    ctx.font = 'bold 26px monospace'
    rows.forEach((row, i) => {
      const y = 108 + i * 58
      ctx.fillStyle = '#ffffff'
      ctx.fillText(row[0], 24, y)
      ctx.fillText(row[1], 140, y)
      ctx.fillStyle = '#6bd9c6'
      ctx.fillText(row[2], 460, y)
      ctx.fillStyle = i === 4 ? '#58f2a0' : '#ffce54'
      ctx.fillText(row[3], 540, y)
    })
  })
}

// Seatback entertainment screen for the cabin's focal fold-down tray seat.
function flightMapTexture(): THREE.Texture {
  return canvasTexture(420, 300, ctx => {
    ctx.fillStyle = '#0b1322'
    ctx.fillRect(0, 0, 420, 300)
    ctx.strokeStyle = '#1c2b46'
    ctx.lineWidth = 1
    for (let x = 0; x <= 420; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 300); ctx.stroke() }
    for (let y = 0; y <= 300; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(420, y); ctx.stroke() }
    ctx.fillStyle = '#2b4a6b'
    for (const box of [[40, 220, 60, 30], [140, 180, 90, 50], [260, 210, 70, 40], [330, 150, 50, 60]]) ctx.fillRect(box[0], box[1], box[2], box[3])
    ctx.strokeStyle = '#ffce54'
    ctx.lineWidth = 3
    ctx.setLineDash([10, 8])
    ctx.beginPath()
    ctx.moveTo(30, 260)
    ctx.quadraticCurveTo(200, 40, 390, 90)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#ffce54'
    ctx.beginPath()
    ctx.arc(230, 120, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#e9edf2'
    ctx.font = 'bold 26px sans-serif'
    ctx.fillText('ALT 38,000 FT', 24, 40)
    ctx.font = '20px sans-serif'
    ctx.fillText('SPEED 547 MPH  \u00B7  2H 14M REMAINING', 24, 68)
  })
}

// Overhead placard that forces a duck — placed to land under the parent's "LOW SIGN" hazard beats.
function lowSign(art: Scenery, x: number, y: number, z: number): void {
  art.box(x, y + .3, z, 3.2, .09, .22, navy)
  art.sign('LOW SIGN — DUCK', x, y, z - .02, 3, .46, crimson, 0xffffff)
}

function checkin(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const duration = 32
  const speed = 4.6
  const eye = 1.6
  scene.background = new THREE.Color(0xfbe6c2)
  scene.fog = new THREE.Fog(0xfbe6c2, 9, 42)
  camera.near = .05
  camera.far = 90
  camera.fov = 58
  camera.updateProjectionMatrix()

  const length = speed * duration + 14
  const art = new Scenery(scene)
  concourse(art,length)
  art.box(0, -.04, -length / 2, 9.4, .08, length, warm)
  for (let z = -6; z > -length; z -= 6) art.box(0, .001, z, 1, .02, 3, teal)
  art.box(0, 3.55, -length / 2, 9.6, .12, length, 0xf7f1e2)
  ceilingLights(art, length, 3.49, gold)
  for (let z = -7; z > -length + 7; z -= 7.2) {
    for (const side of [-1, 1]) {
      art.box(side * 4.05, 1.75, z, .58, 3.5, .58, steel)
      art.box(side * 4.05, 3.28, z, .68, .1, .68, gold)
      art.glow(side * 4.05, 1.9, z, .9, 2.6, 0xfff2cf, .3)
    }
  }
  for (let z = -12; z > -length + 12; z -= 24) {
    for (const side of [-1, 1]) {
      art.box(side*1.86, .49, z, 2.85, .98, .9, 0x236a78)
      art.box(side*1.86, 1, z, 2.9, .08, .96, 0xf6f4ec)
      art.box(side*1.86,.87,z+.456,2.84,.055,.016,teal)
      art.box(side*1.86,.11,z+.456,2.84,.11,.02,navy)
      art.sign(side<0 ? 'PRIORITY' : 'BAG DROP',side*1.86,.56,z+.465,1.42,.32,navy,ivory)
      art.pool(side*1.86,.026,z+.6,4.5,1.85,navy,.53)
      art.box(side*2.36, 1.22, z - .25, .46, .36, .08, navy)
      art.box(side * 2.85, .26, z + 1.5, .6, .38, .44, crimson)
      art.box(side * 3.5, .4, z + 2, .48, .64, .48, azure)
      art.box(side * 2.6, .2, z + 2.45, .46, .28, .4, gold)
      for (const zz of [z + .9, z + 2.1]) {
        art.box(side * 2.5, .5, zz, .08, 1.0, .08, steel)
        art.box(side * 2.5, 1.0, zz, .12, .12, .12, gold)
      }
      art.box(side * 2.5, .78, z + 1.5, .08, .04, 1.2, crimson)
      art.glow(side*1.86, 1.35, z, 2.2, 1.0, 0xfff2cf, .3)
    }
  }
  const labels = ['CHECK-IN', 'BAGGAGE CLAIM', 'SECURITY \u2192', 'GATES A1\u2013A12']
  labels.forEach((text, i) => art.sign(text, 0, 3.0, -16 - i * (length / labels.length), 4.4, .76, navy, gold))
  const board = departureBoard()
  for (let z=-14;z>-length;z-=24) {
    art.panel(board,0,2.59,z,2.42,1.34)
    art.box(0,2.59,z-.06,2.5,1.42,.1,ink)
    for (const x of [-1.1,1.1]) art.box(x,3.4,z,.04,.26,.04,steel)
    art.glow(0,2.3,z-.15,3.8,2.1,0xfff2cf,.22)
  }
  for (const t of hazards(duration)) lowSign(art, 0, eye + .45, -speed * t)
  art.finish()

  return (elapsed, travel, cover, kick) => {
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const z = (1 - smooth) * 5.6 - speed * elapsed
    const stride = osc(elapsed, 9.3, .045)
    const sway = osc(elapsed, 2.1, .18)
    drive(camera, sway, eye + stride, z, -.03 + stride * .1, Math.sin(elapsed * .5) * .04, sway * .05, cover, kick)
  }
}

function walkway(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const duration = 34
  const speed = 4.0
  const eye = 1.58
  scene.background = new THREE.Color(0xdfeef2)
  scene.fog = new THREE.Fog(0xdfeef2, 8, 40)
  camera.near = .05
  camera.far = 85
  camera.fov = 55
  camera.updateProjectionMatrix()

  const length = speed * duration + 14
  const art = new Scenery(scene)
  concourse(art,length)
  art.box(0, -.04, -length / 2, 9.5, .08, length, 0xcfd8df)
  art.box(0, 3.5, -length / 2, 9.4, .1, length, 0xeef3f5)
  ceilingLights(art, length, 3.45, teal)
  for (let z=-8;z>-length;z-=22) {
    art.sign('↑    EXPRESS    /    F GATES',0,2.92,z,3.7,.53,navy,ivory)
    art.box(0,2.62,z,3.7,.06,.1,teal)
    for (const x of [-1.38,1.38]) art.box(x,3.31,z,.034,.29,.034,ink)
  }
  for (const side of [-1, 1]) {
    art.box(side * 2.55, .1, -length / 2, .9, .2, length, ink)
    art.box(side * 1.85, .42, -length / 2, .08, .5, length, steel)
  }
  for (let z = -9; z > -length + 9; z -= 16) {
    for (const side of [-1, 1]) {
      art.box(side * 3.9, 1.9, z, .5, 3.8, .5, steel)
      art.box(side * 3.9, .22, z, .62, .44, .62, ink)
      art.box(side * 3.9, .5, z, .5, .14, .5, teal)
      art.glow(side * 3.9, 3.0, z, 1.0, 1.6, 0xbfe9ff, .3)
    }
  }
  const ads = ['FIRST CLASS $47,000', 'FREE WIFI* (LOUNGE ONLY)', 'EXPENSE IT', 'PRIORITY EVERYTHING']
  ads.forEach((text, i) => art.sign(text, i % 2 ? 3.95 : -3.95, 2.1, -14 - i * (length / ads.length), 3.0, .8, i % 2 ? teal : crimson, 0xffffff))
  for (const t of hazards(duration)) lowSign(art, 0, eye + .47, -speed * t)
  art.finish()

  const beltLen = length
  const beltGeom = new THREE.PlaneGeometry(1.6, beltLen)
  const leftTex = treadTexture(ink, gold)
  const rightTex = treadTexture(ink, teal)
  const leftBelt = new THREE.Mesh(beltGeom, new THREE.MeshBasicMaterial({ map: leftTex }))
  leftBelt.rotation.x = -Math.PI / 2
  leftBelt.position.set(-1.85, .05, -beltLen / 2)
  const rightBelt = new THREE.Mesh(beltGeom, new THREE.MeshBasicMaterial({ map: rightTex }))
  rightBelt.rotation.x = -Math.PI / 2
  rightBelt.position.set(1.85, .05, -beltLen / 2)
  scene.add(leftBelt, rightBelt)

  return (elapsed, travel, cover, kick) => {
    leftTex.offset.y = calm() ? 0 : (elapsed * .6) % 1
    rightTex.offset.y = calm() ? 0 : -(elapsed * .6) % 1
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const z = (1 - smooth) * 5.2 - speed * elapsed
    const sway = osc(elapsed, 1.6, .35)
    drive(camera, sway, eye + osc(elapsed, 8.4, .03), z, -.02, sway * .03, sway * .05, cover, kick)
  }
}

function escalator(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const duration = 32
  const climb = .2
  const fwd = .85
  const slope = climb / fwd
  const incline = Math.atan2(climb, fwd)
  const eye = 1.6
  scene.background = new THREE.Color(0xeaf3fb)
  scene.fog = new THREE.Fog(0xeaf3fb, 7, 34)
  camera.near = .05
  camera.far = 70
  camera.fov = 52
  camera.updateProjectionMatrix()

  const span = fwd * duration + 12
  const rise = slope * span
  const stepDepth = .42
  const steps = Math.ceil(span / stepDepth)
  const art = new Scenery(scene)
  for (let n = 0; n < steps; n++) {
    const z = -n * stepDepth - 1
    const upH = Math.max(.14, slope * n * stepDepth)
    art.box(1.15, upH / 2, z, 1.3, upH, stepDepth * .92, steel)
    art.box(1.15, upH + .02, z, 1.3, .05, stepDepth * .92, gold)
    const downH = upH
    art.box(-1.15, downH / 2, z, 1.3, downH, stepDepth * .92, 0x6d7891)
    art.box(-1.15, downH + .02, z, 1.3, .05, stepDepth * .92, gold)
  }
  const apron = apronTextureTall()
  const bays = Math.ceil(span/4)
  apron.wrapS = THREE.RepeatWrapping
  apron.repeat.x = bays/2
  for (const side of [-1,1]) art.panel(apron,side*4.5,5,2-bays*2,bays*4,10,-side*Math.PI/2)
  for (let z=0;z>-span;z-=4) {
    const y = -z*slope
    for (const side of [-1,1]) {
      art.box(side*4.5,10.1,z,3.6,.2,4,navy)
      art.box(side*3,7,z,.3,14,.25,navy)
      art.box(side*4.5,y+3,z,3,.14,3.85,0xe7e8dd)
      art.glow(side*3,y+4,z,.9,3.6,0xbfe9ff,.28)
      art.glow(side*4.3,y+3.1,z,2.2,1.0,0xbfe9ff,.22)
    }
    art.box(0,y+5,z,9,.22,.36,steel)
    art.box(0,y+4.85,z,4,.09,.28,0xffffff)
    art.box(0,y+5.5,z,5.0,.07,3.9,0xeef6fb)
    art.glow(0,y+4.78,z+.2,5.6,1.4,0xfff6df,.31)
  }
  art.sign('↑ INTERNATIONAL DEPARTURES',0,rise+2,-span,6,.8,navy,gold)
  art.box(1.15, rise + 2.4, -span - 1, 2.6, .4, 2.4, 0xf6f1e2)
  for (const dx of [-.8, 0, .8]) art.glow(1.15 + dx, rise + 3.4, -span - 1, .9, 1.3, 0xffe9b8, .45)
  art.box(1.15, rise + 3.0, -span - 1, .08, 1.1, .08, steel)
  art.box(1.15, rise + 2.75, -span - 1.9, .9, .5, .5, ink)
  art.box(1.15, rise + 3.05, -span - 1.9, .7, .14, .7, teal)
  art.box(1.15, rise + 2.75, -span - .1, .9, .5, .5, ink)
  art.box(1.15, rise + 3.05, -span - .1, .7, .14, .7, teal)
  for (const t of hazards(duration)) lowSign(art, 1.15, eye + slope * fwd * t + .5, -fwd * t - .6)
  art.finish()

  const railGeom = new THREE.BoxGeometry(.08,.95,Math.hypot(span,rise))
  const railMat = new THREE.MeshBasicMaterial({ color: 0xbfe9e0, transparent: true, opacity: .32, side: THREE.DoubleSide })
  for (const side of [-1,0,1]) {
    const rail = new THREE.Mesh(railGeom, railMat)
    rail.position.set(side * 1.95, rise / 2 + .45, -span / 2)
    rail.rotation.x = incline
    scene.add(rail)
  }

  const riders = [0,1,2,0].map(face=>extra(face,'passenger'))
  riders.forEach(r => scene.add(r))

  return (elapsed, travel, cover, kick) => {
    riders.forEach((r, i) => {
      const s = span - (fwd * elapsed * .9 + i * (span / riders.length)) % span
      r.position.set(-1.15,slope*s,-s-1)
    })
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const z = (1 - smooth) * 4.4 - fwd * elapsed
    const y = eye + climb * elapsed + osc(elapsed, 6.4, .02)
    const sway = osc(elapsed, 1.3, .05)
    drive(camera, 1.15 + sway, y, z, incline - .14 + osc(elapsed, 5, .01), .21 + sway * .05, sway * .04, cover, kick)
  }
}

function chase(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const duration = 38
  const boardEnd = 3.2
  const whipEnd = 4.0
  const driveSpeed = 5.0
  const weaveAmp = 1.5
  const weaveFreq = 1.25
  const baseFov = 58
  const eye = 1.62
  scene.background = new THREE.Color(0xf2e8d8)
  scene.fog = new THREE.Fog(0xf2e8d8, 7, 48)
  camera.near = .05
  camera.far = 90
  camera.fov = baseFov
  camera.updateProjectionMatrix()

  const codes = ['A14', 'C22', 'B61', 'D38', 'E09', 'F87']
  const board = canvasTexture(640, 320, () => {})
  const boardCtx = board.image.getContext('2d') as CanvasRenderingContext2D
  let lastCode = ''
  function showBoard(code: string): void {
    if (code === lastCode) return
    lastCode = code
    boardCtx.fillStyle = '#0d1730'
    boardCtx.fillRect(0, 0, 640, 320)
    boardCtx.fillStyle = '#ffce54'
    boardCtx.font = 'bold 42px monospace'
    boardCtx.fillText('NOW BOARDING', 36, 70)
    boardCtx.font = 'bold 160px monospace'
    boardCtx.fillStyle = code === 'F87' ? '#58f2a0' : '#ffce54'
    boardCtx.fillText(code, 90, 250)
    board.needsUpdate = true
  }
  showBoard(codes[0])
  const boardMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshBasicMaterial({ map: board }))
  boardMesh.position.set(0, 1.95, -9.8)
  scene.add(boardMesh)

  function codeFor(t: number): string {
    const idx = Math.min(codes.length - 1, Math.floor(t / .42))
    return codes[idx]
  }

  function driveAt(t: number): { x: number; z: number } {
    const dt = t - whipEnd
    return { x: weaveAmp * Math.sin(dt * weaveFreq), z: -6 - driveSpeed * dt }
  }

  const art = new Scenery(scene)
  art.sign('TERMINAL 4 \u00B7 GATES F80\u2013F99', 0, 3.1, -9.6, 4.2, .6, navy, gold)
  art.box(0, 1.95, -9.95, 2.8, 1.5, .06, navy)
  art.glow(0, 1.95, -9.9, 3.2, 1.8, 0xfff2cf, .25)
  const corridorEnd = -6 - driveSpeed * (duration - whipEnd + 4)
  concourse(art,-corridorEnd)
  art.box(0, -.04, (corridorEnd - 2) / 2, 9, .08, Math.abs(corridorEnd - 2) + 4, warm)
  art.box(0, 3.5, (corridorEnd - 2) / 2, 9.4, .1, Math.abs(corridorEnd - 2) + 4, 0xf7f1e2)
  ceilingLights(art, -corridorEnd, 3.45, azure)
  for (const side of [-1,1]) {
    art.box(side*2.3,.025,corridorEnd/2,.08,.01,-corridorEnd,gold)
    for (let z=-15;z>corridorEnd;z-=12) {
      art.box(side*2.46,.025,z,.1,.013,6,ivory)
      art.box(side*3.3,2.9,z,2.36,.72,.16,navy)
      art.sign(side<0 ? '←  LOUNGE' : 'F87  ↑',side*3.3,2.92,z+.085,2.05,.51,navy,gold)
      art.box(side*3.3,2.54,z,2.33,.036,.15,ivory)
      art.box(side*3.3,3.35,z,.07,.32,.08,steel)
    }
  }
  const halfPeriod = Math.PI / weaveFreq
  for (let n = 1; n * halfPeriod < duration - whipEnd + 2; n++) {
    const tt = n * halfPeriod
    const side = n % 2 === 0 ? 1 : -1
    const z = -6 - driveSpeed * tt
    art.box(side * 3.2, .55, z, .5, 1.1, .5, teal)
    art.box(side * 3.2, 1.25, z, .62, .3, .62, 0x2f8f5c)
    art.glow(side * 3.2, 1.8, z, 1.0, 1.0, 0x8ff0b0, .3)
    if (n % 3 === 0) art.sign('GATE F87 \u2192', side * 3.2, 2.2, z - .3, 2.4, .5, navy, gold)
  }
  for (const t of hazards(duration)) {
    const { x, z } = driveAt(t)
    lowSign(art, x, eye + .5, z)
  }
  art.finish()

  return (elapsed, travel, cover, kick) => {
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    if (elapsed < boardEnd) {
      showBoard(codeFor(elapsed))
      const z = -7.4 + (1 - smooth) * 3
      const bump = osc(elapsed, 7, .02)
      drive(camera, bump, 1.7 + bump, z, -.05, 0, bump * .05, cover, kick)
      return
    }
    showBoard('F87')
    if (elapsed < whipEnd) {
      const p = (elapsed - boardEnd) / (whipEnd - boardEnd)
      const eased = THREE.MathUtils.smoothstep(p, 0, 1)
      const yaw = calm() ? 0 : eased * Math.PI * 2
      camera.fov = baseFov + Math.sin(p * Math.PI) * (calm() ? 8 : 26)
      camera.updateProjectionMatrix()
      drive(camera, 0, 1.7, -7.4 + p * 1.4, -.05 + p * .05, yaw, calm() ? 0 : Math.sin(p * Math.PI) * .35, cover, kick)
      return
    }
    if (camera.fov !== baseFov) {
      camera.fov = baseFov
      camera.updateProjectionMatrix()
    }
    const dt = elapsed - whipEnd
    const x = weaveAmp * Math.sin(dt * weaveFreq)
    const z = -6 - driveSpeed * dt
    const bounce = osc(dt, 10, .05)
    const yaw = Math.atan2(x,5.2)
    const roll = -weaveAmp * weaveFreq * Math.cos(dt * weaveFreq) * .05
    drive(camera, x, eye + bounce, z, -.02 + bounce * .3, yaw, roll, cover, kick)
  }
}

function cabin(scene: THREE.Scene, camera: THREE.PerspectiveCamera): Update {
  const eye = 1.58
  scene.background = new THREE.Color(0xf5e3c4)
  scene.fog = new THREE.Fog(0xf5e3c4, 6, 15)
  camera.near = .05
  camera.far = 30
  camera.fov = 44
  camera.updateProjectionMatrix()

  const art = new Scenery(scene)
  art.box(0,-.05,-5,3.8,.1,11,0x292038)
  art.box(0,.003,-5,1.71,.006,11,0x742642)
  art.box(0,1.23,-10.42,3.9,2.48,.1,0x52203a)
  art.box(0,1.1,-10.32,1.38,2.2,.08,0x302746)
  art.sign('FIRST',0,1.72,-10.26,.91,.27,navy,gold)
  const flightMap = flightMapTexture()
  for (const x of [-.9, .9]) art.box(x, .002, -5, .08, .008, 11, gold)
  art.pool(0,.01,-5,1.4,10,0x7ec9ff,.22)
  for (let z=.4;z>-10;z-=1.2) {
    art.box(0,2.47,z,2.2,.022,.026,0xbeaa99)
    for (const side of [-1,1]) {
      art.box(side*.73,.012,z,.042,.008,.37,ivory)
      art.box(side*.79,2.45,z,.27,.06,.56,0x695565)
      for (let i=0;i<3;i++) art.box(side*.79,2.415,z+.12*i-.12,.2,.02,.045,0xfff2d0)
    }
  }
  art.box(0, 2.55, -5, 3.9, .14, 11, 0xf2ece0)
  for (const side of [-1, 1]) {
    art.box(side * 2.0, 1.2, -5, .2, 2.4, 11, 0x5c2036)
    art.box(side*1.53,2.29,-5,.84,.42,11,0xf7dec3)
    art.box(side*1.53,2.06,-5,.86,.05,11,gold)
    art.box(side*.91,2.46,-5,.09,.05,11,ivory)
    for (let z=-.35;z>-10;z-=1.8) {
      art.box(side*1.1,2.26,z,.04,.42,.034,0x563746)
      art.box(side*1.09,2.18,z-.85,.045,.064,.38,0x80524c)
    }
  }
  const rowZ = [-2.2, -3.4, -6.2, -7.4, -8.6]
  for (const z of rowZ) {
    for (const side of [-1, 1]) {
      art.box(side * 1.35, .62, z, .72, 1.24, .62, 0x241a33)
      art.box(side * 1.35, 1.3, z, .78, .16, .5, gold)
      art.box(side * 1.05, .9, z, .18, .64, .5, 0x1b1326)
      art.box(side * 1.35, 1.12, z - .33, .74, .32, .08, 0x3a2a4d)
      art.box(side*1.35,.94,z+.325,.61,.46,.06,ink)
      art.panel(flightMap,side*1.35,.94,z+.365,.54,.388)
      art.box(side*1.35,.59,z+.325,.58,.13,.05,0x53354f)
      art.box(side*1.35,.59,z+.361,.21,.044,.038,gold)
      art.box(side*1.34,1.2,z+.322,.56,.035,.06,ivory)
      art.glow(side * 1.85, 1.75, z, .5, .7, 0xffdca0, .35)
    }
    art.box(0, 2.46, z, 1.0, .04, .5, 0xfffbea)
    art.glow(0,2.39,z,1.9,.65,0xfff2cf,.37)
  }
  for (let z = -1; z > -10; z -= 1.8) {
    for (const side of [-1, 1]) {
      art.box(side*1.89,1.69,z,.09,.68,.57,0xb99784)
      art.box(side*1.83,1.69,z,.04,.61,.51,0x11182a)
      art.box(side*1.78,1.36,z,.2,.04,.64,gold)
    }
  }
  art.sign('1A',-1.04,1.29,-1.91,.22,.15,navy,gold)
  art.sign('1B',1.04,1.29,-1.91,.22,.15,navy,gold)
  art.finish()

  const cloudTex = canvasTexture(160, 160, ctx => {
    const sky = ctx.createLinearGradient(0, 0, 0, 160)
    sky.addColorStop(0, '#8fc8ea')
    sky.addColorStop(1, '#eaf6fb')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 160, 160)
    ctx.fillStyle = '#fff6d8'
    ctx.beginPath()
    ctx.arc(120, 30, 16, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    for (let i = 0; i < 7; i++) {
      ctx.beginPath()
      ctx.ellipse(18 + i * 20, 95 + Math.sin(i) * 22, 26, 13, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#c4cdd4'
    ctx.beginPath()
    ctx.moveTo(0, 150)
    ctx.lineTo(70, 128)
    ctx.lineTo(160, 140)
    ctx.lineTo(160, 160)
    ctx.lineTo(0, 160)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = 'rgba(10,16,30,0.55)'
    ctx.lineWidth = 26
    ctx.beginPath()
    ctx.ellipse(80, 80, 66, 66, 0, 0, Math.PI * 2)
    ctx.stroke()
  })
  const windowGeom = new THREE.PlaneGeometry(.45,.55)
  for (let z = -1; z > -10; z -= 1.8) {
    for (const side of [-1, 1]) {
      const pane = new THREE.Mesh(windowGeom, new THREE.MeshBasicMaterial({ map: cloudTex }))
      pane.position.set(side*1.8,1.69,z)
      pane.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2
      scene.add(pane)
    }
  }

  const pivot = new THREE.Group()
  pivot.position.set(0, .58, -2.6)
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.5, .28), new THREE.MeshBasicMaterial({ color: 0x3a2742 }))
  back.position.set(0, .78, -.06)
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(1.08, .5, .3), new THREE.MeshBasicMaterial({ color: 0x4a3252 }))
  headrest.position.set(0, 1.55, -.08)
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(.86,.62), new THREE.MeshBasicMaterial({map:flightMap}))
  screen.position.set(0, .78, .09)
  const trimGeom = new THREE.BoxGeometry(1.0, .04, .02)
  const trimMat = new THREE.MeshBasicMaterial({ color: 0xc9a24a })
  const trimTop = new THREE.Mesh(trimGeom, trimMat)
  trimTop.position.set(0, 1.3, .1)
  const trimBottom = new THREE.Mesh(trimGeom, trimMat)
  trimBottom.position.set(0, .26, .1)
  const tray = new THREE.Mesh(new THREE.BoxGeometry(.78, .03, .5), new THREE.MeshBasicMaterial({ color: 0xcdbfa0 }))
  tray.position.set(0, .05, .2)
  pivot.add(back, headrest, screen, trimTop, trimBottom, tray)
  scene.add(pivot)
  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(1.04, .3, 1.0), new THREE.MeshBasicMaterial({ color: 0x2c1d36 }))
  seatBase.position.set(0, .2, -2.3)
  scene.add(seatBase)

  return (elapsed, travel, cover, kick) => {
    const open = THREE.MathUtils.smoothstep(Math.min(elapsed, 1), 0, 1)
    pivot.rotation.x = -open * 1.2
    const smooth = THREE.MathUtils.smoothstep(travel, 0, 1)
    const push = Math.min(elapsed, 14) * .012
    const z = (1 - smooth) * 1.6 + 1.1 - push
    const bob = osc(elapsed, 2.4, .012)
    drive(camera, osc(elapsed, 1.7, .02), eye + bob, z, -.02 + bob, 0, osc(elapsed, 2.0, .012), cover, kick)
  }
}

export function airport(scene: THREE.Scene, camera: THREE.PerspectiveCamera, beat: string): Update {
  switch (beat) {
    case 'walkway': return walkway(scene, camera)
    case 'escalator': return escalator(scene, camera)
    case 'chase': return chase(scene, camera)
    case 'cabin': return cabin(scene, camera)
    default: return checkin(scene, camera)
  }
}
