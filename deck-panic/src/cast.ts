import * as THREE from 'three'
import { staff } from './bankers'
import { headTexture, jacketTexture } from './figures'
import { Furniture } from './office'
import type { Beat } from './route'
import type { Target } from './shift'
import { snowHeight } from './alps'
import { liftTop, liftHeight } from './closing'

const ink = 0x121631
const brass = 0xffc444
const steel = 0x8499c3
const paper = 0xfffcf2
const still = matchMedia('(prefers-reduced-motion: reduce)')
const top = new THREE.Vector3()
const bottom = new THREE.Vector3()

function joint(parent: THREE.Group,x: number,y: number,z: number): THREE.Group {
  const group = new THREE.Group()
  group.position.set(x,y,z)
  parent.add(group)
  return group
}

function decal(parent: THREE.Group,map: THREE.Texture,width: number,height: number,z: number): void {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map,alphaTest:.45}))
  mesh.position.z = z
  parent.add(mesh)
}

function leg(parent: THREE.Group,side: number,color: number,id: Beat['id']): THREE.Group {
  const ski = id==='piste' || id==='lift'
  const hip = joint(parent,side*.17,.65,id==='lift' ? .55 : 0)
  hip.rotation.z = ski ? 0 : side*.16
  const parts = new Furniture()
  if (id==='lift') {
    parts.box(0,.08,-.27,.245,.24,.77,ink)
    parts.box(0,.1,-.27,.22,.23,.72,color)
  }
  parts.box(0,-.26,0,.245,.56,.27,ink)
  parts.box(0,-.25,.01,.21,.51,.28,color)
  parts.box(0,-.57,.05,.27,.14,.42,ink)
  parts.box(0,-.55,.13,.23,.06,.28,ski ? 0xff4536 : 0x465175)
  if (ski) {
    parts.box(0,-.45,0,.28,.15,.29,0xf7383c)
    parts.box(0,-.45,.16,.22,.04,.035,paper)
    parts.box(0,-.65,.12,.19,.055,1.85,ink)
    parts.box(0,-.62,.12,.18,.035,1.84,brass)
    parts.box(0,-.56,1,.18,.14,.1,brass)
    parts.box(0,-.55,1.05,.17,.09,.035,0xff533b)
  }
  parts.finish(hip)
  return hip
}

function sleeve(parent: THREE.Group,side: number,face: number,driving: boolean): THREE.Group {
  const c = staff[face] ?? staff[0]
  const suit = new THREE.Color(c.suit).getHex()
  const skin = new THREE.Color(c.skin).getHex()
  const shoulder = joint(parent,side*.34,.18,0)
  const arm = new Furniture()
  arm.box(side*.05,-.14,0,.24,.4,.28,ink)
  arm.box(side*.05,-.14,.01,.2,.36,.29,suit)
  arm.box(side*.09,-.22,.17,.24,.23,.38,ink)
  arm.box(side*.09,-.22,.17,.25,.19,.34,suit)
  arm.box(side*.09,-.19,.34,.24,.18,.08,paper)
  arm.box(side*.09,-.16,.44,.23,.22,.18,ink)
  arm.box(side*.09,-.16,.45,.2,.19,.19,skin)
  arm.box(side*.015,-.11,.52,.1,.11,.09,skin)
  if (!driving && side===-1) {
    const sheet = joint(shoulder,-.14,.07,.46)
    sheet.rotation.z = .18
    const chart = new Furniture()
    chart.box(0,0,0,.39,.48,.04,ink)
    chart.box(0,0,.02,.35,.44,.02,paper)
    chart.box(0,.15,.035,.27,.035,.01,0x334e96)
    for (let i=0;i<3;i++) chart.box((i-1)*.09,-.07+i*.035,.035,.055,.09+i*.07,.01,i===2 ? 0xf14360 : 0x149688)
    chart.finish(sheet)
  } else if (!driving && face===3) {
    arm.box(.09,.01,.42,.2,.36,.07,ink)
    arm.box(.09,.1,.46,.14,.11,.02,steel)
  }
  arm.finish(shoulder)
  return shoulder
}

function transport(root: THREE.Group,id: Beat['id']): void {
  const frame = new Furniture()
  if (id==='lift' || id==='elevator') {
    const chair = id==='lift'
    frame.box(0,chair ? .64 : -.06,0,1.52,.13,.92,ink)
    frame.box(0,chair ? .71 : .01,0,1.48,.04,.91,brass)
    frame.box(0,.9,.46,1.52,.09,.1,steel)
    frame.box(0,2.3,0,1.52,.09,.09,ink)
    if (chair) frame.box(0,2.77,0,.08,.94,.08,steel)
    for (const side of [-1,1]) {
      frame.box(side*.72,chair ? 1.45 : 1.15,0,.08,chair ? 1.7 : 2.3,.08,ink)
      frame.box(side*.72,.9,.22,.08,.1,.5,steel)
      if (!chair) frame.box(side*.72,12.3,0,.035,20,.035,steel)
    }
  } else if (id==='chase' || id==='pursuit') {
    const cart = id==='chase'
    frame.box(0,.32,0,1.38,.21,1.65,ink)
    frame.box(0,.62,.52,1.33,.52,.58,cart ? brass : 0xfe3e47)
    frame.box(0,.48,.84,1.42,.12,.09,ink)
    frame.box(0,.65,.83,.5,.18,.05,ink)
    for (const side of [-1,1]) {
      frame.box(side*.46,.7,.82,.28,.13,.06,0xfff4b2)
      if (cart) {
        for (const z of [-.52,.52]) frame.box(side*.58,.19,z,.29,.38,.48,ink)
        frame.box(side*.65,1.54,.4,.06,1.44,.06,ink)
      } else {
        frame.box(side*.49,.08,.3,.21,.14,2,ink)
        frame.box(side*.49,.22,.69,.13,.3,.12,steel)
      }
    }
    if (cart) frame.box(0,2.28,0,1.56,.11,1.45,brass)
  } else return
  frame.finish(root)
}

// These are foot positions in the same coordinate system as the scenery. The
// camera can duck, recoil or change aspect without moving a stopped encounter.
function anchor(at: THREE.Vector3,id: Beat['id'],t: number,lane: number,rail: THREE.Vector3): void {
  switch (id) {
    case 'checkin': at.set(lane*1.52,0,-12.95-24*Math.round((-rail.z-7.36)/24)); break
    case 'walkway': at.set(lane*1.32,.06,rail.z-4.6); break
    case 'escalator': {
      const step = Math.round((3.9-rail.z)/.42)*.42
      at.set(lane*1.15,step*.2/.85+.05,-1-step)
      break
    }
    case 'chase': at.set(lane*1.42,0,rail.z-5.2); break
    case 'cabin': at.set(0,.34,-2.31); break
    case 'dining': at.set(lane*2.45,0,lane<0 ? -.17 : -1.58); break
    case 'courses': {
      const angle = Math.atan2(rail.x,rail.z+5)
      at.set(lane*1.58*Math.cos(angle)-1.34*Math.sin(angle),0,-5-lane*1.58*Math.sin(angle)-1.34*Math.cos(angle))
      break
    }
    case 'kitchen': at.set(lane*1.25,0,lane<0 ? -1.4 : -2.3); break
    case 'lift': {
      const depth = 4.7-rail.z
      at.set(lane*1.03,.46*depth+.46,-depth)
      break
    }
    case 'piste': {
      const depth = 5-rail.z
      at.set(rail.x+lane*1.37,snowHeight(id,depth),-depth)
      break
    }
    case 'pursuit': {
      const depth = rail.z-5
      at.set(lane*1.42,snowHeight(id,depth),depth)
      break
    }
    case 'elevator': at.set(lane*1.4,liftHeight(t),-4.7); break
    case 'penthouse': at.set(lane*1.7,liftTop+1,rail.z-4.9); break
    case 'helipad': at.set(lane*2.3,liftTop+44.05,4.4); break
  }
}

export class Banker {
  readonly root = new THREE.Group()
  private body = joint(this.root,0,0,0)
  private chest = joint(this.body,0,.95,0)
  private head = joint(this.chest,0,.71,0)
  private arms: THREE.Group[] = []
  private legs: THREE.Group[] = []
  private materials: THREE.MeshBasicMaterial[] = []
  private running: boolean
  private driving: boolean
  private start = new THREE.Vector3()
  private scale = 1
  private facing = 0
  private pitch = 0

  constructor(target: Target,beat: Beat,elapsed: number,camera: THREE.Camera) {
    const {face,slot,revision} = target
    const {id} = beat
    const lane = revision ? 0 : slot-1
    anchor(this.start,id,elapsed,lane,camera.position)
    this.root.userData.target = target
    if (id!=='lift' && id!=='elevator') this.facing = Math.atan2(camera.position.x-this.start.x,camera.position.z-this.start.z)
    if (id==='piste' || id==='pursuit') {
      const depth = Math.abs(this.start.z)
      const grade = snowHeight(id,depth+.5)-snowHeight(id,depth-.5)
      this.pitch = Math.atan(id==='piste' ? grade : -grade)
      this.start.y += .03
    }
    this.running = id==='walkway' || id==='kitchen'
    this.driving = id==='chase' || id==='pursuit'
    const ski = id==='lift' || id==='piste'
    this.scale = id==='helipad' ? (revision ? 1.52 : 1.28) : id==='cabin' ? .94 : 1
    const c = staff[face] ?? staff[0]
    const suit = new THREE.Color(c.suit).getHex()
    const torso = new Furniture()
    torso.box(0,0,0,.65,.65,.38,ink)
    torso.box(0,0,.01,.66,.6,.38,suit)
    torso.box(0,.36,0,.26,.21,.23,new THREE.Color(c.shade).getHex())
    torso.finish(this.chest)
    decal(this.chest,jacketTexture(face),.79,.74,.21)
    const skull = new Furniture()
    skull.box(0,.03,0,.55,.52,.42,ink)
    skull.box(0,.15,0,.61,.32,.45,face===3 ? 0x9ba4c4 : 0x301b3b)
    skull.finish(this.head)
    decal(this.head,headTexture(face),1.09,1.09,.235)
    for (const side of [-1,1]) {
      this.arms.push(sleeve(this.chest,side,face,this.driving || ski))
      this.legs.push(leg(this.body,side,suit,id))
    }
    this.body.traverse(mesh=>{ if (mesh instanceof THREE.Mesh) this.materials.push(mesh.material) })
    if (this.driving) this.legs.forEach(hip=>{ hip.rotation.x = -.85 })
    transport(this.root,id)
    if (id!=='lift' && id!=='elevator') {
      const shadow = new THREE.Mesh(new THREE.CircleGeometry(.58,20),new THREE.MeshBasicMaterial({color:ink,transparent:true,opacity:.33,depthWrite:false}))
      shadow.rotation.x = -Math.PI/2
      shadow.scale.y = .52
      shadow.position.y = .018
      this.root.add(shadow)
    }
  }

  pose(target: Target,camera: THREE.PerspectiveCamera): void {
    const {age,aim,flash,rise} = target
    const time = still.matches ? 0 : age
    const run = this.running ? Math.max(0,1-time/1.35) : 0
    const step = Math.sin(time*14)*run
    this.root.position.copy(this.start)
    this.root.rotation.set(this.pitch,this.facing,0)
    this.root.translateZ(-run*2)
    this.root.scale.setScalar(this.scale)
    this.body.scale.y = THREE.MathUtils.smoothstep(rise,0,1)
    this.body.position.y = Math.abs(step)*.08
    this.chest.rotation.x = -flash*.32+run*.2-this.pitch*1.5
    this.chest.rotation.z = Math.sin(time*4)*.04
    this.head.rotation.y = Math.sin(time*3)*.105
    this.head.rotation.z = flash*.24+Math.sin(time*5)*.04
    this.arms[0].rotation.x = this.driving ? 0 : -.37+step*.4+.18*Math.sin(time*5)
    this.arms[1].rotation.x = this.driving ? 0 : -.72-step*.4+.25*Math.cos(time*5)
    if (this.running) {
      this.legs[0].rotation.x = step*.88
      this.legs[1].rotation.x = -step*.88
    }
    for (const material of this.materials) material.color.setRGB(1+flash*3,1+flash,1+flash)
    this.root.updateMatrixWorld()
    top.set(0,.48,.23).applyMatrix4(this.head.matrixWorld).project(camera)
    bottom.set(0,.18,0).applyMatrix4(this.body.matrixWorld).project(camera)
    aim.height = (top.y-bottom.y)*innerHeight/2
    aim.width = aim.height*.64
    aim.x = (1+top.x)*innerWidth/2
    aim.y = (1-top.y)*innerHeight/2+aim.height*.42
  }
}
