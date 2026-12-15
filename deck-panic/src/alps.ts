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

// ---- shared static-scenery helpers (all take a path distance d>=0; dir flips +Z/-Z) ----

function pine(s: Scenery, x: number, y: number, d: number, dir: number, scale: number, dark: boolean): void {
  const z = dir * d
  const green = dark ? pineDark : pineLight
  s.box(x, y + .22 * scale, z, .16 * scale, .44 * scale, .16 * scale, trunk)
  s.box(x, y + .62 * scale, z, 1.12 * scale, .5 * scale, 1.12 * scale, green)
  s.box(x, y + .98 * scale, z, .82 * scale, .46 * scale, .82 * scale, green)
  s.box(x, y + 1.3 * scale, z, .5 * scale, .42 * scale, .5 * scale, green)
  s.box(x, y + 1.58 * scale, z, .22 * scale, .3 * scale, .22 * scale, green)
}

function chalet(s: Scenery, x: number, y: number, d: number, dir: number): void {
  const z = dir * d
  s.box(x, y + .9, z, 3.6, 1.8, 2.7, chaletWall)
  s.box(x, y + .9, z - dir * .02, 3.64, 1.8, 2.74, chaletWallDark)
  s.box(x, y + 2.05, z, 4.1, .5, 3.3, chaletRoof)
  s.box(x, y + 2.37, z, 4.5, .26, 3.7, ink)
  s.box(x, y + 1.78, z + dir * 1.38, 1.05, 1, .1, windowGlow)
  s.box(x, y + 1.78, z + dir * 1.38, 1.2, 1.16, .04, ink)
  s.box(x, y + .55, z + dir * 1.36, .72, 1.1, .08, flagRed)
  for (let i = -1; i <= 1; i += 2) s.box(x + i * 1.9, y + .78, z + dir * .4, .22, 1.56, 1.6, ink)
}

function peak(s: Scenery, x: number, d: number, width: number, height: number): void {
  const z = d
  s.box(x, height * .42, z, width, height * .84, width * .92, rockDark)
  s.box(x, height * .8, z, width * .56, height * .42, width * .52, snowShade)
  s.box(x, height * .97, z, width * .26, height * .18, width * .22, snow)
}

function peaks(s: Scenery, d: number): void {
  const lane = [[-83, 57, 54], [-46, 72, 42], [-5, 46, 53], [34, 81, 42], [76, 68, 53]] as const
  for (const [x, height, width] of lane) peak(s, x, d, width, height)
}

function marker(s: Scenery, x: number, d: number, dir: number, odd: boolean, y: number): void {
  const z = dir * d
  s.box(x, y+.62, z, .07, 1.24, .07, 0x5c4330)
  s.box(x, y+1.16, z, .17, .22, .04, odd ? flagRed : ink)
}

function corduroy(s: Scenery, cx: number, d0: number, d1: number, dir: number, altitude: (d: number) => number, width: number): void {
  const mid = (d0 + d1) / 2
  const y = altitude(mid)
  s.box(cx, y - .35, dir * mid, width, .7, (d1 - d0) + .06, snow)
  for (let x = -width / 2 + .4; x < width / 2; x += .8) s.box(cx + x, y - .02, dir * mid, .12, .05, d1 - d0, snowShade)
}

function gate(s: Scenery, x: number, d: number, dir: number, blue: boolean, y: number): void {
  const z = dir * d
  const color = blue ? 0x2f6fe0 : flagRed
  s.box(x, y+.95, z, .1, 1.9, .1, color)
  s.box(x, y+1.68, z + dir * .14, .62, .46, .04, color)
}

function liftTower(s: Scenery, d: number, dir: number, altitude: (d: number) => number): void {
  const z = dir * d
  const base = altitude(d)
  const h = 4.6
  for (const x of [-2.3, 2.3]) {
    s.box(x, base + h / 2, z, .3, h, .3, towerSteel)
    s.box(x, base + h / 2, z, .34, h, .06, ink)
  }
  s.box(0, base + h + .25, z, 5.2, .26, .26, towerSteel)
  s.box(0, base + h - .9, z, 5, .18, .18, ink)
  for (const x of [-2.3, 2.3]) s.box(x, base + h * .55, z, .32, .14, .9, ink)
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
  chalet(scenery, -1.6, 0, 1.5, dir)
  chalet(scenery, 2.6, 0, 3, dir)
  scenery.sign('GIPFELBANK EXPRESS', 0, 3.6, dir * 2, 4.2, 1.1, 0x16213a, gold)
  for (let d = 1; d < 95; d += 4.6) {
    liftTower(scenery, d, dir, altitude)
    for (const x of [-7, 7]) pine(scenery, x + Math.sin(d) * 1.6, altitude(d) - .3, d + 1.2, dir, .8 + Math.sin(d * 1.7) * .3, d % 9 < 4.5)
    for (let x = -10; x <= 10; x += 3.3) scenery.box(x, altitude(d) - .5, dir * d, 2.6, 1, 4.4, d % 9 < 4.5 ? snow : snowShade)
  }
  scenery.sign('QUANTIFY THE DROP', -6, altitude(42) + 2.6, dir * 42, 3.6, 1, flagRed, snow)
  scenery.sign('LOW BEAM · DUCK', 6.4, altitude(70) + 2.4, dir * 70, 3.2, .95, ink, gold)
  peaks(scenery, dir * 140)
  scenery.finish()

  const sun = new THREE.Mesh(new THREE.SphereGeometry(14, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }))
  sun.position.set(-40, 70, dir * 180)
  scene.add(sun)

  const sky = new THREE.Color(0xbfe6ff)
  const fog = new THREE.Fog(0xdcf1ff, 20, 150)
  const snowfall = createSnowfall(scene, 220, .14)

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
  const slope = .22
  const bump = (d: number) => Math.sin(d * 2.3) * .09 + Math.sin(d * 5.1) * .04
  const altitude = (d: number) => -d * slope + bump(d)
  const scenery = new Scenery(scene)
  for (let d = 2; d < 120; d += 4) corduroy(scenery, 0, d, d + 4, dir, altitude, 9.4)
  for (let d = 4; d < 118; d += 7.8) gate(scenery, Math.sin(d * .16) * 2.2 - 2.1, d, dir, true,altitude(d))
  for (let d = 8; d < 118; d += 7.8) gate(scenery, Math.sin(d * .16) * 2.2 + 2.1, d, dir, false,altitude(d))
  for (let d = 2; d < 118; d += 3) {
    marker(scenery, -5.6, d, dir, d % 6 < 3,altitude(d))
    marker(scenery, 5.6, d, dir, d % 6 >= 3,altitude(d))
  }
  for (let d = 4; d < 118; d += 5.4) {
    pine(scenery, -8.4 - Math.sin(d) * 1.2, altitude(d) - .3, d, dir, .9 + Math.sin(d * 2.1) * .3, d % 11 < 5.5)
    pine(scenery, 8.4 + Math.cos(d) * 1.2, altitude(d) - .3, d + 2, dir, .9 + Math.cos(d * 2.1) * .3, d % 11 >= 5.5)
  }
  chalet(scenery, -9, altitude(2), 2, dir)
  scenery.sign('BLACK DIAMOND BUYOUT', 0, altitude(0) + 3.4, dir * .5, 4.6, 1.15, ink, gold)
  scenery.sign('STOP-LOSS GATE', -5.2, altitude(46) + 2.4, dir * 46, 3, .9, flagRed, snow)
  scenery.sign('MODEL THE DOWNSIDE', 5.4, altitude(86) + 2.3, dir * 86, 3.4, .95, 0x2f6fe0, snow)
  peaks(scenery, dir * 170)
  scenery.finish()

  const sun = new THREE.Mesh(new THREE.SphereGeometry(13, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd98a }))
  sun.position.set(44, 55, dir * 200)
  scene.add(sun)

  const sky = new THREE.Color(0xaee0ff)
  const fog = new THREE.Fog(0xd8ecff, 10, 125)
  const snowfall = createSnowfall(scene, 200, .13)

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
      -.15 - launch * .12 + Math.sin(depth * 2.3) * .015 + kick * .02 - cover * .1,
      Math.cos(turn) * .11,
      -Math.cos(turn) * .42,
      'YXZ',
    )
    const wind = Math.sin(turn) * 3
    snowfall.update(camera.position.x - Math.cos(turn) * 1.4, camera.position.y + 4, camera.position.z - 2, 2.4, wind, 1.6, elapsed)
  }
}

// ---- PURSUIT: snowmobile chase, backward view (camera faces the way it came) ----

function buildPursuit(scene: THREE.Scene, camera: THREE.PerspectiveCamera): (elapsed: number, travel: number, cover: number, kick: number) => void {
  const dir = 1
  const rise = (d: number) => Math.sin(d * .12) * .9
  const bump = (d: number) => Math.sin(d * 3.1) * .16 + Math.sin(d * 7.3) * .07
  const altitude = (d: number) => rise(d) + bump(d)
  const scenery = new Scenery(scene)
  chalet(scenery, -2.2, altitude(0), 1, dir)
  chalet(scenery, 3, altitude(0), 2.4, dir)
  scenery.sign('CHASE LEGAL · NEXT EXIT', 0, altitude(0) + 3.3, dir * 4, 4.4, 1.1, ink, flagRed)
  for (let d = 2; d < 130; d += 4) corduroy(scenery, 0, d, d + 4, dir, altitude, 7.6)
  for (let d = 2; d < 128; d += 3) {
    marker(scenery, -5, d, dir, d % 6 < 3,altitude(d))
    marker(scenery, 5, d, dir, d % 6 >= 3,altitude(d))
  }
  for (let d = 5; d < 128; d += 5) {
    pine(scenery, -8 + Math.sin(d * .4) * 1.4, altitude(d) - .3, d, dir, .85 + Math.sin(d) * .25, d % 10 < 5)
    pine(scenery, 8 + Math.cos(d * .4) * 1.4, altitude(d) - .3, d + 2.4, dir, .85 + Math.cos(d) * .25, d % 10 >= 5)
  }
  scenery.sign('AVALANCHE OF DEBT', -5.6, altitude(50) + 2.4, dir * 50, 3.4, .95, flagRed, snow)
  scenery.sign('MARGIN CALL AHEAD', 6, altitude(96) + 2.4, dir * 96, 3.6, .95, ink, gold)
  peaks(scenery, dir * -160)
  scenery.finish()

  const sky = new THREE.Color(0x7c93b5)
  const fog = new THREE.Fog(0x9fb4d1, 8, 340)
  const snowfall = createSnowfall(scene, 240, .12)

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
      .05 + launch * .2 + Math.sin(elapsed * 7.3) * .012 + kick * .025 - cover * .1,
      Math.sin(elapsed * 1.9) * .05,
      Math.sin(elapsed * 2.6) * .05,
      'YXZ',
    )
    snowfall.update(camera.position.x, camera.position.y + 5, camera.position.z, 1.6, -Math.sin(elapsed * 2.6) * 2, 2.2, elapsed)
  }
}

export function alps(scene: THREE.Scene, camera: THREE.PerspectiveCamera, beat: string): (elapsed: number, travel: number, cover: number, kick: number) => void {
  if (beat === 'lift') return buildLift(scene, camera)
  if (beat === 'piste') return buildPiste(scene, camera)
  return buildPursuit(scene, camera)
}
