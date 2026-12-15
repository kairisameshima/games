import * as THREE from 'three'
import { Scenery } from './scenery'
import { extra } from './figures'

const eyeHeight = 1.56
const coverDip = .58
const kickTilt = .02
const tiltBase = .03

interface WaiterRig { group: THREE.Sprite; laneX: number; z0: number; speed: number; offset: number }
interface CartRig { group: THREE.Group; laneX: number; z0: number; speed: number; offset: number; steam: THREE.Mesh }

function faceTarget(px: number, pz: number, tx: number, tz: number): number {
  return Math.atan2(px - tx, pz - tz)
}

// Deterministic 0..1 pseudo-random, used instead of Math.random so procedural
// textures are stable across builds and screenshots.
function hash(seed: number): number {
  const s = Math.sin(seed * 127.1) * 43758.5453
  return s - Math.floor(s)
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

// Shared material for a repeating horizontal/vertical surface (floor, ceiling, tiled wall).
function surfaceMaterial(texture: THREE.Texture, repeatX: number, repeatY: number): THREE.MeshBasicMaterial {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeatX, repeatY)
  texture.anisotropy = 4
  return new THREE.MeshBasicMaterial({ map: texture })
}

function groundPlane(scene: THREE.Scene, material: THREE.Material, x: number, y: number, z: number, w: number, d: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(x, y, z)
  scene.add(mesh)
  return mesh
}

function ceilingPlane(scene: THREE.Scene, material: THREE.Material, x: number, y: number, z: number, w: number, d: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material)
  mesh.rotation.x = Math.PI / 2
  mesh.position.set(x, y, z)
  scene.add(mesh)
  return mesh
}

function diskPlane(scene: THREE.Scene, material: THREE.Material, x: number, y: number, z: number, radius: number, faceDown: boolean): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 24), material)
  mesh.rotation.x = faceDown ? Math.PI / 2 : -Math.PI / 2
  mesh.position.set(x, y, z)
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

// 45°-set herringbone plank floor for the dining room.
function parquetTexture(): THREE.CanvasTexture {
  const texture = paint(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#3c2416'
    ctx.fillRect(0, 0, w, h)
    const unit = 32
    for (let gy = -unit; gy < h + unit; gy += unit) {
      for (let gx = -unit; gx < w + unit; gx += unit) {
        const tone = (Math.round(gx / unit) + Math.round(gy / unit)) % 2 === 0
        ctx.save()
        ctx.translate(gx, gy)
        ctx.rotate(Math.PI / 4)
        ctx.fillStyle = tone ? '#6b4327' : '#54331d'
        ctx.fillRect(-unit * .95, -unit * .2, unit * 1.9, unit * .4)
        ctx.fillStyle = 'rgba(0,0,0,.3)'
        ctx.fillRect(-unit * .95, unit * .14, unit * 1.9, 2)
        ctx.restore()
      }
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Small woven area rug, painted once and reused under every table in a room.
function rugTexture(base: string, accent: string): THREE.CanvasTexture {
  return paint(128, 128, (ctx, w, h) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = accent
    ctx.lineWidth = 7
    ctx.strokeRect(9, 9, w - 18, h - 18)
    ctx.lineWidth = 2
    ctx.strokeRect(22, 22, w - 44, h - 44)
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 15, 0, Math.PI * 2)
    ctx.fill()
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      ctx.beginPath()
      ctx.arc(w / 2 + Math.sin(a) * 36, h / 2 + Math.cos(a) * 36, 5, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

// Dark veined stone floor for the dramatic tasting room.
function marbleTexture(): THREE.CanvasTexture {
  const texture = paint(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1b0e18'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = 'rgba(216,169,63,.28)'
      ctx.lineWidth = 1 + hash(i * 3.1) * 2
      ctx.beginPath()
      let x = hash(i * 7.7) * w
      ctx.moveTo(x, 0)
      for (let s = 1; s <= 6; s++) {
        x += (hash(i * 11 + s) - .5) * 70
        ctx.lineTo(x, s * h / 6)
      }
      ctx.stroke()
    }
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = 'rgba(255,255,255,.07)'
      ctx.lineWidth = 1
      ctx.beginPath()
      let x = hash(i * 5.3 + 50) * w
      ctx.moveTo(x, 0)
      for (let s = 1; s <= 6; s++) {
        x += (hash(i * 9 + s + 50) - .5) * 60
        ctx.lineTo(x, s * h / 6)
      }
      ctx.stroke()
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Gold rosette used both as a floor medallion and a mirrored ceiling mural.
function medallionTexture(): THREE.CanvasTexture {
  return paint(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1b0e18'
    ctx.fillRect(0, 0, w, h)
    const cx = w / 2, cy = h / 2
    for (let r = 112; r > 0; r -= 14) {
      ctx.fillStyle = Math.round(r / 14) % 2 === 0 ? '#2a1424' : '#1b0e18'
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#d8a93f'
    ctx.lineWidth = 3
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.sin(a) * 118, cy + Math.cos(a) * 118)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(cx, cy, 118, 0, Math.PI * 2)
    ctx.stroke()
  })
}

// Checked tile floor, reused at a silver tone for the kitchen backsplash.
function tileTexture(light: string, dark: string): THREE.CanvasTexture {
  const texture = paint(128, 128, (ctx, w, h) => {
    const n = 4
    const cell = w / n
    for (let gy = 0; gy < n; gy++) {
      for (let gx = 0; gx < n; gx++) {
        ctx.fillStyle = (gx + gy) % 2 === 0 ? light : dark
        ctx.fillRect(gx * cell, gy * cell, cell, cell)
      }
    }
    ctx.strokeStyle = 'rgba(0,0,0,.35)'
    ctx.lineWidth = 2
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, h); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(w, i * cell); ctx.stroke()
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Gilt coffered ceiling panel for the dining room.
function cofferTexture(): THREE.CanvasTexture {
  const texture = paint(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#140d22'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1d1430'
    ctx.fillRect(9, 9, w - 18, h - 18)
    ctx.strokeStyle = '#d8a93f'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#d8a93f'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 6, 0, Math.PI * 2)
    ctx.fill()
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Draped-swag ceiling panel for the tasting room.
function swagTexture(): THREE.CanvasTexture {
  const texture = paint(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0f0613'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(216,169,63,.4)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(0, 14)
    ctx.quadraticCurveTo(w / 2, h * .55, w, 14)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, h - 14)
    ctx.quadraticCurveTo(w / 2, h * .45, w, h - 14)
    ctx.stroke()
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Corrugated duct panel for the kitchen ceiling.
function ductTexture(): THREE.CanvasTexture {
  const texture = paint(128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#121a19'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#39454a'
    ctx.fillRect(0, h * .28, w, h * .44)
    ctx.strokeStyle = '#1c2628'
    ctx.lineWidth = 2
    for (let x = 8; x < w; x += 16) { ctx.beginPath(); ctx.moveTo(x, h * .28); ctx.lineTo(x, h * .72); ctx.stroke() }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

// Framed skyline-through-a-window oil painting for the dining room walls.
function paintingTexture(tone: string): THREE.CanvasTexture {
  return paint(160, 200, (ctx, w, h) => {
    ctx.fillStyle = '#d8a93f'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#140d22'
    ctx.fillRect(7, 7, w - 14, h - 14)
    const sky = ctx.createLinearGradient(0, 18, 0, h - 42)
    sky.addColorStop(0, tone)
    sky.addColorStop(1, '#241140')
    ctx.fillStyle = sky
    ctx.fillRect(16, 16, w - 32, h - 58)
    ctx.fillStyle = '#f3d98a'
    ctx.beginPath()
    ctx.arc(w * .68, h * .3, 13, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0d0818'
    for (const [fx, fh] of [[.1,.5],[.3,.7],[.55,.4],[.78,.6]] as [number, number][]) {
      ctx.fillRect(16 + fx * (w - 32), h - 42 - fh * (h - 74), 11, fh * (h - 74))
    }
  })
}

// A draped round banquet table, rendered as stacked boxes to match the game's low-poly
// furniture, dressed with a candle/floral centerpiece and a full place setting per seat.
function diningTable(dress: Scenery, x: number, z: number, cloth: number, accent: number): void {
  dress.box(x, .5, z, 1.7, .86, 1.7, cloth)
  dress.box(x, .95, z, 1.9, .05, 1.9, cloth)

  dress.box(x, 1.0, z, .14, .1, .14, accent)
  dress.box(x, 1.08, z, .04, .18, .04, 0xfbf3e4)
  dress.glow(x, 1.24, z, .24, .36, 0xffd27a, .55)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    dress.box(x + Math.sin(a) * .12, 1.04, z + Math.cos(a) * .12, .05, .07, .05, i % 2 ? 0xdb5e6a : 0x7fae5d)
  }

  for (const [ox, oz] of [[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]] as [number, number][]) {
    dress.box(x + ox, .99, z + oz, .3, .015, .3, 0xeef0ea)
    dress.box(x + ox, 1.0, z + oz, .2, .015, .2, 0xfbfbf6)
    dress.box(x + ox * .72, 1.08, z + oz * .72, .05, .16, .05, 0xdce9f2)
    dress.box(x + ox * .72, 1.17, z + oz * .72, .09, .02, .09, 0xcfe4ef)
    const plen = Math.hypot(oz, ox) || 1
    const nx = oz / plen, nz = -ox / plen
    dress.box(x + ox + nx * .17, .995, z + oz + nz * .17, .035, .01, .22, 0xd9dde3)
    dress.box(x + ox - nx * .17, .995, z + oz - nz * .17, .03, .01, .2, 0xd9dde3)
    dress.box(x + ox * .4, .995, z + oz * .4, .16, .03, .12, 0xf8f3e4)
  }
}

// Ornate gilt ceiling fixture: chain, lantern body and a warm light pool below.
function hangingChandelier(dress: Scenery, x: number, topY: number, z: number, trim: number, scale: number): void {
  dress.box(x, topY - .05 * scale, z, .05 * scale, .5 * scale, .05 * scale, trim)
  dress.box(x, topY - .29 * scale, z, .64 * scale, .05 * scale, .64 * scale, trim)
  dress.box(x, topY - .36 * scale, z, .5 * scale, .1 * scale, .5 * scale, 0xfff3cf)
  dress.box(x, topY - .42 * scale, z, .36 * scale, .04 * scale, .36 * scale, trim)
  for (const side of [-1,1]) {
    dress.box(x + side*.34*scale,topY-.29*scale,z,.11*scale,.21*scale,.11*scale,0xffedb8)
    dress.box(x + side*.34*scale,topY-.39*scale,z,.14*scale,.05*scale,.14*scale,trim)
  }
  dress.glow(x, topY - .4 * scale, z+.32*scale, 2.2 * scale, 1.6 * scale, 0xffd890, .55)
  dress.pool(x, .012, z, 3.1 * scale, 3.1 * scale, 0xffcf7a, .32)
}

// Small brushed-steel wall sconce with a soft glow.
function wallSconce(dress: Scenery, x: number, y: number, z: number, trim: number): void {
  dress.box(x, y, z, .06, .22, .14, trim)
  dress.box(x, y + .12, z, .1, .05, .1, 0xfff3cf)
  dress.glow(x, y + .1, z, .7, .9, 0xffd890, .3)
}

// Flat-topped steel pendant lamp for the working kitchen, with a brighter white glow.
function kitchenPendant(dress: Scenery, x: number, topY: number, z: number): void {
  dress.box(x, topY - .05, z, .04, .4, .04, 0x2b2f33)
  dress.box(x, topY - .3, z, .36, .1, .36, 0xe8ecef)
  dress.box(x, topY - .36, z, .3, .02, .3, 0xfff3cf)
  dress.glow(x, topY - .4, z+.18, 1.1, 1.1, 0xfff6d8, .42)
  dress.pool(x, .012, z, 2.7, 2.7, 0xfff2cf, .39)
}

// Hanging copper/steel pot rack, static and camera-safe well above head height.
function potRack(zPos: number): THREE.Group {
  const rack = new THREE.Group()
  const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, .05, .05), new THREE.MeshBasicMaterial({ color: 0x2b2f33 }))
  rack.add(bar)
  const potColors = [0x8a2f2f, 0x3a4a52, 0x8a2f2f, 0xb08a3a]
  potColors.forEach((color, i) => {
    const hx = -.9 + i * .6
    const hook = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .22, 6), new THREE.MeshBasicMaterial({ color: 0x1c2024 }))
    hook.position.set(hx, -.13, 0)
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.16, .14, .18, 10), new THREE.MeshBasicMaterial({ color }))
    pot.position.set(hx, -.28, 0)
    rack.add(hook, pot)
  })
  rack.position.set(0, 2.42, zPos)
  return rack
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

// Tiered croquembouche centerpiece: instanced choux buns, spun-sugar rings and a
// glazed cherry, replacing the old plain cone atop the banquet turntable.
function dessertCenterpiece(): THREE.Group {
  const group = new THREE.Group()
  const perTier = [19,16,13,10,7,4]
  const caramel = new THREE.Mesh(new THREE.ConeGeometry(.52,1,16),new THREE.MeshBasicMaterial({color:0xa34827}))
  caramel.position.y = .5
  group.add(caramel)
  const count = perTier.reduce((a, b) => a + b, 0)
  const bunGeometry = new THREE.SphereGeometry(.098, 8, 6)
  const normals = bunGeometry.getAttribute('normal')
  const crust = new THREE.Color(0xa24c2d)
  const glaze = new THREE.Color(0xffdb87)
  const shade = new THREE.Color()
  const colors = new Float32Array(normals.count*3)
  for (let i=0;i<normals.count;i++) {
    shade.copy(crust).lerp(glaze,.5+.48*normals.getY(i)).toArray(colors,3*i)
  }
  bunGeometry.setAttribute('color',new THREE.BufferAttribute(colors,3))
  const bunMaterial = new THREE.MeshBasicMaterial({vertexColors:true})
  const buns = new THREE.InstancedMesh(bunGeometry, bunMaterial, count)
  const temp = new THREE.Object3D()
  let idx = 0
  for (let t = 0; t < perTier.length; t++) {
    const y = .1 + t * .16
    const radius = .48 - .078*t
    const ring = perTier[t]
    for (let i = 0; i < ring; i++) {
      const angle = (i / ring) * Math.PI * 2 + t * .3
      temp.position.set(Math.sin(angle) * radius, y, Math.cos(angle) * radius)
      temp.rotation.set(0, angle, 0)
      const scale = .98 + Math.sin(i * 13.1 + t) * .07
      temp.scale.setScalar(scale)
      temp.updateMatrix()
      buns.setMatrixAt(idx++, temp.matrix)
    }
  }
  buns.instanceMatrix.needsUpdate = true
  group.add(buns)

  const sugarMaterial = new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: .5 })
  for (let i = 0; i < 4; i++) {
    const strand = new THREE.Mesh(new THREE.TorusGeometry(.47 - i * .085, .01, 4, 16), sugarMaterial)
    strand.rotation.x = Math.PI / 2 + i * .18
    strand.position.y = .32 + i * .18
    group.add(strand)
  }

  const jewel = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xd94f4f }))
  jewel.position.y = 1.02
  group.add(jewel)

  return group
}

// Round multi-tier turntable with a ring of covered dishes and a croquembouche crown.
function banquetTurntable(): THREE.Group {
  const group = new THREE.Group()
  const tierColors = [0xd8a93f, 0xf3ede0, 0xd8a93f]
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(.18,.38,.7,12),new THREE.MeshBasicMaterial({color:0x98512f}))
  stand.position.y = .36
  group.add(stand)
  const tiers = [{ radius: 1.5, height: .14, y: .08 }, { radius: 1.05, height: .12, y: .42 }, { radius: .62, height: .1, y: .72 }]
  tiers.forEach((tier, i) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(tier.radius, tier.radius, tier.height, 16), new THREE.MeshBasicMaterial({ color: tierColors[i] }))
    mesh.position.y = tier.y
    group.add(mesh)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(tier.radius, .015, 6, 24), new THREE.MeshBasicMaterial({ color: 0xfff3cf }))
    rim.rotation.x = Math.PI / 2
    rim.position.y = tier.y + tier.height / 2
    group.add(rim)
  })
  const dishColors = [0x7fae5d, 0xd9703a, 0xdb5e6a, 0x8a4a33, 0xe8c45d, 0xf1e3d0]
  const ring = 1.25
  dishColors.forEach((color, i) => {
    const angle = (i / dishColors.length) * Math.PI * 2
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(.22, .25, .12, 10), new THREE.MeshBasicMaterial({ color }))
    dish.position.set(Math.sin(angle) * ring, .21, Math.cos(angle) * ring)
    group.add(dish)
    const cloche = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe8ecef }))
    cloche.position.set(Math.sin(angle) * ring, .3, Math.cos(angle) * ring)
    group.add(cloche)
  })
  const centerpiece = dessertCenterpiece()
  centerpiece.position.y = .77
  group.add(centerpiece)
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
    dress.box(side * 5.39, .55, -3, .07, .9, 24, 0x1b1430)
    dress.box(side * 5.36, 1.02, -3, .09, .05, 24, trim)
    for (let z = 2; z > -14; z -= 4) {
      dress.box(side * 5.34, 1.62, z, .04, 1.2, 1.66, trim)
      wallSconce(dress, side * 5.28, 1.78, z+1.38, trim)
    }
  }
  dress.box(0,1.29,-13.75,11,2.58,.18,0x180e25)
  dress.box(0,1.42,-13.6,5.37,1.05,.05,trim)
  dress.sign('THE REGENT ROOM',0,1.42,-13.54,5.28,.98,0x120c1c,trim)
  dress.sign('WINE LIST — 1998 CLARET', -4.6, 1.5, 4.6, 2, .5, 0x1c1430, 0xf3ead0)
  dress.box(0, .5, 4.3, 1.1, .86, .64, 0x201830)
  dress.box(0, .93, 4.3, 1.3, .04, .82, 0x2b2140)

  const tableSpots: [number, number][] = [[-2.6,1],[2.6,-.4],[-2.6,-3],[2.6,-5],[-2.6,-7.4],[2.6,-9.6],[-2.6,-11.6]]
  const accentColors = [0xd8a93f, 0xc1546b, 0x4f8f6a]
  tableSpots.forEach(([x, z], i) => diningTable(dress, x, z, cloth, accentColors[i % accentColors.length]))

  const chandelierSpots = [1.5,-2.2,-6,-9.8]
  chandelierSpots.forEach(z => hangingChandelier(dress, 0, 2.55, z, trim, 1))

  const skyline = skylineTexture()
  const painting = paintingTexture('#5a3870')
  for (const side of [-1,1]) {
    for (const z of [2,-2,-6,-10]) {
      dress.panel(z===2 || z===-6 ? skyline : painting,side*5.31,1.62,z,1.56,1.1,-side*Math.PI/2)
    }
  }

  dress.finish()

  const parquetMaterial = surfaceMaterial(parquetTexture(), 5.4, 12)
  groundPlane(scene, parquetMaterial, 0, .004, -3, 10.8, 23.8)
  const rugMaterial = surfaceMaterial(rugTexture('#5a2238', '#d8a93f'), 1, 1)
  tableSpots.forEach(([x, z]) => groundPlane(scene, rugMaterial, x, .006, z, 2.3, 2.3))
  const cofferMaterial = surfaceMaterial(cofferTexture(), 5, 11)
  ceilingPlane(scene, cofferMaterial, 0, 2.558, -3, 10.8, 23.8)

  billboard(scene, laptopTexture(), 0, 1.0, 4.02, .62, .4, 0, false)

  return [
    { group: extra(0,'waiter'), laneX: -1.3, z0: -1, speed: .5, offset: 0 },
    { group: extra(1,'waiter'), laneX: 1.3, z0: -5, speed: .4, offset: 2 },
    { group: extra(2,'waiter'), laneX: -1.1, z0: -9, speed: .6, offset: 4 },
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
  dress.sign('SEVEN COURSES — THE AUTUMN TASTING',0,2.14,-12.89,5.2,.8,0x160a14,gold)
  const vista = skylineTexture()
  for (const side of [-1,1]) {
    for (let z=-9.3;z<1;z+=3.4) {
      dress.box(side*8.07,1.69,z,.14,1.89,2.38,gold)
      dress.panel(vista,side*7.98,1.69,z,2.26,1.78,-side*Math.PI/2)
      dress.box(side*7.95,1.69,z,.05,1.8,.052,0x18182f)
    }
    for (const x of [3.45,5.75]) {
      dress.box(side*x,1.59,-13.05,1.88,1.95,.14,gold)
      dress.panel(vista,side*x,1.59,-12.97,1.76,1.82)
    }
  }

  const ringSpots: [number, number][] = [[-5.1,-9.4],[5.1,-9.4],[-6.1,-5],[6.1,-5],[-5.1,-.8],[5.1,-.8]]
  ringSpots.forEach(([x, z], i) => diningTable(dress, x, z, cloth, i % 2 ? gold : 0xc1546b))
  ringSpots.forEach(([x, z]) => hangingChandelier(dress, x, 3.2, z, gold, .72))
  hangingChandelier(dress, 0, 3.2, -5, gold, 1.5)

  for (const side of [-1, 1]) {
    for (let z = -9.5; z < 1; z += 4.5) wallSconce(dress, side * 8.15, 1.85, z, gold)
  }

  for (const [x, z] of [[-5.6,-9.4],[5.6,-9.4],[0,-1.1]] as [number, number][]) {
    dress.box(x, 2.95, z, .1, .5, .1, gold)
    dress.box(x, 2.6, z, .9, .08, .9, gold)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2
      dress.box(x + Math.sin(angle) * .42, 2.4, z + Math.cos(angle) * .42, .05, .3, .05, 0xfff3cf)
    }
  }
  dress.finish()

  const marbleMaterial = surfaceMaterial(marbleTexture(), 7, 7)
  groundPlane(scene, marbleMaterial, 0, .004, -5, 16.8, 16.8)
  const medallion = new THREE.MeshBasicMaterial({ map: medallionTexture() })
  diskPlane(scene, medallion, 0, .008, -5, 2.3, false)
  const rugMaterial = surfaceMaterial(rugTexture('#452a1c', `#${gold.toString(16).padStart(6, '0')}`), 1, 1)
  ringSpots.forEach(([x, z]) => groundPlane(scene, rugMaterial, x, .006, z, 2.2, 2.2))
  const swagMaterial = surfaceMaterial(swagTexture(), 6, 6)
  ceilingPlane(scene, swagMaterial, 0, 3.258, -5, 16.8, 16.8)
  diskPlane(scene, medallion, 0, 3.255, -5, 2.6, true)

  const turntable = banquetTurntable()
  turntable.position.set(0, 0, -5)
  scene.add(turntable)
  return turntable
}

function dressKitchen(scene: THREE.Scene): { carts: CartRig[]; flames: THREE.Mesh[]; fog: THREE.Fog } {
  const dress = new Scenery(scene)
  const steel = 0x9aa7b0
  const steelDark = 0x4a545c
  const wall = 0x16211f

  dress.box(0, -.02, -4, 6.6, .04, 20, 0x20262b)
  dress.box(0, 2.9, -4, 6.8, .08, 20, 0x0e1413)
  dress.box(0, 2.74, -4, .46, .3, 19.2, 0x2b3a3d)
  for (const side of [-1, 1]) {
    dress.box(side * 3.3, 1.3, -4, .2, 2.6, 20, wall)
    dress.box(side * 2.7, .55, -4, .9, 1.0, 19, steel)
    dress.box(side * 2.7, 1.05, -4, .94, .06, 19, steelDark)
    dress.box(side*2.83,2.38,-4,.76,.48,19,0x454d58)
    dress.box(side*2.42,2.17,-4,.14,.14,19,0xa8b6bb)
    dress.box(side*2.46,2.087,-4,.09,.03,19,0xffe0a1)
    for (let z=5;z>-13;z-=2.6) {
      dress.box(side*2.67,1.18,z,.74,.2,.74,0x272b2e)
      dress.box(side*2.67,1.39,z,.66,.26,.66,0x9a513e)
      dress.box(side*2.67,1.54,z,.72,.045,.72,0xeeaa63)
      dress.box(side*2.29,1.41,z,.25,.071,.12,0x252836)
      dress.box(side*2.22,.54,z,.085,.78,1.08,0x303a47)
      dress.box(side*2.14,.81,z,.09,.05,.89,0xdae6ef)
      for (const offset of [-.37,0,.37]) {
        dress.box(side*2.19,.98,z+offset,.12,.115,.105,0x272832)
        dress.box(side*2.12,.98,z+offset,.02,.055,.057,0xff6140)
      }
      for (const h of [.23,.51,.79]) {
        dress.box(side*2.23,h,z-1.3,.06,.24,1.38,0x6c8392)
        dress.box(side*2.17,h+.06,z-1.3,.09,.047,.74,0xdbe6e3)
      }
      for (let i=0;i<7;i++) dress.box(side*2.44,2.42,z+.15*i,.065,.22,.062,0x202433)
      for (let i=0;i<3;i++) {
        dress.box(side*2.66,1.27,z-.81-i*.24,.19,.41,.19,[0x7baf77,0xfac259,0xa94938][i])
        dress.box(side*2.66,1.51,z-.81-i*.24,.11,.1,.11,0xe2e3da)
      }
    }
  }
  dress.box(0,1.42,-13.6,6.6,2.84,.1,0x192135)
  for (let z=-2;z>-12;z-=3) {
    dress.box(0,2.46,z,3.86,.04,.04,steel)
    for (const x of [-1.6,-1.18,1.18,1.6]) {
      dress.box(x,2.3,z,.28,.32,.012,0xfff0be)
      dress.box(x,2.45,z+.018,.12,.08,.025,0x91253c)
    }
  }
  dress.box(0, .9, -12.9, 4.6, .9, .6, steel)
  dress.box(0, 1.42, -12.9, 4.7, .06, .64, steelDark)
  dress.box(0, 1.95, -12.9, 4.4, .5, .34, steelDark)
  for (const px of [-1.6, -.6, .4, 1.4]) dress.box(px, 2.02, -12.75, .36, .2, .02, 0xfbfbf6)
  dress.sign('EXPEDITE — FIRE TABLE 12', 0, 2.3, -12.6, 3.4, .7, 0x10100f, 0xffce55)
  dress.sign('HEAD CHEF', 0, 2.2, 5.6, 1.6, .5, 0x10100f, 0xd9dde3)

  const flamePositions: [number, number][] = [[-2.7,5],[2.7,5],[-2.7,2.4],[2.7,2.4],[-2.7,-.2],[2.7,-.2],[-2.7,-2.8],[2.7,-2.8],[-2.7,-5.4],[2.7,-5.4]]
  flamePositions.forEach(([x,z])=>dress.glow(x,1.82,z+.1,1.3,1.28,0xff711f,.65))

  const pendantSpots = [4, -1, -6, -11]
  pendantSpots.forEach(z => kitchenPendant(dress, 0, 2.86, z))

  dress.finish()

  const tileMaterial = surfaceMaterial(tileTexture('#dcd6c4', '#232a2d'), 4, 12)
  groundPlane(scene, tileMaterial, 0, .004, -4, 6.5, 19.8)
  const backsplashTexture = tileTexture('#e3e7ea', '#6b767c')
  backsplashTexture.wrapS = backsplashTexture.wrapT = THREE.RepeatWrapping
  backsplashTexture.repeat.set(12, 2)
  for (const side of [-1, 1]) billboard(scene, backsplashTexture, side * 3.185, 1.6, -4, 19, 1.0, -side * Math.PI / 2, false)
  const ductMaterial = surfaceMaterial(ductTexture(), 10, 5)
  ceilingPlane(scene, ductMaterial, 0, 2.858, -4, 6.6, 19.6)

  const flameMap = flameTexture()
  const flames = flamePositions.map(([x, z]) => billboard(scene, flameMap, x, 1.86, z, .34, .5, 0, true))

  for (const z of [3, -3, -9]) scene.add(potRack(z))

  const steamMap = steamTexture()
  const cartDefs = [
    { z0: -6, laneX: -.9, speed: .55, offset: 0 },
    { z0: -7, laneX: .9, speed: .4, offset: 2.4 },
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
    const drift = Math.sin(elapsed * .3) * .64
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
      const z = w.z0 - 4 + Math.sin(phase) * 2.5
      const velocity = Math.cos(phase)
      w.group.position.set(w.laneX, Math.abs(Math.sin(elapsed * 6 + w.offset)) * .03, z)
      w.group.material.rotation = velocity*.06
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
      for (const wheel of c.group.userData.wheels as THREE.Mesh[]) wheel.rotation.x = z * 6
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
