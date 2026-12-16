import * as T from 'three'
import { cakeRadius, clamp, golden, halfHeight, type Kitchen } from './game.ts'
import { canvasMap, egg, group, mesh, turn, type Parent } from './shapes.ts'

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

function face(cake: Parent, sign: number, surfaces: FlexibleSurface[]): T.ShaderMaterial {
  const surface = new T.ShaderMaterial({
    uniforms: { spots: { value: spots }, heat: { value: 0 }, warmth: { value: 0 } },
    vertexShader: `varying vec2 p;
      void main(){ p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `varying vec2 p;
      uniform sampler2D spots;
      uniform float heat, warmth;
      void main(){
        float n = texture2D(spots,p).r;
        float r = length(p-.5)*2.;
        float grain = (n-.5)*.86;
        float edge = smoothstep(.79,.98,r+grain*.51);
        float toast = smoothstep(.36,.74,heat+grain*2.65-edge*.42);
        vec3 batter = mix(vec3(1.,.82,.47),vec3(1.,.565,.134),warmth*.63+edge*.47+grain);
        vec3 color = mix(batter,vec3(.93,.32,.027),toast);
        color = mix(color,vec3(.47,.096,.009),smoothstep(.74,1.18,heat+grain*1.65));
        color = mix(color,vec3(.112,.022,.015),smoothstep(1.01,1.22,heat+grain));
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

const pale = new T.Color('#ffdc8a')
const gold = new T.Color('#ffb039')
const toast = new T.Color('#903917')
const bubbleMaterial = new T.MeshStandardMaterial({ color: '#ffce68', roughness: 0.43 })
const pitMaterial = new T.MeshBasicMaterial({ color: '#d88932' })
const glint = new T.MeshBasicMaterial({ color: '#fff6bb' })

function bubbles(cake: Parent): T.Group[] {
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
  private puffs = bubbles(this.body)
  private vapor = new T.Group()
  private steam = Array.from({ length: 7 }, (_, i) => wisp(this.vapor, i))

  constructor(scene: Parent) {
    scene.add(this.body, this.vapor)
    const rim = turn(this.body, this.side, [[0.912, -halfHeight], [0.963, -0.106], [cakeRadius, -0.045], [1.004, 0.043], [0.973, 0.097], [0.912, halfHeight]], 40)
    this.surfaces.push(new FlexibleSurface(rim.geometry))
  }

  update(game: Kitchen, time: number): void {
    const { cake, heat, doneness, phase } = game
    this.body.position.set(cake.x, cake.y, 0)
    this.body.rotation.x = -cake.angle
    if (this.lastBend !== game.bend) {
      for (const surface of this.surfaces) surface.flex(game.bend)
      for (const { position } of this.puffs) {
        position.y = halfHeight + curvature(position.x, position.z) * game.bend
      }
      this.lastBend = game.bend
    }
    const served = phase === 'served' ? clamp(game.elapsed * 1.78) : 0
    this.body.position.y += served * (2.9 - 2 * served)
    this.body.position.x += served * served * 2.6
    this.body.scale.setScalar(1 - served * served)
    this.bottom.uniforms.heat.value = heat[0]
    this.top.uniforms.heat.value = heat[1]
    this.top.uniforms.warmth.value = clamp(heat[0] * 1.2)
    this.side.color.copy(pale).lerp(gold, clamp(doneness / golden)).lerp(toast, clamp((doneness - 0.95) * 4))
    bubbleMaterial.color.copy(pale).lerp(gold, clamp(heat[0]))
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
