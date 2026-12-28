import * as THREE from 'three'
import { Figure, joint, reach } from './figure'
import type { Look } from './looks'

const channels = [
  'hipX','hipY','hipZ','hipPitch','hipYaw','hipRoll',
  'chestPitch','chestYaw','chestRoll','headPitch','headYaw','headRoll',
  'leftX','leftY','leftZ','rightX','rightY','rightZ',
  'leftWrist','rightWrist','leftTwist','rightTwist','leftGrip','rightGrip','leftPoint','rightPoint','leftElbow','rightElbow',
] as const
export type Channel = typeof channels[number]
/**
 * Hands are measured from the point between the shoulders, in the chest's frame.
 * A twist of 1 turns the palm from facing inward to facing down.
 */
export type Pose = Record<Channel,number>

export const standing: Pose = {
  hipX:0,hipY:0,hipZ:0,hipPitch:0,hipYaw:0,hipRoll:0,
  chestPitch:.02,chestYaw:0,chestRoll:0,headPitch:0,headYaw:0,headRoll:0,
  leftX:.32,leftY:-.48,leftZ:.08,rightX:-.32,rightY:-.48,rightZ:.08,
  leftWrist:0,rightWrist:0,leftTwist:0,rightTwist:0,leftGrip:.45,rightGrip:.45,leftPoint:0,rightPoint:0,leftElbow:0,rightElbow:0,
}

interface Foot { x: number; y: number; z: number; pitch: number }

const ankle = .09
/** Faces carry the timing cues, so they are drawn larger than life. */
const headScale = 1.16
const longestStep = 1/90
const x = new THREE.Vector3()
const y = new THREE.Vector3()
const z = new THREE.Vector3()
const toward = new THREE.Vector3()
const bend = new THREE.Vector3()
const origin = new THREE.Vector3()
const target = new THREE.Vector3()
const pole = new THREE.Vector3()
const basis = new THREE.Matrix4()
const angles = new THREE.Euler()
const inverse = new THREE.Quaternion()
const hipsTurn = new THREE.Quaternion()
const chestTurn = new THREE.Quaternion()
const upperTurn = new THREE.Quaternion()
const lowerTurn = new THREE.Quaternion()
const endTurn = new THREE.Quaternion()
const chestAt = new THREE.Vector3()
const hipsAt = new THREE.Vector3()

/** Spring-driven poses with two-bone limbs, so any change of pose overshoots and settles. */
export class Rig extends Figure {
  readonly goal: Pose = {...standing}
  readonly left: Foot = {x:.1,y:0,z:0,pitch:0}
  readonly right: Foot = {x:-.1,y:0,z:0,pitch:0}
  /** Higher values snap; lower values drift. */
  stiffness = 160
  damping = .62
  private readonly now: Pose = {...standing}
  private readonly speed: Pose

  constructor(look: Look) {
    super(look)
    this.bones[joint.head].scale.setScalar(headScale)
    this.speed = Object.fromEntries(channels.map(channel=>[channel,0])) as Pose
    this.solve()
  }

  /** Replaces the goal; anything not mentioned returns to the standing pose. */
  strike(pose: Partial<Pose>,stiffness = 160,damping = .62): void {
    Object.assign(this.goal,standing,pose)
    this.stiffness = stiffness
    this.damping = damping
  }

  jolt(channel: Channel,speed: number): void {
    this.speed[channel] += speed
  }

  /** Jumps to the goal without animating. */
  settle(): void {
    Object.assign(this.now,this.goal)
    for (const channel of channels) this.speed[channel] = 0
    this.solve()
  }

  animate(dt: number): void {
    const steps = Math.max(1,Math.ceil(dt/longestStep))
    const step = dt/steps
    const drag = 2*this.damping*Math.sqrt(this.stiffness)
    for (let i=0;i<steps;i++) {
      for (const channel of channels) {
        this.speed[channel] += (this.stiffness*(this.goal[channel]-this.now[channel])-drag*this.speed[channel])*step
        this.now[channel] += this.speed[channel]*step
      }
    }
    this.solve()
  }

  private solve(): void {
    const p = this.now
    const {bones} = this
    hipsAt.set(p.hipX,.95+p.hipY,p.hipZ)
    bones[joint.hips].position.copy(hipsAt)
    bones[joint.hips].quaternion.copy(hipsTurn.setFromEuler(angles.set(p.hipPitch,p.hipYaw,p.hipRoll,'YXZ')))
    bones[joint.chest].quaternion.setFromEuler(angles.set(p.chestPitch,p.chestYaw,p.chestRoll,'YXZ'))
    chestTurn.copy(hipsTurn).multiply(bones[joint.chest].quaternion)
    chestAt.copy(bones[joint.chest].position).applyQuaternion(hipsTurn).add(hipsAt)
    // The head holds its aim while the torso swings underneath it.
    bones[joint.head].quaternion.copy(inverse.copy(chestTurn).invert()).multiply(endTurn.setFromEuler(angles.set(p.headPitch,p.headYaw,p.headRoll,'YXZ')))
    this.arm(1,p.leftX,p.leftY,p.leftZ,p.leftElbow,p.leftWrist,p.leftTwist,p.leftGrip,p.leftPoint)
    this.arm(-1,p.rightX,p.rightY,p.rightZ,p.rightElbow,p.rightWrist,p.rightTwist,p.rightGrip,p.rightPoint)
    this.leg(1,this.left)
    this.leg(-1,this.right)
  }

  private arm(side: number,tx: number,ty: number,tz: number,elbow: number,wrist: number,twist: number,grip: number,point: number): void {
    const first = side>0 ? joint.armL : joint.armR
    const {bones} = this
    origin.copy(bones[first].position).applyQuaternion(chestTurn).add(chestAt)
    target.set(tx,ty+.34,tz).applyQuaternion(chestTurn).add(chestAt)
    pole.set(side*(.35+elbow*.9),-.7+elbow*.9,-.75).applyQuaternion(chestTurn)
    this.limb(first,chestTurn,reach.upper,reach.lower,1)
    const palm = first+2
    bones[palm].quaternion.setFromEuler(angles.set(wrist,-side*Math.PI/2*twist,0,'YXZ'))
    bones[palm+1].quaternion.setFromEuler(angles.set(0,0,-side*1.75*grip*(1-point),'YXZ'))
    bones[palm+2].quaternion.setFromEuler(angles.set(0,0,-side*1.8*grip,'YXZ'))
  }

  private leg(side: number,foot: Foot): void {
    const first = side>0 ? joint.thighL : joint.thighR
    const {bones} = this
    origin.copy(bones[first].position).applyQuaternion(hipsTurn).add(hipsAt)
    target.set(foot.x,foot.y+ankle,foot.z)
    pole.set(side*.18,0,1).applyQuaternion(hipsTurn)
    this.limb(first,hipsTurn,reach.thigh,reach.shin,-1)
    bones[first+2].quaternion.copy(inverse.copy(lowerTurn).invert()).multiply(endTurn.setFromEuler(angles.set(foot.pitch,0,0,'YXZ')))
  }

  /** Bends one limb from origin to target; hinge flips between elbows and knees. */
  private limb(first: number,parent: THREE.Quaternion,upper: number,lower: number,hinge: number): void {
    toward.copy(target).sub(origin)
    const distance = THREE.MathUtils.clamp(toward.length(),Math.abs(upper-lower)+.02,upper+lower-.002)
    toward.normalize()
    x.crossVectors(toward,pole).multiplyScalar(hinge)
    if (x.lengthSq()<1e-6) x.set(1,0,0)
    x.normalize()
    bend.crossVectors(x,toward).multiplyScalar(hinge)
    const cosine = THREE.MathUtils.clamp((upper*upper+distance*distance-lower*lower)/(2*upper*distance),-1,1)
    y.copy(toward).multiplyScalar(cosine).addScaledVector(bend,Math.sqrt(1-cosine*cosine))
    const elbowX = y.x*upper, elbowY = y.y*upper, elbowZ = y.z*upper
    y.negate()
    upperTurn.setFromRotationMatrix(basis.makeBasis(x,y,z.crossVectors(x,y)))
    y.set(elbowX,elbowY,elbowZ).addScaledVector(toward,-distance).normalize()
    lowerTurn.setFromRotationMatrix(basis.makeBasis(x,y,z.crossVectors(x,y)))
    this.bones[first].quaternion.copy(inverse.copy(parent).invert()).multiply(upperTurn)
    this.bones[first+1].quaternion.copy(inverse.copy(upperTurn).invert()).multiply(lowerTurn)
  }
}
