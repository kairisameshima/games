import * as T from 'three'
import { cakeRadius, clamp, golden, halfHeight, type Kitchen } from './game.ts'
import { canvasMap, egg, group, mesh, turn, type Parent } from './shapes.ts'
import type { Loadout } from './progression.ts'

// Bake butter spots at several scales once. The shader browns the two faces independently.
const spots = canvasMap(512, 512, ctx => {
  ctx.fillStyle = '#888'
  ctx.fillRect(0, 0, 512, 512)
  const layer = document.createElement('canvas')
  const source = layer.getContext('2d')!
  const random = T.MathUtils.seededRandom
  random(364)
  for (let size = 8; size <= 512; size *= 2) {
    layer.width = layer.height = size
    const field = source.createImageData(size, size)
    for (let i = 0; i < field.data.length; i += 4) {
      field.data[i] = field.data[i + 1] = field.data[i + 2] = random() * 255
      field.data[i + 3] = 255
    }
    source.putImageData(field, 0, 0)
    ctx.globalAlpha = size < 64 ? 0.44 : 0.18
    ctx.drawImage(layer, 0, 0, 512, 512)
  }
})
spots.colorSpace = T.NoColorSpace

function curvature(x: number, z: number): number {
  return 0.38 * x * x + z * z
}

class FlexibleSurface {
  private positions: T.BufferAttribute
  private rest: Float32Array
  private weights: Float32Array

  constructor(geometry: T.BufferGeometry) {
    this.positions = geometry.getAttribute('position') as T.BufferAttribute
    this.positions.setUsage(T.DynamicDrawUsage)
    this.rest = new Float32Array(this.positions.count)
    this.weights = new Float32Array(this.positions.count)
    for (let i = 0; i < this.positions.count; i++) {
      this.rest[i] = this.positions.getY(i)
      this.weights[i] = curvature(this.positions.getX(i), this.positions.getZ(i))
    }
  }

  flex(bend: number): void {
    for (let i = 0; i < this.positions.count; i++) {
      this.positions.setY(i, this.rest[i] + this.weights[i] * bend)
    }
    this.positions.needsUpdate = true
  }
}

// Per-flavor cook-progression colors. Shapes and doneness math stay shared; only these hues shift.
interface Palette {
  light: T.Color; dark: T.Color; toastColor: T.Color; char: T.Color; deepChar: T.Color
  sidePale: T.Color; sideGold: T.Color; sideToast: T.Color
}

const classicPalette: Palette = {
  light: new T.Color(1, 0.82, 0.47), dark: new T.Color(1, 0.565, 0.134), toastColor: new T.Color(0.93, 0.32, 0.027),
  char: new T.Color(0.47, 0.096, 0.009), deepChar: new T.Color(0.112, 0.022, 0.015),
  sidePale: new T.Color('#ffdc8a'), sideGold: new T.Color('#ffb039'), sideToast: new T.Color('#903917')
}

const chocolatePalette: Palette = {
  light: new T.Color('#855138'), dark: new T.Color('#65301c'), toastColor: new T.Color('#421a0e'),
  char: new T.Color('#210b06'), deepChar: new T.Color('#0b0402'),
  sidePale: new T.Color('#8a5435'), sideGold: new T.Color('#5c2d16'), sideToast: new T.Color('#2a0f07')
}

const pumpkinPalette: Palette = {
  light: new T.Color('#ff9938'), dark: new T.Color('#db6615'), toastColor: new T.Color('#943b0c'),
  char: new T.Color('#4c1808'), deepChar: new T.Color('#170603'),
  sidePale: new T.Color('#ffaa4d'), sideGold: new T.Color('#d9701b'), sideToast: new T.Color('#7a3410')
}

// Blueberry batter cooks like classic; the berries studded on top are what set it apart.
const PALETTES: Record<Loadout['flavor'], Palette> = {
  classic: classicPalette,
  chocolate: chocolatePalette,
  blueberry: classicPalette,
  pumpkin: pumpkinPalette
}

function face(cake: Parent, sign: number, surfaces: FlexibleSurface[]): T.ShaderMaterial {
  const surface = new T.ShaderMaterial({
    uniforms: {
      spots: { value: spots }, heat: { value: 0 }, warmth: { value: 0 },
      batterLight: { value: classicPalette.light },
      batterDark: { value: classicPalette.dark },
      toastColor: { value: classicPalette.toastColor },
      charColor: { value: classicPalette.char },
      deepCharColor: { value: classicPalette.deepChar }
    },
    vertexShader: `varying vec2 p;
      void main(){ p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `varying vec2 p;
      uniform sampler2D spots;
      uniform float heat, warmth;
      uniform vec3 batterLight, batterDark, toastColor, charColor, deepCharColor;
      void main(){
        float n = texture2D(spots,p).r;
        float r = length(p-.5)*2.;
        float grain = (n-.5)*.86;
        float edge = smoothstep(.79,.98,r+grain*.51);
        float toast = smoothstep(.36,.74,heat+grain*2.65-edge*.42);
        vec3 batter = mix(batterLight,batterDark,warmth*.63+edge*.47+grain);
        vec3 color = mix(batter,toastColor,toast);
        color = mix(color,charColor,smoothstep(.74,1.18,heat+grain*1.65));
        color = mix(color,deepCharColor,smoothstep(1.01,1.22,heat+grain));
        color *= .98 + grain*.47 + (p.y-p.x)*.19;
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  })
  const disk = new T.RingGeometry(0, 0.918, 40, 8)
  disk.rotateX(-sign * Math.PI / 2)
  mesh(cake, disk, surface, 0, halfHeight * sign, 0)
  surfaces.push(new FlexibleSurface(disk))
  return surface
}

const pitMaterial = new T.MeshBasicMaterial({ color: '#d88932' })
const glint = new T.MeshBasicMaterial({ color: '#fff6bb' })

function bubbles(cake: Parent, bubbleMaterial: T.MeshStandardMaterial): T.Group[] {
  const puffs = []
  for (let i = 0; i < 45; i++) {
    const angle = i * 2.4
    const r = 0.847 * Math.sqrt(i / 45)
    const size = 0.024 + 0.052 * (0.5 + 0.5 * Math.cos(i * 13.7))
    const puff = group(cake, r * Math.cos(angle), halfHeight, r * Math.sin(angle))
    egg(puff, pitMaterial, 0.08, 0.012, 0.1, 1, 0.07, 1)
    const dome = egg(puff, bubbleMaterial, 0, 0.01, 0, 1, 0.76, 1)
    egg(dome, glint, -0.39, 0.81, -0.31, 0.29, 0.106, 0.26)
    puff.scale.setScalar(size)
    puffs.push(puff)
  }
  return puffs
}

// Studded blueberries: faceted dark bodies with a small gloss highlight, scattered across the top.
function berries(cake: Parent, material: T.Material, shine: T.Material): T.Group[] {
  const drops: T.Group[] = []
  for (let i = 0; i < 13; i++) {
    const angle = i * 2.74 + 0.6
    const r = 0.78 * Math.sqrt((i + 0.5) / 13)
    const size = 0.064 + 0.02 * Math.cos(i * 5.1)
    const drop = group(cake, r * Math.cos(angle), halfHeight, r * Math.sin(angle))
    egg(drop, material, 0, size * 0.1, 0, size, size * 0.92, size, true)
    egg(drop, shine, -size * 0.3, size * 0.42, -size * 0.3, size * 0.32, size * 0.32, size * 0.32)
    drops.push(drop)
  }
  return drops
}

// Chocolate chips: glossy flattened blobs, fewer and larger than the cinnamon flecks below.
function chips(cake: Parent, material: T.Material, shine: T.Material): T.Group[] {
  const bits: T.Group[] = []
  for (let i = 0; i < 9; i++) {
    const angle = i * 1.94 + 2.1
    const r = 0.74 * Math.sqrt((i + 0.5) / 9)
    const size = 0.07 + 0.024 * Math.sin(i * 3.3)
    const bit = group(cake, r * Math.cos(angle), halfHeight, r * Math.sin(angle))
    bit.rotation.y = i * 0.9
    egg(bit, material, 0, size * 0.22, 0, size, size * 0.62, size * 0.86)
    egg(bit, shine, size * 0.18, size * 0.5, size * 0.1, size * 0.22, size * 0.14, size * 0.22)
    bits.push(bit)
  }
  return bits
}

// Cinnamon specks: many tiny matte flecks for the pumpkin spice surface.
function specks(cake: Parent, material: T.Material): T.Group[] {
  const bits: T.Group[] = []
  for (let i = 0; i < 28; i++) {
    const angle = i * 1.26 + 0.3
    const r = 0.86 * Math.sqrt((i + 0.5) / 28)
    const size = 0.018 + 0.012 * Math.cos(i * 7.3)
    const bit = group(cake, r * Math.cos(angle), halfHeight, r * Math.sin(angle))
    bit.rotation.y = i * 1.7
    egg(bit, material, 0, size * 0.3, 0, size, size * 0.26, size * 1.8)
    bits.push(bit)
  }
  return bits
}

function wisp(parent: Parent, i: number): T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial> {
  const geometry = new T.PlaneGeometry(1, 1, 1, 20)
  const material = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide })
  const steam = new T.Mesh(geometry, material)
  steam.position.set(Math.cos(i * 2.4) * 0.79, 0, -0.43 + (i % 3) * 0.35)
  parent.add(steam)
  return steam
}

export class Pancake {
  body = new T.Group()
  private surfaces: FlexibleSurface[] = []
  private lastBend = 0
  private bottom = face(this.body, -1, this.surfaces)
  private top = face(this.body, 1, this.surfaces)
  private side = new T.MeshStandardMaterial({ flatShading: true })
  private bubbleMaterial = new T.MeshStandardMaterial({ color: '#ffce68', roughness: 0.43 })
  private puffs = bubbles(this.body, this.bubbleMaterial)
  private berryMaterial = new T.MeshStandardMaterial({ color: '#2a2152', roughness: 0.35 })
  private berryShine = new T.MeshBasicMaterial({ color: '#9aa6ff' })
  private berries = berries(this.body, this.berryMaterial, this.berryShine)
  private chipMaterial = new T.MeshStandardMaterial({ color: '#1c0f08', roughness: 0.3 })
  private chipShine = new T.MeshBasicMaterial({ color: '#7a5a3a' })
  private chips = chips(this.body, this.chipMaterial, this.chipShine)
  private speckMaterial = new T.MeshStandardMaterial({ color: '#6b3a1d', roughness: 0.95 })
  private specks = specks(this.body, this.speckMaterial)
  private decor = [...this.puffs, ...this.berries, ...this.chips, ...this.specks]
  private palette = classicPalette
  private splatter = new T.Group()
  private drops = Array.from({ length: 18 }, (_, i) => {
    const angle = i * 2.4
    const drop = egg(this.splatter, this.bubbleMaterial, 0, 0, 0, 1)
    drop.rotation.y = angle
    return { drop, x: Math.sin(angle), z: Math.cos(angle), size: 0.045 + 0.045 * (i % 4) / 3,
      distance: 0.48 + 0.082 * (i % 7), duration: 0.32 + 0.04 * (i % 6) }
  })
  private vapor = new T.Group()
  private steam = Array.from({ length: 7 }, (_, i) => wisp(this.vapor, i))

  constructor(scene: Parent) {
    scene.add(this.body, this.vapor, this.splatter)
    const rim = turn(this.body, this.side, [[0.912, -halfHeight], [0.963, -0.106], [cakeRadius, -0.045], [1.004, 0.043], [0.973, 0.097], [0.912, halfHeight]], 40)
    this.surfaces.push(new FlexibleSurface(rim.geometry))
    for (const b of this.berries) b.visible = false
    for (const c of this.chips) c.visible = false
    for (const s of this.specks) s.visible = false
  }

  setFlavor(flavor: Loadout['flavor']): void {
    const palette = PALETTES[flavor]
    this.palette = palette
    for (const uniforms of [this.bottom.uniforms, this.top.uniforms]) {
      uniforms.batterLight.value = palette.light
      uniforms.batterDark.value = palette.dark
      uniforms.toastColor.value = palette.toastColor
      uniforms.charColor.value = palette.char
      uniforms.deepCharColor.value = palette.deepChar
    }
    for (const b of this.berries) b.visible = flavor === 'blueberry'
    for (const c of this.chips) c.visible = flavor === 'chocolate'
    for (const s of this.specks) s.visible = flavor === 'pumpkin'
  }

  private splat(elapsed: number, floor: number): void {
    const squash = T.MathUtils.smoothstep(elapsed, 0, 0.085)
    const rebound = Math.sin(clamp((elapsed - 0.085) / 0.19) * Math.PI)
    const width = 1 + 0.33 * squash - 0.1 * rebound
    const height = 1 - 0.71 * squash + 0.22 * rebound
    this.body.scale.set(width, height, width)
    this.body.position.y = floor + halfHeight * height
    this.splatter.position.set(this.body.position.x, floor, 0)
    for (const { drop, x, z, size, distance, duration } of this.drops) {
      const age = clamp(elapsed / duration)
      const radius = cakeRadius + distance * age
      const arc = 4 * age * (1 - age)
      const scale = size * (1 - T.MathUtils.smoothstep(age, 0.65, 1))
      drop.position.set(x * radius, 0.1 + arc * duration * 1.65, z * radius)
      drop.rotation.x = Math.atan2((2 * age - 1) * duration * 6.6, distance)
      drop.rotation.order = 'YXZ'
      drop.scale.set(scale, scale, scale * (2.25 - arc))
    }
  }

  update(game: Kitchen, time: number): void {
    const { cake, heat, doneness, phase } = game
    this.body.position.set(cake.x, cake.y, 0)
    this.body.rotation.x = -cake.angle
    if (this.lastBend !== game.bend) {
      for (const { position } of this.decor) {
        position.y = halfHeight + curvature(position.x, position.z) * game.bend
      }
      for (const surface of this.surfaces) surface.flex(game.bend)
      this.lastBend = game.bend
    }
    const served = phase === 'served' ? clamp(game.elapsed * 1.78) : 0
    this.body.position.y += served * (2.9 - 2 * served)
    this.body.position.x += served * served * 2.6
    this.body.scale.setScalar(1 - served * served)
    this.splatter.visible = game.fault === 'hard'
    if (this.splatter.visible) this.splat(game.elapsed, game.pan.y)
    this.bottom.uniforms.heat.value = heat[0]
    this.top.uniforms.heat.value = heat[1]
    this.top.uniforms.warmth.value = clamp(heat[0] * 1.2)
    this.side.color.copy(this.palette.sidePale).lerp(this.palette.sideGold, clamp(doneness / golden)).lerp(this.palette.sideToast, clamp((doneness - 0.95) * 4))
    this.bubbleMaterial.color.copy(this.palette.sidePale).lerp(this.palette.sideGold, clamp(heat[0]))
    for (let i = 0; i < this.puffs.length; i++) {
      const puff = this.puffs[i]
      const age = (i * 0.38 + time * (0.36 + i % 4 * 0.063)) % 1
      const active = clamp(heat[0] * 1.32 - (i * 0.754 % 1), 0, 0.14) / 0.14
      puff.visible = active > 0 && heat[1] === 0 && heat[0] > 0.22
      const pop = heat[0] >= golden && age > 0.65
      puff.children[1].visible = !pop
      puff.scale.y = puff.scale.x * active * (pop ? 0.63 : 0.23 + Math.sin(age * Math.PI) * 0.91)
      puff.children[0].scale.x = puff.children[0].scale.z = pop ? 0.68 : 0.94
    }
    this.vapor.visible = (phase !== 'air' && phase !== 'served' && !game.fault) || game.fault === 'burnt'
    this.vapor.position.set(cake.x, cake.y, 0)
    const smoke = clamp((doneness - 0.937) * 7)
    const warmth = clamp((doneness - (game.side ? golden - 0.03 : 0.48)) * 9)
    for (let i = 0; i < this.steam.length; i++) {
      const cloud = this.steam[i]
      cloud.visible = warmth > 0 && (i < 3 || smoke > 0)
      if (!cloud.visible) continue
      const age = (time * 0.56 + 0.374 * i) % 1
      cloud.material.opacity = (i < 3 ? warmth : smoke) * Math.sin(Math.PI * age) * (0.32 + smoke * 0.29)
      cloud.material.color.setScalar(1 - smoke * 0.96)
      const points = cloud.geometry.attributes.position
      for (let j = 0; j <= 20; j++) {
        const t = j / 20
        const h = 0.11 + age * 0.52 + t * (0.58 + 0.52 * smoke)
        const x = Math.sin(t * 5 - time * 3 + i) * (0.063 + age * 0.05) + h * 0.105
        const width = Math.sin(t * Math.PI) * (0.044 + smoke * 0.069)
        points.setXYZ(j * 2, x - width, h, 0)
        points.setXYZ(j * 2 + 1, x + width, h, 0)
      }
      points.needsUpdate = true
    }
  }
}
