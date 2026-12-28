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

export interface Stage {
  readonly lighting: Lighting
  view(rail: number,seconds: number,view: View): void
  /** Called every frame, because moving stages carry their posts with them. */
  place(encounter: number,post: number,seconds: number,spot: Spot): void
  animate?(rail: number,seconds: number,dt: number): void
  floor(x: number,z: number): number
  piece?(encounter: number): SetPiece | undefined
  readonly ride?: Ride
  /** World velocity of loose paper, for stages that move through air. */
  readonly wind?: THREE.Vector3
  /** Speed lines at the edge of the frame, 0 to 1. */
  readonly rush?: number
}

export type StageBuilder = (scene: THREE.Scene,beat: Beat) => Stage

export const calm = matchMedia('(prefers-reduced-motion: reduce)')

/** Narrow screens cannot frame the full spread, so every set is built closer in. */
export function spread(): number {
  return innerWidth/innerHeight<.85 ? .62 : 1
}

export interface Knot { at: number; x: number; z: number; yaw?: number; y?: number; pitch?: number; roll?: number }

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
    const enter = i ? (to-(before[field] ?? 0))/(b.at-before.at) : 0
    const leave = after===b ? 0 : ((after[field] ?? 0)-from)/(after.at-a.at)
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
  private readonly strips: THREE.Object3D[]
  private readonly length: number
  private readonly fall: number
  private readonly behind: number

  /** `fall` is how far the strip descends over its length; `behind` keeps strips at the camera's back. */
  constructor(scene: THREE.Scene,length: number,copies: number,draw: (s: Scenery,strip: THREE.Object3D) => void,fall = 0,behind = 1) {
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
    const first = Math.floor(distance/this.length)-this.behind
    for (const [i,strip] of this.strips.entries()) strip.position.set(0,-(first+i)*this.fall,-(first+i)*this.length)
  }
}
