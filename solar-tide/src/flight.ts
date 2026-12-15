import { MathUtils, Vector3 } from 'three'

export const cruiseSpeed = 32
export const boostSpeed = 79
export const ringRadius = 13
const foldSeconds = .38
const boostCapacity = 3.6
const rechargeSeconds = 6
const maxPitch = 1.28
const turnRate = 1.74
const levelDamping = turnRate / maxPitch
const route = [
  [0,14,-100],[19,22,-201],[76,38,-292],[180,30,-326],
  [275,9,-284],[322,-5,-189],[314,0,-79],[263,24,22],
  [179,43,95],[74,51,159],[-38,36,176],[-141,15,143],
  [-215,5,64],[-234,13,-46],[-213,41,-156],[-153,62,-253],
].map(point => new Vector3(...point))

export const course = route.map((center, index) => {
  const previous = route[index-1] ?? new Vector3(0,14,0)
  const next = route[index+1] ?? center
  return {center, normal: next.clone().sub(previous).normalize()}
})
export interface Obstacle {center: Vector3; radii: Vector3}
export interface Controls { turn: number; climb: number; brake: boolean; boost: boolean }

const previous = new Vector3(), displacement = new Vector3(), offset = new Vector3()

export class Flight {
  position = new Vector3(0,14,0)
  yaw = 0
  pitch = 0
  turn = 0
  speed = cruiseSpeed
  charge = 1
  boosting = false
  exhausted = false
  fold = 0
  next = 0
  elapsed = 0
  impact = 0

  returnToCourse(): void {
    this.position.copy(course[this.next-1]?.center ?? new Vector3(0,14,0))
    offset.subVectors(course[this.next].center,this.position)
    this.yaw = Math.atan2(offset.x,-offset.z)
    this.pitch = Math.asin(offset.y / offset.length())
    this.turn = this.fold = this.impact = 0
    this.speed = cruiseSpeed
    this.boosting = false
  }

  step(dt: number, controls: Controls, obstacles: Obstacle[]): 'ring' | 'finish' | 'return' | 'impact' | undefined {
    this.elapsed += dt
    this.impact = Math.max(0,this.impact-dt)
    if (!controls.boost && this.charge >= .15) this.exhausted = false
    this.boosting = controls.boost && !this.exhausted && !controls.brake
    this.charge = MathUtils.clamp(this.charge + dt * (this.boosting ? -1/boostCapacity : (1-this.fold)/rechargeSeconds),0,1)
    if (this.charge === 0) {
      this.exhausted = true
      this.boosting = false
    }
    this.fold = MathUtils.clamp(this.fold + dt*(this.boosting?1:-1)/foldSeconds,0,1)
    const targetSpeed = controls.brake ? 0 : MathUtils.lerp(cruiseSpeed,boostSpeed,this.fold)
    this.speed = MathUtils.damp(this.speed,targetSpeed,controls.brake?6:3.6,dt)
    this.turn = MathUtils.damp(this.turn,controls.turn,7,dt)
    this.yaw += this.turn*dt*(turnRate+.34*this.fold)
    this.pitch = MathUtils.damp(this.pitch,controls.climb*maxPitch,controls.climb?2.2:levelDamping,dt)
    previous.copy(this.position)
    const horizontal = Math.cos(this.pitch)
    displacement.set(Math.sin(this.yaw)*horizontal,Math.sin(this.pitch),-Math.cos(this.yaw)*horizontal)
    this.position.addScaledVector(displacement,dt*this.speed)
    if (Math.abs(this.position.y)>255 || Math.hypot(this.position.x,this.position.z)>780) {
      this.returnToCourse()
      return 'return'
    }
    for(const {center,radii} of obstacles) {
      offset.subVectors(this.position,center).divide(radii)
      const radius=offset.length()
      if(radius>=1) continue
      if (radius===0) offset.set(0,1,0)
      this.position.copy(offset.normalize().multiply(radii)).add(center)
      if (this.impact===0 && this.speed>5) {
        this.speed *= .3
        this.impact = .7
        return 'impact'
      }
    }
    const {center,normal}=course[this.next]
    const from=offset.subVectors(previous,center).dot(normal)
    const to=offset.subVectors(this.position,center).dot(normal)
    if (from*to<=0 && from!==to && previous.lerp(this.position,from/(from-to)).distanceToSquared(center)<ringRadius**2) {
      this.next++
      return this.next===course.length ? 'finish' : 'ring'
    }
  }
}
