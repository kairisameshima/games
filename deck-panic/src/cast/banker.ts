import * as THREE from 'three'
import type { Enemy, State, Zone } from '../shift'
import type { Ride, Spot } from '../stage'
import { prop, type PropName } from '../props'
import { joint } from './figure'
import type { Look } from './looks'
import { calling, ducking, gloating, heave, reeling, release, roaring, shielding, slamDown, surrender, waiting, windUp } from './moves'
import { Ragdoll } from './ragdoll'
import { Rig, type Pose } from './rig'

const sidestep = 1.25
const runUp = 3.4
const rideUp = 9
const dissolveFrom = .85
const dissolveSeconds = .55

const headAt = new THREE.Vector3()
const from = new THREE.Vector3()
const to = new THREE.Vector3()
const nearest = new THREE.Vector3()
const onRay = new THREE.Vector3()
const local = new THREE.Vector3()
const up = new THREE.Vector3(0,1,0)

/** Capsules checked nearest first. Generous on purpose: the art has thick outlines. */
const limbs: readonly (readonly [a: number,b: number,radius: number])[] = [
  [joint.hips,joint.head,.25],[joint.armL,joint.foreL,.1],[joint.foreL,joint.handL,.09],[joint.armR,joint.foreR,.1],[joint.foreR,joint.handR,.09],
  [joint.thighL,joint.shinL,.12],[joint.shinL,joint.footL,.1],[joint.thighR,joint.shinR,.12],[joint.shinR,joint.footR,.1],
]
const headRadius = .25
const paperRadius = .2

export interface Aimed { distance: number; zone: Zone }

/** One enemy on screen. The rules own its state; this decides how that state looks. */
export class Banker {
  readonly enemy: Enemy
  readonly rig: Rig
  readonly thrown: PropName
  private readonly spot: Spot = {x:0,y:0,z:0,yaw:0}
  private readonly origin: Spot = {x:0,y:0,z:0,yaw:0}
  private readonly held: THREE.Mesh
  private readonly tome: THREE.Mesh
  private readonly binder?: THREE.Mesh
  private readonly phone?: THREE.Mesh
  private readonly ride?: Ride
  private readonly vehicle?: THREE.Object3D
  private readonly side: number
  private readonly idle: Partial<Pose>
  private readonly size: number
  private shown?: State
  private wasAt = new THREE.Vector3()
  private stride = 0
  private age = Math.random()*6
  private gloat = 0
  private guard = 1
  private ragdoll?: Ragdoll
  private readonly drift = new THREE.Vector3()

  constructor(enemy: Enemy,look: Look,thrown: PropName,right: number,ride?: Ride) {
    this.enemy = enemy
    this.thrown = thrown
    this.rig = new Rig(look)
    this.side = right<0 ? -1 : 1
    this.size = enemy.kind==='boss' ? 1.16 : enemy.kind==='md' ? 1.06 : enemy.kind==='vp' ? 1.02 : enemy.kind==='intern' ? .92 : 1
    this.rig.root.scale.setScalar(this.size)
    this.ride = enemy.stance==='ride' ? ride : undefined
    const {bones} = this.rig
    this.held = prop(enemy.kind==='intern' ? 'mug' : thrown)
    this.held.position.set(0,-.17,.05)
    this.held.scale.setScalar(1.15)
    bones[joint.handR].add(this.held)
    this.tome = prop('tome')
    this.tome.visible = false
    this.tome.position.set(0,.88,.1)
    bones[joint.chest].add(this.tome)
    if (enemy.guarding) {
      this.binder = prop('binder')
      bones[joint.chest].add(this.binder)
    }
    const onCall = enemy.kind!=='intern' && enemy.kind!=='vp' && enemy.serial%4===1
    if (onCall) {
      this.phone = prop('phone')
      this.phone.position.set(0,-.1,.02)
      this.phone.rotation.set(.2,0,0)
      bones[joint.handL].add(this.phone)
    }
    this.idle = enemy.kind==='intern' ? surrender : onCall ? calling : waiting[enemy.serial%waiting.length]
    if (this.ride) {
      this.vehicle = this.ride.mount()
      this.rig.root.add(this.vehicle)
    }
  }

  get root(): THREE.Group { return this.rig.root }
  get falling(): boolean { return this.ragdoll!==undefined }

  /** Places the banker for this frame, then moves the skeleton toward the pose for its state. */
  animate(dt: number,spot: Spot,origin: Spot,camera: THREE.Vector3): void {
    const {enemy,rig} = this
    this.age += dt
    rig.material.flash.value = Math.max(0,rig.material.flash.value-dt*7)
    if (this.ragdoll) {
      rig.root.position.addScaledVector(this.drift,dt)
      this.ragdoll.animate(dt)
      rig.material.dissolve.value = THREE.MathUtils.clamp((enemy.clock-dissolveFrom)/dissolveSeconds,0,1)
      return
    }
    Object.assign(this.spot,spot)
    Object.assign(this.origin,origin)
    this.gloat = Math.max(0,this.gloat-dt)
    this.travel(dt)
    this.act(dt)
    this.watch(camera)
    rig.animate(dt)
  }

  /** Position, facing and footwork. */
  private travel(dt: number): void {
    const {enemy,spot} = this
    const {root} = this.rig
    const {stance,state,clock} = enemy
    const arriving = state==='enter' && enemy.thrown===0 ? 1-ease(clock/enemy.enterSeconds) : 0
    const c = Math.cos(spot.yaw), s = Math.sin(spot.yaw)
    let x = spot.x, y = spot.y, z = spot.z, yaw = spot.yaw
    let sideways = 0, back = 0
    if (state==='dash') {
      const t = ease(clock/.85)
      x = THREE.MathUtils.lerp(this.origin.x,spot.x,t)
      y = THREE.MathUtils.lerp(this.origin.y,spot.y,t)
      z = THREE.MathUtils.lerp(this.origin.z,spot.z,t)
    } else if (stance==='left' || stance==='right') {
      // The wall is on the named side of the screen, so tucking in moves toward it.
      const tucked = state==='hide' ? ease(clock/.3) : state==='enter' ? 1-ease(clock/(enemy.enterSeconds*.8)) : state==='leave' ? ease(clock/.9)*1.6 : 0
      sideways = (stance==='left' ? -1 : 1)*sidestep*tucked
    } else if (stance==='open') {
      sideways = this.side*runUp*(arriving+(state==='leave' ? ease(clock/1.3) : 0))
      back = arriving*1.2
    } else if (stance==='ride') {
      const away = arriving+(state==='leave' ? ease(clock/1.3) : 0)
      back = rideUp*away
      sideways = this.side*1.6*away
    }
    x += c*sideways-s*back
    z += -s*sideways-c*back
    root.position.set(x,y,z)
    const vx = x-this.wasAt.x, vz = z-this.wasAt.z
    const moved = Math.hypot(vx,vz)
    this.wasAt.set(x,y,z)
    const running = !this.ride && dt>0 && moved>.004 && moved<.6 && (state==='enter' || state==='dash' || state==='leave' || state==='hide')
    if (running) yaw = Math.atan2(vx,vz)
    root.rotation.y = running ? turnToward(root.rotation.y,yaw,dt*14) : turnToward(root.rotation.y,yaw,dt*10)
    this.step(running ? moved/Math.max(dt,.001) : 0,moved)
  }

  private step(speed: number,moved: number): void {
    const {left,right} = this.rig
    if (this.ride) {
      const [x,y,z] = this.ride.feet
      left.x = x
      right.x = -x
      left.y = right.y = y
      left.z = right.z = z
      return
    }
    const amount = Math.min(1,speed/3)
    this.stride += moved*3.1
    const swing = .3*amount, lift = .2*amount
    const {kind} = this.enemy
    const width = kind==='boss' || kind==='md' ? .17 : .13
    left.x = width
    right.x = -width
    left.z = Math.sin(this.stride)*swing+(amount ? 0 : .06)
    right.z = -Math.sin(this.stride)*swing-(amount ? 0 : .07)
    left.y = Math.max(0,Math.cos(this.stride))*lift
    right.y = Math.max(0,-Math.cos(this.stride))*lift
    left.pitch = amount*Math.sin(this.stride)*-.5
    right.pitch = amount*Math.sin(this.stride)*.5
    if (!amount && this.enemy.state==='ready' && this.enemy.serial%3===0) left.pitch = -.22*Math.max(0,Math.sin(this.age*11))
  }

  private act(dt: number): void {
    const {enemy,rig} = this
    const {state} = enemy
    const changed = state!==this.shown
    this.shown = state
    const base = this.ride?.pose
    const guarding = enemy.guarding && state!=='aim' && state!=='throw'
    this.guard = THREE.MathUtils.damp(this.guard,guarding ? 1 : 0,14,dt)
    if (state==='aim') {
      rig.strike({...base,...(enemy.heavy ? heave : windUp)},130,.6)
      if (enemy.aim>.72) rig.goal.rightX += Math.sin(this.age*70)*.03
      rig.goal.chestPitch -= enemy.aim*.1
      rig.express('shout')
      if (changed) rig.jolt('hipY',-1.4)
    } else if (state==='throw') {
      rig.strike({...base,...(enemy.heavy ? slamDown : release)},720,.6)
      rig.express('angry')
    } else if (state==='stagger') {
      rig.strike({...base,...(enemy.kind==='boss' && enemy.clock>.25 ? roaring : reeling)},enemy.kind==='boss' ? 220 : 300,.45)
      rig.express(enemy.kind==='boss' && enemy.clock>.25 ? 'shout' : 'wince')
    } else if (state==='hide' || (state==='enter' && enemy.stance==='desk' && enemy.clock<.08)) {
      rig.strike(enemy.stance==='desk' ? {...ducking,hipY:ducking.hipY!-.12} : waiting[2],enemy.stance==='desk' ? 260 : 160,.8)
      if (changed && state==='enter') rig.settle()
    } else if (this.gloat>0) {
      rig.strike({...base,...gloating},200,.5)
      rig.express('smug')
    } else {
      rig.strike({...base,...(guarding ? shielding : this.idle)},enemy.stance==='desk' && state==='enter' ? 210 : 120,.55)
      rig.express(enemy.kind==='intern' ? 'worried' : guarding ? 'smug' : state==='enter' ? 'focus' : 'angry')
    }
    rig.goal.chestPitch += Math.sin(this.age*2.3)*.018
    rig.goal.hipY += Math.sin(this.age*2.3)*.006
    if (this.ride) rig.goal.hipY += this.ride.hip
    if (state==='dash' || state==='leave' || (state==='enter' && enemy.stance==='open')) this.pump()
    this.tome.visible = enemy.heavy && state==='aim'
    // Anything in hand would poke out through the side of a desk while ducking.
    this.held.visible = !this.tome.visible && state!=='throw' && state!=='hide' && !guarding
    this.carry()
  }

  /** Arms while running. */
  private pump(): void {
    const {goal} = this.rig
    const swing = Math.sin(this.stride)
    goal.rightX = -.3
    goal.leftX = .3
    goal.rightY = goal.leftY = -.2
    goal.rightZ = .12+swing*.3
    goal.leftZ = .12-swing*.3
    goal.rightGrip = goal.leftGrip = 1
    goal.chestPitch = .3
    goal.hipY = -.05+Math.abs(swing)*.05
  }

  private carry(): void {
    if (!this.binder) return
    if (!this.enemy.guarding && this.guard<.02) {
      this.binder.visible = false
      return
    }
    const g = this.guard
    this.binder.position.set(THREE.MathUtils.lerp(.44,0,g),THREE.MathUtils.lerp(.02,.2,g),THREE.MathUtils.lerp(.2,.43,g))
    this.binder.rotation.set(0,THREE.MathUtils.lerp(1.1,0,g),THREE.MathUtils.lerp(.4,.06,g))
  }

  private watch(camera: THREE.Vector3): void {
    const {root,goal} = this.rig
    local.copy(camera).sub(root.position)
    const yaw = Math.atan2(local.x,local.z)-root.rotation.y
    goal.headYaw += THREE.MathUtils.clamp(Math.atan2(Math.sin(yaw),Math.cos(yaw)),-1.2,1.2)
    goal.headPitch += THREE.MathUtils.clamp(Math.atan2(1.7*this.size-local.y,Math.hypot(local.x,local.z)),-.4,.4)
  }

  boast(): void { this.gloat = .9 }

  flinch(zone: Zone,push: number): void {
    const {rig} = this
    rig.material.flash.value = 1
    rig.jolt('chestPitch',zone==='body' ? -7 : -4)
    rig.jolt('headPitch',zone==='head' ? -16 : -5)
    rig.jolt('chestYaw',push*8)
    rig.jolt('headYaw',push*7)
    rig.jolt('hipZ',-1.6)
    if (zone==='paper') rig.jolt('rightY',9)
  }

  /** Hands the body over to physics. `away` is the shot's direction in world space. */
  fall(zone: Zone,document: number,away: THREE.Vector3,floor: number,carried: THREE.Vector3): void {
    const {rig} = this
    const {root} = rig
    rig.express('out')
    rig.material.flash.value = 1
    this.held.visible = this.tome.visible = false
    if (this.binder) this.binder.visible = false
    this.drift.copy(carried)
    root.scale.setScalar(this.size)
    this.ragdoll = new Ragdoll(rig,floor)
    const force = document===2 ? 1.45 : 1
    from.copy(away).setY(0).normalize().multiplyScalar(4.6*force)
    from.y = (zone==='head' ? 4 : 3.3)*force
    from.applyAxisAngle(up,-root.rotation.y)
    this.ragdoll.push(from,zone==='head' ? 1 : zone==='paper' ? .75 : .6,(this.enemy.serial%2 ? 1 : -1)*(zone==='paper' ? 7 : 2.4)*force)
  }

  /** World position of the item about to be thrown. */
  hand(into: THREE.Vector3): THREE.Vector3 {
    return (this.enemy.heavy ? this.tome : this.held).getWorldPosition(into)
  }

  /** Just above the hair, where labels attach. */
  top(into: THREE.Vector3): THREE.Vector3 {
    return into.set(0,.52,0).applyMatrix4(this.rig.bones[joint.head].matrixWorld)
  }

  chest(into: THREE.Vector3): THREE.Vector3 {
    return into.set(0,.24,.1).applyMatrix4(this.rig.bones[joint.chest].matrixWorld)
  }

  aimed(ray: THREE.Ray,slack: number): Aimed | undefined {
    const {enemy,rig} = this
    if (!enemy.exposed || this.ragdoll) return undefined
    let best: Aimed | undefined
    headAt.set(0,.2,.01).applyMatrix4(rig.bones[joint.head].matrixWorld)
    const reach = slack*ray.origin.distanceTo(headAt)
    if (enemy.state==='aim') {
      this.hand(from)
      best = closer(best,ray,from,from,(enemy.heavy ? .42 : paperRadius)*this.size+reach,'paper')
    }
    best = closer(best,ray,headAt,headAt,headRadius*this.size+reach,'head')
    if (best) return best
    for (const [a,b,radius] of limbs) {
      from.setFromMatrixPosition(rig.bones[a].matrixWorld)
      to.setFromMatrixPosition(rig.bones[b].matrixWorld)
      best = closer(best,ray,from,to,radius*this.size+reach,'body')
    }
    return best
  }

  dispose(): void {
    this.rig.dispose()
  }
}

function closer(best: Aimed | undefined,ray: THREE.Ray,a: THREE.Vector3,b: THREE.Vector3,radius: number,zone: Zone): Aimed | undefined {
  if (ray.distanceSqToSegment(a,b,onRay,nearest)>radius*radius) return best
  const distance = onRay.distanceTo(ray.origin)-radius
  return best && best.distance<=distance ? best : {distance,zone}
}

function ease(t: number): number {
  const x = Math.min(1,Math.max(0,t))
  return x*x*(3-2*x)
}

function turnToward(now: number,goal: number,amount: number): number {
  const gap = Math.atan2(Math.sin(goal-now),Math.cos(goal-now))
  return now+gap*Math.min(1,amount)
}

