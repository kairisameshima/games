import * as THREE from 'three'
import { Builder } from './render/builder'
import { actorGroup, InkMaterial, skyGroup } from './render/ink'

const sheetTints = [0xffffff,0xfffbe8,0xe6f1ff,0xffffff,0xfff0b8].map(tint=>new THREE.Color(tint))
const turn = new THREE.Euler()
const attitude = new THREE.Quaternion()
const place = new THREE.Vector3()
const size = new THREE.Vector3()
const matrix = new THREE.Matrix4()
const tint = new THREE.Color()

interface Nature { gravity: number; drag: number; flutter: number; bounce: number; life: number; glow: number }

/** A fixed pool of small loose objects, drawn in one call and recycled oldest first. */
class Swarm {
  readonly mesh: THREE.InstancedMesh
  private readonly nature: Nature
  private readonly at: Float32Array
  private readonly speed: Float32Array
  private readonly angle: Float32Array
  private readonly spin: Float32Array
  private readonly left: Float32Array
  private readonly scale: Float32Array
  private next = 0

  constructor(geometry: THREE.BufferGeometry,capacity: number,nature: Nature) {
    this.nature = nature
    this.mesh = new THREE.InstancedMesh(geometry,new InkMaterial({group:actorGroup+.04,glow:nature.glow}),capacity)
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.mesh.frustumCulled = false
    this.at = new Float32Array(capacity*3)
    this.speed = new Float32Array(capacity*3)
    this.angle = new Float32Array(capacity*3)
    this.spin = new Float32Array(capacity*3)
    this.left = new Float32Array(capacity)
    this.scale = new Float32Array(capacity)
    matrix.makeScale(0,0,0)
    for (let i=0;i<capacity;i++) {
      this.mesh.setMatrixAt(i,matrix)
      this.mesh.setColorAt(i,sheetTints[i%sheetTints.length])
    }
  }

  throw(from: THREE.Vector3,velocity: THREE.Vector3,spread: number,scale: number,color?: THREE.ColorRepresentation): void {
    const i = this.next
    this.next = (i+1)%this.left.length
    const o = i*3
    from.toArray(this.at,o)
    this.speed[o] = velocity.x+(Math.random()-.5)*spread
    this.speed[o+1] = velocity.y+(Math.random()-.35)*spread
    this.speed[o+2] = velocity.z+(Math.random()-.5)*spread
    for (let k=0;k<3;k++) {
      this.angle[o+k] = Math.random()*6.28
      this.spin[o+k] = (Math.random()-.5)*16
    }
    this.left[i] = this.nature.life*(.75+Math.random()*.5)
    this.scale[i] = scale*(.8+Math.random()*.4)
    this.mesh.setColorAt(i,color===undefined ? sheetTints[i%sheetTints.length] : tint.set(color))
    this.mesh.instanceColor!.needsUpdate = true
  }

  animate(dt: number,floor: (x: number,z: number) => number,wind?: THREE.Vector3): void {
    const {at,speed,angle,spin,left,scale,nature} = this
    const slow = Math.exp(-nature.drag*dt)
    for (let i=0;i<left.length;i++) {
      if (left[i]<=0) continue
      left[i] -= dt
      const o = i*3
      const ground = floor(at[o],at[o+2])+.012
      if (at[o+1]>ground+.001 || speed[o+1]>0) {
        speed[o] = speed[o]*slow+(wind ? wind.x*dt : 0)
        speed[o+1] = speed[o+1]*slow-nature.gravity*dt
        speed[o+2] = speed[o+2]*slow+(wind ? wind.z*dt : 0)
        const sway = Math.sin(left[i]*5+i)*nature.flutter
        at[o] += (speed[o]+sway)*dt
        at[o+1] += speed[o+1]*dt
        at[o+2] += (speed[o+2]+sway*.6)*dt
        for (let k=0;k<3;k++) angle[o+k] += spin[o+k]*dt
        if (at[o+1]<=ground) {
          at[o+1] = ground
          speed[o+1] = speed[o+1]<-1.2 ? -speed[o+1]*nature.bounce : 0
          speed[o] *= .4
          speed[o+2] *= .4
          // Paper lies flat once it lands.
          angle[o] = Math.PI/2
          angle[o+1] = 0
          for (let k=0;k<3;k++) spin[o+k] = 0
        }
      }
      const shown = left[i]<=0 ? 0 : scale[i]*Math.min(1,left[i]*2.5)
      this.mesh.setMatrixAt(i,matrix.compose(place.fromArray(at,o),attitude.setFromEuler(turn.set(angle[o],angle[o+1],angle[o+2],'YXZ')),size.setScalar(shown)))
    }
    this.mesh.instanceMatrix.needsUpdate = true
  }

  clear(): void {
    this.left.fill(0)
    matrix.makeScale(0,0,0)
    for (let i=0;i<this.left.length;i++) this.mesh.setMatrixAt(i,matrix)
    this.mesh.instanceMatrix.needsUpdate = true
  }
}

function sheetShape(): THREE.BufferGeometry {
  const b = new Builder()
  b.box(0,0,0,.17,.23,.004,0xffffff)
  for (let i=0;i<4;i++) for (const side of [1,-1]) b.box(i%2 ? -.014 : 0,.07-i*.045,side*.003,i%2 ? .1 : .13,.014,.002,0x8fa0c6)
  return b.geometry()
}

function chipShape(): THREE.BufferGeometry {
  const b = new Builder()
  b.prism([[-.04,-.03],[.045,-.02],[.02,.045]],-.012,.024,0xffffff)
  return b.geometry()
}

interface Pop { mesh: THREE.Mesh<THREE.BufferGeometry,InkMaterial>; age: number; size: number; roll: number }

const popSeconds = .2

/** Two nested stars, the way a comic prints an impact. */
function starShape(points: number): THREE.BufferGeometry {
  const b = new Builder()
  for (const [scale,z,color] of [[1,0,0xffc52e],[.62,.02,0xfffbe6]] as const) {
    const outline = Array.from({length:points*2},(_,i): [number,number]=>{
      const angle = i/(points*2)*Math.PI*2
      const radius = scale*(i%2 ? .5+.08*Math.sin(i*5) : .86+.16*Math.sin(i*3.7))
      return [Math.cos(angle)*radius,Math.sin(angle)*radius]
    })
    b.prism(outline,z,.01,color,1)
  }
  return b.geometry()
}

/** Loose sheets, broken bits and impact stars. */
export class Debris {
  readonly root = new THREE.Group()
  private readonly sheets = new Swarm(sheetShape(),260,{gravity:3.6,drag:1.9,flutter:.55,bounce:0,life:7,glow:.45})
  private readonly chips = new Swarm(chipShape(),200,{gravity:11,drag:.4,flutter:0,bounce:.32,life:2.2,glow:.25})
  private readonly pops: Pop[]
  private nextPop = 0

  constructor() {
    const shapes = [starShape(9),starShape(12)]
    this.pops = Array.from({length:10},(_,i)=>{
      const mesh = new THREE.Mesh(shapes[i%2],new InkMaterial({group:skyGroup,glow:1}))
      mesh.visible = false
      mesh.frustumCulled = false
      return {mesh,age:1,size:1,roll:0}
    })
    this.root.add(this.sheets.mesh,this.chips.mesh,...this.pops.map(pop=>pop.mesh))
  }

  paper(at: THREE.Vector3,velocity: THREE.Vector3,count: number,spread: number,scale = 1): void {
    for (let i=0;i<count;i++) this.sheets.throw(at,velocity,spread,scale)
  }

  shatter(at: THREE.Vector3,velocity: THREE.Vector3,count: number,spread: number,colors: readonly number[],scale = 1): void {
    for (let i=0;i<count;i++) this.chips.throw(at,velocity,spread,scale,colors[i%colors.length])
  }

  pop(at: THREE.Vector3,size: number): void {
    const pop = this.pops[this.nextPop]
    this.nextPop = (this.nextPop+1)%this.pops.length
    pop.age = 0
    pop.size = size
    pop.mesh.position.copy(at)
    pop.roll = Math.random()*6.28
    pop.mesh.visible = true
  }

  animate(dt: number,camera: THREE.Camera,floor: (x: number,z: number) => number,wind?: THREE.Vector3): void {
    this.sheets.animate(dt,floor,wind)
    this.chips.animate(dt,floor)
    for (const pop of this.pops) {
      if (!pop.mesh.visible) continue
      pop.age += dt
      const t = pop.age/popSeconds
      if (t>=1) {
        pop.mesh.visible = false
        continue
      }
      pop.mesh.quaternion.copy(camera.quaternion)
      pop.mesh.rotateZ(pop.roll+t*.3)
      pop.mesh.scale.setScalar(pop.size*(t<.3 ? .35+t/.3*.8 : 1.15-(t-.3)*.9))
    }
  }

  clear(): void {
    this.sheets.clear()
    this.chips.clear()
    for (const pop of this.pops) pop.mesh.visible = false
  }
}
