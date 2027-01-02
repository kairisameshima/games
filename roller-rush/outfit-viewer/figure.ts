import * as T from 'three'
import type { Strands } from '../src/strands.ts'
import { METER } from '../src/course.ts'
import { STAND, type Grab, type Pose, type Style, type Trick } from '../src/moves.ts'
import { OUTFITS, outfitNamed, type Outfit, type OutfitId } from '../src/outfits.ts'
import { Run } from '../src/run.ts'
import { RIDES, type Ride } from '../src/ride.ts'
import { ChaseView } from '../src/view.ts'
import { DEFAULT_BUST_MM, fitBust } from '../src/bust-fit.ts'
import { MOVES, turnedBoard, type Move } from './poses.ts'

/** Parts of the game's view that the game keeps to itself. */
type Inside = {
  cut: () => void
  scene: T.Scene
  sky: { dome: T.Object3D }
  water: { mesh: T.Object3D }
  track: { root: T.Object3D }
  gadgets: { root: T.Object3D }
  world: { root: T.Object3D }
  camera: { lens: T.PerspectiveCamera; update: () => void }
  look: { aperture: number }
  closet: Map<string, unknown>
  performer: {
    strands: Strands
    root: T.Group
    skater: { root: T.Object3D }
    outfit: Outfit
    trick: Trick
    grab: Grab
    jump: number
    style: Style
    styled: number
    lasting: number
    flair: number
    hand: number
    wall: number
    idle: (time: number) => Pose
    boardIdle: (time: number) => Pose
    runner: { standing: (time: number) => Pose }
    ride: Ride
    flipped: number
    flipping: number
    reversed: boolean
    stepping: (run: Run) => number
    upended: (run: Run) => boolean
    update: (run: Run, time: number, dt: number, ready: boolean, gaze: T.Vector2) => boolean
  }
}

export type Anchor = {
  mesh: string
  corners: [number, number, number]
  weights: [number, number, number]
  /** Where it is on the unposed model, in metres: x to her left, y up, z to her front. */
  rest: [number, number, number]
  bone: string
  surface: string
}
export type Aim = { yaw: number; pitch: number; distance: number; target: [number, number, number] }

const SURFACES: Record<string, string> = { cloth: 'clothing', spats: 'safety shorts', inset: 'fitted underlayer', limbs: 'skin', head: 'head', gear: 'gear', shell: 'helmet and hard parts', hair: 'hair', eyes: 'eyes' }
const NEAREST = 0.32
const FARTHEST = 9
const STEEPEST = 1.45
/** The lens never sinks into the floor. */
const LOWEST = 0.05
const SETTLE_STEPS = 70
const FOV = 28
export const WHOLE_BODY: Omit<Aim, 'yaw'> = { pitch: 0.05, distance: 4.3, target: [0, 0.92, 0] }

/** The skater of the game in front of a plain backdrop, in any outfit and pose, seen from anywhere. */
export class Figure {
  aim: Aim = { yaw: 0, ...WHOLE_BODY }
  move: Move = MOVES[0]
  playhead = 0
  private clock = 0
  private bustDepth = DEFAULT_BUST_MM
  private readonly view: ChaseView
  private readonly inside: Inside
  private readonly run = new Run(7)
  private readonly base = new T.Vector3()
  private readonly studio = new T.Group()

  private constructor(view: ChaseView) {
    this.view = view
    this.inside = view as unknown as Inside
    const { performer, camera, look, scene } = this.inside
    const idle = performer.idle.bind(performer), worn = performer.strands
    performer.idle = performer.boardIdle = performer.runner.standing = () => this.move.shape ? this.move.shape(this.playhead) : idle(this.playhead)
    // The playhead owns both turns. Advancing them again during a settle step
    // would leave the cloth ahead of the rider when a paused frame is drawn.
    performer.lasting = performer.flipping = Infinity
    performer.stepping = () => this.move.board?.stepped?.(this.playhead) ?? 0
    performer.upended = () => this.move.board?.over === true
    // She faces the camera here, away from where the track leads, so the air she rides into comes from there too. Every change of clothes brings new cloth.
    let cloth: Strands
    Object.defineProperty(performer, 'strands', { get: () => cloth, set: (strands: Strands) => {
      cloth = strands
      const sway = strands.update.bind(strands)
      strands.update = (dt, facing, wind, push, deck) => sway(dt, facing, wind.set(-wind.x, wind.y, -wind.z), push, deck)
    } })
    performer.strands = worn
    camera.update = () => this.place()
    // The blur of the title screen would hide exactly what this page is for.
    Object.defineProperty(look, 'aperture', { get: () => 0, set: () => {} })
    view.reset(true)
    performer.update(this.run, 0, 1 / 60, true, view.pointer)
    this.base.copy(performer.root.position)
    const backdrop = new T.Mesh(new T.SphereGeometry(30, 48, 24), new T.MeshBasicMaterial({ color: 0x59606e, side: T.BackSide }))
    const floor = new T.Mesh(new T.CircleGeometry(30, 64).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: 0x3b4254, roughness: 1 }))
    floor.receiveShadow = true
    this.studio.add(backdrop, floor)
    this.studio.position.copy(this.base)
    scene.add(this.studio)
    this.scenery(false)
  }

  static async load(canvas: HTMLCanvasElement, outfit: OutfitId): Promise<Figure> {
    return new Figure(await ChaseView.load(canvas, outfitNamed(outfit), 'pier'))
  }

  get outfit(): Outfit {
    return this.inside.performer.outfit
  }

  /** Shows the pier around her instead of the plain backdrop. */
  scenery(shown: boolean): void {
    const { sky, water, track, gadgets, world } = this.inside
    for (const part of [sky.dome, water.mesh, track.root, gadgets.root, world.root]) part.visible = shown
    this.studio.visible = !shown
  }

  /** Absolute offset from the export, not an addition to the game's fit. */
  setBust(depth: number): void {
    this.bustDepth = depth
    fitBust(this.inside.performer.root, depth)
  }

  async wear(id: OutfitId, fresh = false): Promise<void> {
    if (fresh) for (const ride of RIDES) this.inside.closet.delete(`${id}:${ride}`)
    await this.view.wear(outfitNamed(id), false, this.wanted)
    fitBust(this.inside.performer.root, this.bustDepth)
    this.settle()
  }

  /** What she has to stand on for this pose. */
  private get wanted(): Ride {
    return this.move.board ? 'board' : this.move.foot ? 'parkour' : 'skates'
  }

  /** Whether she still stands on the other thing. Putting her outfit on again changes that. */
  get misplaced(): boolean {
    return this.inside.performer.ride !== this.wanted
  }

  strike(move: Move, playhead = 0): void {
    this.move = move
    this.playhead = playhead
    this.settle()
  }

  /** Lets hair, skirts and arms come to rest in the pose, as if she had held it for a second. */
  settle(): void {
    this.inside.cut()
    const { performer } = this.inside
    for (let i = 0; i < SETTLE_STEPS; i++) {
      this.situate()
      performer.update(this.run, this.clock, 1 / 60, true, this.view.pointer)
    }
  }

  private situate(): void {
    const { run, move, inside: { performer } } = this
    performer.skater.root.visible = move.id !== 'board-deck'
    run.speed = (move.speed ?? 0) * METER
    run.lean = move.lean ?? 0
    run.tilt = move.tilt ?? 0
    performer.wall = 1
    if (move.trick) performer.trick = move.trick
    if (move.grab) performer.grab = move.grab
    // Those that can be done either way round go the way they are written.
    performer.jump = 1
    // Only a style that turns moves her as a whole. Its pose is held all the time.
    if (move.style) performer.style = move.style
    if (move.board) performer.style = { pose: STAND, ...move.style, name: move.name, boardSpin: move.board.spin }
    performer.flipped = move.board?.spin ? turnedBoard(this.playhead / move.seconds) : 1
    performer.reversed = performer.flipped === 1 && !Number.isInteger(move.board?.spin?.yaw ?? 0)
    const share = this.playhead / move.seconds
    // A board that she holds leaves her feet and comes back within a jump. One that she lies on stays there.
    performer.styled = move.style?.turn || move.style?.trick || move.style?.take ? share : !move.style?.hold ? 1 : move.board?.jumps ? turnedBoard(share) : 0.45
    performer.hand = performer.flair = 1
    run.spin = move.trick ? Math.max(1e-4, 1 - this.playhead / move.seconds) : 0
  }

  draw(seconds: number): void {
    this.playhead = (this.playhead + seconds) % this.move.seconds
    this.clock += seconds
    this.situate()
    this.view.draw(this.run, this.clock, seconds, true)
  }

  resize(): void {
    this.view.resize()
  }

  private place(): void {
    const { lens } = this.inside.camera
    const { aim, base } = this
    aim.pitch = T.MathUtils.clamp(aim.pitch, -STEEPEST, STEEPEST)
    aim.distance = T.MathUtils.clamp(aim.distance, NEAREST, FARTHEST)
    const target = new T.Vector3(...aim.target).add(base)
    const flat = Math.cos(aim.pitch) * aim.distance
    lens.position.set(target.x + Math.sin(aim.yaw) * flat, Math.max(target.y + Math.sin(aim.pitch) * aim.distance, base.y + LOWEST), target.z + Math.cos(aim.yaw) * flat)
    lens.fov = FOV
    lens.updateProjectionMatrix()
    lens.lookAt(target)
    lens.updateMatrixWorld(true)
  }

  /** Slides the view sideways and up, in shares of the picture's height. */
  pan(right: number, up: number): void {
    const { lens } = this.inside.camera
    const span = 2 * Math.tan(FOV * T.MathUtils.DEG2RAD / 2) * this.aim.distance
    const shift = new T.Vector3().setFromMatrixColumn(lens.matrixWorld, 0).multiplyScalar(right * span)
      .addScaledVector(new T.Vector3().setFromMatrixColumn(lens.matrixWorld, 1), up * span)
    this.aim.target = this.aim.target.map((value, i) => value + shift.getComponent(i)) as Aim['target']
  }

  /** Zooms so that whatever is under the pointer stays there. `x` and `y` run from the middle of the picture, in shares of its height. */
  zoom(factor: number, x: number, y: number): void {
    const before = this.aim.distance
    this.aim.distance = T.MathUtils.clamp(before * factor, NEAREST, FARTHEST)
    const change = 1 - this.aim.distance / before
    const { distance } = this.aim
    this.aim.distance = before
    this.pan(x * change, y * change)
    this.aim.distance = distance
  }

  /** What is under a point of the picture, given from -1 to 1. */
  pick(x: number, y: number): { point: [number, number, number]; anchor: Anchor | null } {
    const { camera: { lens }, performer } = this.inside
    const ray = new T.Raycaster()
    ray.setFromCamera(new T.Vector2(x, y), lens)
    const meshes: T.SkinnedMesh[] = []
    performer.root.traverseVisible(node => {
      if (!(node instanceof T.SkinnedMesh)) return
      // Both are kept from the pose in which they were first needed.
      node.boundingSphere = null as unknown as T.Sphere
      node.boundingBox = null as unknown as T.Box3
      meshes.push(node)
    })
    const hit = ray.intersectObjects(meshes, false)[0]
    if (!hit?.face) {
      const target = new T.Vector3(...this.aim.target).add(this.base)
      const plane = new T.Plane().setFromNormalAndCoplanarPoint(lens.getWorldDirection(new T.Vector3()), target)
      return { point: this.local(ray.ray.intersectPlane(plane, new T.Vector3()) ?? target), anchor: null }
    }
    const mesh = hit.object as T.SkinnedMesh, { a, b, c } = hit.face
    const corners = [a, b, c].map(i => mesh.getVertexPosition(i, new T.Vector3()).applyMatrix4(mesh.matrixWorld))
    const weights = T.Triangle.getBarycoord(hit.point, corners[0], corners[1], corners[2], new T.Vector3()) ?? new T.Vector3(1, 0, 0)
    return { point: this.local(hit.point), anchor: this.describe(mesh, [a, b, c], weights) }
  }

  private describe(mesh: T.SkinnedMesh, corners: [number, number, number], weights: T.Vector3): Anchor {
    const { position, skinIndex, skinWeight } = mesh.geometry.attributes
    const rest = new T.Vector3(), corner = new T.Vector3()
    const pull = new Map<number, number>()
    for (const [i, vertex] of corners.entries()) {
      // Models are packed into small numbers, and the bind matrix unpacks them.
      rest.addScaledVector(corner.fromBufferAttribute(position, vertex).applyMatrix4(mesh.bindMatrix), weights.getComponent(i))
      for (let k = 0; k < 4; k++) {
        const bone = skinIndex.getComponent(vertex, k)
        pull.set(bone, (pull.get(bone) ?? 0) + skinWeight.getComponent(vertex, k) * weights.getComponent(i))
      }
    }
    const strongest = [...pull].reduce((best, next) => next[1] > best[1] ? next : best)[0]
    const kind = (mesh.material as T.Material).name || mesh.name
    return {
      mesh: mesh.name, corners, weights: [weights.x, weights.y, weights.z], bone: mesh.skeleton.bones[strongest].name, surface: SURFACES[mesh.name] ?? kind,
      rest: [-rest.x, rest.y, -rest.z].map(value => Math.round(value * 1000) / 1000) as Anchor['rest'],
    }
  }

  private local(point: T.Vector3): [number, number, number] {
    return point.clone().sub(this.base).toArray()
  }

  /** Where an arrow points in the picture, in pixels. It stays on the same thread of cloth however she moves. */
  project(point: readonly [number, number, number], anchor: Anchor | null, width: number, height: number): { x: number; y: number } {
    const at = new T.Vector3(...point).add(this.base)
    const mesh = anchor && this.inside.performer.root.getObjectByName(anchor.mesh)
    if (anchor && mesh instanceof T.SkinnedMesh) {
      at.set(0, 0, 0)
      const corner = new T.Vector3()
      for (const [i, vertex] of anchor.corners.entries()) at.addScaledVector(mesh.getVertexPosition(vertex, corner), anchor.weights[i])
      at.applyMatrix4(mesh.matrixWorld)
    }
    at.project(this.inside.camera.lens)
    return { x: (1 + at.x) / 2 * width, y: (1 - at.y) / 2 * height }
  }
}

export { OUTFITS }
