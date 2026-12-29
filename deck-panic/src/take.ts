import * as THREE from 'three'
import type { Lighting } from './render/renderer'
import { route, type Beat } from './route'
import type { Cue, Ride, SetPiece, Spot, Stage, StageBuilder, View } from './stage'

/** Rail seconds an area stands behind the camera before it is taken away. */
const lingering = 1.6
/** Seconds over which eye height, lean and lens settle into the next area's. */
const settling = 1.2
/** Rail seconds before a crossing at which the area after the next one shows as well, if nothing hides it. */
const farSight = 7

const viewFields = ['x','y','z','yaw','pitch','roll','fov'] as const
const strengths = ['sunStrength','ceiling','shadowReach','shafts','bloom','saturation'] as const
const tints = ['sunColor','skyShade','groundShade','rim'] as const
const plain = {sunStrength:1.12,ceiling:1e4,shadowReach:11,shafts:0,bloom:.5,saturation:1.06}

function blankView(): View { return {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:58} }

const leaving = blankView()
const entering = blankView()
const tint = new THREE.Color()

/** A set, stood where the chapter needs it. It answers in the world's space, whatever its own is. */
class Area {
  readonly beat: Beat
  readonly set = new THREE.Scene()
  readonly stage: Stage
  readonly at: Spot = {x:0,y:0,z:0,yaw:0}
  readonly sun = new THREE.Vector3()
  readonly wind = new THREE.Vector3()
  lamps: (readonly [number,number,number,number])[] = []
  /** Where this area's own path begins, at floor height and in its own space. */
  private readonly door: Spot
  private readonly eye = blankView()
  private sine = 0
  private cosine = 1

  constructor(beat: Beat,build: StageBuilder) {
    this.beat = beat
    this.stage = build(this.set,beat)
    this.stage.view(0,0,this.eye)
    const {x,z,yaw} = this.eye
    this.door = {x,y:this.stage.floor(x,z),z,yaw}
    this.set.visible = false
    this.turn()
  }

  /** Puts the area's door where the last one's way out is. Returns whether that moved it. */
  stand(way: Readonly<Spot>): boolean {
    const {at,door} = this
    const yaw = way.yaw-door.yaw
    const s = Math.sin(yaw), c = Math.cos(yaw)
    const x = way.x-door.x*c-door.z*s, y = way.y-door.y, z = way.z+door.x*s-door.z*c
    if (x===at.x && y===at.y && z===at.z && yaw===at.yaw) return false
    Object.assign(at,{x,y,z,yaw})
    this.turn()
    return true
  }

  private turn(): void {
    const {at,set,stage} = this
    this.sine = Math.sin(at.yaw)
    this.cosine = Math.cos(at.yaw)
    set.position.set(at.x,at.y,at.z)
    set.rotation.y = at.yaw
    this.sun.fromArray(stage.lighting.sun).applyEuler(set.rotation)
    if (stage.wind) this.wind.copy(stage.wind).applyEuler(set.rotation)
    this.lamps = (stage.lighting.lamps ?? []).map(([x,y,z,radius])=>{
      const lamp: Spot = {x,y,z,yaw:0}
      this.outward(lamp)
      return [lamp.x,lamp.y,lamp.z,radius]
    })
  }

  /** From the set's own space into the world's. */
  outward(spot: Spot): void {
    const {at,sine,cosine} = this
    const {x,z} = spot
    spot.x = at.x+x*cosine+z*sine
    spot.y += at.y
    spot.z = at.z-x*sine+z*cosine
    spot.yaw += at.yaw
  }

  private inward(spot: Spot): void {
    const {at,sine,cosine} = this
    const x = spot.x-at.x, z = spot.z-at.z
    spot.x = x*cosine-z*sine
    spot.y -= at.y
    spot.z = x*sine+z*cosine
    spot.yaw -= at.yaw
  }

  view(rail: number,seconds: number,out: View): void {
    this.stage.view(rail,seconds,out)
    this.outward(out)
  }

  floor(x: number,z: number): number {
    const {at,sine,cosine} = this
    const dx = x-at.x, dz = z-at.z
    return at.y+this.stage.floor(dx*cosine-dz*sine,dx*sine+dz*cosine)
  }

  animate(rail: number,seconds: number,dt: number,eye: Readonly<View>): void {
    Object.assign(this.eye,eye)
    this.inward(this.eye)
    this.stage.animate?.(rail,seconds,dt,this.eye)
  }

  /** Where the next area begins, in the world's space. */
  way(): Spot | undefined {
    const way = this.stage.passage?.way()
    if (!way) return undefined
    const spot = {...way}
    this.outward(spot)
    return spot
  }
}

/** The light as it is right now, which may be halfway between two areas. */
class Look implements Lighting {
  readonly sun: [number,number,number] = [0,1,0]
  readonly sunColor = new THREE.Color()
  readonly skyShade = new THREE.Color()
  readonly groundShade = new THREE.Color()
  readonly rim = new THREE.Color()
  sunStrength = 1
  ceiling = 0
  shadowReach = 0
  shafts = 0
  bloom = 0
  saturation = 1
  mist = 0
  lamps: Lighting['lamps'] = []

  mix(a: Area,b: Area,t: number): void {
    for (const axis of [0,1,2] as const) this.sun[axis] = THREE.MathUtils.lerp(a.sun.getComponent(axis),b.sun.getComponent(axis),t)
    const from = a.stage.lighting, to = b.stage.lighting
    for (const field of strengths) this[field] = THREE.MathUtils.lerp(from[field] ?? plain[field],to[field] ?? plain[field],t)
    // The only one of them that is a place in the world.
    this.ceiling += THREE.MathUtils.lerp(a.at.y,b.at.y,t)
    for (const field of tints) this[field].set(from[field] ?? from.sunColor).lerp(tint.set(to[field] ?? to.sunColor),t)
  }
}

/** A set piece whose aim point is given in the world's space. */
class PlacedPiece implements SetPiece {
  readonly object: THREE.Object3D
  readonly centre = new THREE.Vector3()
  readonly radius: number
  private readonly piece: SetPiece
  private readonly set: THREE.Object3D

  constructor(piece: SetPiece,set: THREE.Object3D) {
    this.piece = piece
    this.set = set
    this.object = piece.object
    this.radius = piece.radius
    if (!piece.object.parent) set.add(piece.object)
    this.locate()
  }

  trigger(): void { this.piece.trigger() }

  animate(dt: number): void {
    this.piece.animate(dt)
    this.locate()
  }

  private locate(): void { this.set.localToWorld(this.centre.copy(this.piece.centre)) }
}

/**
 * One unbroken shot through a chapter. Every area stands where the one before it
 * leads, so the camera walks from set to set and only the light has to change.
 */
export class Take {
  readonly scene = new THREE.Scene()
  readonly lighting = new Look()
  private readonly stages: Record<string,StageBuilder>
  /** Called with every set built ahead of time. */
  private readonly prepare: (set: THREE.Scene) => void
  private readonly fog = new THREE.Fog(0)
  private readonly background = new THREE.Color()
  private readonly unbuilt: Beat[]
  private here: Area
  /** The area just left, for as long as it still stands or its light still lingers. */
  private last?: Area
  /** Built and still to come, in order. */
  private readonly ahead: Area[] = []
  /** How far the camera still is from the new area's own path, and how much of that is left to settle. */
  private readonly offset = blankView()
  private unsettled = 0
  private lampsMoved = true

  constructor(stages: Record<string,StageBuilder>,beat: Beat,prepare: (set: THREE.Scene) => void) {
    this.stages = stages
    this.prepare = prepare
    const start = route.indexOf(beat)
    this.unbuilt = route.filter((other,index)=>index>start && other.chapter===beat.chapter)
    this.scene.fog = this.fog
    this.scene.background = this.background
    this.here = this.build(beat)
    this.here.set.visible = true
  }

  get ride(): Ride | undefined { return this.here.stage.ride }
  get wind(): THREE.Vector3 | undefined { return this.here.stage.wind && this.here.wind }
  get rush(): number { return this.here.stage.rush ?? 0 }
  get cues(): readonly (readonly [at: number,cue: Cue])[] { return this.here.stage.cues ?? [] }

  private build(beat: Beat): Area {
    const area = new Area(beat,this.stages[beat.id])
    this.scene.add(area.set)
    return area
  }

  /** Builds one more area of the chapter. Worth calling whenever a dropped frame would go unnoticed. */
  load(): Area | undefined {
    const beat = this.unbuilt.shift()
    if (!beat) return undefined
    const area = this.build(beat)
    this.prepare(area.set)
    this.ahead.push(area)
    return area
  }

  /** The camera has reached the way out and is now in the next area. */
  cross(seconds: number): void {
    const {here} = this
    this.arrange(0)
    here.view(here.beat.duration,seconds,leaving)
    if (this.last) this.strike(this.last)
    this.last = here
    this.here = this.ahead.shift()!
    this.here.view(0,seconds,entering)
    for (const field of viewFields) this.offset[field] = leaving[field]-entering[field]
    this.offset.yaw = Math.atan2(Math.sin(this.offset.yaw),Math.cos(this.offset.yaw))
    this.unsettled = 1
  }

  view(rail: number,seconds: number,out: View): void {
    this.here.view(rail,seconds,out)
    if (!this.unsettled) return
    const kept = THREE.MathUtils.smoothstep(this.unsettled,0,1)
    for (const field of viewFields) out[field] += this.offset[field]*kept
  }

  /** Moves everything in sight. `eye` is the camera in the world's space. */
  animate(rail: number,seconds: number,dt: number,eye: Readonly<View>): void {
    const {here,last} = this
    this.unsettled = Math.max(0,this.unsettled-dt/settling)
    here.animate(rail,seconds,dt,eye)
    if (last) {
      const {gone = lingering,light} = last.stage.passage!
      if (last.set.parent) {
        if (rail>=gone) this.strike(last)
        else last.animate(last.beat.duration+rail,seconds,dt,eye)
      }
      if (rail>=Math.max(gone,light[1])) this.last = undefined
    }
    this.arrange(rail-here.beat.duration)
    for (const area of this.ahead) if (area.set.visible) area.animate(0,seconds,dt,eye)
    this.light(rail)
  }

  /** Stands every area the camera can see where the one before it leads. `time` counts up to 0 at the crossing. */
  private arrange(time: number): void {
    let from = this.here, since = time
    for (let index=0;;index++) {
      const {passage,outside} = from.stage
      if (outside) outside.visible = !passage || since<(passage.seen ?? 0)
      const inSight = !index || (index===1 && time>=-farSight)
      const way = passage && inSight && since>=(passage.seen ?? -Infinity) ? from.way() : undefined
      const next = way && (this.ahead[index] ?? this.load())
      if (!next) {
        for (let hidden=index;hidden<this.ahead.length;hidden++) this.ahead[hidden].set.visible = false
        return
      }
      if (next.stand(way) || !next.set.visible) this.lampsMoved = true
      next.set.visible = true
      from = next
      since -= next.beat.duration
    }
  }

  private light(rail: number): void {
    const {here,last,ahead,lighting,fog} = this
    const next = ahead.length && ahead[0].set.visible ? ahead[0] : undefined
    const a = last ?? here, b = last ? here : next ?? here
    const time = last ? rail : rail-here.beat.duration
    const {light = [0,1],haze = light} = a.stage.passage ?? {}
    lighting.mix(a,b,a===b ? 0 : THREE.MathUtils.smoothstep(time,...light))
    const t = a===b ? 0 : THREE.MathUtils.smoothstep(time,...haze)
    lighting.mist = THREE.MathUtils.lerp(a.stage.lighting.mist ?? 0,b.stage.lighting.mist ?? 0,t)
    const near = a.set.fog as THREE.Fog, far = b.set.fog as THREE.Fog
    fog.color.lerpColors(near.color,far.color,t)
    fog.near = THREE.MathUtils.lerp(near.near,far.near,t)
    fog.far = THREE.MathUtils.lerp(near.far,far.far,t)
    this.background.lerpColors(a.set.background as THREE.Color,b.set.background as THREE.Color,t)
    if (!this.lampsMoved) return
    this.lampsMoved = false
    lighting.lamps = [last?.set.parent ? last : undefined,here,next].flatMap(area=>area?.lamps ?? [])
  }

  place(encounter: number,post: number,seconds: number,spot: Spot): void {
    this.here.stage.place(encounter,post,seconds,spot)
    this.here.outward(spot)
  }

  floor(x: number,z: number): number { return this.here.floor(x,z) }

  piece(encounter: number): SetPiece | undefined {
    const {stage,set} = this.here
    const piece = stage.piece?.(encounter)
    return piece && new PlacedPiece(piece,set)
  }

  /** Everything a slide could stick to. */
  solids(): THREE.Object3D[] {
    return this.scene.children.flatMap(child=>child instanceof THREE.Scene && child.visible ? child.children.filter(({visible,userData})=>visible && !userData.ghost) : [])
  }

  private strike(area: Area): void {
    area.set.removeFromParent()
    area.set.traverse(release)
    this.lampsMoved = true
  }

  dispose(): void {
    for (const area of [this.here,this.last,...this.ahead]) if (area?.set.parent) this.strike(area)
  }
}

function release(node: THREE.Object3D): void {
  if (!(node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line)) return
  if (node instanceof THREE.InstancedMesh) node.dispose()
  if (node.userData.shared || node instanceof THREE.SkinnedMesh) return
  node.geometry.dispose()
  for (const material of Array.isArray(node.material) ? node.material : [node.material]) material.dispose()
}
