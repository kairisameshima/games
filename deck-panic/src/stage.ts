import * as THREE from 'three'
import { Scenery } from './scenery'
import type { Beat, Post, Stance } from './route'
import type { Lighting } from './render/renderer'
import type { Pose } from './cast/rig'

/** Where the camera stands on the rail, before cover, recoil and shake. */
export interface View { x: number; y: number; z: number; yaw: number; pitch: number; roll: number; fov: number }

export interface Spot { x: number; y: number; z: number; yaw: number }

/** Something in the set that knocks the whole room over when it is hit. */
export interface SetPiece {
  readonly object: THREE.Object3D
  /** Aim point and generous hit radius, in world space. */
  readonly centre: THREE.Vector3
  readonly radius: number
  trigger(): void
  animate(dt: number): void
}

/** Vehicle or equipment for people who fight on the move, and how they sit on it. */
export interface Ride {
  mount(): THREE.Object3D
  readonly pose: Partial<Pose>
  /** Hip height relative to standing. */
  readonly hip: number
  readonly feet: readonly [x: number,y: number,z: number]
}

/** How one area leads into the next. Times are rail seconds from the crossing, so negative ones come before it. */
export interface Passage {
  /** Where the next area's path begins, at floor height. Rides know it only once they are coming to an end. */
  way(): Spot | undefined
  /** When the next area comes into sight. Without it, the next area always is. */
  readonly seen?: number
  /** While the light turns from this area's into the next one's. */
  readonly light: readonly [from: number,to: number]
  /** While fog and cloud do the same, if not together with the light. */
  readonly haze?: readonly [from: number,to: number]
  /** When this area is taken away behind the camera. */
  readonly gone?: number
}

/** Doors, engines and the like, which belong to a set rather than to the rules. */
export type Cue = 'burst' | 'slide' | 'engine' | 'bell'

/** Everything here is in the set's own space. The take works out where in the chapter that is. */
export interface Stage {
  readonly lighting: Lighting
  view(rail: number,seconds: number,view: View): void
  /** Called every frame, because moving stages carry their posts with them. */
  place(encounter: number,post: number,seconds: number,spot: Spot): void
  /** `eye` is the camera, which is still next door while the set is only in sight. */
  animate?(rail: number,seconds: number,dt: number,eye: Readonly<View>): void
  floor(x: number,z: number): number
  piece?(encounter: number): SetPiece | undefined
  readonly ride?: Ride
  /** Velocity of loose paper, for stages that move through air. */
  readonly wind?: THREE.Vector3
  /** Speed lines at the edge of the frame, 0 to 1. */
  readonly rush?: number
  /** Sky and skyline, which must not show through the windows of the area next door. */
  readonly outside?: THREE.Object3D
  /** The way on, unless the chapter ends here. */
  readonly passage?: Passage
  /** Rail seconds at which something in the set makes itself heard. */
  readonly cues?: readonly (readonly [at: number,cue: Cue])[]
}

export type StageBuilder = (scene: THREE.Scene,beat: Beat) => Stage

export const calm = matchMedia('(prefers-reduced-motion: reduce)')

/** Narrow screens cannot frame the full spread, so every set is built closer in. */
export function spread(): number {
  return innerWidth/innerHeight<.85 ? .62 : 1
}

export interface Knot {
  at: number; x: number; z: number; yaw?: number; y?: number; pitch?: number; roll?: number
  /** Metres per rail second straight ahead, for a first or last knot that the camera runs through on its way between areas. */
  stride?: number
}

/** `Math.min(0,z)` for a camera, which would feel the brow of a slope as a jolt: the corner is rounded for `reach` metres either side. */
export function brow(z: number,reach: number): number {
  return z>=reach ? 0 : z<=-reach ? z : -((reach-z)**2)/(reach*4)
}

/** Walking speed at which one area's path hands over to the next one's. */
export const stride = 3

/** Where a fixed path leaves its set. */
export function endOf(path: readonly Knot[],y = 0): Spot {
  const {x,z,yaw = 0} = path[path.length-1]
  return {x,y,z,yaw}
}

function heading({stride: speed = 0,yaw = 0}: Knot,field: typeof knotFields[number]): number {
  return field==='x' ? -Math.sin(yaw)*speed : field==='z' ? -Math.cos(yaw)*speed : 0
}

const knotFields = ['x','z','yaw','y','pitch','roll'] as const

/** Smooth camera path through knots, using finite-difference tangents. */
export function follow(knots: readonly Knot[],at: number,eye: number,fov: number,view: View): void {
  let i = 0
  while (i<knots.length-2 && knots[i+1].at<at) i++
  const a = knots[i], b = knots[i+1]
  const before = knots[i-1] ?? a, after = knots[i+2] ?? b
  const span = b.at-a.at
  const t = Math.min(1,Math.max(0,(at-a.at)/span))
  const h1 = t*t*(3-2*t), h2 = t*(1-t)*(1-t), h3 = t*t*(t-1)
  const value = {x:0,z:0,yaw:0,y:0,pitch:0,roll:0}
  for (const field of knotFields) {
    const from = a[field] ?? 0, to = b[field] ?? 0
    const enter = i ? (to-(before[field] ?? 0))/(b.at-before.at) : heading(a,field)
    const leave = after===b ? heading(b,field) : ((after[field] ?? 0)-from)/(after.at-a.at)
    value[field] = from+(to-from)*h1+enter*span*h2+leave*span*h3
  }
  view.x = value.x
  view.y = eye+value.y
  view.z = value.z
  view.yaw = value.yaw
  view.pitch = value.pitch
  view.roll = value.roll
  view.fov = fov
}

const frame: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:58}

/** World position of a point given in metres right of and ahead of the camera. */
export function ahead(view: View,right: number,forward: number): { x: number; z: number } {
  const s = Math.sin(view.yaw), c = Math.cos(view.yaw)
  return {x:view.x+right*c-forward*s,z:view.z-right*s-forward*c}
}

export interface PlacedPost extends Spot { stance: Stance; right: number }

/** Resolves every post of a fixed set once, so scenery can be built around them. */
export function placePosts(beat: Beat,view: (rail: number,seconds: number,out: View) => void,floor: (x: number,z: number) => number): PlacedPost[][] {
  const squeeze = spread()
  return beat.encounters.map(({at,posts})=>{
    view(at,0,frame)
    return posts.map(([right,forward,stance]: Post)=>{
      const {x,z} = ahead(frame,right*squeeze,forward)
      return {x,y:floor(x,z),z,yaw:Math.atan2(frame.x-x,frame.z-z),stance,right:right*squeeze}
    })
  })
}

/**
 * Endless scenery for stages that keep moving during a fight. One strip is drawn
 * once and its copies leapfrog ahead of the camera, which travels toward -Z.
 */
export class Treadmill {
  readonly strips: readonly THREE.Object3D[]
  private readonly length: number
  private readonly fall: number
  private readonly behind: number

  /** `fall` is how far the strip descends over its length; `behind` keeps strips at the camera's back, but never before the start. */
  constructor(scene: THREE.Object3D,length: number,copies: number,draw: (s: Scenery,strip: THREE.Object3D) => void,fall = 0,behind = 1) {
    this.length = length
    this.fall = fall
    this.behind = behind
    const strip = new THREE.Group()
    const s = new Scenery(strip)
    draw(s,strip)
    s.dress()
    this.strips = Array.from({length:copies},(_,i)=>i ? strip.clone() : strip)
    scene.add(...this.strips)
    this.animate(0)
  }

  animate(distance: number): void {
    const first = Math.max(0,Math.floor(distance/this.length)-this.behind)
    for (const [i,strip] of this.strips.entries()) strip.position.set(0,-(first+i)*this.fall,-(first+i)*this.length)
  }
}
