import * as T from 'three'
import { FOOT_SPREAD, type BoardSpin, type Hold } from './moves.ts'

/** What she rides: her skates, or a skateboard. */
export type Ride = 'skates' | 'board'

/** Rest height, in the `gear` mesh's own space, below which a triangle belongs to a wheel or a plate and not the boot above it. */
export const SOLE_HEIGHT = 0.103
/** How far above the ground the top of the grip tape sits: the same height as the sole of a boot, so the board fills the space the wheels left. */
export const DECK_HEIGHT = SOLE_HEIGHT
/** Seconds in which the board turns below her: as long as the rest of the jump allows, less the time to land on it. */
const FLIP_TIME = { least: 0.12, most: 0.42, spare: 0.05 }
/** How far it drops away from her feet meanwhile. It is as wide as this on its edge, so it clears them. */
const FLIP_GAP = 0.19
const DEG = Math.PI / 180
/** Degrees the trucks turn under a hard lean. */
const TRUCK_TURN = 20
export const DECK_WIDTH = 0.205
export const DECK_LENGTH = 0.8
const THICKNESS = 0.012
/** Half the flat middle of the deck, beyond which the nose and tail curl up. */
const FLAT = 0.27
const WHEEL_RADIUS = 0.027
const WHEEL_WIDTH = 0.018
const TRUCK_SPAN = 0.56
const TRUCK_WIDTH = 0.13

/** Where the two rear wheels touch the road, seen from the middle of the grip. */
export const REAR_WHEELS: readonly T.Vector3[] = [-1, 1].map(side => new T.Vector3(side * TRUCK_WIDTH / 2, -DECK_HEIGHT, TRUCK_SPAN / 2))

const UP = new T.Vector3(0, 1, 0)
const ALONG = new T.Vector3(0, 0, 1)
const ACROSS = new T.Vector3(1, 0, 0)

/** Removes the triangles of a boot mesh that belong to its wheels and plates, in place, so skates become plain shoes. */
export function pruneForBoard(geometry: T.BufferGeometry): void {
  const position = geometry.getAttribute('position')
  const index = geometry.getIndex()
  if (!index) return
  const kept: number[] = []
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [index.getX(i), index.getX(i + 1), index.getX(i + 2)]
    if (Math.max(position.getY(a), position.getY(b), position.getY(c)) > SOLE_HEIGHT) kept.push(a, b, c)
  }
  geometry.setIndex(kept)
}

function paint(color: number, metalness: number, roughness: number): T.MeshStandardMaterial {
  return new T.MeshStandardMaterial({ color, metalness, roughness })
}

/** A grain of sandpaper speckle for the grip tape, dark with a few lighter flecks. */
function gripTexture(): T.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#17181b'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < 2600; i++) {
    const shade = 20 + Math.random() * 30
    ctx.fillStyle = `rgba(${shade + 10}, ${shade + 10}, ${shade + 14}, ${0.25 + Math.random() * 0.35})`
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1)
  }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

/** A bold graphic in the outfit's wheel colour, seen on the underside when she flips. */
function graphicTexture(color: number): T.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const hex = `#${color.toString(16).padStart(6, '0')}`
  ctx.fillStyle = '#0c0c10'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = hex
  ctx.beginPath()
  ctx.moveTo(canvas.width / 2, 6)
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, y = 6 + t * (canvas.height - 12), spread = 10 + 20 * Math.sin(t * Math.PI)
    ctx.lineTo(canvas.width / 2 + spread, y)
  }
  for (let i = 12; i >= 0; i--) {
    const t = i / 12, y = 6 + t * (canvas.height - 12), spread = 10 + 20 * Math.sin(t * Math.PI)
    ctx.lineTo(canvas.width / 2 - spread, y)
  }
  ctx.closePath()
  ctx.fill()
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

/** A deck with round ends that curl up, slightly hollow across. */
function deckGeometry(): T.BufferGeometry {
  const geometry = new T.BoxGeometry(DECK_WIDTH, THICKNESS, DECK_LENGTH, 10, 1, 64), position = geometry.getAttribute('position'), straight = DECK_LENGTH / 2 - DECK_WIDTH / 2
  for (let i = 0; i < position.count; i++) {
    const z = position.getZ(i), round = Math.sqrt(Math.max(0, 1 - (Math.max(0, Math.abs(z) - straight) / (DECK_WIDTH / 2)) ** 2)), x = position.getX(i) * round
    const beyond = Math.max(0, Math.abs(z) - FLAT)
    // Steep at first and then straight, like pressed wood.
    const kick = 0.42 * (beyond - 0.03 * (1 - Math.exp(-beyond / 0.03)))
    position.setX(i, x)
    position.setY(i, position.getY(i) + kick + (x / (DECK_WIDTH / 2)) ** 2 * 0.005)
  }
  // Her soles rest on the flat part of the top.
  geometry.translate(0, -THICKNESS / 2, 0)
  geometry.computeVertexNormals()
  return geometry
}

export type RideModel = {
  group: T.Group
  /** Front and back, for the lean-driven pivot. */
  trucks: readonly T.Group[]
  /** All four, for rolling. */
  wheels: readonly T.Mesh[]
  dispose(): void
}

/** Builds the board as a standalone object: a deck, two trucks and four wheels that turn. */
export function createSkateboard(wheelColor: number): RideModel {
  const group = new T.Group()
  const grip = gripTexture(), graphic = graphicTexture(wheelColor)
  const deck = new T.Mesh(deckGeometry(), [
    paint(0x2a2a30, 0.1, 0.8), paint(0x2a2a30, 0.1, 0.8),
    weather(grip, 0x17181b), weather(graphic, wheelColor),
    paint(wheelColor, 0.2, 0.55), paint(wheelColor, 0.2, 0.55),
  ])
  deck.castShadow = deck.receiveShadow = true
  group.add(deck)

  const truckMaterial = paint(0xb6bac2, 0.85, 0.3)
  const wheelMaterial = paint(0xf2f2f2, 0.05, 0.4)
  const wheelGeometry = new T.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, WHEEL_WIDTH, 16).rotateZ(Math.PI / 2)
  const hangerGeometry = new T.BoxGeometry(TRUCK_WIDTH, 0.02, 0.03)
  const kingpinGeometry = new T.CylinderGeometry(0.009, 0.013, 0.05, 8)
  const baseplateGeometry = new T.BoxGeometry(0.05, 0.016, 0.07)

  const trucks: T.Group[] = []
  const wheels: T.Mesh[] = []
  for (const z of [-TRUCK_SPAN / 2, TRUCK_SPAN / 2]) {
    const pivot = new T.Group()
    pivot.position.set(0, -2 * THICKNESS, z)
    const baseplate = new T.Mesh(baseplateGeometry, truckMaterial)
    baseplate.position.y = 0.008
    const kingpin = new T.Mesh(kingpinGeometry, truckMaterial)
    kingpin.position.y = -0.01
    kingpin.rotation.z = 0.35 * Math.sign(z || 1)
    const hanger = new T.Mesh(hangerGeometry, truckMaterial)
    hanger.position.y = -0.028
    pivot.add(baseplate, kingpin, hanger)
    for (const x of [-TRUCK_WIDTH / 2 + 0.01, TRUCK_WIDTH / 2 - 0.01]) {
      const wheel = new T.Mesh(wheelGeometry, wheelMaterial)
      wheel.position.set(x, -0.028, 0)
      wheel.castShadow = true
      pivot.add(wheel)
      wheels.push(wheel)
    }
    group.add(pivot)
    trucks.push(pivot)
  }

  return {
    group, trucks, wheels,
    dispose(): void {
      deck.geometry.dispose()
      for (const material of deck.material as T.Material[]) material.dispose()
      grip.dispose()
      graphic.dispose()
      truckMaterial.dispose()
      wheelMaterial.dispose()
      wheelGeometry.dispose()
      hangerGeometry.dispose()
      kingpinGeometry.dispose()
      baseplateGeometry.dispose()
    },
  }
}

function weather(map: T.Texture, color: number): T.MeshStandardMaterial {
  return new T.MeshStandardMaterial({ map, color, roughness: 0.82, metalness: 0 })
}

const basisX = new T.Vector3()
const basisY = new T.Vector3()
const basisZ = new T.Vector3()
const matrix = new T.Matrix4()
const turned = new T.Quaternion()
const tilt = new T.Euler()

/**
 * Where the board is, from the points below the middles of her feet, in her own space. It lies in line with both feet and rises with them.
 * With `stepped` at 1 her back foot is on the road, and the board goes on ahead below the front foot alone.
 */
export function plantedPose(front: T.Vector3, back: T.Vector3, stepped: number, position: T.Vector3, quaternion: T.Quaternion): void {
  const rear = basisY.copy(front)
  rear.z += 2 * FOOT_SPREAD
  rear.lerpVectors(back, rear, stepped)
  const along = basisZ.subVectors(rear, front).normalize()
  basisX.crossVectors(UP, along).normalize()
  position.addVectors(front, rear).multiplyScalar(0.5).addScaledVector(UP, DECK_HEIGHT)
  quaternion.setFromRotationMatrix(matrix.makeBasis(basisX, basisY.crossVectors(along, basisX), along))
}

/** Turns the trucks into a lean and rolls the wheels. */
export function steer(model: RideModel, lean: number, wheelSpin: number): void {
  const turn = T.MathUtils.clamp(lean, -1, 1) * TRUCK_TURN * DEG
  model.trucks[0].rotation.y = turn
  model.trucks[1].rotation.y = -turn
  for (const wheel of model.wheels) wheel.rotation.x = -wheelSpin
}

/** Seconds that a flip takes when she lands in `left` seconds. */
export function flipTime(left: number): number {
  return T.MathUtils.clamp(left - FLIP_TIME.spare, FLIP_TIME.least, FLIP_TIME.most)
}

/** Middle of her back foot, which an impossible wraps the board around, and how far the board passes in front of her shin when it is above that foot. */
const WRAPPED = new T.Vector3(0, 0.05, FOOT_SPREAD)
const PAST_SHIN = 0.15

/** Moves a board that lies below her feet to where it is at the share `t` of a flip. At the end it lies there again, both of its ends being alike. */
export function flipOver({ roll, yaw, wrap }: BoardSpin, t: number, position: T.Vector3, quaternion: T.Quaternion): void {
  if (wrap) {
    const around = 2 * Math.PI * wrap * T.MathUtils.smoothstep(t, 0, 1)
    position.add(basisY.copy(WRAPPED).applyQuaternion(quaternion)).addScaledVector(basisX.copy(ACROSS).applyQuaternion(quaternion), PAST_SHIN * Math.sin(around / 2) ** 2)
    quaternion.multiply(turned.setFromAxisAngle(ACROSS, around))
    position.sub(basisY.copy(WRAPPED).applyQuaternion(quaternion))
    return
  }
  position.addScaledVector(basisY.copy(UP).applyQuaternion(quaternion), -FLIP_GAP * Math.sin(Math.PI * t) ** 0.6)
  const angle = 2 * Math.PI * T.MathUtils.smoothstep(t, 0, 1)
  quaternion.multiply(turned.setFromAxisAngle(UP, yaw * angle)).multiply(turned.setFromAxisAngle(ALONG, roll * angle))
}

/** Turns a board that lies below her feet upside down, `over` of the way (0..1). She stands on its belly then, and `lift` is how far her feet are above it meanwhile. */
export function upend(over: number, lift: number, position: T.Vector3, quaternion: T.Quaternion): void {
  position.addScaledVector(basisY.copy(UP).applyQuaternion(quaternion), -THICKNESS * over - lift)
  quaternion.multiply(turned.setFromAxisAngle(ALONG, Math.PI * over))
}

/** Moves a board from below her feet to where her hand or the road holds it, `share` of the way. */
export function carry({ at, pitch, yaw, roll }: Hold, holder: T.Vector3, share: number, position: T.Vector3, quaternion: T.Quaternion): void {
  turned.setFromEuler(tilt.set(pitch * DEG, yaw * DEG, roll * DEG, 'YXZ'))
  position.lerp(basisX.copy(holder).sub(basisY.set(...at).applyQuaternion(turned)), share)
  quaternion.slerp(turned, share)
}

const GRAVITY = 9.8
const SPIN_DRAG = 0.985
const REST_SPEED = 0.25

/**
 * Simple ballistics for a board that comes off her feet in a crash: it flies, spins, falls and settles roughly at
 * `restHeight`, an estimate of the ground nearby taken once, at the moment she crashed. Good enough for a
 * board that nobody is steering any more.
 */
export class Flyaway {
  readonly group = new T.Group()
  private readonly model: RideModel
  private readonly velocity: T.Vector3
  private readonly spin: T.Vector3
  private readonly restHeight: number
  private settled = false

  constructor(model: RideModel, position: T.Vector3, quaternion: T.Quaternion, velocity: T.Vector3, restHeight: number) {
    this.model = model
    model.group.position.set(0, 0, 0)
    model.group.quaternion.identity()
    this.group.add(model.group)
    this.group.position.copy(position)
    this.group.quaternion.copy(quaternion)
    this.velocity = velocity.clone()
    this.restHeight = restHeight
    this.spin = new T.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 9)
  }

  update(dt: number): void {
    if (this.settled) return
    this.velocity.y -= GRAVITY * dt
    this.group.position.addScaledVector(this.velocity, dt)
    const turn = new T.Quaternion().setFromAxisAngle(UP, this.spin.y * dt)
      .multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), this.spin.x * dt))
      .multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), this.spin.z * dt))
    this.group.quaternion.premultiply(turn)
    this.spin.multiplyScalar(SPIN_DRAG)
    if (this.group.position.y > this.restHeight) return
    this.group.position.y = this.restHeight
    if (this.velocity.length() < REST_SPEED && Math.abs(this.velocity.y) < REST_SPEED) {
      this.settled = true
      this.velocity.set(0, 0, 0)
      this.spin.set(0, 0, 0)
      // Comes to rest roughly flat, trucks down.
      const up = new T.Vector3(0, 1, 0).applyQuaternion(this.group.quaternion)
      this.group.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(up.y < 0 ? up.clone().negate() : up, UP))
      return
    }
    this.velocity.y *= -0.35
    this.velocity.x *= 0.7
    this.velocity.z *= 0.7
    this.spin.multiplyScalar(0.6)
  }

  dispose(): void {
    this.model.dispose()
  }
}
