import * as THREE from 'three'
import { Builder } from './render/builder'
import { InkMaterial } from './render/ink'

// Every piece is drawn around its own origin on the floor and faces +Z.

const ink = 0x1c2144
const paper = 0xfffdf2
const steel = 0xb9c4da
const red = 0xf5384f
const gold = 0xffc338

export function desk(b: Builder,width: number,wood: number,front: number,height = .76,depth = .8): void {
  b.box(0,height,0,width,.055,depth,wood)
  b.box(0,height/2-.03,depth/2-.09,width-.1,height-.1,.04,front)
  for (const side of [-1,1]) b.box(side*(width/2-.05),height/2-.02,0,.05,height-.04,depth-.08,front)
}

/** Desk with a fabric screen tall enough to hide someone who ducks. */
export function cubicle(b: Builder,fabric: number,trim: number,variant: number): void {
  desk(b,1.9,0xe0b27a,fabric)
  b.box(0,.56,.44,2,1.12,.07,fabric)
  b.box(0,1.135,.44,2.04,.05,.1,trim)
  for (const side of [-1,1]) {
    b.box(side*1,.56,-.05,.06,1.12,1.05,fabric)
    b.box(side*1,1.135,-.05,.09,.05,1.08,trim)
  }
  const notes = [0xffe27a,0xff9db0,0x9fe7d8,0xffe27a,0xb8d4ff]
  for (let i=0;i<4+variant%3;i++) {
    const x = -.78+((i*37+variant*23)%100)/100*1.5, y = .42+((i*53+variant*17)%100)/100*.55
    b.at(x,y,.482,{roll:((i*7+variant)%5-2)*.07},()=>b.box(0,0,0,.11,.11,.008,notes[(i+variant)%notes.length]))
  }
  b.box(variant%2 ? .55 : -.55,.88,.482,.34,.1,.012,paper)
  b.box(variant%2 ? .55 : -.55,.88,.49,.22,.022,.006,ink)
  b.box(-.62,.83,.1,.3,.1,.22,paper)
  b.box(-.6,.9,.1,.28,.05,.2,0xe6f1ff)
}

export function officeChair(b: Builder,color: number): void {
  b.box(0,.48,0,.5,.09,.48,color)
  b.at(0,.86,-.25,{pitch:-.12},()=>b.box(0,0,0,.48,.62,.08,color))
  b.cylinder(0,.27,0,.03,.03,.34,ink,8)
  for (let i=0;i<5;i++) {
    const angle = i*1.2566
    b.at(Math.sin(angle)*.15,.09,Math.cos(angle)*.15,{yaw:angle},()=>b.box(0,0,0,.05,.05,.3,ink))
    b.cylinder(Math.sin(angle)*.29,.045,Math.cos(angle)*.29,.045,.045,.05,ink,8)
  }
}

export function column(b: Builder,width: number,depth: number,height: number,color: number,band: number): void {
  b.box(0,height/2,0,width,height,depth,color)
  b.box(0,.12,0,width+.06,.24,depth+.06,band)
  b.box(0,height-.08,0,width+.08,.16,depth+.08,band)
}

export function plantPot(b: Builder,leaf = 0x2f9c5c): void {
  b.cylinder(0,.2,0,.16,.22,.4,paper,10)
  b.cylinder(0,.39,0,.19,.19,.03,0x5b2d1e,10)
  for (let i=0;i<9;i++) {
    const angle = i*2.4, lean = .3+.55*((i*7)%9)/9
    b.at(Math.sin(angle)*.05,.4,Math.cos(angle)*.05,{yaw:angle,pitch:lean},()=>{
      b.prism([[-.015,0],[.015,0],[.09,.34],[0,.74],[-.09,.34]],-.008,.016,i%2 ? leaf : 0x57c07a)
    })
  }
}

export function shelves(b: Builder,width: number,height: number,wood: number,seed: number): void {
  b.box(0,height/2,-.16,width,height,.04,wood)
  for (const side of [-1,1]) b.box(side*width/2,height/2,0,.06,height,.36,wood)
  const rows = Math.round(height/.42)
  const colors = [red,0x3d72d8,0x2fc9b2,gold,0x6b4b78,paper,0x1d3a86]
  for (let row=0;row<=rows;row++) {
    const y = row*height/rows
    b.box(0,Math.min(height-.02,Math.max(.03,y)),0,width,.045,.36,wood)
    if (row===rows) continue
    let x = -width/2+.1
    for (let i=0;x<width/2-.12;i++) {
      const pick = (i*31+row*17+seed*13)%100
      if (pick<14) {
        x += .16
        continue
      }
      const thick = .045+(pick%4)*.012, tall = .24+(pick%5)*.022
      b.box(x+thick/2,y+.03+tall/2,.01,thick,tall,.22,colors[pick%colors.length])
      x += thick+.006
    }
  }
}

export function door(b: Builder,width: number,height: number,color: number,trim: number): void {
  b.box(0,height/2,0,width,height,.07,color)
  for (const side of [-1,1]) b.box(side*(width/2+.06),height/2,.02,.12,height+.1,.14,trim)
  b.box(0,height+.08,.02,width+.3,.16,.14,trim)
  for (const y of [height*.28,height*.7]) b.box(0,y,.04,width*.66,height*.3,.02,trim)
  b.cylinder(width*.38,height*.46,.08,.035,.035,.08,gold,8)
}

export function copier(b: Builder): void {
  b.box(0,.5,0,1.15,1,.72,0xe9edf6)
  b.box(0,1.04,0,1.2,.1,.76,0xb9c4da)
  b.box(0,1.12,-.06,1,.08,.56,ink)
  b.box(.38,1.12,.28,.36,.05,.18,0x3d72d8,.5)
  for (const y of [.24,.48,.72]) {
    b.box(0,y,.365,1.02,.2,.02,0xd5deee)
    b.box(0,y+.04,.385,.24,.03,.03,ink)
  }
  b.box(-.66,.8,0,.22,.04,.5,paper)
  b.box(-.66,.84,0,.2,.06,.42,0xe6f1ff)
  b.box(.2,.9,.38,.1,.05,.01,red,.9)
}

function waterCooler(b: Builder): void {
  b.box(0,.48,0,.36,.96,.36,0xe9edf6)
  b.box(0,.74,.185,.24,.2,.02,ink)
  b.cylinder(0,1.02,0,.08,.13,.12,0x8fd0f5,12)
  b.cylinder(0,1.26,0,.15,.15,.38,0x8fd0f5,12,.25)
  b.cylinder(0,1.46,0,.15,.11,.05,0xbfe9ff,12)
}

export function roundTable(b: Builder,radius: number,cloth: number,trim: number): void {
  b.cylinder(0,.4,0,radius*1.02,radius*.94,.76,cloth,16)
  b.cylinder(0,.785,0,radius,radius,.03,trim,20)
  b.cylinder(0,.03,0,radius*1.06,radius*1.04,.05,trim,16)
}

export function counter(b: Builder,width: number,front: number,top: number,trim: number,height = 1.08): void {
  b.box(0,height/2,0,width,height,.7,front)
  b.box(0,height+.03,.02,width+.08,.07,.8,top)
  b.box(0,.08,.36,width,.16,.02,trim)
  b.box(0,height-.14,.36,width,.05,.02,trim)
}

const breakables = {
  monitor:{colors:[0x2a3154,0x8fe9ff,0xc8d2e6],draw(b: Builder): void {
    b.box(0,.33,0,.62,.38,.045,0x2a3154)
    b.box(0,.33,.024,.57,.33,.004,0x8fe9ff,.75)
    b.box(-.12,.38,.028,.24,.05,.004,0x3d72d8,.75)
    for (let i=0;i<4;i++) b.box(-.2+i*.09,.22+(i*37%5)*.012,.028,.06,.06+(i*37%5)*.024,.004,i===2 ? red : 0x2fc9b2,.75)
    b.box(0,.09,-.02,.06,.16,.05,ink)
    b.box(0,.012,0,.26,.024,.2,ink)
  }},
  monitorBack:{colors:[0x2a3154,0x4a5276,0xc8d2e6],draw(b: Builder): void {
    b.box(0,.33,0,.62,.38,.045,0x3a4270)
    b.box(0,.33,.03,.3,.2,.03,0x2a3154)
    b.box(0,.36,.047,.05,.05,.006,gold)
    b.box(0,.09,.02,.06,.16,.05,ink)
    b.box(0,.012,0,.26,.024,.2,ink)
  }},
  lamp:{colors:[gold,0xfff2c0,ink],draw(b: Builder): void {
    b.cylinder(0,.015,0,.09,.09,.03,ink,10)
    b.cylinder(0,.2,0,.012,.012,.36,gold,6)
    b.cylinder(0,.42,0,.15,.09,.2,0xffe9a3,12,.92)
  }},
  plant:{colors:[0x2f9c5c,0x57c07a,paper,0x5b2d1e],draw(b: Builder): void { plantPot(b) }},
  cooler:{colors:[0x8fd0f5,0xe9edf6,0xbfe9ff],draw(b: Builder): void { waterCooler(b) }},
  vase:{colors:[0x3d72d8,paper,red,0x57c07a],draw(b: Builder): void {
    b.cylinder(0,.1,0,.05,.09,.2,0x3d72d8,10)
    b.cylinder(0,.22,0,.09,.05,.05,0x3d72d8,10)
    for (let i=0;i<6;i++) b.at(0,.22,0,{yaw:i*1.05,pitch:.32},()=>{
      b.box(0,.12,0,.012,.26,.012,0x2f9c5c)
      b.cylinder(0,.27,0,.03,.06,.05,i%2 ? red : 0xff9db0,7)
    })
  }},
  trophy:{colors:[gold,0xffe9a3,ink],draw(b: Builder): void {
    b.box(0,.05,0,.16,.1,.16,ink)
    b.cylinder(0,.15,0,.03,.02,.12,gold,8)
    b.cylinder(0,.3,0,.05,.12,.2,gold,10)
    for (const side of [-1,1]) b.box(side*.13,.31,0,.06,.12,.02,gold)
  }},
  glasses:{colors:[0xbfe9ff,paper,gold],draw(b: Builder): void {
    for (const [x,z] of [[-.1,0],[.06,.06],[.04,-.1]] as const) {
      b.cylinder(x,.012,z,.035,.035,.012,0xe6f1ff,10)
      b.cylinder(x,.06,z,.006,.006,.1,0xe6f1ff,6)
      b.cylinder(x,.155,z,.022,.042,.11,0xbfe9ff,10)
      b.cylinder(x,.14,z,.024,.036,.06,0xffd66e,10)
    }
  }},
  cloche:{colors:[0xd3daf4,gold,0x57c07a],draw(b: Builder): void {
    b.cylinder(0,.012,0,.25,.25,.024,0xd3daf4,16)
    b.merged(()=>{
      b.cylinder(0,.07,0,.21,.19,.11,0xd3daf4,16)
      b.cylinder(0,.15,0,.19,.11,.055,0xd3daf4,16)
      b.cylinder(0,.19,0,.11,.01,.025,0xd3daf4,16)
    })
    b.cylinder(0,.215,0,.022,.028,.035,gold,8)
  }},
  bottles:{colors:[0x2f8a5c,0xc23a3a,paper],draw(b: Builder): void {
    for (const [x,z,color] of [[-.1,0,0x2f8a5c],[.04,.07,0xc23a3a],[.09,-.07,0x3d72d8]] as const) {
      b.cylinder(x,.11,z,.042,.042,.22,color,9)
      b.cylinder(x,.25,z,.042,.016,.07,color,9)
      b.cylinder(x,.32,z,.016,.016,.09,color,7)
      b.box(x,.11,z+.038,.055,.1,.012,paper)
    }
  }},
  stockpot:{colors:[0xe08a4c,0xffb07a,0x8d5a34],draw(b: Builder): void {
    b.cylinder(0,.14,0,.19,.2,.28,0xe08a4c,16)
    b.cylinder(0,.29,0,.215,.215,.03,0xffb07a,16)
    b.cylinder(0,.33,0,.03,.03,.05,ink,8)
    for (const side of [-1,1]) b.box(side*.24,.2,0,.08,.035,.12,ink)
  }},
  suitcase:{colors:[0xe8653a,0xffa062,ink],draw(b: Builder): void {
    b.box(0,.36,0,.44,.62,.26,0xe8653a)
    for (const x of [-.13,0,.13]) b.box(x,.36,.133,.03,.56,.012,0xffa062)
    b.box(0,.72,-.06,.18,.12,.03,ink)
    for (const x of [-.16,.16]) b.cylinder(x,.03,0,.035,.035,.05,ink,8)
  }},
  pine:{colors:[0x2f7d5b,0xf4fbff,0x57a87a],draw(b: Builder): void {
    b.cylinder(0,.18,0,.06,.05,.36,0x7d4a2f,7)
    for (let i=0;i<3;i++) {
      b.cylinder(0,.52+i*.34,0,.42-i*.11,.08,.46,i%2 ? 0x2f7d5b : 0x3a9169,8)
      b.cylinder(0,.62+i*.34,0,.28-i*.08,.07,.28,0xf4fbff,8)
    }
  }},
} satisfies Record<string,{ colors: number[]; draw(b: Builder): void }>

export type Breakable = keyof typeof breakables
const shapes = new Map<Breakable,THREE.BufferGeometry>()
const material = new InkMaterial({group:.03})

/** A single object that shatters into its own colours when hit. */
export function fragile(scene: THREE.Object3D,kind: Breakable,x: number,y: number,z: number,yaw = 0,scale = 1): THREE.Mesh {
  let shape = shapes.get(kind)
  if (!shape) {
    const b = new Builder()
    breakables[kind].draw(b)
    shape = b.geometry()
    shapes.set(kind,shape)
  }
  const mesh = new THREE.Mesh(shape,material)
  mesh.position.set(x,y,z)
  mesh.rotation.y = yaw
  mesh.scale.setScalar(scale)
  mesh.userData.shared = true
  mesh.userData.breaks = breakables[kind].colors
  scene.add(mesh)
  return mesh
}

export { steel, ink as inkBlue, paper as paperWhite }
