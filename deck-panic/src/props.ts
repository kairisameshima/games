import * as THREE from 'three'
import { Builder } from './render/builder'
import { actorGroup, InkMaterial } from './render/ink'

const paper = 0xfffdf2
const ink = 0x1c2144
const red = 0xf5384f
const blue = 0x3d72d8
const gold = 0xffc338
const teal = 0x2fc9b2

function bars(b: Builder,x: number,y: number,z: number,scale: number): void {
  for (const [i,height] of [.4,.62,.5,.9].entries()) b.box(x+i*.26*scale,y+height*scale/2,z,.18*scale,height*scale,.004,i===3 ? red : blue)
}

function lines(b: Builder,x: number,y: number,z: number,width: number,count: number,gap: number,color = 0x8493b8): void {
  for (let i=0;i<count;i++) b.box(x-(i%3===2 ? width*.14 : 0),y-i*gap,z,width*(i%3===2 ? .72 : 1),gap*.34,.004,color)
}

const recipes = {
  /** Marked-up page, held up and thrown by nearly everyone. */
  redline(b: Builder): void {
    b.box(0,0,0,.23,.31,.012,paper)
    lines(b,0,.105,.008,.17,6,.036)
    b.at(.01,-.005,.011,{roll:.5},()=>b.box(0,0,0,.24,.022,.004,red))
    b.at(.01,-.005,.011,{roll:-.55},()=>b.box(0,0,0,.24,.022,.004,red))
  },
  slide(b: Builder): void {
    b.box(0,0,0,.36,.23,.014,paper)
    b.box(0,.085,.009,.3,.026,.004,ink)
    bars(b,-.13,-.085,.009,.13)
    b.cylinder(.09,-.015,.007,.05,.05,.002,gold,12)
    lines(b,.09,-.03,.009,.12,3,.026)
  },
  memo(b: Builder): void {
    b.box(0,0,0,.24,.32,.014,paper)
    b.box(-.04,.12,.009,.12,.026,.004,ink)
    lines(b,0,.07,.009,.18,5,.034)
    b.at(.035,-.115,.011,{roll:.18},()=>b.box(0,0,0,.13,.05,.006,red))
  },
  deck(b: Builder): void {
    b.box(0,0,0,.4,.28,.055,paper)
    b.box(0,0,.031,.41,.29,.01,0x274b9e)
    b.box(0,.03,.038,.28,.07,.006,gold)
    lines(b,0,-.05,.038,.22,2,.036,0x9fc0ff)
    b.box(-.185,0,.004,.035,.3,.08,red)
  },
  binder(b: Builder): void {
    b.box(0,0,0,.5,.62,.085,0x2f5cc4)
    b.box(.012,0,0,.49,.58,.06,paper)
    b.box(-.235,0,0,.05,.63,.1,0x1d3a86)
    b.box(.02,.1,.046,.3,.16,.008,paper)
    lines(b,.02,.145,.052,.24,4,.03,ink)
    b.box(.02,-.12,.046,.3,.05,.008,gold)
    for (const y of [.2,0,-.2]) b.box(-.2,y,.05,.05,.02,.016,0xc8d2e6)
  },
  /** The six-hundred-page print-out. */
  tome(b: Builder): void {
    b.box(0,0,0,.52,.66,.24,paper)
    for (let i=0;i<5;i++) b.box(0,0,-.095+i*.047,.526,.666,.006,0xb9c4dc)
    b.box(0,0,.125,.54,.68,.018,red)
    b.box(0,0,-.125,.54,.68,.018,red)
    b.box(0,.12,.138,.36,.16,.008,paper)
    b.box(0,.12,.144,.26,.04,.006,ink)
    b.box(0,0,0,.08,.7,.29,gold)
  },
  phone(b: Builder): void {
    b.box(0,0,0,.085,.17,.018,0x1a2142)
    b.box(0,0,.0105,.074,.15,.002,0x8fe9ff,.85)
    b.box(-.02,.055,-.011,.03,.034,.006,0x49b8cf)
  },
  mug(b: Builder): void {
    b.cylinder(0,0,0,.05,.055,.12,paper,10)
    b.cylinder(0,.052,0,.045,.045,.02,0x5b2d1e,10)
    b.box(.072,0,0,.03,.07,.02,paper)
    b.box(0,0,.05,.05,.05,.014,red)
  },
  stapler(b: Builder): void {
    b.box(0,-.03,0,.07,.022,.24,ink)
    b.at(0,.014,-.01,{pitch:.14},()=>b.box(0,0,0,.062,.045,.22,red))
    b.box(0,-.004,.09,.05,.03,.03,0xc8d2e6)
  },
  suitcase(b: Builder): void {
    b.box(0,0,0,.34,.46,.17,0xe8653a)
    for (const x of [-.1,0,.1]) b.box(x,0,.088,.02,.4,.012,0xffa062)
    b.box(0,.26,0,.12,.06,.03,ink)
    b.box(.08,-.1,.095,.12,.08,.008,teal)
  },
  pillow(b: Builder): void {
    for (let i=0;i<9;i++) {
      const angle = -2.3+i*.575
      b.at(Math.sin(angle)*.12,Math.cos(angle)*.12,0,{roll:-angle},()=>b.cylinder(0,0,0,.062,.062,.1,0x9c6bd6,8))
    }
  },
  pass(b: Builder): void {
    b.box(0,0,0,.32,.14,.012,paper)
    b.box(-.12,0,.008,.08,.14,.004,blue)
    lines(b,.05,.035,.009,.16,3,.034)
  },
  plate(b: Builder): void {
    b.at(0,0,0,{pitch:Math.PI/2},()=>{
      b.cylinder(0,0,0,.09,.17,.03,paper,18)
      b.cylinder(0,.017,0,.115,.115,.004,0x9fc0ff,18)
      b.cylinder(0,.03,0,.05,.04,.03,0x7d3b22,9)
      b.cylinder(.03,.05,.01,.016,.01,.03,0x57b05a,6)
    })
  },
  roll(b: Builder): void {
    b.at(0,0,0,{roll:Math.PI/2},()=>{
      b.cylinder(0,0,0,.055,.055,.26,0xd98b45,9)
      b.cylinder(0,.155,0,.055,.02,.05,0xc4722f,9)
      b.cylinder(0,-.155,0,.02,.055,.05,0xc4722f,9)
    })
    for (const x of [-.08,0,.08]) b.at(x,.03,.045,{roll:.5},()=>b.box(0,0,0,.02,.07,.016,0xffd9a0))
  },
  bottle(b: Builder): void {
    b.cylinder(0,-.05,0,.055,.055,.24,0x2f7a4c,10)
    b.cylinder(0,.1,0,.055,.022,.06,0x2f7a4c,10)
    b.cylinder(0,.18,0,.022,.022,.11,gold,8)
    b.box(0,-.05,.048,.08,.1,.02,paper)
  },
  snowball(b: Builder): void {
    b.cylinder(0,0,0,.11,.11,.09,0xf4fbff,9)
    b.cylinder(0,.075,0,.11,.05,.06,0xffffff,9)
    b.cylinder(0,-.075,0,.05,.11,.06,0xd5e6f7,9)
  },
  boot(b: Builder): void {
    b.box(0,-.09,.04,.11,.09,.3,0xe8453c)
    b.box(0,.05,-.05,.11,.22,.13,0xe8453c)
    for (const y of [-.02,.06,.13]) b.box(0,y,.022,.12,.022,.02,gold)
    b.box(0,-.145,.04,.12,.025,.33,ink)
  },
  ingot(b: Builder): void {
    b.prism([[-.17,-.05],[.17,-.05],[.13,.05],[-.13,.05]],-.06,.12,gold)
    b.box(0,0,.063,.14,.03,.006,0xffe9a3)
  },
  club(b: Builder): void {
    b.box(0,0,0,.022,.95,.022,0xc8d2e6)
    b.box(0,.36,0,.036,.26,.036,ink)
    b.box(.06,-.47,0,.14,.06,.06,ink)
  },
  pole(b: Builder): void {
    b.cylinder(0,-.3,0,.008,.014,1.1,0xc8d2e6,6)
    b.cylinder(0,.24,0,.024,.024,.16,ink,8)
    b.cylinder(0,-.76,0,.06,.06,.015,red,9)
  },
  tray(b: Builder): void {
    b.cylinder(0,0,0,.24,.26,.02,0xc8d2e6,16)
    b.cylinder(0,.05,0,.16,.15,.08,0xeef4ff,14)
    b.cylinder(0,.11,0,.15,.05,.06,0xffffff,14)
    b.cylinder(0,.155,0,.018,.018,.03,gold,8)
  },
  coffee(b: Builder): void {
    b.cylinder(0,0,0,.075,.105,.27,paper,14)
    b.cylinder(0,.0,0,.096,.106,.1,0xb0703a,14)
    b.cylinder(0,.148,0,.115,.11,.03,ink,14)
    b.cylinder(0,.17,0,.09,.095,.02,ink,14)
  },
  espresso(b: Builder): void {
    b.cylinder(0,0,0,.06,.06,.27,0x2f5cc4,12)
    b.cylinder(0,.01,0,.0605,.0605,.09,0xe9edf6,12)
    b.at(0,.01,.062,{roll:.35},()=>b.box(0,0,0,.05,.13,.01,gold))
    b.cylinder(0,.142,0,.055,.05,.02,0xc8d2e6,12)
  },
} satisfies Record<string,(b: Builder) => void>

export type PropName = keyof typeof recipes

const shapes = new Map<PropName,THREE.BufferGeometry>()
const shared = new InkMaterial({group:actorGroup+.02})

function propShape(name: PropName): THREE.BufferGeometry {
  let shape = shapes.get(name)
  if (!shape) {
    const builder = new Builder()
    recipes[name](builder)
    shape = builder.geometry()
    shapes.set(name,shape)
  }
  return shape
}

/** Geometry is shared between copies, so callers never dispose of it. */
export function prop(name: PropName,material: InkMaterial = shared): THREE.Mesh<THREE.BufferGeometry,InkMaterial> {
  const mesh = new THREE.Mesh(propShape(name),material)
  mesh.userData.shared = true
  return mesh
}

/** What each chapter throws, in rotation. */
export const ammunition: readonly (readonly PropName[])[] = [
  ['redline','mug','stapler'],['suitcase','pass','pillow'],['plate','roll','bottle'],['snowball','boot','redline'],['binder','ingot','bottle'],
]
