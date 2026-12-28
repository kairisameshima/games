import * as THREE from 'three'
import { joint, type Figure } from './figure'

interface Mass { at: THREE.Vector3; was: THREE.Vector3; radius: number }

/** Bone each mass starts from, and its offset in that bone's frame. */
const anchors: readonly (readonly [bone: number,x: number,y: number,z: number,radius: number])[] = [
  [joint.hips,0,0,0,.15],[joint.head,0,0,0,.12],[joint.head,0,.4,0,.13],
  [joint.armL,0,0,0,.09],[joint.foreL,0,0,0,.06],[joint.handL,0,0,0,.06],
  [joint.armR,0,0,0,.09],[joint.foreR,0,0,0,.06],[joint.handR,0,0,0,.06],
  [joint.thighL,0,0,0,.09],[joint.shinL,0,0,0,.07],[joint.footL,0,0,0,.09],
  [joint.thighR,0,0,0,.09],[joint.shinR,0,0,0,.07],[joint.footR,0,0,0,.09],
]
const [hips,neck,crown,shoulderL,elbowL,wristL,shoulderR,elbowR,wristR,hipL,kneeL,ankleL,hipR,kneeR,ankleR] = anchors.keys()
const sticks: readonly (readonly [number,number])[] = [
  [hips,neck],[neck,crown],[shoulderL,shoulderR],[neck,shoulderL],[neck,shoulderR],[hips,shoulderL],[hips,shoulderR],[crown,shoulderL],[crown,shoulderR],
  [hipL,hipR],[hips,hipL],[hips,hipR],[neck,hipL],[neck,hipR],[shoulderL,hipL],[shoulderR,hipR],[shoulderL,hipR],[shoulderR,hipL],
  [shoulderL,elbowL],[elbowL,wristL],[shoulderR,elbowR],[elbowR,wristR],[hipL,kneeL],[kneeL,ankleL],[hipR,kneeR],[kneeR,ankleR],
]
const limbs: readonly (readonly [bone: number,from: number,middle: number,to: number])[] = [
  [joint.armL,shoulderL,elbowL,wristL],[joint.armR,shoulderR,elbowR,wristR],[joint.thighL,hipL,kneeL,ankleL],[joint.thighR,hipR,kneeR,ankleR],
]

const step = 1/90
const gravity = -13
const across = new THREE.Vector3()
const up = new THREE.Vector3()
const forward = new THREE.Vector3()
const direction = new THREE.Vector3()
const downward = new THREE.Vector3(0,-1,0)
const basis = new THREE.Matrix4()
const toRoot = new THREE.Matrix4()
const inverse = new THREE.Quaternion()
const hipsTurn = new THREE.Quaternion()
const chestTurn = new THREE.Quaternion()
const upperTurn = new THREE.Quaternion()

/** Verlet body used once a banker is out. Runs in the figure's own frame. */
export class Ragdoll {
  private readonly figure: Figure
  private readonly masses: Mass[]
  private readonly lengths: number[]
  private readonly floor: number
  private spare = 0

  constructor(figure: Figure,floor: number) {
    this.figure = figure
    this.floor = floor-figure.root.position.y
    figure.root.updateWorldMatrix(true,true)
    toRoot.copy(figure.root.matrixWorld).invert()
    this.masses = anchors.map(([bone,x,y,z,radius])=>{
      const at = new THREE.Vector3(x,y,z).applyMatrix4(figure.bones[bone].matrixWorld).applyMatrix4(toRoot)
      return {at,was:at.clone(),radius}
    })
    this.lengths = sticks.map(([a,b])=>this.masses[a].at.distanceTo(this.masses[b].at))
  }

  /** Adds velocity in the figure's frame; `focus` 0 is the feet, 1 the crown. */
  push(velocity: THREE.Vector3,focus: number,twist: number): void {
    const height = .2+focus*1.6
    for (const {at,was} of this.masses) {
      const share = .72+.75*Math.max(0,1-Math.abs(at.y-height))
      was.x -= (velocity.x*share+twist*at.z)*step
      was.y -= velocity.y*share*step
      was.z -= (velocity.z*share-twist*at.x)*step
    }
  }

  animate(dt: number): void {
    this.spare = Math.min(this.spare+dt,.1)
    while (this.spare>=step) {
      this.spare -= step
      this.advance()
    }
    this.write()
  }

  private advance(): void {
    for (const {at,was,radius} of this.masses) {
      const vx = (at.x-was.x)*.994, vy = (at.y-was.y)*.994, vz = (at.z-was.z)*.994
      was.copy(at)
      at.x += vx
      at.y += vy+gravity*step*step
      at.z += vz
      if (at.y<this.floor+radius) {
        at.y = this.floor+radius
        was.y = at.y+vy*.35
        was.x += (at.x-was.x)*.3
        was.z += (at.z-was.z)*.3
      }
    }
    for (let round=0;round<7;round++) {
      for (const [index,[a,b]] of sticks.entries()) {
        const from = this.masses[a].at, to = this.masses[b].at
        direction.subVectors(to,from)
        const length = direction.length() || 1e-4
        direction.multiplyScalar((length-this.lengths[index])/length*.5)
        from.add(direction)
        to.sub(direction)
      }
    }
  }

  private write(): void {
    const {bones} = this.figure
    bones[joint.hips].position.copy(this.at(hips))
    this.frame(this.at(hips),this.at(neck),this.at(hipR),this.at(hipL),hipsTurn)
    this.frame(this.at(hips),this.at(neck),this.at(shoulderR),this.at(shoulderL),chestTurn)
    bones[joint.hips].quaternion.copy(hipsTurn)
    bones[joint.chest].quaternion.copy(inverse.copy(hipsTurn).invert()).multiply(chestTurn)
    this.frame(this.at(neck),this.at(crown),this.at(shoulderR),this.at(shoulderL),upperTurn)
    bones[joint.head].quaternion.copy(inverse.copy(chestTurn).invert()).multiply(upperTurn)
    for (const [bone,from,middle,to] of limbs) {
      const parent = bone>=joint.thighL ? hipsTurn : chestTurn
      inverse.copy(parent).invert()
      bones[bone].quaternion.setFromUnitVectors(downward,direction.subVectors(this.at(middle),this.at(from)).normalize().applyQuaternion(inverse))
      upperTurn.copy(parent).multiply(bones[bone].quaternion)
      inverse.copy(upperTurn).invert()
      bones[bone+1].quaternion.setFromUnitVectors(downward,direction.subVectors(this.at(to),this.at(middle)).normalize().applyQuaternion(inverse))
    }
  }

  private at(index: number): THREE.Vector3 { return this.masses[index].at }

  private frame(low: THREE.Vector3,high: THREE.Vector3,right: THREE.Vector3,left: THREE.Vector3,into: THREE.Quaternion): void {
    up.subVectors(high,low).normalize()
    across.subVectors(left,right)
    across.addScaledVector(up,-across.dot(up)).normalize()
    forward.crossVectors(across,up)
    into.setFromRotationMatrix(basis.makeBasis(across,up,forward))
  }
}
