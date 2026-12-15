import * as THREE from 'three'
import { Scenery } from './scenery'

// Palette: Swiss alpine snow and rock, with finance-satire signage accents.
const snow = 0xf5fbff
const snowShade = 0xd7e6f5
const rockDark = 0x474b58
const pineDark = 0x1f5c3f
const pineLight = 0x2e8c5c
const trunk = 0x5c4330
const chaletWall = 0x8a5a3b
const chaletWallDark = 0x6f4830
const chaletRoof = 0x3f2a1d
const windowGlow = 0xffe9a8
const flagRed = 0xe3362f
const towerSteel = 0x7a8291
const gold = 0xffc24d
const ink = 0x1c2030

const loop3 = Math.PI * 2

function hex(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`
}

// ---- shared static-scenery helpers (all take a path distance d>=0; dir flips +Z/-Z) ----

function pine(s: Scenery, x: number, y: number, d: number, dir: number, scale: number, dark: boolean): void {
  const z = dir * d
  const green = dark ? pineDark : pineLight
  s.box(x, y + .22 * scale, z, .16 * scale, .44 * scale, .16 * scale, trunk)
  s.box(x, y + .62 * scale, z, 1.12 * scale, .5 * scale, 1.12 * scale, green)
  s.box(x, y + .98 * scale, z, .82 * scale, .46 * scale, .82 * scale, green)
  s.box(x, y + 1.3 * scale, z, .5 * scale, .42 * scale, .5 * scale, green)
  s.box(x, y + 1.58 * scale, z, .22 * scale, .3 * scale, .22 * scale, green)
  s.box(x, y + 1.76 * scale, z, .1 * scale, .12 * scale, .1 * scale, snow)
  s.pool(x, y + .02, z, 1.3 * scale, 1.05 * scale, ink, .14)
}

function boulder(s: Scenery, x: number, y: number, d: number, dir: number, scale: number): void {
  const z = dir * d
  s.box(x, y + .16 * scale, z, .95 * scale, .32 * scale, .82 * scale, rockDark)
  s.box(x + .1 * scale, y + .34 * scale, z - .05 * scale, .52 * scale, .24 * scale, .48 * scale, snowShade)
  s.box(x - .18 * scale, y + .3 * scale, z + .1 * scale, .3 * scale, .18 * scale, .3 * scale, snow)
  s.pool(x, y + .02, z, 1.3 * scale, 1.1 * scale, ink, .13)
}

function fence(s: Scenery, x: number, d: number, dir: number, y: number): void {
  const z = dir * d
  s.box(x, y + .05, z, .08, .62, .08, trunk)
  s.box(x, y + .36, z, .58, .06, .06, trunk)
  s.box(x, y + .18, z, .58, .06, .06, trunk)
}

function hut(s: Scenery, x: number, y: number, d: number, dir: number): void {
  const z = dir * d
  s.box(x, y + .6, z, 1.9, 1.2, 1.7, chaletWall)
  s.box(x, y + .6, z - dir * .02, 1.94, 1.2, 1.74, chaletWallDark)
  s.box(x, y + 1.35, z, 2.3, .3, 2.1, chaletRoof)
  s.box(x, y + 1.52, z, 2.5, .13, 2.3, snow)
  s.box(x, y + .72, z + dir * .86, .48, .56, .06, ink)
  s.box(x, y + .72, z + dir * .86, .4, .46, .03, windowGlow)
  s.box(x, y - .02, z + dir * .7, .06, .4, .06, chaletRoof)
  s.glow(x, y + .78, z + dir * 1.1, 1.2, 1.1, windowGlow, .35)
  s.pool(x, y + .02, z, 3.2, 2.6, ink, .15)
}

function chalet(s: Scenery, x: number, y: number, d: number, dir: number): void {
  const z = dir * d
  s.box(x, y + .9, z, 3.6, 1.8, 2.7, chaletWall)
  s.box(x, y + .9, z - dir * .02, 3.64, 1.8, 2.74, chaletWallDark)
  s.box(x, y + 2.05, z, 4.1, .5, 3.3, chaletRoof)
  s.box(x, y + 2.22, z, 4.0, .12, 3.2, snow)
  s.box(x, y + 2.37, z, 4.5, .26, 3.7, ink)
  s.box(x, y + 1.78, z + dir * 1.38, 1.05, 1, .1, windowGlow)
  s.box(x, y + 1.78, z + dir * 1.38, 1.2, 1.16, .04, ink)
  s.box(x, y + .55, z + dir * 1.36, .72, 1.1, .08, flagRed)
  s.box(x, y - .05, z + dir * .2, .06, .85, .06, trunk)
  for (let i = -1; i <= 1; i += 2) s.box(x + i * 1.9, y + .78, z + dir * .4, .22, 1.56, 1.6, ink)
  for (let i = -1; i <= 1; i += 2) s.box(x + i * 1.9, y + 1.68, z + dir * .4, .3, .08, 1.7, chaletRoof)
  s.glow(x, y + 1.8, z + dir * 1.8, 2.1, 2.1, windowGlow, .4)
  s.pool(x, y + .03, z, 5, 3.6, ink, .15)
}

function peaks(scene: THREE.Scene, distance: number, valley: number): void {
  const lane = [
    [-96, 46, 32], [-83, 63, 50], [-62, 40, 28], [-46, 78, 46], [-24, 42, 26],
    [-5, 50, 56], [18, 38, 24], [34, 86, 46], [58, 44, 28], [76, 70, 54], [94, 42, 30],
  ] as const
  const positions: number[] = []
  const colors: number[] = []
  const stone = [0x526389,0x798aac,0x435471,0x637696,0x394d73,0x8394b0]
  const frost = [0xe4f2ff,0xfff5e2,0xa6bfdf,0xc5d9ed,0x7797be,0xb6cce5]
  const shade = new THREE.Color()
  for (const [x,height,width] of lane) {
    const z = -distance + Math.sin(x*.37)*9
    const tip = [x+width*.12,valley+height,z]
    let base = [x-width*1.16,valley-24,z]
    let lip = [x-width*.39,valley+height*.64,z]
    for (let i=0;i<6;i++) {
      const f = (i+1)/6
      const ridge = Math.sin(f*Math.PI)*width*(i%2 ? .54 : .83)
      const edge = [x+width*2.32*(f-.5),valley-24,z+ridge]
      const line = .27+.095*Math.sin(x+i*2)
      const snowline = [tip[0]+(edge[0]-tip[0])*line,valley+height*(1-line),z+ridge*line]
      positions.push(...base,...edge,...lip, ...lip,...edge,...snowline, ...lip,...snowline,...tip)
      shade.setHex(stone[i])
      for (let v=0;v<6;v++) colors.push(shade.r,shade.g,shade.b)
      shade.setHex(frost[i])
      for (let v=0;v<3;v++) colors.push(shade.r,shade.g,shade.b)
      base = edge
      lip = snowline
    }
  }
  const terrain = new THREE.BufferGeometry()
  terrain.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  terrain.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  scene.add(new THREE.Mesh(terrain,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})))
}

function marker(s: Scenery, x: number, d: number, dir: number, odd: boolean, y: number): void {
  const z = dir * d
  s.box(x, y+.62, z, .07, 1.24, .07, trunk)
  s.box(x, y+1.16, z, .17, .22, .04, odd ? flagRed : ink)
  s.pool(x, y+.015, z, .5, .42, ink, .1)
}

export function snowHeight(id: 'piste' | 'pursuit',d: number): number {
  return id==='piste' ? -.22*d : Math.sin(d*.12)*.9
}

// Continuous vertex-colored snowfield: no gaps beside the groomed line, follows
// an arbitrary altitude curve so the same helper serves the lift's slope and
// the piste/pursuit's snowHeight curves.
function terrain(scene: THREE.Scene, altitude: (d: number) => number, dir: number, width: number, length: number): void {
  const mesh = new THREE.PlaneGeometry(width, length, 18, Math.round(length))
  const positions = mesh.getAttribute('position')
  const colors = new Float32Array(positions.count*3)
  const tints = [new THREE.Color(snowShade),new THREE.Color(snow)]
  const half = length / 2
  for (let i=0;i<positions.count;i++) {
    const x = positions.getX(i)
    const depth = positions.getY(i)+half
    const bump = Math.sin(depth*.4+x*.6)*.025 + Math.sin(x*1.3-depth*.08)*.02
    positions.setXYZ(i,x,altitude(depth)+bump,depth*dir)
    tints[i%2].toArray(colors,i*3)
  }
  mesh.setAttribute('color',new THREE.BufferAttribute(colors,3))
  scene.add(new THREE.Mesh(mesh,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})))
}

function gate(s: Scenery, x: number, d: number, dir: number, blue: boolean, y: number): void {
  const z = dir * d
  const color = blue ? 0x2f6fe0 : flagRed
  s.box(x, y+.95, z, .1, 1.9, .1, color)
  s.box(x, y+1.68, z + dir * .14, .62, .46, .04, color)
  s.box(x, y+1.94, z, .13, .13, .13, color)
  s.pool(x, y+.02, z, 1, .7, ink, .11)
}

function liftTower(s: Scenery, d: number, dir: number, altitude: (d: number) => number): void {
  const z = dir * d
  const base = altitude(d)
  const h = 4.6
  for (const x of [-2.3, 2.3]) {
    s.box(x, base + .12, z, .64, .24, .64, rockDark)
    s.box(x, base + h / 2, z, .3, h, .3, towerSteel)
    s.box(x, base + h / 2, z, .34, h, .06, ink)
    s.box(x, base + h * .3, z, .32, .14, .9, ink)
  }
  s.box(0, base + h + .25, z, 5.2, .26, .26, towerSteel)
  s.box(0, base + h - .9, z, 5, .18, .18, ink)
  for (const x of [-2.3, 2.3]) s.box(x, base + h * .55, z, .32, .14, .9, ink)
  s.glow(0, base + h + .5, z, 1.1, 1.1, flagRed, .5)
}

// ---- small, continuously recomputed snowfall (stateless per frame, no per-frame allocation) ----

interface Snowfall { update(cx: number, cy: number, cz: number, fall: number, wind: number, drift: number, elapsed: number): void }

function createSnowfall(scene: THREE.Scene, count: number, size: number): Snowfall {
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)
  const seeds = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    seeds[i * 3] = Math.random() - .5
    seeds[i * 3 + 1] = Math.random()
    seeds[i * 3 + 2] = Math.random() * loop3
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({ color: 0xffffff, size, sizeAttenuation: true, transparent: true, opacity: .88, depthWrite: false })
  scene.add(new THREE.Points(geometry, material))
  return {
    update(cx, cy, cz, fall, wind, drift, elapsed) {
      for (let i = 0; i < count; i++) {
        const sx = seeds[i * 3], su = seeds[i * 3 + 1], phase = seeds[i * 3 + 2]
        const band = ((su + elapsed * fall * .05) % 1)
        positions[i * 3] = cx + sx * 20 + Math.sin(elapsed * .6 + phase) * (1.4 + drift) + wind * elapsed
        positions[i * 3 + 1] = cy + (1 - band) * 18 - 4
        positions[i * 3 + 2] = cz + ((phase / loop3) - .5) * 20
      }
      geometry.attributes.position.needsUpdate = true
    },
  }
}

// ---- painted jagged horizon: a wide, fog-immune, camera-tracking backdrop so the
// mountain skyline stays crisp regardless of fog falloff, pitch, or how far the
// on-rails camera travels. Built once per beat from deterministic sine ridgelines. ----

const horizonCanvasW = 1536
const horizonCanvasH = 672
const horizonPlaneW = 960
const horizonPlaneH = 420

function ridgeYs(width: number, baseY: number, amp: number, phase: number): number[] {
  const samples = 80
  const ys: number[] = []
  for (let i = 0; i <= samples; i++) {
    const x = i / samples * width
    ys.push(
      baseY
      - Math.sin(x * .0026 + phase) * amp
      - Math.sin(x * .0061 + phase * 1.7 + 1.1) * amp * .5
      - Math.sin(x * .0143 + phase * 2.6 + 2.3) * amp * .26
      - Math.max(0, Math.sin(x * .034 + phase * 3.3)) * amp * .16,
    )
  }
  return ys
}

function fillRidge(ctx: CanvasRenderingContext2D, width: number, height: number, ys: number[], rock: number, snowColor: number, cutoff: number, snowDepth: number): void {
  const n = ys.length - 1
  ctx.fillStyle = hex(rock)
  ctx.beginPath()
  ctx.moveTo(0, height)
  for (let i = 0; i <= n; i++) ctx.lineTo(i / n * width, ys[i])
  ctx.lineTo(width, height)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = hex(snowColor)
  ctx.beginPath()
  ctx.moveTo(0, Math.max(ys[0], Math.min(ys[0] + snowDepth, cutoff)))
  for (let i = 0; i <= n; i++) ctx.lineTo(i / n * width, Math.max(ys[i], Math.min(ys[i] + snowDepth, cutoff)))
  for (let i = n; i >= 0; i--) ctx.lineTo(i / n * width, ys[i])
  ctx.closePath()
  ctx.fill()
}

function paintSun(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: number): void {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
  grad.addColorStop(0, hex(color))
  grad.addColorStop(.32, hex(color))
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(x, y, r, 0, loop3)
  ctx.fill()
}

interface HorizonSpec {
  top: number
  bottom: number
  far: number
  near: number
  farSnow: number
  nearSnow: number
  phase: number
  elevation: number
  sun?: { u: number, v: number, r: number, color: number }
}

function buildHorizon(scene: THREE.Scene, spec: HorizonSpec, behind: number): (camX: number, camY: number, camZ: number) => void {
  const canvas = document.createElement('canvas')
  canvas.width = horizonCanvasW
  canvas.height = horizonCanvasH
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createLinearGradient(0, 0, 0, horizonCanvasH)
  grad.addColorStop(0, hex(spec.top))
  grad.addColorStop(1, hex(spec.bottom))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, horizonCanvasW, horizonCanvasH)
  if (spec.sun) paintSun(ctx, spec.sun.u * horizonCanvasW, spec.sun.v * horizonCanvasH, spec.sun.r * horizonCanvasH, spec.sun.color)
  const farYs = ridgeYs(horizonCanvasW, horizonCanvasH * .58, 56, spec.phase)
  fillRidge(ctx, horizonCanvasW, horizonCanvasH, farYs, spec.far, spec.farSnow, horizonCanvasH * .52, 24)
  const nearYs = ridgeYs(horizonCanvasW, horizonCanvasH * .74, 98, spec.phase + 4.1)
  fillRidge(ctx, horizonCanvasW, horizonCanvasH, nearYs, spec.near, spec.nearSnow, horizonCanvasH * .63, 44)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.MeshBasicMaterial({ map: texture, fog: false, depthWrite: false })
  texture.repeat.y = 4
  texture.offset.y = -1.5
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(horizonPlaneW,horizonPlaneH*4),material)
  mesh.renderOrder = -10
  scene.add(mesh)
  return (camX, camY, camZ) => mesh.position.set(camX, camY + spec.elevation, camZ - behind)
}

// ---- fov sync, mirrors office.ts's asymmetric vertical-fov formula ----

function makeFovSync(camera: THREE.PerspectiveCamera, minVertical: number, horizontal: number): () => void {
  let lastAspect = -1
  return () => {
    if (camera.aspect === lastAspect) return
    lastAspect = camera.aspect
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.max(minVertical, horizontal / camera.aspect)))
    camera.updateProjectionMatrix()
  }
}

function depthOf(travel: number, elapsed: number, intro: number, speed: number): number {
  return intro * THREE.MathUtils.smoothstep(travel, 0, 1) + elapsed * speed
}

// ---- LIFT: chairlift ascent, twin cable, passing chairs ----

function buildChair(): THREE.Group {
  const group = new THREE.Group()
  const bench = new THREE.Mesh(new THREE.BoxGeometry(1.5, .14, .5), new THREE.MeshBasicMaterial({ color: gold }))
  bench.position.y = 0
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.5, .6, .1), new THREE.MeshBasicMaterial({ color: gold }))
  back.position.set(0, .35, -.22)
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, .07, .07), new THREE.MeshBasicMaterial({ color: ink }))
  bar.position.set(0, .34, .22)
  const frame = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.1, .08), new THREE.MeshBasicMaterial({ color: towerSteel }))
  frame.position.set(0, .75, -.1)
  group.add(bench, back, bar, frame)
  return group
}

function buildLift(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  const dir = -1
  const slope = .46
  const altitude = (d: number) => d * slope
  const scenery = new Scenery(scene)
  terrain(scene, altitude, dir, 44, 112)
  chalet(scenery, -1.6, 0, 1.5, dir)
  chalet(scenery, 2.6, 0, 3, dir)
  scenery.sign('GIPFELBANK EXPRESS', 0, 3.6, dir * 2, 4.2, 1.1, 0x16213a, gold)
  for (let d = 1; d < 95; d += 4.6) {
    liftTower(scenery, d, dir, altitude)
    for (const x of [-7, 7]) pine(scenery, x + Math.sin(d) * 1.6, altitude(d+1.2) - .05, d + 1.2, dir, 1.3 + Math.sin(d * 1.7) * .3, d % 9 < 4.5)
  }
  for (let d = 9; d < 90; d += 16) for (const side of [-1, 1]) boulder(scenery, side * 15 + Math.cos(d) * 2.2, altitude(d+side*2) - .25, d + side * 2, dir, 1 + Math.sin(d) * .3)
  hut(scenery, -13, altitude(34) - .2, 34, dir)
  chalet(scenery, -8, altitude(90) - .2, 90, dir)
  chalet(scenery, 8, altitude(90) - .2, 90, dir)
  scenery.sign('SUMMIT TERMINUS', 0, altitude(90) + 4.4, dir * 92, 4.4, 1.1, ink, gold)
  scenery.sign('QUANTIFY THE DROP', -6, altitude(42) + 2.6, dir * 42, 3.6, 1, flagRed, snow)
  scenery.sign('LOW BEAM · DUCK', 6.4, altitude(70) + 2.4, dir * 70, 3.2, .95, ink, gold)
  scenery.glow(-10, altitude(28) + 24, dir * 30, 26, 16, 0xffffff, .2)
  scenery.glow(12, altitude(58) + 30, dir * 60, 32, 18, 0xffffff, .18)
  peaks(scene,162,43)
  scenery.finish()

  const skyTop = 0xbfe6ff
  const sky = new THREE.Color(skyTop)
  const fog = new THREE.Fog(0xdcf1ff, 24, 260)
  const snowfall = createSnowfall(scene, 220, .14)
  const horizon = buildHorizon(scene, {
    top: skyTop, bottom: 0xeef8ff, far: 0x92abc9, near: rockDark,
    farSnow: snowShade, nearSnow: snow, phase: .4, elevation:108,
    sun: { u: .355, v: .34, r: .16, color: 0xfff6d8 },
  }, 210)

  for (const side of [-1,1]) {
    const cable = new THREE.Mesh(new THREE.BoxGeometry(.06,.06,Math.hypot(95,altitude(95))),new THREE.MeshBasicMaterial({color:ink}))
    cable.position.set(side*1.03,altitude(47.5)+3.7,-47.5)
    cable.rotation.x = Math.atan(slope)
    scene.add(cable)
  }
  const chairs = Array.from({ length: 9 }, buildChair)
  for (const chair of chairs) scene.add(chair)
  const loopLen = 48
  const gap = loopLen / chairs.length
  const chairSpeed = 6.8
  const cableOffset = 2.35

  const syncFov = makeFovSync(camera, .5, .82)
  camera.near = .1
  camera.far = 420

  return (elapsed, travel, cover, kick) => {
    syncFov()
    scene.background = sky
    scene.fog = fog
    const depth = depthOf(travel, elapsed, 5, 3.1)
    const launch = 1 - THREE.MathUtils.smoothstep(travel, 0, 1)
    camera.position.set(
      Math.sin(elapsed * 1.1) * .18,
      1.5 + altitude(depth) + Math.sin(elapsed * 1.7) * .05 + Math.sin(elapsed * .37) * .03 - cover * .55,
      -depth,
    )
    camera.rotation.set(
      .42 - launch * .12 + kick * .02 - cover * .09,
      Math.sin(elapsed * .9) * .03,
      Math.sin(elapsed * 1.3) * .05,
      'YXZ',
    )
    horizon(camera.position.x, camera.position.y, camera.position.z)
    for (let i = 0; i < chairs.length; i++) {
      const t = (elapsed * chairSpeed + i * gap) % loopLen
      const chairDepth = depth + (loopLen / 2 - t)
      chairs[i].position.set(cableOffset, altitude(chairDepth) + .95 + Math.sin(t * 3) * .03, -chairDepth)
      chairs[i].rotation.y = Math.PI
    }
    snowfall.update(camera.position.x, camera.position.y + 6, camera.position.z, 1, 0, 0, elapsed)
  }
}

// ---- PISTE: carving downhill slalom, banked camera weaving through gates ----

function buildPiste(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  const dir = -1
  const altitude = (d: number) => snowHeight('piste',d)
  const scenery = new Scenery(scene)
  terrain(scene, altitude, dir, 42, 160)
  for (let d = 4; d < 118; d += 7.8) gate(scenery, Math.sin(d * .16) - 3.8, d, dir, true,altitude(d))
  for (let d = 8; d < 118; d += 7.8) gate(scenery, Math.sin(d * .16) + 3.8, d, dir, false,altitude(d))
  for (let d = 2; d < 118; d += 3) {
    marker(scenery, -5.6, d, dir, d % 6 < 3,altitude(d))
    marker(scenery, 5.6, d, dir, d % 6 >= 3,altitude(d))
  }
  for (let d = 4; d < 118; d += 5.4) {
    pine(scenery, -8.4 - Math.sin(d) * 1.2, altitude(d) - .3, d, dir, .9 + Math.sin(d * 2.1) * .3, d % 11 < 5.5)
    pine(scenery, 8.4 + Math.cos(d) * 1.2, altitude(d) - .3, d + 2, dir, .9 + Math.cos(d * 2.1) * .3, d % 11 >= 5.5)
  }
  for (let d = 6; d < 116; d += 6) {
    fence(scenery, -11, d, dir, altitude(d))
    fence(scenery, 11, d, dir, altitude(d))
  }
  for (let d = 14; d < 112; d += 22) for (const side of [-1,1]) boulder(scenery, side * (14 + Math.sin(d) * 2), altitude(d) - .3, d, dir, 1 + Math.cos(d) * .3)
  chalet(scenery, -9, altitude(2), 2, dir)
  hut(scenery, 10, altitude(60) - .3, 60, dir)
  scenery.sign('BLACK DIAMOND BUYOUT', 0, altitude(0) + 3.4, dir * .5, 4.6, 1.15, ink, gold)
  scenery.sign('STOP-LOSS GATE', -5.2, altitude(46) + 2.4, dir * 46, 3, .9, flagRed, snow)
  scenery.sign('MODEL THE DOWNSIDE', 5.4, altitude(86) + 2.3, dir * 86, 3.4, .95, 0x2f6fe0, snow)
  scenery.glow(10, altitude(80) + 22, dir * 100, 34, 20, 0xffd98a, .22)
  scenery.glow(-14, altitude(30) + 16, dir * 40, 22, 14, 0xffffff, .16)
  peaks(scene,203,-52)
  scenery.finish()

  const skyTop = 0xaee0ff
  const sky = new THREE.Color(skyTop)
  const fog = new THREE.Fog(0xd8ecff, 14, 260)
  const snowfall = createSnowfall(scene, 200, .13)
  const horizon = buildHorizon(scene, {
    top: skyTop, bottom: 0xffca93, far: 0xc7a98f, near: rockDark,
    farSnow: snowShade, nearSnow: 0xfff2df, phase: 2.1, elevation:-21,
    sun: { u: .64, v: .405, r: .14, color: 0xffd98a },
  }, 240)

  const laneFreq = .16
  const laneAmp = 2.2
  const syncFov = makeFovSync(camera, .52, .84)
  camera.near = .1
  camera.far = 420

  return (elapsed, travel, cover, kick) => {
    syncFov()
    scene.background = sky
    scene.fog = fog
    const depth = depthOf(travel, elapsed, 6, 4.4)
    const launch = 1 - THREE.MathUtils.smoothstep(travel, 0, 1)
    const turn = depth * laneFreq
    camera.position.set(
      Math.sin(turn) * laneAmp,
      1.55 + altitude(depth) - cover * .5,
      -depth,
    )
    camera.rotation.set(
      -.27 - launch * .12 + Math.sin(depth * 2.3) * .015 + kick * .02 - cover * .1,
      Math.cos(turn) * .05,
      -Math.cos(turn) * .19,
      'YXZ',
    )
    horizon(camera.position.x, camera.position.y, camera.position.z)
    const wind = Math.sin(turn) * 3
    snowfall.update(camera.position.x - Math.cos(turn) * 1.4, camera.position.y + 4, camera.position.z - 2, 2.4, wind, 1.6, elapsed)
  }
}

// ---- PURSUIT: snowmobile chase, backward view (camera faces the way it came) ----

function buildPursuit(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  const dir = 1
  const altitude = (d: number) => snowHeight('pursuit',d)
  const scenery = new Scenery(scene)
  chalet(scenery, -2.2, altitude(0), 1, dir)
  chalet(scenery, 3, altitude(0), 2.4, dir)
  scenery.sign('CHASE LEGAL · NEXT EXIT', 0, altitude(0) + 3.3, dir * 4, 4.4, 1.1, ink, flagRed)
  terrain(scene, altitude, dir, 38, 140)
  for (let d = 2; d < 128; d += 3) {
    marker(scenery, -5, d, dir, d % 6 < 3,altitude(d))
    marker(scenery, 5, d, dir, d % 6 >= 3,altitude(d))
  }
  for (let d = 5; d < 128; d += 5) {
    pine(scenery, -8 + Math.sin(d * .4) * 1.4, altitude(d) - .3, d, dir, .85 + Math.sin(d) * .25, d % 10 < 5)
    pine(scenery, 8 + Math.cos(d * .4) * 1.4, altitude(d) - .3, d + 2.4, dir, .85 + Math.cos(d) * .25, d % 10 >= 5)
  }
  for (let d = 8; d < 126; d += 7) {
    fence(scenery, -10, d, dir, altitude(d))
    fence(scenery, 10, d, dir, altitude(d))
  }
  for (let d = 16; d < 122; d += 24) for (const side of [-1,1]) boulder(scenery, side * (13 + Math.cos(d) * 2), altitude(d) - .3, d, dir, 1.1 + Math.sin(d) * .3)
  hut(scenery, -12, altitude(74) - .2, 74, dir)
  scenery.sign('AVALANCHE OF DEBT', -5.6, altitude(50) + 2.4, dir * 50, 3.4, .95, flagRed, snow)
  scenery.sign('MARGIN CALL AHEAD', 6, altitude(96) + 2.4, dir * 96, 3.6, .95, ink, gold)
  scenery.glow(-8, altitude(40) + 18, dir * -40, 30, 16, 0xffffff, .14)
  peaks(scene,142,-12)
  scenery.finish()

  const skyTop = 0x7c93b5
  const sky = new THREE.Color(skyTop)
  const fog = new THREE.Fog(0x9fb4d1, 10, 380)
  const snowfall = createSnowfall(scene, 240, .12)
  const horizon = buildHorizon(scene, {
    top: skyTop, bottom: 0xb7c6dc, far: 0x7f93ad, near: 0x4b5568,
    farSnow: 0xd6e0ec, nearSnow: 0xe6eef7, phase: 5.3, elevation:48,
  }, 230)

  const syncFov = makeFovSync(camera, .55, .9)
  camera.near = .1
  camera.far = 420

  return (elapsed, travel, cover, kick) => {
    syncFov()
    scene.background = sky
    scene.fog = fog
    const depth = depthOf(travel, elapsed, 5, 4.9)
    const launch = 1 - THREE.MathUtils.smoothstep(travel, 0, 1)
    camera.position.set(
      Math.sin(elapsed * 2.6) * .22 + Math.sin(elapsed * .6) * .3,
      1.35 + altitude(depth) - cover * .55,
      depth,
    )
    camera.rotation.set(
      -.06 + launch * .2 + Math.sin(elapsed * 7.3) * .012 + kick * .025 - cover * .1,
      Math.sin(elapsed * 1.9) * .05,
      Math.sin(elapsed * 2.6) * .05,
      'YXZ',
    )
    horizon(camera.position.x, camera.position.y, camera.position.z)
    snowfall.update(camera.position.x, camera.position.y + 5, camera.position.z, 1.6, -Math.sin(elapsed * 2.6) * 2, 2.2, elapsed)
  }
}

export function alps(scene: THREE.Scene, camera: THREE.PerspectiveCamera, beat: string): (elapsed: number, travel: number, cover: number, kick: number) => void {
  if (beat === 'lift') return buildLift(scene, camera)
  if (beat === 'piste') return buildPiste(scene, camera)
  return buildPursuit(scene, camera)
}
