import * as T from 'three'
import { createIsland } from './islands.ts'
import { createShip, createManta } from './fleet.ts'
import { course, ringRadius, type Obstacle } from './flight.ts'
import { glowTexture, paintSky, randomStream } from './sky.ts'

const V=T.Vector3
const random=randomStream(947)

function cloudMap(): T.CanvasTexture {
  const canvas=document.createElement('canvas')
  canvas.width=768; canvas.height=384
  const c=canvas.getContext('2d')!
  // Render a whole cloud bank into one translucent billboard.
  for(let i=0;i<190;i++) {
    const x=85+random()*598, slope=Math.sin(Math.PI*(x-85)/598)
    const y=194+(random()-.5)*slope*165+i*.26
    const radius=(24+random()*62)*(.61+.39*slope)
    const glow=c.createRadialGradient(x,y+radius*.36,0,x,y+radius*.23,radius)
    glow.addColorStop(0,'#443265e0'); glow.addColorStop(.62,'#815282ea')
    glow.addColorStop(.89,'#d37e92d8'); glow.addColorStop(.97,'#ffc49588'); glow.addColorStop(1,'#ffecb300')
    c.fillStyle=glow; c.fillRect(x-radius,y-radius,2*radius,2.4*radius)
  }
  c.globalCompositeOperation='source-atop'
  const haze=c.createLinearGradient(0,0,0,384)
  haze.addColorStop(0,'#ffde8cf0'); haze.addColorStop(.4,'#ee92a452'); haze.addColorStop(1,'#251d58ff')
  c.fillStyle=haze; c.fillRect(0,0,768,384)
  c.globalCompositeOperation='destination-in'
  const fade=c.createRadialGradient(384,192,0,384,192,190)
  fade.addColorStop(.25,'white'); fade.addColorStop(1,'#ffffff00')
  c.translate(384,192); c.scale(2,1); c.translate(-384,-192)
  c.fillStyle=fade; c.fillRect(0,0,768,384)
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  return texture
}

function makeGates(scene: T.Scene, glow: T.Texture): T.Group[] {
  const hoop = new T.Group()
  const metal = new T.MeshPhongMaterial({color:0xec8922})
  const light = new T.MeshBasicMaterial({color:0xffef82})
  hoop.add(new T.Mesh(new T.TorusGeometry(ringRadius+.31,.39,8,80),metal))
  hoop.add(new T.Mesh(new T.TorusGeometry(ringRadius,.28,8,80),light))
  const orb = new T.Mesh(new T.OctahedronGeometry(1.2),light)
  const haze = new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffb01f,blending:T.AdditiveBlending,depthWrite:false}))
  haze.scale.setScalar(11)
  for(let i=0;i<12;i++) {
    const angle=i*Math.PI/6
    const gem=orb.clone()
    gem.position.set(Math.cos(angle),Math.sin(angle),0).multiplyScalar(ringRadius+.45)
    gem.rotation.z=angle
    gem.scale.set(i%3===0?1.74:.78,.69,.69)
    const halo=haze.clone()
    halo.position.copy(gem.position)
    hoop.add(gem,halo)
  }
  return course.map(({center,normal})=>{
    const gate=hoop.clone()
    gate.position.copy(center)
    gate.lookAt(center.clone().add(normal))
    scene.add(gate)
    return gate
  })
}

export function createWorld(scene: T.Scene, renderer: T.WebGLRenderer) {
  const stars=paintSky(scene,renderer)
  scene.fog=new T.FogExp2(0xaf7799,.00315)
  scene.add(new T.HemisphereLight(0xffebe1,0xb993ed,1.75))
  const sun=new T.DirectionalLight(0xffd59d,2.1)
  sun.position.set(7,9,-5)
  const fill=new T.DirectionalLight(0xcde9ff,1.04)
  fill.position.set(-4,3,5)
  scene.add(sun,fill)
  const glow=glowTexture(), gates=makeGates(scene,glow)
  const obstacles:Obstacle[]=[]
  const islands: [Parameters<typeof createIsland>[0],number,number,number,number,number][]=[
    ['port',58,-7,-111,.98,-.5],['wild',-62,-17,-69,.72,.34],['wild',-82,5,-184,1.28,.3],
    ['mill',139,2,-208,1.1,-.9],['wild',66,-16,-390,1.23,1.2],['port',287,-21,-390,1.5,.6],
    ['arch',322,-5,-189,1,0],['wild',198,20,-94,.84,0],['mill',372,-16,55,1.2,1.6],
    ['port',123,-4,32,1.23,2.4],['wild',209,5,193,1,0],['wild',29,-27,89,.58,0],
    ['mill',-62,1,266,1.4,2.5],['wild',-140,13,18,.88,0],['wild',-230,-20,179,1.2,0],
    ['port',-338,-13,-81,1.35,1.8],['arch',-213,41,-156,.92,-.34],['mill',-81,25,-312,.84,1.26],
  ]
  for(const [index,[kind,x,y,z,scale,yaw]] of islands.entries()) {
    const island=createIsland(kind,index*754+123)
    island.position.set(x,y,z); island.rotation.y=yaw; island.scale.setScalar(scale)
    island.updateMatrixWorld()
    scene.add(island)
    if(kind==='arch') {
      for(const side of [-1,1]) obstacles.push({center:island.localToWorld(new V(side*31,-4,0)),radii:new V(13,38,14).multiplyScalar(scale)})
      obstacles.push({center:island.localToWorld(new V(0,25,0)),radii:new V(35,8,13).multiplyScalar(scale)})
    } else {
      obstacles.push({center:new V(x,y-11*scale,z),radii:new V(32,21,32).multiplyScalar(scale)})
      obstacles.push({center:new V(x,y-23*scale,z),radii:new V(18,20,18).multiplyScalar(scale)})
    }
  }
  const cloud=new T.Sprite(new T.SpriteMaterial({map:cloudMap(),transparent:true,opacity:.86,depthWrite:false}))
  for(let i=0;i<118;i++) {
    const bank=cloud.clone()
    const width=130+random()*260
    bank.scale.set(width,width*(.31+random()*.16),1)
    bank.position.set(random()*1300-650,-94-random()*118,random()*1300-650)
    scene.add(bank)
  }
  const rockBase = new T.DodecahedronGeometry(1,0)
  const rocks = new T.InstancedMesh(rockBase,new T.MeshStandardMaterial({flatShading:true}),520)
  const transform=new T.Object3D()
  const lanes=course.map(({center},index)=>new T.Line3(course[index-1]?.center ?? new V(0,14,0),center))
  const nearest=new V()
  for(let i=0;i<rocks.count;i++) {
    const angle=random()*Math.PI*2, radius=95+random()*495, size=.35+random()**3*6
    transform.position.set(Math.cos(angle)*radius,(random()-.68)*125,Math.sin(angle)*radius)
    transform.scale.set(size,size*(.64+random()),size*.73)
    for(const lane of lanes) {
      lane.closestPointToPoint(transform.position,true,nearest)
      if(nearest.distanceToSquared(transform.position)<(size+ringRadius)**2) {
        transform.position.y-=55
        break
      }
    }
    if(size>1.8) obstacles.push({center:transform.position.clone(),radii:transform.scale.clone()})
    transform.rotation.set(random()*5,random()*5,random()*5)
    transform.updateMatrix()
    rocks.setMatrixAt(i,transform.matrix)
    rocks.setColorAt(i,new T.Color().setHSL(.69+random()*.11,.22,.18+random()*.17))
  }
  scene.add(rocks)
  const galleon=createShip()
  const ships=[[-6,27,-152,-.73,.78],[96,58,-444,2.22,1.28],[253,22,105,.61,1],[-293,57,45,-.71,1.08]].map(([x,y,z,yaw,scale])=>{
    const ship=galleon.clone()
    ship.scale.setScalar(scale); ship.position.set(x,y,z); ship.rotation.y=yaw
    scene.add(ship)
    for(const zOffset of [-14,-7,0,7,14]) {
      const center=ship.localToWorld(new V(0,0,zOffset))
      obstacles.push({center,radii:new V(5,6,5).multiplyScalar(scale)})
    }
    return {ship,y}
  })
  const ray=createManta()
  const pod=Array.from({length:9},(_,i)=>{
    const animal=ray.clone()
    animal.scale.setScalar(i%3===0?1:.61)
    scene.add(animal)
    return animal
  })
  return {obstacles, glow, animate(camera:T.Camera,time:number,next:number):void {
    stars.position.copy(camera.position)
    for(const [index,gate] of gates.entries()) {
      gate.visible=next>=0 && index>=next && index<=next+2
      if(!gate.visible) continue
      gate.rotation.z=time*.23
      for(const child of gate.children) child.visible=index===next || child===gate.children[0]
    }
    for(const {ship,y} of ships) {
      ship.position.y=y+1.1*Math.sin(time*.51+y)
      ship.rotation.z=.051*Math.sin(.67*time+y)
    }
    for(let i=0;i<pod.length;i++) {
      const animal=pod[i], trail=i%3, phase=time*.083+trail*.19+Math.floor(i/3)*2.1
      animal.position.set(130*Math.sin(phase)-35,34+trail*5+6*Math.sin(phase*4),-113*Math.cos(phase)-41)
      animal.rotation.set(.16*Math.cos(phase*4),-phase-Math.PI/2,.33*Math.sin(time*.63+i))
    }
  }}
}
