import * as THREE from 'three'
import { airfield, airliner, apron, concourseHalf as half, concourseTop as top } from './airfield'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { SwingDoors } from './doors'
import { Drive } from './drive'
import { counter, plantPot } from './furniture'
import { hazardBoard, Oncoming } from './low-sign'
import { assembled, Sweeper } from './pieces'
import { unshadowedLayer, InkMaterial } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { secondsToLeave } from './shift'
import { ahead, calm, follow, spread, stride, Treadmill, type Knot, type Ride, type Spot, type Stage, type View } from './stage'

const eye = 1.66
const fov = 60
const speed = 11
const strip = 28
/** Where the parked cart waits, and the rail second at which the player sits in it. */
const seat = 3.6
const seated = 1.9
/** The cart pulls up this far short of the last gate, and the player has this long to get off and through it. */
const shortStop = 3.9
const alighting = 1.6
/** Rail seconds after the cart stops at which the gate's doors fly open. */
const pushed = .12
const gate = {x:-1.5,width:2.2,height:2.4}
/** Far enough down the concourse for its end to be lost in the haze when it is put there. */
const haze = 92
/** Metres into a strip where the final wall does not cut through a shop. */
const cuts = [0,16]

const navy = 0x1c2a5c
const cream = 0xfff0d6
const white = 0xf4f1ff
const gold = 0xffc338
const red = 0xf5384f
const teal = 0x2fc9b2
const coral = 0xff8a5c
const blue = 0x4f7fd6

const morning: Lighting = {
  sun:[-.6,.46,.46],sunColor:0xffd9a2,sunStrength:1.2,skyShade:0x98a0ea,groundShade:0x8f78c0,rim:0xffc78a,
  shafts:.14,ceiling:6.6,bloom:.36,saturation:1.18,shadowReach:13,
}

const boarding: readonly Knot[] = [{at:0,x:-1.6,z:0,stride},{at:seated-.5,x:-.3,z:-seat+.9,y:.2,pitch:-.06},{at:seated,x:0,z:-seat,pitch:-.035}]

/** Everything beyond the glass. It moves with the strip, so parallax sells the speed. */
function outdoors(strip3d: THREE.Object3D): void {
  const b = new Scenery(strip3d)
  b.mat(-50,apron,-strip/2,88,strip,0xb7b6e2)
  for (const x of [-9.4,-40]) b.mat(x,apron+.02,-strip/2,.5,strip,gold)
  b.mat(-24,apron+.02,-9,30,.5,gold)
  airliner(b,-9,red)
  // Jet bridge up to the forward door.
  b.at(-9.5,1.2,-4.2,{yaw:-.12},()=>{
    b.box(0,0,0,8,2.6,2.2,0xe8ebfb)
    b.box(0,.2,1.12,7.4,.8,.04,navy)
    b.box(0,-1.1,1.12,8,.3,.04,gold)
    b.box(1,-3.2,0,.6,4,.6,0x8d97b8)
  })
  for (const [x,z,color] of [[-13,-19,gold],[-17,-21.4,teal],[-15,-24.6,coral]] as const) {
    b.box(x,apron+.75,z,3.2,1,1.7,color)
    b.box(x+.9,apron+1.6,z,1.1,.8,1.6,navy)
    for (const [dx,dz] of [[-1,-.8],[1,-.8],[-1,.8],[1,.8]]) b.at(x+dx,apron+.35,z+dz,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.35,.35,.3,navy,10))
  }
  for (let k=0;k<3;k++) {
    b.box(-20.4-k*2.6,apron+.6,-21.4,2.2,.3,1.4,0x8d97b8)
    b.box(-20.4-k*2.6,apron+1.1,-21.4,1.8,.8,1.2,[red,blue,gold][k])
  }
  b.finish(strip3d).layers.set(unshadowedLayer)
}

/** The roof casts no shadow, or the morning would never reach the floor. */
function roof(strip3d: THREE.Object3D): void {
  const b = new Scenery(strip3d)
  b.box(0,top+.08,-strip/2,half*2+.4,.16,strip,0xa3b2f4)
  for (let z=-1.75;z>-strip;z-=3.5) {
    b.box(0,top-.13,z,half*2,.26,.22,0x6d82d8)
    for (const x of [-3.4,3.4]) b.box(x,top-.06,z-1.75,.34,.06,2.5,0xfff6dc,1)
  }
  b.finish(strip3d).layers.set(unshadowedLayer)
}

function glazing(s: Scenery): void {
  const middle = -strip/2
  s.box(-half,.26,middle,.34,.52,strip,cream)
  s.box(-half+.04,.55,middle,.44,.08,strip,navy)
  s.box(-half,top-.24,middle,.34,.5,strip,navy)
  s.box(-half,3.1,middle,.1,.1,strip,white)
  for (let z=-1.75;z>-strip;z-=3.5) s.box(-half,top/2+.2,z,.16,top-.4,.16,white)
  for (const z of [-3.5,-17.5]) s.at(-half+1.15,0,z,{},()=>{
    s.cylinder(0,1.5,0,.24,.2,3,white,12)
    s.cylinder(0,.2,0,.34,.3,.4,gold,12)
    for (const lean of [-.52,.52]) s.at(0,3.64,lean*1.5,{pitch:lean},()=>s.cylinder(0,0,0,.13,.17,1.9,white,10))
  })
}

function bench(s: Scenery,x: number,z: number,seats: number,color: number): void {
  s.at(x,0,z,{yaw:-Math.PI/2},()=>{
    s.box(0,.34,0,seats*.62,.06,.12,navy)
    for (let i=0;i<seats;i++) {
      const px = (i-(seats-1)/2)*.62
      s.box(px,.44,.02,.54,.09,.52,color)
      s.at(px,.76,-.27,{pitch:-.16},()=>s.box(0,0,0,.54,.6,.08,color))
    }
    for (const side of [-1,1]) s.box(side*seats*.25,.16,0,.07,.32,.44,navy)
  })
}

const stripes = 9
/** Shop front with a striped awning, drawn in the wall's own frame facing +Z. */
function shop(s: Scenery,z: number,color: number,name: string): void {
  s.at(half-.6,0,z,{yaw:-Math.PI/2},()=>{
    s.box(0,1.5,-.5,6,3,.1,0xffe0a8,.34)
    for (const side of [-1,1]) s.box(side*3,1.55,-.1,.24,3.1,.9,color)
    s.box(0,.5,.1,5.8,1,.34,color)
    s.box(0,1.04,.1,6,.08,.5,cream)
    for (let i=0;i<4;i++) s.box(-2.1+i*1.4,.5,.29,1.1,.62,.03,cream)
    for (let row=0;row<2;row++) {
      s.box(0,1.52+row*.62,-.36,5.6,.06,.24,navy)
      for (let i=0;i<15;i++) {
        const tall = .22+((i*7+row*3)%5)*.05
        s.box(-2.6+i*.37,1.55+row*.62+tall/2,-.34,.2+(i%3)*.04,tall,.16,[red,blue,gold,teal,0x9c6bd6,cream][(i*5+row)%6])
      }
    }
    s.at(0,2.98,.42,{pitch:.42},()=>{
      for (let i=0;i<stripes;i++) s.box((i-(stripes-1)/2)*6.2/stripes,0,0,6.2/stripes,.05,1.1,i%2 ? cream : color)
    })
    s.box(0,3.62,0,6.2,.72,.2,color)
  })
  s.sign(name,half-.72,3.62,z,5.2,.58,color,0xffffff,-Math.PI/2,.55)
}

const posters: readonly (readonly [headline: string,small: string,ground: string])[] = [
  ['SLEEP IS A','NON-GAAP MEASURE','#7a4fd0'],['ALWAYS BE','CLOSING LAPTOPS','#f5384f'],
]

function poster([headline,small,ground]: typeof posters[number]): THREE.CanvasTexture {
  return painted(768,384,ctx=>{
    ctx.fillStyle = ground
    ctx.fillRect(0,0,768,384)
    sunRays(ctx,640,300,900,18,'#ffffff24')
    ctx.fillStyle = '#ffc338'
    ctx.font = '112px Anton, sans-serif'
    ctx.fillText(headline,38,150,690)
    ctx.fillStyle = '#fff6e0'
    ctx.font = '74px Anton, sans-serif'
    ctx.fillText(small,38,248,690)
    ctx.fillStyle = '#ffffffaa'
    ctx.font = '34px Anton, sans-serif'
    ctx.fillText('BULL & BEAR · WE NEVER LAND',38,336)
  })
}

const pointing: Stance = {expression:'angry',pose:{chestPitch:.12,rightX:-.2,rightY:.12,rightZ:.62,rightPoint:1,leftX:.36,leftY:-.3,leftZ:.02,leftElbow:.6,headPitch:-.04}}
const diving: Stance = {expression:'shocked',feet:{spread:.34,forward:-.1,height:0},pose:{hipY:-.1,chestRoll:.34,leftX:.5,leftY:.42,leftZ:.1,rightX:-.46,rightY:.36,rightZ:.16,leftGrip:0,rightGrip:0}}
const dozing: Stance = {expression:'out',feet:{spread:.13,forward:.5,height:0},pose:{hipY:-.42,chestPitch:-.1,headRoll:.5,headPitch:.2,leftY:-.42,leftZ:.3,rightY:-.42,rightZ:.3,leftX:.18,rightX:-.18}}
const calling: Stance = {expression:'shout',pose:{chestPitch:-.04,headYaw:.3,leftX:.2,leftY:.16,leftZ:.1,leftElbow:.8,rightX:-.5,rightY:.1,rightZ:.3,rightGrip:0}}

function crowd(strip3d: THREE.Object3D): void {
  for (const [look,stance,x,z,yaw] of [
    [looks.traveller,diving,4.1,-7.4,-1.1],[looks.oliver,diving,-4.2,-12.4,1.2],[looks.waiter,pointing,4,-15.6,-.9],
    [looks.traveller,dozing,4.5,-9.55,-Math.PI/2],[looks.consultant,dozing,4.5,-11.4,-Math.PI/2],[looks.director,calling,-4.2,-24.4,1.4],[looks.vp,diving,4.1,-24,-1.3],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,0,z)
    person.rotation.y = yaw
    strip3d.add(person)
  }
}

function spilledLuggage(s: Scenery): void {
  for (const [i,[x,z]] of ([[4,-6.2],[3.8,-8.3],[-4.4,-11],[-3.9,-13.6],[3.9,-23],[-4,-26]] as const).entries()) {
    s.at(x,.3,z,{yaw:i*1.3,roll:i%2 ? 0 : 1.5},()=>{
      s.box(0,0,0,.46,.62,.26,[coral,blue,teal,gold,red,0x9c6bd6][i])
      s.box(0,.34,0,.2,.06,.05,navy)
      for (const side of [-1,1]) s.box(side*.14,0,.135,.04,.6,.02,cream)
    })
  }
}

function concourse(s: Scenery,strip3d: THREE.Object3D): void {
  const middle = -strip/2
  s.mat(0,0,middle,half*2,strip,0xffe2ba)
  for (let z=-1.75;z>-strip;z-=3.5) s.mat(0,.002,z,half*2,.06,0xe8b67c)
  // Part glow, because warm sun alone would turn the blue runner grey.
  s.mat(0,.004,middle,4.4,strip,0x5a86f0,.38)
  for (const x of [-2.2,2.2]) s.mat(x,.007,middle,.16,strip,cream)
  for (let z=-2;z>-strip;z-=4) {
    s.polygon([[0,.008,z],[.8,.008,z+.8],[.8,.008,z+.3],[0,.008,z-.5]],gold)
    s.polygon([[0,.008,z-.5],[-.8,.008,z+.3],[-.8,.008,z+.8],[0,.008,z]],gold)
  }
  glazing(s)
  s.box(half+.1,top/2,middle,.2,top,strip,0xffb98a)
  s.box(half-.04,.16,middle,.1,.32,strip,navy)
  roof(strip3d)
  shop(s,-3.6,red,'DUTY-FREE BONUS')
  shop(s,-19.4,teal,'THIRD ESPRESSO')
  bench(s,4.55,-10.5,5,coral)
  s.box(half-.02,2.3,-10.5,.1,1.9,4.1,navy)
  s.panel(poster(posters[0]),half-.09,2.3,-10.5,3.9,1.76,-Math.PI/2,.62)
  s.box(half-.02,2.3,-26,.1,1.8,3.5,navy)
  s.panel(poster(posters[1]),half-.09,2.3,-26,3.3,1.6,-Math.PI/2,.62)
  s.at(4.2,0,-14.4,{yaw:-Math.PI/2},()=>{
    counter(s,2.2,navy,cream,gold,1.05)
    s.box(.4,1.3,-.1,.5,.36,.05,navy)
    s.box(-.5,1.12,0,.3,.06,.24,gold)
  })
  for (const [x,z] of [[4.6,-7.6],[4.6,-23.6],[-4.6,-10.4],[-4.6,-21]]) s.at(x,0,z,{},()=>plantPot(s))
  spilledLuggage(s)
  outdoors(strip3d)
  crowd(strip3d)
}

const farthestGate = 87

/** Gate signs count up to F87 however long the fights take, so they live outside the strip. */
class GateSigns {
  private readonly boards: THREE.Mesh<THREE.PlaneGeometry,InkMaterial>[]
  private readonly group = new THREE.Group()

  constructor(scene: THREE.Scene) {
    const plane = new THREE.PlaneGeometry(3.6,.9)
    this.boards = Array.from({length:27},(_,i)=>{
      const texture = painted(512,128,ctx=>{
        ctx.fillStyle = '#1c2a5c'
        ctx.fillRect(0,0,512,128)
        ctx.fillStyle = '#ffc338'
        ctx.fillRect(0,0,128,128)
        ctx.fillStyle = '#1c2a5c'
        ctx.font = '98px Anton, sans-serif'
        ctx.fillText('↑',34,100)
        ctx.fillStyle = '#fff6e0'
        ctx.fillText(`GATE F${farthestGate-26+i}`,150,102,340)
      })
      return new THREE.Mesh(plane,new InkMaterial({map:texture,glow:.6}))
    })
    const frame = assembled(b=>{
      b.box(0,0,-.06,3.76,1.04,.08,navy)
      for (const side of [-1,1]) b.box(side*1.4,.78,-.06,.05,.6,.05,navy)
    })
    for (const board of this.boards) board.add(frame.clone())
    this.group.add(...this.boards)
    scene.add(this.group)
  }

  animate(distance: number): void {
    const passed = Math.floor(distance/strip)
    for (const [i,board] of this.boards.entries()) {
      const ahead = i-passed
      board.visible = ahead>=0 && ahead<4
      board.position.set(0,3.55,-(i+1)*strip+9)
    }
    // Past the last sign the final gate stays forever one bend away, as gates do.
    if (passed>=this.boards.length-1) {
      const last = this.boards[this.boards.length-1]
      last.visible = true
      last.position.z = -(passed+1)*strip+9
    }
  }
}

/** Airport property. The seat is over its own origin and the bonnet points down -Z. */
function tug(): THREE.Group {
  return assembled(b=>{
    b.box(0,.33,.1,1.24,.16,2.5,navy)
    b.merged(()=>{
      b.box(0,.62,-1.3,1.16,.46,1.02,gold)
      b.box(0,.86,-1.18,1.04,.1,.78,gold)
    })
    b.box(0,.92,-.72,1.16,.14,.2,navy)
    for (let i=0;i<8;i++) b.box(-.5+i*.143,.86,-1.7,.072,.02,.16,i%2 ? navy : cream)
    for (const side of [-1,1]) {
      b.box(side*.62,.62,-.02,.06,.42,1.1,gold)
      b.at(side*.4,.7,-1.82,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.09,.09,.04,0xfff0b0,10,1))
      for (const z of [-1.2,.9]) b.at(side*.6,.24,z,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.24,.24,.16,navy,14))
    }
    b.cylinder(-.42,.96,-1.42,.05,.05,.1,navy,10)
    b.cylinder(-.42,1.06,-1.42,.075,.06,.13,0xffa62b,10,1)
    b.box(0,.66,.12,.96,.14,.5,red)
    b.at(0,.98,.4,{pitch:.14},()=>b.box(0,0,0,.96,.5,.1,red))
    b.at(0,1.02,-.5,{pitch:.7},()=>{
      const rim = 16, radius = .19
      b.merged(()=>{
        for (let i=0;i<rim;i++) {
          const angle = i/rim*Math.PI*2
          b.at(Math.sin(angle)*radius,0,Math.cos(angle)*radius,{yaw:angle},()=>b.box(0,0,0,radius*Math.PI*2/rim+.012,.034,.034,navy))
        }
        for (let i=0;i<3;i++) b.at(0,-.01,0,{yaw:i*Math.PI*2/3},()=>b.box(0,0,radius/2,.036,.02,radius,navy))
      })
      b.cylinder(0,.005,0,.055,.055,.035,gold,10)
    })
  })
}

const urgent: Stance = {expression:'shout',pose:{chestPitch:.1,leftX:.24,leftY:.2,leftZ:.2,leftElbow:.7,leftGrip:0,rightX:-.5,rightY:.14,rightZ:.26,rightPoint:1}}

/** Wall with the one gate the client ever flies from, where the concourse finally runs out. */
class LastGate {
  private readonly root = new THREE.Group()
  private readonly doors: SwingDoors

  constructor(scene: THREE.Scene) {
    const s = new Scenery(this.root)
    const {x,width,height} = gate
    const left = x-width/2, right = x+width/2
    s.merged(()=>{
      s.box((left-half)/2,top/2,-.1,left+half,top,.2,0xffe2ba)
      s.box((right+half)/2,top/2,-.1,half-right,top,.2,0xffe2ba)
      s.box(x,(top+height)/2,-.1,width,top-height,.2,0xffe2ba)
    })
    s.box((left-half)/2,.16,.02,left+half,.32,.1,navy)
    s.box((right+half)/2,.16,.02,half-right,.32,.1,navy)
    for (const side of [-1,1]) s.box(x+side*(width/2+.08),height/2,.04,.16,height,.24,gold)
    s.box(x,height+.08,.04,width+.48,.18,.24,gold)
    s.box(x,.012,0,width,.03,.5,gold)
    s.box(x,3.36,.08,3.5,1.2,.16,navy)
    s.sign('GATE F87',x,3.36,.17,3.3,1.02,navy,gold,0,.9)
    s.box(2.6,2.5,.06,3.9,2,.12,navy)
    s.panel(painted(768,384,ctx=>{
      ctx.fillStyle = '#10183c'
      ctx.fillRect(0,0,768,384)
      ctx.fillStyle = '#f5384f'
      ctx.fillRect(0,0,768,112)
      ctx.fillStyle = '#ffffff'
      ctx.font = '88px Anton, sans-serif'
      ctx.fillText('FINAL CALL',28,92)
      ctx.fillStyle = '#ffc338'
      ctx.font = '68px Anton, sans-serif'
      ctx.fillText('LONDON  07:40',28,206)
      ctx.fillStyle = '#fff6e0'
      ctx.font = '50px Anton, sans-serif'
      ctx.fillText('Waiting for: everyone but you',28,284,700)
      ctx.fillText('Seat 41K has no table',28,350,700)
    }),2.6,2.5,.13,3.7,1.84,0,.9)
    s.at(2.5,0,1.5,{},()=>counter(s,1.9,navy,cream,gold,1.08))
    s.at(1.95,0,1.5,{},()=>{
      s.box(0,1.3,-.1,.5,.36,.05,navy)
      s.box(0,1.3,-.07,.42,.28,.01,0x9fd8ff,.8)
    })
    // Solid wall for the last few metres, because the plane at this gate is not the one outside the window.
    s.box(-half+.2,top/2,4,.24,top,8,0xffe2ba)
    s.box(-half+.33,2.3,4,.08,1.9,5.6,navy)
    s.panel(poster(['LAST CALL','WAS YESTERDAY','#2f9aa0']),-half+.38,2.3,4,5.3,1.74,Math.PI/2,.62)
    for (const z of [.7,7.4]) s.at(-4.4,0,z,{},()=>plantPot(s))
    s.dress()
    const agent = statue(looks.waiter,urgent)
    agent.position.set(2.7,0,.66)
    agent.rotation.y = -.5
    this.root.add(agent)
    this.doors = new SwingDoors(this.root,{x,z:-.04,width},(b,side)=>{
      b.box(0,height/2,0,width/2-.01,height-.02,.07,navy)
      b.at(0,1.62,0,{pitch:Math.PI/2},()=>{
        b.cylinder(0,0,0,.27,.27,.1,gold,18)
        b.cylinder(0,0,0,.21,.21,.12,0xfff0c8,18,.9)
      })
      b.box(0,.3,0,width/2-.14,.34,.1,gold)
      for (const face of [-1,1]) b.box(-side*.36,1.06,face*.08,.05,.5,.05,gold)
    })
    this.root.visible = false
    scene.add(this.root)
  }

  build(z: number): void {
    this.root.position.z = z
    this.root.visible = true
  }

  animate(pushed: number): void { this.doors.animate(pushed) }
}

const chauffeur: Stance = {expression:'worried',feet:{spread:.13,forward:.42,height:.4},pose:{hipY:-.32,chestPitch:.1,leftX:.18,leftY:-.26,leftZ:.42,rightX:-.18,rightY:-.26,rightZ:.42}}

/** Its passengers ride backwards, so the tail end faces the player. */
function cart(): THREE.Group {
  const group = assembled(b=>{
    b.merged(()=>{
      b.prism([[-.62,.26],[.62,.26],[.62,.5],[.5,.62],[-.5,.62],[-.62,.5]],-1.35,1.9,gold)
      b.box(0,.32,.66,1.2,.12,.5,gold)
    })
    b.box(0,.4,.93,1.3,.14,.06,navy)
    for (let i=0;i<6;i++) b.box(-.5+i*.2,.4,.965,.1,.13,.01,i%2 ? navy : cream)
    for (const side of [-1,1]) {
      b.box(side*.5,.54,.56,.16,.1,.03,red,1)
      for (const z of [-.95,.42]) b.at(side*.6,.22,z,{roll:Math.PI/2},()=>{
        b.cylinder(0,0,0,.22,.22,.18,navy,14)
        b.cylinder(0,-side*.1,0,.1,.1,.02,0xd7dcf2,10)
      })
      b.cylinder(side*.52,1.3,-.34,.03,.03,1.5,0xd7dcf2,8)
      b.cylinder(side*.52,1.3,-1.2,.03,.03,1.5,0xd7dcf2,8)
      for (let i=0;i<4;i++) b.box(side*.63,.42,-1.1+i*.4,.01,.14,.18,i%2 ? red : cream)
    }
    b.box(0,.68,.08,1.02,.12,.52,red)
    b.at(0,.98,-.22,{pitch:-.12},()=>b.box(0,0,0,1.02,.52,.1,red))
    b.box(0,.68,-.66,1,.12,.4,red)
    b.box(0,.74,-1.22,1,.36,.14,navy)
    b.prism([[-.7,0],[.7,0],[.6,.12],[-.6,.12]],-1.4,1.5,cream)
    b.at(0,2.06,-.6,{},()=>{
      b.prism([[-.68,0],[.68,0],[.56,.12],[-.56,.12]],-.9,1.5,cream)
      b.box(0,-.05,.6,1.3,.12,.04,red)
      b.cylinder(0,.2,-.1,.09,.07,.14,0xffa62b,10,1)
    })
  })
  const driver = statue(looks.traveller,chauffeur)
  driver.position.set(0,.02,-.72)
  driver.rotation.y = Math.PI
  group.add(driver)
  return group
}

const riding: Ride = {
  mount:cart,hip:-.2,feet:[.17,.38,.6],
  pose:{chestPitch:.06,leftX:.3,leftY:-.34,leftZ:.24,rightX:-.3,rightY:-.34,rightZ:.24,leftGrip:.8,rightGrip:.8},
}

function luggageTrain(): THREE.Group {
  return assembled(b=>{
    b.merged(()=>{
      b.box(0,.5,1.95,1,.44,1.1,gold)
      b.box(0,.86,2.2,.9,.36,.5,gold)
    })
    b.box(0,1.16,2.1,.94,.06,.7,navy)
    b.box(0,.62,2.52,.8,.14,.03,cream)
    for (const x of [-.32,.32]) b.cylinder(x,.66,2.5,.09,.09,.08,0xfff0b0,10,1)
    for (const x of [-.46,.46]) for (const z of [1.62,2.3]) b.at(x,.24,z,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.24,.24,.16,navy,12))
    for (let wagon=0;wagon<3;wagon++) {
      const z = .9-wagon*1.42
      b.box(0,.34,z,1.04,.14,1.24,navy)
      for (const x of [-.44,.44]) for (const dz of [-.4,.4]) b.at(x,.16,z+dz,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.16,.16,.12,0x3a4a86,10))
      for (const x of [-.48,.48]) for (const dz of [-.58,.58]) b.box(x,.86,z+dz,.05,.92,.05,0xd7dcf2)
      for (let n=0;n<7;n++) {
        const tall = .26+(n*7+wagon*3)%4*.06
        b.at(-.26+(n%2)*.5,.42+Math.floor(n/2)*.31+tall/2,z-.26+((n*3)%4)*.17,{yaw:(n%3-1)*.24},()=>{
          b.box(0,0,0,.46,tall,.34,[red,blue,teal,coral,0x9c6bd6,gold][(n+wagon*2)%6])
          b.box(0,tall/2+.02,0,.16,.04,.05,navy)
          b.box(0,0,.175,.06,tall,.01,cream)
        })
      }
    }
  })
}

/** Nearest place at least `reach` metres down the concourse where it can end. */
function endBeyond(reach: number): number {
  const start = Math.floor(reach/strip)*strip
  return start+([...cuts,strip].find(cut=>start+cut>=reach) ?? strip)
}

export function chase(scene: THREE.Scene,beat: Beat): Stage {
  const lastFight = beat.encounters[beat.encounters.length-1].at
  const halt = beat.duration-alighting
  const leaving: readonly Knot[] = [
    {at:halt,x:0,z:0,pitch:-.035},{at:halt+.6,x:-.5,z:-1.1,y:.16,yaw:.16},{at:beat.duration,x:gate.x,z:-shortStop,yaw:0,stride},
  ]
  const current: View = {x:0,y:eye,z:0,yaw:0,pitch:0,roll:0,fov}
  const drive = new Drive()
  const cab = tug()
  cab.position.z = -seat
  cab.userData.ghost = true
  scene.add(cab)
  const gateway = new LastGate(scene)
  let aboard = false
  let way: Spot | undefined
  /** Nose up under power, down on the brakes. */
  let lean = 0
  const concourses = new Treadmill(scene,strip,5,concourse)
  const signs = new GateSigns(scene)
  const horizon = backdrop(scene,airfield(),420,70,{yaw:Math.PI/2-.12})
  const train = new Sweeper(luggageTrain(),current,()=>0,{side:3.1,forward:6.4,centre:.8,radius:1.15,heading:Math.PI*.06})
  const obstacles = new Oncoming(scene,beat,speed,0,hazardBoard)
  scene.background = new THREE.Color(0xffdcb0)
  scene.fog = new THREE.Fog(0xffdcb0,26,104)
  return {
    lighting:morning,ride:riding,floor:()=>0,
    get rush(): number { return .2*drive.speed/speed },
    passage:{way:()=>way,seen:-alighting+.1,light:[.2,1.6],gone:0},cues:[[seated,'engine'],[halt+pushed,'burst']],
    view(rail,seconds,out): void {
      const pace = drive.speed/speed
      if (rail<seated) follow(boarding,rail,eye,fov,out)
      else if (rail>halt) {
        follow(leaving,rail,eye,fov,out)
        out.z -= seat+drive.distance
      } else {
        // The cart only wanders while it has the road to itself.
        const sway = calm.matches ? 0 : THREE.MathUtils.smoothstep(rail,seated,seated+2.4)*(1-THREE.MathUtils.smoothstep(rail,lastFight+.4,halt-1.4))
        const weave = Math.sin(seconds*.52)*.8*sway
        const drift = Math.cos(seconds*.52)*.8*.52*sway
        Object.assign(out,{x:weave,y:eye,z:-seat-drive.distance,yaw:-drift*.17,pitch:-.035,roll:-drift*.1,fov})
      }
      if (!calm.matches) {
        const rattle = (Math.sin(seconds*23)*.007+Math.sin(seconds*41)*.004)*Math.min(1.4,pace)
        out.y += rattle
        out.pitch += rattle*.3+lean
        out.fov += Math.max(0,pace-1)*7
      }
      Object.assign(current,out)
    },
    place(encounter,post,seconds,spot): void {
      const [right,forward] = beat.encounters[encounter].posts[post]
      const drift = calm.matches ? 0 : Math.sin(seconds*1.3+post*2.1)*.24
      const {x,z} = ahead(current,(right+drift)*spread(),forward+Math.sin(seconds*.9+post)*.25)
      spot.x = x
      spot.y = 0
      spot.z = z
      spot.yaw = Math.atan2(current.x-x,current.z-z)*.55
    },
    animate(rail,_seconds,dt): void {
      if (!aboard && rail>=seated) {
        aboard = true
        if (rail>seated+1) drive.cruise(speed)
        else drive.reach(speed,2.3)
      }
      if (!way && rail>lastFight) {
        const end = endBeyond(seat+drive.distance+haze)
        way = {x:gate.x,y:0,z:-end,yaw:0}
        gateway.build(-end)
        drive.aim(end-shortStop-seat-drive.distance,secondsToLeave(halt-lastFight),0)
      }
      const before = drive.speed
      drive.advance(dt)
      if (dt) lean = THREE.MathUtils.damp(lean,(drive.speed-before)/dt*.0032,5,dt)
      if (aboard) {
        if (rail<=halt) {
          cab.position.set(current.x,0,-seat-drive.distance)
          cab.rotation.set(0,current.yaw,current.roll)
        } else cab.position.set(0,0,-seat-drive.distance)
      }
      const distance = -current.z
      concourses.animate(distance)
      signs.animate(distance)
      horizon.position.set(-96,18,current.z-40)
      obstacles.animate(rail,current)
      gateway.animate(rail-halt-pushed)
    },
    piece:encounter=>encounter===1 ? train : undefined,
  }
}
