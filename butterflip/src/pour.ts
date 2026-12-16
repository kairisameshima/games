import * as T from 'three'
import { clamp, halfHeight } from './game.ts'
import { cylinder, egg, group, ring, turn, type Parent } from './shapes.ts'

const ceramic = '#68c7bb'
const cream = '#fff2ce'
const batter = new T.MeshStandardMaterial({ color: '#ffe09a', roughness: 0.45 })
const flowStart = 0.23
const flowEnd = 0.93
const fall = 0.16
const duration = 1.28
const smooth = T.MathUtils.smoothstep

export class Pour {
  private root = new T.Group()
  private lip = group(this.root)
  private stream = cylinder(this.root, batter, 0, 0, 0, 0.089, 1, 12, 0.067)
  private drop = egg(this.root, batter, 0, 0, 0, 1)
  private mound = egg(this.root, batter, 0, 0, 0, 1)
  private ripple = ring(this.root, batter, 0, 0, 0, 1, 0.052)

  constructor(scene: Parent) {
    scene.add(this.root)
    const jug = group(this.lip, 0.72, -0.54, 0)
    turn(jug, ceramic, [[0, -0.58], [0.42, -0.58], [0.56, -0.44], [0.57, -0.12], [0.46, 0.35], [0.51, 0.54], [0.45, 0.54], [0.4, 0.34]], 20)
    ring(jug, cream, 0, 0.54, 0, 0.484, 0.046, 20)
    ring(jug, cream, 0, -0.37, 0, 0.562, 0.027, 20)
    ring(jug, ceramic, 0.57, 0.05, 0, 0.32, 0.082, 16).rotation.x = 0
    cylinder(jug, batter, 0, 0.409, 0, 0.44, 0.055, 20)
    egg(jug, cream, -0.51, 0.46, 0, 0.24, 0.084, 0.17).rotation.z = -0.36
    egg(jug, batter, -0.52, 0.519, 0, 0.213, 0.059, 0.105).rotation.z = -0.21
    for (let i = 0; i < 8; i++) {
      const petal = group(jug, 0, -0.04, 0.563)
      petal.rotation.z = i * Math.PI / 4
      egg(petal, cream, 0, 0.132, 0, 0.056, 0.098, 0.027)
    }
    egg(jug, '#ffac20', 0, -0.04, 0.58, 0.089)
  }

  update(time: number, cake: T.Group): number {
    this.root.visible = time < duration
    if (!this.root.visible) return 1
    this.root.position.set(cake.position.x, cake.position.y - halfHeight, 0)
    const away = 1 - smooth(time, 0, flowStart) + smooth(time, flowEnd, duration)
    const height = 1.53 + 0.05 * Math.cos(time * 7)
    this.lip.position.set(away * 4.8, height + away * 1.3, 0)
    this.lip.rotation.z = 1.14 - away * 1.06 + Math.sin(time * 8) * 0.06

    const fill = clamp((time - flowStart - fall) / (flowEnd - flowStart))
    const radius = Math.sqrt(fill) * (1 - 0.05 * (1 - smooth(time, flowEnd, duration)))
    const thickness = smooth(time, flowStart + fall, duration) * 0.78 + Math.min(1, fill * 14) * 0.22
    const surface = 2 * halfHeight * thickness
    cake.scale.set(radius, thickness, radius)
    cake.position.y = this.root.position.y + surface / 2

    const head = clamp((time - flowStart) / fall)
    const tail = clamp((time - flowEnd) / fall)
    const bottom = height - head * head * (height - surface)
    const top = height - tail * tail * (height - surface)
    const width = smooth(head, 0, 0.45) * (1 - tail) * (1 + 0.06 * Math.sin(time * 25))
    this.stream.position.y = (top + bottom) / 2
    this.stream.scale.set(width, top - bottom, width)
    this.drop.position.y = bottom
    this.drop.scale.setScalar(width * 0.085)
    const swell = smooth(fill, 0, 0.12) * (1 - smooth(time, flowEnd, duration))
    this.mound.position.y = surface
    this.mound.scale.set(0.22 * swell, 0.095 * swell, 0.22 * swell)
    const wave = (fill * 2) % 1
    this.ripple.position.y = surface
    this.ripple.scale.set(radius * wave * 0.79, radius * wave * 0.79, Math.sin(wave * Math.PI) * 0.39)
    return radius
  }
}
