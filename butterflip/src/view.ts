import * as T from 'three'
import { clamp, halfHeight, type Kitchen } from './game.ts'
import { kitchen, plateHeight, plateZ } from './kitchen.ts'
import { Pancake } from './pancake.ts'
import { Pour } from './pour.ts'
import { defaults, type Loadout } from './progression.ts'
import { cylinder, group, light, releaseRoom, shadow } from './shapes.ts'
import { skillet, stove } from './stove.ts'

const distance = 10.5
const cameraTilt = 0.59
const plateOrigin = new T.Vector3(0, plateHeight, plateZ)
const cameraAxis = new T.Vector3(0, Math.sin(cameraTilt), Math.cos(cameraTilt))
const minimumHeight = 5.9
const minimumWidth = 4.23

export class View {
  private renderer = new T.WebGLRenderer({ canvas: document.querySelector<HTMLCanvasElement>('#skillet')!, alpha: true, antialias: true })
  private backdrop = document.querySelector<HTMLCanvasElement>('#kitchen')!
  private scene = new T.Scene()
  private camera = new T.PerspectiveCamera(38, 1, 0.2, 60)
  private cookware = new T.Scene()
  private equipped = defaults
  private fire = stove(this.cookware, this.equipped.stove)
  private pan = skillet(this.cookware, this.equipped.pan)
  private contact = shadow(this.pan, 0, 0.009, 0, 2.74, 2.74, 0.93)
  private stack = group(this.scene, 0, plateHeight, plateZ)
  private servedCount = 0
  private pancake = new Pancake(this.scene)
  private pour = new Pour(this.scene)
  private dust = new T.BufferGeometry()
  private positions = new Float32Array(90)
  panWidth = 0
  private playing = false

  constructor() {
    light(this.scene, false)
    this.scene.add(this.cookware)
    this.dust.setAttribute('position', new T.BufferAttribute(this.positions, 3))
    const dust = new T.Points(this.dust, new T.PointsMaterial({ size: 0.051, color: '#fffaaf', transparent: true, opacity: 0.64, depthWrite: false }))
    dust.frustumCulled = false
    this.scene.add(dust)
    this.camera.position.set(0, Math.sin(cameraTilt) * distance, Math.cos(cameraTilt) * distance)
    this.camera.rotation.x = -cameraTilt
    this.resize()
  }

  equip(next: Loadout): void {
    const previous = this.equipped
    this.equipped = next
    if (previous.sill !== next.sill) this.resize()
    if (previous.flavor !== next.flavor) {
      this.pancake.setFlavor(next.flavor)
      this.pour.setFlavor(next.flavor)
    }
    if (previous.pan === next.pan && previous.stove === next.stove) return
    releaseRoom(this.cookware)
    this.cookware.clear()
    this.fire = stove(this.cookware, next.stove)
    this.pan = skillet(this.cookware, next.pan)
    this.contact = shadow(this.pan, 0, 0.009, 0, 2.74, 2.74, 0.93)
  }

  resize(): void {
    const { renderer, camera, backdrop } = this
    const width = innerWidth
    const height = innerHeight
    const aspect = width / height
    const worldHeight = Math.max(minimumHeight, minimumWidth / aspect)
    this.panWidth = 3.3 * height / worldHeight
    renderer.setPixelRatio(Math.min(2, devicePixelRatio, 2200 / Math.max(width, height)))
    renderer.setSize(width, height, false)
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(worldHeight / (2 * distance)))
    const offset = this.playing ? 0.22 : 0.107
    camera.zoom = 1
    camera.setViewOffset(width, height, 0, -height * offset, width, height)
    const room = kitchen(worldHeight * aspect, worldHeight, this.equipped.sill)
    // The kitchen is stationary. Cache its shadows and depth blur outside the per-frame render.
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    renderer.render(room, camera)
    backdrop.width = renderer.domElement.width
    backdrop.height = renderer.domElement.height
    backdrop.getContext('2d')!.drawImage(renderer.domElement, 0, 0)
    renderer.shadowMap.enabled = false
    releaseRoom(room)
  }

  private serve(game: Kitchen): void {
    if (game.phase === 'first' && !game.streak && this.servedCount) {
      this.servedCount = 0
      this.stack.clear()
    }
    if (game.phase !== 'served') return
    const flight = T.MathUtils.smoothstep(game.elapsed, 0, 0.68)
    const count = game.streak - 1
    const thickness = Math.min(0.2, 1.9 / Math.max(1, count + flight))
    this.stack.scale.y = thickness / 0.2
    if (flight < 1) {
      const body = this.pancake.body
      body.visible = true
      body.position.set(game.cake.x * (1 - flight),
        T.MathUtils.lerp(game.cake.y, plateHeight + thickness * (count + 0.5), flight) + 1.7 * Math.sin(Math.PI * flight),
        plateZ * flight)
      body.rotation.x = -T.MathUtils.lerp(game.cake.angle, Math.round(game.cake.angle / Math.PI) * Math.PI, flight)
      body.scale.set(1 - 0.26 * flight, T.MathUtils.lerp(1, thickness / (2 * halfHeight), flight), 1 - 0.26 * flight)
    }
    if (flight === 1 && this.servedCount < game.streak) {
      const layer = group(this.stack)
      layer.position.set(0.038 * Math.sin(count * 4), count * 0.2, 0.03 * Math.cos(count * 2))
      const flavor = this.equipped.flavor
      const crust = flavor === 'chocolate' ? '#864126' : flavor === 'pumpkin' ? '#ec812a' : '#ffbc50'
      const top = flavor === 'chocolate' ? '#492014' : flavor === 'pumpkin' ? '#af4813' : '#c96120'
      cylinder(layer, crust, 0, 0.09, 0, 0.74, 0.18, 24)
      cylinder(layer, top, 0, 0.18, 0, 0.69, 0.04, 24, 0.736)
      if (flavor === 'blueberry') {
        for (let i = 0; i < 7; i++) cylinder(layer, '#383763', 0.48 * Math.cos(i * 2.4), 0.2, 0.53 * Math.sin(i * 2.4), 0.058, 0.02, 8)
      }
      this.servedCount = game.streak
    }
  }

  draw(game: Kitchen, time: number): void {
    const { pan, cake } = game
    if (!this.playing && game.phase !== 'ready') {
      this.playing = true
      this.resize()
    }
    // Pull back around the burner for high throws without moving the control origin.
    const zoom = Math.min(1, 1.78 * innerHeight / (this.panWidth * Math.max(1, cake.y + 0.95)))
    if (zoom !== this.camera.zoom) {
      this.camera.zoom = zoom
      this.camera.updateProjectionMatrix()
    }
    // Keep the stack aligned with the cached, unzoomed kitchen.
    this.stack.position.copy(plateOrigin).addScaledVector(cameraAxis, (1 - zoom) * (distance - plateOrigin.dot(cameraAxis)))
    this.pan.position.set(pan.x, pan.y, 0)
    this.pancake.update(game, time)
    this.serve(game)
    const radius = this.pour.update(game.phase === 'first' ? game.elapsed : Infinity, this.pancake.body)
    this.contact.scale.set(2.74 * radius, 2.74 * radius, 1)
    const lift = cake.y - halfHeight - pan.y
    this.contact.position.x = cake.x - pan.x
    this.contact.material.opacity = 0.94 * clamp(1 - lift * 0.51) * clamp(1 - Math.abs(cake.x - pan.x))
    if (game.phase === 'served') this.contact.material.opacity *= clamp(1 - game.elapsed * 4)
    for (let i = 0; i < this.fire.length; i++) this.fire[i].scale.y = 0.99 + Math.sin(time * 17 + i * 7.6) * 0.21
    for (let i = 0; i < this.positions.length; i += 3) {
      this.positions[i] = Math.sin(i * 21) * 5 + Math.sin(i + time * 0.46) * 0.36
      this.positions[i + 1] = (12.33 * i + time * 0.102) % 4.8 - 0.2
      this.positions[i + 2] = -3 + i % 5
    }
    this.dust.attributes.position.needsUpdate = true
    this.renderer.render(this.scene, this.camera)
  }
}
