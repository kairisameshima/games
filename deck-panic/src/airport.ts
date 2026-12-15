import * as THREE from 'three'
import { Scenery } from './scenery'

type Update = (elapsed: number, travel: number, cover: number, kick: number) => void

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const calm = (): boolean => reducedMotion.matches
const hazardTimes = [9, 21, 33]

const navy = 0x15233f
const ink = 0x1a2133
const gold = 0xffce54
const teal = 0x1cb79f
const warm = 0xe9c9a0
const steel = 0x8d97ab
const crimson = 0xd1495b
const azure = 0x2e86ab

const boxGeom = new THREE.BoxGeometry()

function osc(t: number, rate: number, amount: number): number {
  return calm() ? 0 : Math.sin(t * rate) * amount
}

function concourse(art: Scenery, length: number): void {
  for (let z = 0; z > -length; z -= 6) {
    art.box(0,3.38,z,9.6,.15,.2,navy)
    art.box(0,.012,z,9.6,.012,.038,steel)
    for (const side of [-1,1]) {
      art.box(side*1.7,3.39,z-3,.35,.12,4.7,0xffffff)
      art.box(side*4.75,1.75,z-3,.12,3.5,6,0x8bdeff)
      art.box(side*4.6,1.75,z,.24,3.5,.25,navy)
      art.box(side*4.6,.6,z-3,.22,1.2,6,azure)
      art.box(side*4.6,1.25,z-3,.25,.12,6,navy)
      art.box(side*4.59,2.8,z-3,.23,.12,6,steel)
      art.box(side*3.8,.31,z-3,.74,.2,2.4,navy)
      art.box(side*4.12,.59,z-3,.18,.74,2.4,teal)
      for (const offset of [2,4]) art.box(side*3.8,.16,z-offset,.55,.32,.1,steel)
    }
  }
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

function figure(shirt: number, skin: number): THREE.Group {
  const group = new THREE.Group()
  const torso = new THREE.Mesh(boxGeom, new THREE.MeshBasicMaterial({ color: shirt }))
  torso.scale.set(.4, .62, .24)
  torso.position.y = .5
  const head = new THREE.Mesh(boxGeom, new THREE.MeshBasicMaterial({ color: skin }))
  head.scale.set(.24, .24, .24)
  head.position.y = .93
  group.add(torso, head)
  return group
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
  for (let z = -7; z > -length + 7; z -= 7.2) {
    for (const side of [-1, 1]) {
      art.box(side * 4.05, 1.75, z, .58, 3.5, .58, steel)
      art.box(side * 4.05, 3.28, z, .68, .1, .68, gold)
    }
  }
  for (let z = -12; z > -length + 12; z -= 24) {
    art.box(0, .55, z, 6.6, 1.1, .9, 0x236a78)
    art.box(0, 1.22, z - .08, 6.4, .5, .08, 0xf6f4ec)
    for (let i = -2; i <= 2; i++) art.box(i * 1.3, 1.6, z - .32, .46, .32, .05, navy)
    for (const side of [-1, 1]) {
      art.box(side * 2.85, .26, z + 1.5, .6, .38, .44, crimson)
      art.box(side * 3.5, .4, z + 2, .48, .64, .48, azure)
      art.box(side * 2.6, .2, z + 2.45, .46, .28, .4, gold)
    }
  }
  const labels = ['CHECK-IN', 'BAGGAGE CLAIM', 'SECURITY \u2192', 'GATES A1\u2013A12']
  labels.forEach((text, i) => art.sign(text, 0, 3.0, -16 - i * (length / labels.length), 4.4, .76, navy, gold))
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
  for (const side of [-1, 1]) {
    art.box(side * 2.55, .1, -length / 2, .9, .2, length, ink)
    art.box(side * 1.85, .42, -length / 2, .08, .5, length, steel)
  }
  for (let z = -9; z > -length + 9; z -= 16) {
    for (const side of [-1, 1]) art.box(side * 3.9, 1.9, z, .5, 3.8, .5, steel)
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
  for (let z=0;z>-span;z-=4) {
    const y = -z*slope
    for (const side of [-1,1]) {
      art.box(side*4.5,5,z,3.6,10,3.98,azure)
      art.box(side*4.5,10.1,z,3.6,.2,4,navy)
      art.box(side*3,7,z,.3,14,.25,navy)
      art.box(side*4.5,y+3,z,3,.14,3.85,0xe7e8dd)
    }
    art.box(0,y+5,z,9,.22,.36,steel)
    art.box(0,y+4.85,z,4,.09,.28,0xffffff)
  }
  art.sign('↑ INTERNATIONAL DEPARTURES',0,rise+2,-span,6,.8,navy,gold)
  art.box(1.15, rise + 2.4, -span - 1, 2.6, .4, 2.4, 0xf6f1e2)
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

  const riders = [[crimson, 0xffd2a6], [azure, 0xf2c9a0], [0x3a8f6d, 0xffe0b8], [0x6b4fa0, 0xf6b98a]].map(([shirt, skin]) => figure(shirt, skin))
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
  const glanceCycle = 6.2
  const glanceWindow = .55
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
  art.box(0, 1.9, -10.1, 3.2, 2.0, .3, navy)
  art.sign('TERMINAL 4 \u00B7 GATES F80\u2013F99', 0, 3.1, -9.6, 4.2, .6, navy, gold)
  const corridorEnd = -6 - driveSpeed * (duration - whipEnd + 4)
  concourse(art,-corridorEnd)
  art.box(0, -.04, (corridorEnd - 2) / 2, 9, .08, Math.abs(corridorEnd - 2) + 4, warm)
  art.box(0, 3.5, (corridorEnd - 2) / 2, 9.4, .1, Math.abs(corridorEnd - 2) + 4, 0xf7f1e2)
  const halfPeriod = Math.PI / weaveFreq
  for (let n = 1; n * halfPeriod < duration - whipEnd + 2; n++) {
    const tt = n * halfPeriod
    const side = n % 2 === 0 ? 1 : -1
    const z = -6 - driveSpeed * tt
    art.box(side * weaveAmp * 1.3, .55, z, .5, 1.1, .5, teal)
    art.box(side * weaveAmp * 1.3, 1.25, z, .62, .3, .62, 0x2f8f5c)
    if (n % 3 === 0) art.sign('GATE F87 \u2192', side * weaveAmp * 1.3, 2.2, z - .3, 2.4, .5, navy, gold)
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
    let yaw = Math.atan2(-weaveAmp * weaveFreq * Math.cos(dt * weaveFreq), driveSpeed) * .7
    const glancePhase = dt % glanceCycle
    if (glancePhase < glanceWindow) {
      const g = Math.sin(Math.PI * glancePhase / glanceWindow)
      yaw -= g * (calm() ? .4 : 2.4)
    }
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
  art.box(0, -.05, -5, 3.6, .1, 11, 0xcbb892)
  art.box(0, 2.55, -5, 3.9, .14, 11, 0xf2ece0)
  for (const side of [-1, 1]) {
    art.box(side * 2.0, 1.2, -5, .2, 2.4, 11, 0xcf3c54)
    art.box(side * 1.9, 2.25, -5, .5, .4, 11, steel)
  }
  const rowZ = [-2.2, -3.4, -6.2, -7.4, -8.6]
  for (const z of rowZ) {
    for (const side of [-1, 1]) {
      art.box(side * 1.35, .62, z, .72, 1.24, .62, 0x1b2236)
      art.box(side * 1.35, 1.3, z, .78, .16, .5, steel)
    }
  }
  for (let z = -1; z > -10; z -= 1.8) {
    for (const side of [-1, 1]) art.box(side * 2.05, 1.7, z, .08, .56, .9, 0x11182a)
  }
  art.sign('SEAT 1A \u00B7 RICHARD', 0, 2.35, -3.6, 2.2, .4, navy, gold)
  art.finish()

  const cloudTex = canvasTexture(128, 128, ctx => {
    ctx.fillStyle = '#bfe3f5'
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = '#ffffff'
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.ellipse(20 + i * 18, 60 + Math.sin(i) * 20, 24, 12, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  const windowGeom = new THREE.PlaneGeometry(.7, .44)
  for (let z = -1; z > -10; z -= 1.8) {
    for (const side of [-1, 1]) {
      const pane = new THREE.Mesh(windowGeom, new THREE.MeshBasicMaterial({ map: cloudTex }))
      pane.position.set(side * 2.1, 1.7, z)
      pane.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2
      scene.add(pane)
    }
  }

  const belt = new THREE.Mesh(new THREE.BoxGeometry(.5, .18, .05), new THREE.MeshBasicMaterial({ color: gold }))
  belt.position.set(0, 2.3, -2)
  scene.add(belt)

  const pivot = new THREE.Group()
  pivot.position.set(0, .58, -2.6)
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.5, .28), new THREE.MeshBasicMaterial({ color: 0x3a2742 }))
  back.position.set(0, .78, -.06)
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(1.08, .5, .3), new THREE.MeshBasicMaterial({ color: 0x4a3252 }))
  headrest.position.set(0, 1.55, -.08)
  pivot.add(back, headrest)
  scene.add(pivot)
  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(1.04, .3, 1.0), new THREE.MeshBasicMaterial({ color: 0x2c1d36 }))
  seatBase.position.set(0, .2, -2.3)
  scene.add(seatBase)

  return (elapsed, travel, cover, kick) => {
    const open = THREE.MathUtils.smoothstep(Math.min(elapsed, 1), 0, 1)
    pivot.rotation.x = -open * 1.2
    belt.material.color.setHex(Math.sin(elapsed * 2.4) > 0 ? gold : navy)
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
