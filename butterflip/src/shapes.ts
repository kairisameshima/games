import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export type Parent = T.Object3D
export type Paint = string | T.Material
const paints = new Map<string, T.Material>()
const ball = new T.DodecahedronGeometry(1, 0)
const oval = new T.IcosahedronGeometry(1, 1)
const block = new T.BoxGeometry()
const cylinders = new Map<number, T.BufferGeometry>()

export function group(parent: Parent, x = 0, y = 0, z = 0): T.Group {
  const part = new T.Group()
  part.position.set(x, y, z)
  parent.add(part)
  return part
}

export function mesh(parent: Parent, geometry: T.BufferGeometry, paint: Paint, x = 0, y = 0, z = 0): T.Mesh {
  if (typeof paint === 'string' && !paints.has(paint)) {
    paints.set(paint, new T.MeshStandardMaterial({ color: paint, flatShading: true, roughness: 0.84 }))
  }
  const part = new T.Mesh(geometry, typeof paint === 'string' ? paints.get(paint) : paint)
  part.position.set(x, y, z)
  part.receiveShadow = part.castShadow = true
  parent.add(part)
  return part
}

export function box(parent: Parent, paint: Paint, x: number, y: number, z: number, w: number, h: number, d: number, bevel = 0): T.Mesh {
  const shape = bevel ? new RoundedBoxGeometry(w, h, d, 1, bevel) : block
  const part = mesh(parent, shape, paint, x, y, z)
  if (!bevel) part.scale.set(w, h, d)
  return part
}

export function egg(parent: Parent, paint: Paint, x: number, y: number, z: number, w: number, h = w, d = w, coarse = false): T.Mesh {
  const part = mesh(parent, coarse ? ball : oval, paint, x, y, z)
  part.scale.set(w, h, d)
  return part
}

export function cylinder(parent: Parent, paint: Paint, x: number, y: number, z: number, radius: number, height: number, sides = 16, bottom = radius): T.Mesh {
  if (bottom !== radius) return mesh(parent, new T.CylinderGeometry(radius, bottom, height, sides), paint, x, y, z)
  if (!cylinders.has(sides)) cylinders.set(sides, new T.CylinderGeometry(1, 1, 1, sides))
  const part = mesh(parent, cylinders.get(sides)!, paint, x, y, z)
  part.scale.set(radius, height, radius)
  return part
}

export function turn(parent: Parent, paint: Paint, points: [number, number][], segments = 28): T.Mesh {
  return mesh(parent, new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), segments), paint)
}

export function ring(parent: Parent, paint: Paint, x: number, y: number, z: number, r: number, tube: number, sides = 32): T.Mesh {
  const part = mesh(parent, new T.TorusGeometry(r, tube, 6, sides), paint, x, y, z)
  part.rotation.x = Math.PI / 2
  return part
}

export function canvasMap(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void): T.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

const shadeMap = canvasMap(128, 128, ctx => {
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, '#fff')
  gradient.addColorStop(0.58, '#ffffffbb')
  gradient.addColorStop(1, '#ffffff00')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
})
const square = new T.PlaneGeometry()
export function shadow(parent: Parent, x: number, y: number, z: number, w: number, d: number, opacity = 0.5): T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial> {
  const material = new T.MeshBasicMaterial({ map: shadeMap, color: '#401927', transparent: true, opacity, depthWrite: false })
  const part = new T.Mesh(square, material)
  part.rotation.x = -Math.PI / 2
  part.scale.set(w, d, 1)
  part.position.set(x, y, z)
  parent.add(part)
  return part
}

export function releaseRoom(room: T.Scene): void {
  const sharedGeometry = new Set<T.BufferGeometry>([ball, oval, block, square, ...cylinders.values()])
  const sharedPaint = new Set(paints.values())
  room.traverse(part => {
    if (part instanceof T.DirectionalLight) part.shadow.dispose()
    if (!(part instanceof T.Mesh)) return
    if (!sharedGeometry.has(part.geometry)) part.geometry.dispose()
    if (!sharedPaint.has(part.material)) {
      if (part.material.map !== shadeMap) part.material.map?.dispose()
      part.material.dispose()
    }
  })
}

export function light(scene: T.Scene, shadows: boolean): void {
  scene.add(new T.HemisphereLight(0xfff2e5, 0xffaaa1, 1.61))
  const sun = new T.DirectionalLight(0xffebc7, 2.84)
  sun.position.set(-5, 8, -3)
  sun.castShadow = shadows
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.1, far: 25 })
  sun.shadow.normalBias = 0.014
  sun.shadow.bias = -0.0002
  scene.add(sun)
  const fill = new T.DirectionalLight(0xffe3cb, 0.85)
  fill.position.set(-5, 4, 5)
  scene.add(fill)
}
