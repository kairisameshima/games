import * as THREE from 'three'
import { airfield, airliner, apron } from './airfield'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { assembled, luggageCart, Roller } from './pieces'
import { unshadowedLayer } from './render/ink'
import { painted } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { ahead, calm, follow, placePosts, spread, type Knot, type PlacedPost, type SetPiece, type Stage, type View } from './stage'

const eye = 1.62
const fov = 58
const half = 8.6
const front = 8
const back = -51
const crown = 7.3

const navy = 0x1c2a5c
const cream = 0xfff3e0
const white = 0xf6f2ff
const chili = 0xd4473f
const red = 0xf5384f
const gold = 0xffc338
const teal = 0x24a79c
const coral = 0xff8a5c
const blue = 0x3d72d8

const early: Lighting = {
  sun:[.84,.36,.36],sunColor:0xffe0bc,sunStrength:1.14,skyShade:0x9c9ce8,groundShade:0x9478c4,rim:0xffc28a,
  shafts:.16,ceiling:5.5,bloom:.36,saturation:1.12,shadowReach:14,
  lamps:[[-6.4,2.6,-6,4],[-4.6,3,-28,5],[0,2.6,-48,5]],
}

const path: readonly Knot[] = [
  {at:0,x:2.8,z:5.4,yaw:.36},{at:2.2,x:1,z:0,yaw:.7},{at:4.8,x:.8,z:-5,yaw:.06},{at:7.2,x:-.4,z:-9.4,yaw:-.62},{at:9.8,x:2.1,z:-13.8,yaw:.02},
  {at:13,x:.8,z:-19,yaw:.5},{at:15.6,x:2.9,z:-24,yaw:.06},{at:18.2,x:-.4,z:-28.6,yaw:-.45},{at:20.6,x:1.2,z:-33,yaw:-.02},{at:24,x:0,z:-37.6,yaw:0,pitch:.035},{at:27,x:0,z:-42.6,yaw:0},
]

/** Lining of the vault from the springing line to the skylight. */
const shell: readonly (readonly [x: number,y: number])[] = [[half,0],[half,3.4],[8.1,4.7],[6.9,5.8],[5.1,6.6],[3.1,7.1],[1.3,crown]]

function vault(s: Scenery): void {
  const bay = 4
  for (let z=front;z>back;z-=bay) {
    const end = Math.max(back,z-bay)
    for (let i=1;i<shell.length;i++) {
      const [ax,ay] = shell[i-1], [bx,by] = shell[i]
      const color = i%2 ? 0xfbf4fb : 0xf0e8fa
      s.polygon([[-ax,ay,z],[-ax,ay,end],[-bx,by,end],[-bx,by,z]],color)
      if (i>3) s.polygon([[ax,ay,end],[ax,ay,z],[bx,by,z],[bx,by,end]],color)
    }
    // Ribs, thicker at the feet like the originals.
    for (const side of [-1,1]) for (let i=1;i<shell.length;i++) {
      const [ax,ay] = shell[i-1], [bx,by] = shell[i]
      const length = Math.hypot(bx-ax,by-ay)
      s.at(side*(ax+bx)/2,(ay+by)/2,z-.01,{roll:Math.atan2(-(bx-ax)*side,by-ay)},()=>s.box(0,0,0,.36-i*.03,length+.1,.34,white))
    }
    s.box(0,crown+.02,z,2.6,.18,.24,white)
  }
  for (const side of [-1,1]) s.box(side*1.34,crown-.02,(front+back)/2,.16,.24,front-back,gold)
}

/** Morning over the taxiway, seen through full-height glass on the right. */
function outside(scene: THREE.Scene,s: Scenery): void {
  const picture = airfield()
  backdrop(scene,picture,300,64,{x:92,y:17,z:-34,yaw:-Math.PI/2})
  backdrop(scene,picture,300,64,{x:130,y:17,z:-180})
  const above = backdrop(scene,painted(8,64,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,64)
    air.addColorStop(0,'#8fbcf5')
    air.addColorStop(1,'#cfe4ff')
    ctx.fillStyle = air
    ctx.fillRect(0,0,8,64)
  }),9,front-back+20,{y:crown+3,z:(front+back)/2})
  above.rotation.x = Math.PI/2
  const b = new Scenery(scene)
  b.mat(56,apron,-22,92,110,0xb9b8e6)
  for (const x of [13,44]) b.mat(x,apron+.02,-22,.6,110,gold)
  // The airliner is modelled nose toward +X, so these two are turned to face the hall.
  b.at(0,0,0,{yaw:Math.PI},()=>{
    b.at(-4,0,0,{},()=>airliner(b,19,red))
    b.at(-6,0,0,{},()=>airliner(b,43,teal))
  })
  for (const [x,z,color] of [[15,-31,gold],[17,-6,coral],[21,-8,gold]] as const) {
    b.box(x,apron+.8,z,3.2,1.1,1.8,color)
    b.box(x-.9,apron+1.7,z,1.1,.8,1.7,navy)
    for (const [dx,dz] of [[-1,-.8],[1,-.8],[-1,.8],[1,.8]]) b.at(x+dx,apron+.35,z+dz,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.35,.35,.3,navy,10))
  }
  b.finish(scene).layers.set(unshadowedLayer)

  const middle = (front+back)/2, length = front-back
  s.box(half,.24,middle,.5,.48,length,cream)
  s.box(half-.1,.52,middle,.72,.09,length,chili)
  s.box(half-.02,5.5,middle,.4,.5,length,white)
  s.box(half,2.9,middle,.1,.09,length,navy)
  for (let z=front;z>back;z-=2) s.box(half,2.9,z,z%4 ? .1 : .2,5,z%4 ? .1 : .24,z%4 ? navy : white)
}

/** Where the carpet's edge runs at one sample of the path; `side` is -1 or 1. */
function carpetEdge(samples: readonly { x: number; z: number }[],i: number,side: number,reach: number,y: number): readonly [number,number,number] {
  const a = samples[Math.max(0,i-1)], b = samples[Math.min(samples.length-1,i+1)]
  const length = Math.hypot(b.x-a.x,b.z-a.z) || 1
  return [samples[i].x-side*(b.z-a.z)/length*reach,y,samples[i].z+side*(b.x-a.x)/length*reach]
}

/** Carpet that follows the camera's own route through the hall. */
function carpet(s: Scenery,width: number,color: number,y: number): void {
  const point: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
  const samples = Array.from({length:64},(_,i)=>{
    follow(path,i/63*30,eye,fov,point)
    return {x:point.x,z:point.z-Math.max(0,i-57)*1.6}
  })
  s.merged(()=>{
    for (let i=1;i<samples.length;i++) s.polygon([carpetEdge(samples,i-1,-1,width/2,y),carpetEdge(samples,i-1,1,width/2,y),carpetEdge(samples,i,1,width/2,y),carpetEdge(samples,i,-1,width/2,y)],color)
  })
}

/** Bull & Bear's house airline. */
function bull(s: Scenery,color: number,scale: number): void {
  s.at(0,0,0,{scale},()=>s.merged(()=>{
    s.prism([[-.11,.07],[.11,.07],[.08,-.15],[0,-.22],[-.08,-.15]],0,.03,color)
    for (const side of [-1,1] as const) {
      const horn = [[.09,.06],[.2,.05],[.3,.24],[.18,.15],[.09,.13]].map(([x,y])=>[x*side,y] as const)
      s.prism(side>0 ? horn : horn.reverse(),0,.03,color)
      const ear = [[.1,.04],[.2,-.02],[.1,-.05]].map(([x,y])=>[x*side,y] as const)
      s.prism(side>0 ? ear.reverse() : ear,0,.03,color)
    }
  }))
}

function suitcase(s: Scenery,color: number,tall = .6): void {
  s.box(0,tall/2+.04,0,.44,tall,.26,color)
  for (const x of [-.12,.12]) s.box(x,tall/2+.04,.135,.04,tall*.9,.015,cream)
  s.box(0,tall+.1,0,.18,.1,.04,navy)
}

const airlines: readonly (readonly [color: number,accent: number])[] = [[chili,gold],[teal,cream],[blue,gold],[0x7a4fc4,cream]]

/** Bag drop desk with its scale. The clerk's side is where the enemy hides. */
function bagDrop(s: Scenery,post: PlacedPost,serial: number): void {
  const [color,accent] = airlines[serial%airlines.length]
  s.at(post.x+Math.sin(post.yaw)*.6,0,post.z+Math.cos(post.yaw)*.6,{yaw:post.yaw},()=>{
    s.prism([[-.8,0],[.8,0],[.92,.16],[.92,.98],[-.92,.98],[-.92,.16]],-.32,.62,color)
    s.prism([[-.98,.98],[.98,.98],[1.06,1.1],[-1.06,1.1]],-.4,.8,cream)
    s.box(0,.86,.31,1.84,.06,.02,accent)
    s.at(-.3,.5,.3,{},()=>bull(s,accent,1.15))
    s.box(.52,.52,.31,.5,.36,.02,navy)
    for (let i=0;i<3;i++) s.box(.52,.62-i*.1,.325,.36,.035,.01,i ? cream : accent,.4)
    // Scale
    const side = serial%2 ? -1 : 1
    s.box(side*1.32,.09,.02,.66,.18,.7,0xb9c4ea)
    s.box(side*1.32,.19,.02,.6,.03,.64,navy)
    s.at(side*1.32,.2,.04,{yaw:side*.2},()=>suitcase(s,[coral,gold,teal,red][serial%4],.62))
    s.box(side*1.02,.7,.3,.26,.16,.05,navy)
    s.box(side*1.02,.7,.33,.2,.08,.01,0x7dffb0,1)
  })
}

const wallNames = ['BULL AIR','BEAR JET','ECONOMY','ECONOMY, BUT WORSE']

/** The long check-in wall: clerks, a moving belt and a lit fascia. */
function counterRow(s: Scenery,scene: THREE.Scene): void {
  const middle = -7, length = 27
  const x = -half+.05
  s.at(x,0,middle,{yaw:Math.PI/2},()=>{
    s.box(0,1.75,.06,length,3.5,.12,teal)
    for (let i=0;i<9;i++) s.box(-12+i*3,1.75,.14,.12,3.5,.06,0x1c8a84)
    s.box(0,.32,.72,length,.64,.7,0xb9c4ea)
    s.box(0,.66,.72,length,.05,.56,navy)
    s.box(0,.7,.36,length,.1,.06,gold)
    s.box(0,2.74,.4,length,.78,.5,navy)
    s.box(0,2.3,.42,length,.07,.62,gold)
  })
  for (const [i,name] of wallNames.entries()) {
    const z = middle+9.9-i*6.6
    s.sign(name,x+.72,2.74,z,5,.52,navy,airlines[i][1],Math.PI/2,.85)
    s.at(x+2.1,0,z,{yaw:Math.PI/2},()=>{
      s.prism([[-1.5,0],[1.5,0],[1.6,.14],[1.6,.96],[-1.6,.96],[-1.6,.14]],-.3,.6,airlines[i][0])
      s.box(0,1,0,3.4,.09,.8,cream)
      s.at(0,.5,.3,{},()=>bull(s,airlines[i][1],1.4))
      s.box(.9,1.24,-.1,.5,.34,.05,navy)
    })
    const clerk = statue(i%2 ? looks.waiter : looks.vp,i===3 ? shrugging : typing)
    clerk.position.set(x+1.45,0,z)
    clerk.rotation.y = Math.PI/2
    scene.add(clerk)
  }
}

class Belt {
  private readonly bags = new THREE.Group()
  private readonly z: number
  private readonly pitch = 9

  constructor(scene: THREE.Scene,x: number,z: number,length: number) {
    this.z = z
    this.bags.add(assembled(b=>{
      const s = b as Scenery
      for (let along=-length/2;along<length/2-this.pitch;along+=this.pitch) for (let i=0;i<6;i++) {
        b.at(x,.69,along+i*1.5,{yaw:Math.PI/2+(i%3-1)*.3},()=>suitcase(s,[coral,gold,blue,red,0x9c6bd6,teal][i],.34+(i%3)*.12))
      }
    }))
    scene.add(this.bags)
  }

  animate(seconds: number): void { this.bags.position.z = this.z+(calm.matches ? 0 : seconds*.7%this.pitch) }
}

const destinations = ['ZURICH','SINGAPORE','THE OFFSITE','LONDON','THE CLIENT','BED','CAYMAN, BRIEFLY','DAVOS','HOME']
const remarks = ['DELAYED','V3 PENDING','BOARDING','REPRICED','CANCELLED','ON A CALL','GATE F87','GATE F87']

/** Split-flap departures. One line re-rolls at a time, because nothing leaves as planned. */
class DeparturesBoard {
  private readonly ctx: CanvasRenderingContext2D
  private readonly texture: THREE.CanvasTexture
  private flips = 0

  constructor(s: Scenery,x: number,y: number,z: number,yaw: number) {
    let context: CanvasRenderingContext2D | undefined
    this.texture = painted(1024,460,ctx=>{ context = ctx })
    this.ctx = context!
    this.ctx.fillStyle = '#141d44'
    this.ctx.fillRect(0,0,1024,460)
    this.ctx.fillStyle = '#ffc338'
    this.ctx.font = '58px Anton, sans-serif'
    this.ctx.fillText('DEPARTURES',28,66)
    this.ctx.fillStyle = '#8fd8ff'
    this.ctx.fillText('06:10',884,66)
    for (let row=0;row<7;row++) this.line(row,row,row)
    this.texture.needsUpdate = true
    s.panel(this.texture,x,y,z,6.4,2.86,yaw,.7)
    s.at(x,y,z,{yaw},()=>{
      s.box(0,0,-.16,6.8,3.2,.28,navy)
      for (const side of [-1,1]) s.box(side*3.45,0,-.12,.12,3.3,.4,gold)
      for (const cable of [-2.6,2.6]) s.box(cable,2.9,-.16,.04,2.8,.04,navy)
    })
  }

  animate(seconds: number): void {
    const flips = Math.floor(seconds/.8)
    if (flips===this.flips || calm.matches) return
    this.flips = flips
    this.line(flips*3%7,flips*5+3,flips*7+1)
    this.texture.needsUpdate = true
  }

  private line(row: number,destination: number,remark: number): void {
    const {ctx} = this
    const top = 90+row*52
    ctx.fillStyle = row%2 ? '#1d2a60' : '#243370'
    ctx.fillRect(20,top,984,46)
    ctx.font = '40px Anton, sans-serif'
    ctx.fillStyle = '#fff3dc'
    ctx.fillText(`BB ${101+row*113}`,36,top+38)
    ctx.fillText(destinations[destination%destinations.length],220,top+38,380)
    const note = remarks[remark%remarks.length]
    ctx.fillStyle = note==='BOARDING' ? '#7dffb0' : note.startsWith('GATE') ? '#8fd8ff' : '#ff8a94'
    ctx.fillText(note,640,top+38,340)
    ctx.fillStyle = '#141d4466'
    ctx.fillRect(20,top+22,984,2)
  }
}

/** Vintage propliner over the last stretch of the hall. */
function propliner(): THREE.Group {
  return assembled(b=>{
    b.merged(()=>{
      b.at(0,0,0,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,.62,.62,4.6,white,18))
      b.at(3,-.03,0,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,.62,.2,1.4,white,18))
      b.at(-3.3,.1,0,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,.14,.62,2,white,18))
    })
    b.at(3.76,-.03,0,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,.2,.06,.14,chili,12))
    b.box(-.3,.06,0,6,.16,1.25,chili)
    b.at(2.6,.36,0,{roll:-.3},()=>b.box(0,0,0,.44,.24,.7,navy))
    for (let i=0;i<9;i++) for (const side of [-1,1]) b.box(1.7-i*.46,.22,side*.6,.18,.16,.06,navy)
    for (const side of [-1,1]) {
      b.at(.5,-.3,side*2.7,{yaw:side*.1},()=>b.box(0,0,0,1.3,.12,4.4,cream))
      for (const along of [1.5,3]) {
        b.at(1.3,-.34,side*along,{roll:-Math.PI/2},()=>{
          b.cylinder(0,0,0,.26,.2,1,chili,12)
          b.cylinder(0,.56,0,.1,.03,.16,gold,8)
        })
        for (const turn of [0,1.05,2.1]) b.at(1.86,-.34,side*along,{pitch:turn+along},()=>b.box(0,0,0,.03,1.2,.1,navy))
      }
    }
    b.box(-3.8,.3,0,.8,.08,3,cream)
    for (const z of [-1.4,0,1.4]) b.prism([[-4.3,.2],[-3.5,.2],[-3.8,1.1],[-4.3,1.1]],z-.05,.1,chili)
  })
}

/** Column that flares into the vault, wide enough to lean out from. */
function trumpet(s: Scenery,color: number): void {
  s.cylinder(0,1.7,0,.7,.52,3.4,white,16)
  s.cylinder(0,4.3,0,.52,1.5,1.8,white,16)
  s.cylinder(0,5.6,0,1.5,2.4,.8,white,16)
  s.cylinder(0,.2,0,.84,.78,.4,color,16)
  s.cylinder(0,1.36,0,.66,.64,.1,color,16)
}

const typing: Stance = {expression:'tired',pose:{chestPitch:.16,headPitch:.12,leftX:.14,leftY:-.34,leftZ:.34,rightX:-.14,rightY:-.3,rightZ:.34,leftTwist:1,rightTwist:1}}
const shrugging: Stance = {expression:'smug',pose:{leftX:.44,leftY:-.12,leftZ:.2,rightX:-.44,rightY:-.12,rightZ:.2,leftGrip:0,rightGrip:0,headRoll:.2,leftTwist:-1,rightTwist:-1}}
const asleepOnBag: Stance = {expression:'out',feet:{spread:.14,forward:.5,height:0},pose:{hipY:-.5,chestPitch:.7,headPitch:.7,headRoll:.4,leftX:.2,leftY:-.1,leftZ:.4,rightX:-.2,rightY:-.1,rightZ:.4}}
const pleading: Stance = {expression:'worried',pose:{chestPitch:.12,leftX:.2,leftY:.02,leftZ:.46,rightX:-.2,rightY:.02,rightZ:.46,leftGrip:0,rightGrip:0}}
const checkingWatch: Stance = {expression:'angry',pose:{headPitch:.34,headYaw:.2,leftX:.12,leftY:-.04,leftZ:.34,leftElbow:.9,rightX:-.34,rightY:-.36,rightZ:-.04}}
const fleeing: Stance = {expression:'shocked',feet:{spread:.12,forward:.3,height:0},pose:{chestPitch:.24,hipY:-.05,leftX:.3,leftY:.3,leftZ:.1,rightX:-.3,rightY:.36,rightZ:.12,leftGrip:0,rightGrip:0}}

function travellers(scene: THREE.Scene): void {
  for (const [look,stance,x,z,yaw] of [
    [looks.traveller,pleading,-5.5,3,-Math.PI/2],[looks.oliver,checkingWatch,-4.6,-7.2,-1.2],[looks.traveller,asleepOnBag,6.7,-5.4,-1.4],
    [looks.consultant,fleeing,6.4,-18.4,-.4],[looks.director,checkingWatch,-5.2,-15.4,.6],[looks.traveller,fleeing,-4.4,-34.4,.9],
    [looks.ceo,shrugging,6.6,-26,-1.6],[looks.waiter,pleading,4.6,-47.4,-.5],[looks.vp,asleepOnBag,-6.4,-45,1.2],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,0,z)
    person.rotation.y = yaw
    scene.add(person)
  }
}

function mouthRing(radius: number): (readonly [number,number])[] {
  return Array.from({length:17},(_,i)=>{
    const angle = -.38+i/16*(Math.PI+.76)
    return [Math.cos(angle)*radius,1.7+Math.sin(angle)*radius*.94]
  })
}

/** Red-carpeted tube to the gates, straight out of 1962. */
function tubeMouth(s: Scenery): void {
  const z = back
  const outer: (readonly [number,number])[] = [[half+.4,0],[half+.4,crown+.6],[-half-.4,crown+.6],[-half-.4,0]]
  // Wall around the opening, in two halves so each outline stays simple.
  const mouth = mouthRing(2.5)
  const cut = mouth.length>>1
  s.merged(()=>{
    s.prism([[mouth[0][0],0],outer[0],outer[1],[0,crown+.6],...mouth.slice(0,cut+1).reverse()],z-.3,.3,cream)
    s.prism([outer[3],[mouth[16][0],0],...mouth.slice(cut).reverse(),[0,crown+.6],outer[2]],z-.3,.3,cream)
  })
  for (let i=1;i<mouth.length;i++) {
    const wide = mouthRing(2.86)
    s.prism([mouth[i-1],wide[i-1],wide[i],mouth[i]],z,.12,i%2 ? chili : gold)
  }
  for (let k=0;k<9;k++) {
    const depth = z-.3-k*1.5
    const lining = mouthRing(2.5)
    for (let i=1;i<lining.length;i++) {
      const [ax,ay] = lining[i-1], [bx,by] = lining[i]
      s.polygon([[ax,ay,depth-1.5],[ax,ay,depth],[bx,by,depth],[bx,by,depth-1.5]],k%2 ? 0xfff6ec : 0xf0e4f6)
    }
    s.box(0,3.9,depth-.75,.5,.08,1,0xfff3d0,1)
  }
  s.mat(0,.012,z-6.6,4.6,13.4,chili)
  s.polygon([[-2.6,0,z-13.8],[2.6,0,z-13.8],[2.6,4.2,z-13.8],[-2.6,4.2,z-13.8]],0xffd890,.86)
  s.sign('GATES F1–F87 · 40 MIN WALK',0,5.2,z+.1,7,.74,navy,gold,0,.8)
  s.box(0,5.2,z+.03,7.4,1,.1,navy)
  for (const side of [-1,1]) {
    s.at(side*5.6,0,z+1.6,{yaw:-side*.5},()=>{
      for (let i=0;i<4;i++) {
        s.box(-1.05+i*.7,.4,0,.62,.14,.6,chili)
        s.at(-1.05+i*.7,.76,-.3,{pitch:-.16},()=>s.box(0,0,0,.62,.66,.1,chili))
      }
      s.box(0,.2,0,2.9,.2,.12,navy)
    })
    s.at(side*3.5,0,z+1,{scale:1.4},()=>plantPot(s))
  }
}

function clocks(s: Scenery): void {
  for (const [i,[city,hour]] of ([['NEW YORK',6.2],['LONDON',11.2],['CLIENT',11.9],['YOU',3]] as const).entries()) {
    const z = 3.4-i*2.1
    s.at(-half+.72,4.24,z,{yaw:Math.PI/2},()=>{
      s.at(0,0,0,{pitch:Math.PI/2},()=>{
        s.cylinder(0,0,0,.52,.52,.1,navy,20)
        s.cylinder(0,.06,0,.44,.44,.04,cream,20,.4)
      })
      s.at(0,0,.1,{roll:-hour*.52},()=>s.box(0,.12,0,.05,.26,.02,navy))
      s.at(0,0,.11,{roll:-(hour%1)*6.28},()=>s.box(0,.16,0,.035,.36,.02,red))
    })
    s.sign(city,-half+.74,3.5,z,1.1,.22,0xf3eafa,navy,Math.PI/2,.2)
  }
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function checkin(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const middle = (front+back)/2, length = front-back
  s.mat(0,0,middle,half*2+1,length,0xfbe9da)
  for (let z=front;z>back;z-=4) s.mat(0,.002,z,half*2,.07,0xe6c3b0)
  for (let x=-8;x<9;x+=4) s.mat(x,.002,middle,.07,length,0xe6c3b0)
  carpet(s,3.9,gold,.006)
  carpet(s,3.6,chili,.01)
  vault(s)
  outside(scene,s)
  counterRow(s,scene)
  clocks(s)
  tubeMouth(s)
  s.box(0,crown/2,front+.1,half*2+.6,crown+1,.2,cream)
  const belt = new Belt(scene,-half+.78,-7,32)
  const board = new DeparturesBoard(s,-4.4,4,-31.4,.34)

  let serial = 0
  for (const [stop,group] of posts.entries()) for (const [index,post] of group.entries()) {
    if (post.stance==='desk') {
      const across = serial%2 ? .5 : -.5
      bagDrop(s,post,serial++)
      fragile(scene,'monitorBack',post.x+Math.sin(post.yaw)*.52+Math.cos(post.yaw)*across,1.1,post.z+Math.cos(post.yaw)*.52-Math.sin(post.yaw)*across,post.yaw)
    } else if (post.stance!=='open') {
      const side = post.stance==='left' ? -1 : 1
      const {x,z} = ahead(stops[stop],post.right+side*1.2*spread(),beat.encounters[stop].posts[index][1]-.5)
      s.at(x,0,z,{},()=>trumpet(s,index ? teal : chili))
    }
  }
  for (const [x,z] of [[-6.4,-19.6],[-6.2,-24.6]]) s.at(x,0,z,{yaw:Math.PI/2},()=>{
    s.box(0,.5,0,3.4,1,1.1,0xb9c4ea)
    s.box(0,1.3,0,1.5,1,1.3,teal)
    s.box(0,1.3,.66,.8,.5,.04,navy)
    s.box(0,.98,.62,3.4,.06,.06,gold)
    s.at(-1.1,1,0,{yaw:.3},()=>suitcase(s,coral))
    s.at(1.2,1,0,{yaw:-.4},()=>suitcase(s,gold,.44))
  })
  // Walk-through scanners behind the fourth fight.
  for (const right of [-1.6,.6,2.8]) {
    const {x,z} = ahead(stops[3],right,9.6)
    s.at(x,0,z,{yaw:stops[3].yaw},()=>{
      for (const side of [-1,1]) s.box(side*.6,1.2,0,.24,2.4,.7,white)
      s.box(0,2.45,0,1.5,.3,.7,teal)
      for (const side of [-1,1]) s.box(side*.6,1.4,.36,.08,1.4,.02,right>0 ? 0x7dffb0 : red,1)
    })
  }
  const gate = ahead(stops[3],.6,9.8)
  s.sign('LAPTOPS OUT. KEEP TYPING.',gate.x,3.24,gate.z+.1,5.2,.5,navy,gold,stops[3].yaw,.8)
  s.at(gate.x,3.24,gate.z,{yaw:stops[3].yaw},()=>s.box(0,0,0,5.5,.72,.12,navy))
  for (const [x,z,seed] of [[6.9,-3],[6.8,-9.2],[-6.6,-13],[6.8,-23.4],[-6.8,-38.6],[6.6,-40]].map(([x,z],i)=>[x,z,i])) {
    s.at(x,0,z,{yaw:seed},()=>{
      suitcase(s,[coral,teal,blue,gold,red,0x9c6bd6][seed%6],.7)
      s.at(.5,0,.14,{yaw:.5},()=>suitcase(s,[gold,red,coral,teal][seed%4],.46))
    })
  }
  for (const [x,z] of [[7.4,1.6],[7.4,-13.6],[-7.2,-29.4],[7.2,-33.6]]) fragile(scene,'plant',x,0,z,0,1.6)
  for (const [x,z] of [[-3.6,2.6],[-3.6,.9]]) s.at(x,0,z,{},()=>{ s.cylinder(0,.5,0,.04,.04,1,gold,8); s.cylinder(0,.03,0,.2,.16,.06,gold,12); s.cylinder(0,1.03,0,.06,.06,.08,navy,8) })
  s.box(-3.6,.92,1.75,.03,.08,1.7,chili)
  travellers(scene)
  s.dress()
  const plane = propliner()
  plane.position.set(.2,5.75,-46.8)
  plane.rotation.set(.12,.5,.1)
  scene.add(plane)

  const pieces = new Map<number,SetPiece>([[1,new Roller(luggageCart(),stops[1],5.4,.8)],[4,new Roller(luggageCart(),stops[4],5.6,.8,0,-1)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  const signs = lowSigns(scene,beat,track,()=>crown-1.2)
  scene.background = new THREE.Color(0x5b8fe8)
  scene.fog = new THREE.Fog(0xf4d8c8,30,110)
  return {
    lighting:early,view:track,floor:()=>0,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      belt.animate(seconds)
      board.animate(seconds)
      for (const sign of signs) sign.animate(rail)
    },
    piece:encounter=>pieces.get(encounter),
  }
}
