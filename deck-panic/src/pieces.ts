import * as THREE from 'three'
import { Builder } from './render/builder'
import { ahead, spread, type SetPiece, type View } from './stage'

/** Shoots across the room from one side, flattening whoever is standing there. */
export class Roller implements SetPiece {
  readonly object: THREE.Object3D
  readonly centre = new THREE.Vector3()
  readonly radius: number
  private readonly start: THREE.Vector3
  private readonly path: THREE.Vector3
  private readonly heading: number
  private age = -1

  constructor(object: THREE.Object3D,view: View,forward: number,height: number,floor = 0,side = 1) {
    this.object = object
    this.radius = .75
    const reach = 3*spread()
    const from = ahead(view,side*reach,forward)
    const to = ahead(view,-side*(reach+2.6),forward+.4)
    this.start = new THREE.Vector3(from.x,floor,from.z)
    this.path = new THREE.Vector3(to.x-from.x,0,to.z-from.z)
    this.heading = Math.atan2(this.path.x,this.path.z)
    object.position.copy(this.start)
    object.rotation.y = this.heading
    object.userData.ghost = true
    this.centre.copy(this.start).setY(floor+height)
  }

  trigger(): void { this.age = 0 }

  animate(dt: number): void {
    if (this.age<0) return
    this.age += dt
    const t = Math.min(1,this.age/.75)
    this.object.position.copy(this.start).addScaledVector(this.path,t*(2-t))
    this.object.position.y = this.start.y+Math.abs(Math.sin(t*9))*.12*(1-t)
    this.object.rotation.y = this.heading+Math.sin(t*14)*.25*(1-t)
    this.object.rotation.z = t<.8 ? Math.sin(t*20)*.12 : (t-.8)*7
  }
}

export interface Sweep {
  /** Metres to the right of and ahead of the player while it keeps pace. */
  side: number
  forward: number
  /** Aim height above its own base. */
  centre: number
  radius: number
  heading?: number
  spin?: number
  hop?: number
}

/** Keeps pace beside a moving fight, then cuts across it. */
export class Sweeper implements SetPiece {
  readonly object: THREE.Object3D
  readonly centre = new THREE.Vector3()
  readonly radius: number
  private readonly view: View
  private readonly sweep: Sweep
  private readonly floor: (x: number,z: number) => number
  private age = -1

  constructor(object: THREE.Object3D,view: View,floor: (x: number,z: number) => number,sweep: Sweep) {
    this.object = object
    this.view = view
    this.floor = floor
    this.sweep = sweep
    this.radius = sweep.radius
    object.userData.ghost = true
  }

  trigger(): void { this.age = 0 }

  animate(dt: number): void {
    const {side,forward,centre,heading = 0,spin = 2.5,hop = .35} = this.sweep
    if (this.age>=0) this.age += dt
    const swing = Math.min(1,Math.max(0,this.age)/.7)
    const {x,z} = ahead(this.view,(side-swing*(side+3.6))*spread(),forward)
    const arc = Math.sin(swing*Math.PI)
    const y = this.floor(x,z)
    this.object.position.set(x,y+arc*hop,z)
    this.object.rotation.set(0,this.view.yaw+heading+swing*spin,-arc*.3)
    this.centre.set(x,y+centre,z)
  }
}

/** Hangs overhead and comes down on everyone. */
export class Dropper implements SetPiece {
  readonly object: THREE.Object3D
  readonly centre = new THREE.Vector3()
  readonly radius: number
  private readonly rest: number
  private speed = 0
  private live = false

  constructor(object: THREE.Object3D,view: View,forward: number,height: number,rest: number,radius = .85) {
    this.object = object
    this.radius = radius
    const {x,z} = ahead(view,0,forward)
    object.position.set(x,height,z)
    object.rotation.y = view.yaw
    object.userData.ghost = true
    this.centre.set(x,height,z)
    this.rest = rest
  }

  trigger(): void { this.live = true }

  animate(dt: number): void {
    const {object} = this
    if (!this.live) {
      object.rotation.z = Math.sin(performance.now()*.0012)*.012
      return
    }
    this.speed -= 24*dt
    object.position.y += this.speed*dt
    object.rotation.z += dt*.5
    if (object.position.y>this.rest) return
    object.position.y = this.rest
    if (Math.abs(this.speed)<2) this.live = false
    this.speed *= -.28
  }
}

/** Stands beside the fight and falls across it. */
export class Toppler implements SetPiece {
  readonly object: THREE.Object3D
  readonly centre = new THREE.Vector3()
  readonly radius: number
  private angle = 0
  private speed = 0
  private live = false
  private readonly yaw: number

  constructor(object: THREE.Object3D,view: View,forward: number,height: number,floor = 0,side = 1) {
    this.object = object
    this.radius = .8
    const {x,z} = ahead(view,side*2.9*spread(),forward)
    object.position.set(x,floor,z)
    object.userData.ghost = true
    this.yaw = view.yaw+(side>0 ? 0 : Math.PI)
    object.rotation.set(0,this.yaw,0)
    this.centre.set(x,floor+height,z)
  }

  trigger(): void {
    this.live = true
    this.speed = 1.2
  }

  animate(dt: number): void {
    if (!this.live) return
    this.speed += 9*Math.sin(this.angle+.15)*dt
    this.angle = Math.min(Math.PI/2-.04,this.angle+this.speed*dt)
    if (this.angle>=Math.PI/2-.05) this.speed *= -.2
    this.object.rotation.set(0,this.yaw,this.angle)
  }
}

export function assembled(draw: (b: Builder) => void): THREE.Group {
  const group = new THREE.Group()
  const b = new Builder()
  draw(b)
  b.finish(group)
  return group
}

export function mailCart(): THREE.Group {
  return assembled(b=>{
    const steel = 0xb9c4da
    for (const x of [-.3,.3]) for (const z of [-.5,.5]) {
      b.box(x,.6,z,.04,1.05,.04,steel)
      b.cylinder(x,.06,z,.06,.06,.05,0x1c2144,10)
    }
    for (const y of [.22,.72]) b.box(0,y,0,.64,.05,1.08,0x3d72d8)
    b.box(0,1.1,-.52,.64,.05,.05,0x1c2144)
    for (const [i,color] of [0xfffdf2,0xffc338,0xf5384f,0xfffdf2,0x2fc9b2].entries()) {
      b.box(-.12+(i%2)*.2,.8+(i%3)*.06,-.38+i*.19,.34,.1+.04*(i%3),.17,color)
      b.box(.05-(i%2)*.1,.31+(i%2)*.05,-.36+i*.18,.42,.13,.15,i%2 ? 0xc9905a : 0xfffdf2)
    }
  })
}

export function luggageCart(): THREE.Group {
  return assembled(b=>{
    b.box(0,.2,0,.8,.08,1.3,0xb9c4da)
    b.box(0,.75,-.66,.8,1.1,.05,0xb9c4da)
    b.box(0,1.28,-.7,.86,.06,.08,0xf5384f)
    for (const x of [-.34,.34]) for (const z of [-.5,.5]) b.cylinder(x,.08,z,.08,.08,.07,0x1c2144,10)
    b.box(-.12,.46,-.3,.5,.44,.5,0xe8653a)
    b.box(.14,.44,.3,.46,.4,.54,0x3d72d8)
    b.box(-.06,.86,-.1,.6,.36,.62,0x2fc9b2)
    b.box(.06,1.16,-.2,.42,.24,.42,0xffc338)
    for (const x of [-.24,0]) b.box(x,.46,-.044,.03,.44,.012,0xffa062)
  })
}

export function drinksCart(): THREE.Group {
  return assembled(b=>{
    for (const x of [-.3,.3]) for (const z of [-.48,.48]) {
      b.box(x,.56,z,.035,1,.035,0xffc338)
      b.cylinder(x,.06,z,.06,.06,.04,0x1c2144,10)
    }
    for (const y of [.26,.84]) b.box(0,y,0,.68,.04,1.04,0x7d3b22)
    for (let i=0;i<7;i++) {
      const color = [0x2f7a4c,0xb5342f,0xffc338,0x3d72d8][i%4]
      const x = -.2+(i%3)*.2, z = -.36+i*.12
      b.cylinder(x,.99,z,.045,.045,.24,color,8)
      b.cylinder(x,1.17,z,.02,.016,.12,color,8)
    }
    for (let i=0;i<4;i++) b.cylinder(-.18+(i%2)*.34,.36,-.3+i*.2,.06,.045,.14,0xe6f1ff,8)
  })
}

export function projectorScreen(): THREE.Group {
  return assembled(b=>{
    b.box(0,.46,0,3.4,.16,.16,0x1c2144)
    b.box(0,-.2,.02,3.1,1.24,.03,0xfffdf2)
    b.box(0,-.84,.02,3.2,.07,.07,0x1c2144)
    b.box(-.7,.22,.04,1.3,.12,.01,0x3d72d8)
    for (let i=0;i<5;i++) b.box(-1.1+i*.34,-.74+(.18+i*.13)/2,.04,.22,.18+i*.13,.01,i===4 ? 0xf5384f : 0x2fc9b2)
    for (const x of [-1.3,1.3]) b.box(x,.95,0,.03,.9,.03,0x1c2144)
  })
}

export function chandelier(): THREE.Group {
  return assembled(b=>{
    b.box(0,1,0,.04,1.3,.04,0xffc338)
    b.cylinder(0,.36,0,.12,.3,.2,0xffc338,12)
    for (let ring=0;ring<2;ring++) {
      const radius = .55+ring*.42, y = .12-ring*.22, count = 8+ring*4
      for (let i=0;i<count;i++) {
        const angle = i/count*Math.PI*2
        const x = Math.sin(angle)*radius, z = Math.cos(angle)*radius
        b.cylinder(x,y,z,.035,.05,.12,0xffe9a3,6,.9)
        b.cylinder(x,y-.13,z,.004,.035,.12,0xbfe9ff,6,.4)
        b.at(x/2,y+.03,z/2,{yaw:angle},()=>b.box(0,0,0,.03,.03,radius,0xffc338))
      }
    }
  })
}

export function potRack(): THREE.Group {
  return assembled(b=>{
    b.box(0,.3,0,2.8,.05,.05,0x1c2144)
    b.box(0,.3,.42,2.8,.05,.05,0x1c2144)
    for (const x of [-1.3,1.3]) {
      b.box(x,.3,.21,.05,.05,.46,0x1c2144)
      b.box(x,.75,.21,.03,.9,.03,0x1c2144)
    }
    for (let i=0;i<8;i++) {
      const x = -1.15+i*.33, z = i%2 ? .42 : 0
      const color = [0xd9854a,0xaeb8c8,0x3a4260][i%3]
      b.box(x,.2,z,.02,.2,.02,0xaeb8c8)
      b.cylinder(x,0,z,.11+.03*(i%3),.13+.03*(i%3),.18,color,12)
      b.box(x+.24,.05,z,.26,.03,.03,color)
    }
  })
}

export function dessertTower(): THREE.Group {
  return assembled(b=>{
    b.cylinder(0,.36,0,.4,.3,.72,0x7d3b22,12)
    b.cylinder(0,.74,0,.62,.62,.05,0xfffdf2,18)
    for (let tier=0;tier<6;tier++) {
      const radius = .46-tier*.07, y = .86+tier*.2
      const count = Math.max(3,Math.round(radius*20))
      for (let i=0;i<count;i++) {
        const angle = i/count*Math.PI*2+tier*.4
        b.cylinder(Math.sin(angle)*radius,y,Math.cos(angle)*radius,.1,.075,.16,i%3 ? 0xe2a45a : 0xf2c987,7)
      }
      b.cylinder(0,y,0,radius,radius-.05,.2,0xc4722f,12)
    }
    b.cylinder(0,2.12,0,.05,.01,.2,0xf5384f,6)
  })
}
