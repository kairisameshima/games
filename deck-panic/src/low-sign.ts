import * as THREE from 'three'
import { assembled } from './pieces'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { ahead, type View } from './stage'

const warning = 1.5
const clearance = .45
const navy = 0x1c2a5c
const gold = 0xffc338

/** Maintenance hung it at head height. They know. */
export function hazardBoard(text: string): THREE.Group {
  const group = assembled(b=>{
    b.box(0,0,0,4.6,.7,.12,gold)
    for (let i=0;i<12;i++) for (const y of [-.29,.29]) b.at(-2.2+i*.4,y,.07,{roll:-.5},()=>b.box(0,0,0,.15,.2,.02,navy))
    for (const side of [-1,1]) b.box(side*2,2.8,0,.05,5,.05,navy)
  })
  new Scenery(group).sign(text,0,0,.08,3,.38,gold,navy,0,.5)
  return group
}

/** Hangs out of the way until the moment it matters, then drops to head height. */
class LowSign {
  private readonly object: THREE.Group
  private readonly at: number
  private readonly low: number
  private readonly high: number

  constructor(scene: THREE.Scene,object: THREE.Group,at: number,view: View,ceiling: number,reach: number) {
    this.object = object
    this.at = at
    this.low = view.y+.14
    this.high = ceiling
    const {x,z} = ahead(view,0,reach)
    this.object.position.set(x,ceiling,z)
    this.object.rotation.y = view.yaw
    this.object.userData.ghost = true
    scene.add(this.object)
  }

  animate(rail: number): void {
    const age = warning-(this.at-rail)
    const fall = Math.min(1,Math.max(0,age/.34))
    const settle = age>.34 ? Math.exp((.34-age)*5)*Math.sin((age-.34)*17) : 0
    // Winched back up afterwards, for sets where the player never walks past it.
    const lift = Math.min(1,Math.max(0,(age-warning-clearance)/.5))
    this.object.position.y = this.high+(this.low-this.high)*fall*fall*(1-lift)+Math.abs(settle)*.22
    this.object.rotation.z = settle*.09
  }
}

const sight = 1.7

/** The same warning for sets that move: it rushes at the player instead of dropping. */
export class Oncoming {
  private readonly items: { at: number; object: THREE.Object3D }[]
  private readonly speed: number
  private readonly slope: number

  /** `slope` is metres of descent per metre travelled. */
  constructor(scene: THREE.Scene,beat: Beat,speed: number,slope: number,build: (text: string) => THREE.Object3D) {
    this.speed = speed
    this.slope = slope
    this.items = (beat.hazards ?? []).map(at=>{
      const object = build(beat.hazard ?? '')
      object.visible = false
      object.userData.ghost = true
      scene.add(object)
      return {at,object}
    })
  }

  animate(rail: number,view: View): void {
    for (const {at,object} of this.items) {
      const remaining = at-rail
      object.visible = remaining<=sight && remaining>=-.25
      if (!object.visible) continue
      const distance = remaining*this.speed
      const {x,z} = ahead(view,0,distance)
      object.position.set(x,view.y+.12-distance*this.slope,z)
      object.rotation.y = view.yaw
    }
  }
}

export function lowSigns(
  scene: THREE.Scene,beat: Beat,view: (rail: number,seconds: number,out: View) => void,ceiling: (view: View) => number,
  reach = .5,build: (text: string) => THREE.Group = hazardBoard,
): LowSign[] {
  return (beat.hazards ?? []).map(at=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:50}
    view(at,0,out)
    return new LowSign(scene,build(beat.hazard ?? ''),at,out,ceiling(out),reach)
  })
}
