import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { Curtains } from './doors'
import { column, fragile, plantPot } from './furniture'
import { assembled, chandelier, drinksCart, Roller } from './pieces'
import { unshadowedLayer } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { ahead, endOf, follow, placePosts, spread, stride, type Knot, type SetPiece, type Stage, type View } from './stage'
import { banquette, bottle, candle, diningChair, flambes, flippedTable, laidTable } from './tableware'

const eye = 1.62
const fov = 58
const left = -6.6
const right = 7
const front = 6
const back = -32
const top = 5.4
const bay = 3.8
/** Way into the tasting room, in the right wall just past the bar. */
const doorway = {z:-23.4,width:2.6,height:3.2}
/** Rail second at which somebody sweeps its curtains aside. */
const unveiled = 18.35

const navy = 0x1c2a5c
const cream = 0xfff0d6
const gold = 0xffc338
const red = 0xf5384f
const crimson = 0xcc4466
const emerald = 0x23a184
const wood = 0x8a4a2a
const wine = 0x7b3a86

const sunset: Lighting = {
  sun:[-.8,.4,.36],sunColor:0xffc6a0,sunStrength:1.2,skyShade:0x8c8ce6,groundShade:0x9a62ae,rim:0xffa873,
  shafts:.12,ceiling:4.7,bloom:.44,saturation:1.18,shadowReach:12,
  lamps:[[0,3.6,-3,4.6],[0,3.6,-11,4.6],[5.6,2.4,-16,4.6],[0,3.6,-19,4.6],[0,3.2,-28,5.4]],
}

const path: readonly Knot[] = [
  {at:0,x:2.6,z:3.6,yaw:.2},{at:2,x:1.2,z:0,yaw:.62,pitch:.01},{at:3.5,x:2.5,z:-2.5,yaw:.4},{at:5.2,x:2.2,z:-5.6,yaw:.12},{at:7.6,x:.1,z:-8.5,yaw:-.1},
  {at:10,x:-1.7,z:-10.6,yaw:-.84},{at:13.5,x:-2,z:-15.6,yaw:-.3},{at:17,x:0,z:-19.4,yaw:0,pitch:.02},{at:17.85,x:1.6,z:-20.9,yaw:-.74},
  {at:19.05,x:4.4,z:-22.7,yaw:-1.34},{at:20.05,x:right+.2,z:doorway.z+.1,yaw:-Math.PI/2,stride},
]

function london(): THREE.CanvasTexture {
  return painted(2048,768,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,500)
    for (const [stop,color] of [[0,'#4a4fc0'],[.35,'#a35ac0'],[.66,'#ff7d8f'],[.9,'#ffb86e'],[1,'#ffdf94']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,2048,768)
    sunRays(ctx,1130,452,2100,26,'#ffd98a4a')
    ctx.fillStyle = '#fff2c4'
    ctx.beginPath()
    ctx.arc(1130,452,104,0,7)
    ctx.fill()
    ctx.fillStyle = '#ff9fa6'
    for (const [x,y,w] of [[160,170,420],[620,110,300],[1360,150,480],[330,300,330],[1650,300,320]]) {
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+w,y-16)
      ctx.lineTo(x+w*.72,y+18)
      ctx.lineTo(x+w*.2,y+22)
      ctx.fill()
    }
    for (const [layer,color] of ['#b35f9c','#7f4a9a'].entries()) {
      ctx.fillStyle = color
      for (let i=0;i<40;i++) {
        const seed = (i*73+layer*37)%100
        ctx.fillRect(i*54-20,500-46-layer*-16-seed*(1-layer*.3),30+seed*.36,200)
      }
    }
    // Shard, Gherkin, dome.
    ctx.beginPath()
    for (const [i,[x,y]] of [[1450,520],[1490,190],[1502,190],[1548,520]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
    ctx.ellipse(1690,470,36,130,0,Math.PI,0)
    ctx.ellipse(1870,430,60,62,0,Math.PI,0)
    ctx.fill()
    ctx.fillRect(1865,320,10,60)
    // The Eye.
    ctx.strokeStyle = '#6a3f92'
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.arc(520,330,150,0,7)
    ctx.stroke()
    ctx.lineWidth = 3
    for (let i=0;i<14;i++) {
      const angle = i/14*Math.PI*2
      ctx.beginPath()
      ctx.moveTo(520,330)
      ctx.lineTo(520+Math.cos(angle)*150,330+Math.sin(angle)*150)
      ctx.stroke()
      ctx.fillStyle = '#ffe08a'
      ctx.beginPath()
      ctx.arc(520+Math.cos(angle)*158,330+Math.sin(angle)*158,9,0,7)
      ctx.fill()
    }
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.moveTo(440,510)
    ctx.lineTo(520,330)
    ctx.lineTo(600,510)
    ctx.stroke()
    ctx.fillStyle = '#ffd98a'
    for (let i=0;i<150;i++) ctx.fillRect((i*137)%2048,430+((i*53)%70),7,10)
    ctx.fillStyle = '#7a5bc4'
    ctx.fillRect(0,512,2048,256)
    ctx.fillStyle = '#ffb27fcc'
    for (let i=0;i<26;i++) ctx.fillRect(1130-150+((i*61)%90)-i*3,520+i*9,220-(i*37)%120,4)
    ctx.fillStyle = '#ff9db066'
    for (let i=0;i<60;i++) ctx.fillRect((i*211)%2048,524+(i*31)%230,90+(i*17)%80,3)
  })
}

function bigBen(scene: THREE.Scene): void {
  const b = new Scenery(scene)
  b.at(-25,-9,-9.5,{yaw:.5},()=>{
    b.box(0,8,0,3.6,17,3.6,0xb0709a)
    for (const x of [-1.2,-.4,.4,1.2]) b.box(x,8,1.82,.18,16,.08,0x8f558a)
    b.box(0,17.6,0,4.2,3.8,4.2,0xc27fa2)
    for (const yaw of [0,Math.PI/2]) b.at(0,17.6,0,{yaw},()=>{
      b.at(0,0,2.14,{pitch:Math.PI/2},()=>{
        b.cylinder(0,0,0,1.62,1.62,.12,gold,24)
        b.cylinder(0,.06,0,1.42,1.42,.06,0xfff3c8,24,.9)
      })
      b.at(0,0,2.3,{roll:-.5},()=>b.box(0,.5,0,.14,1.1,.05,navy))
      b.at(0,0,2.3,{roll:1.2},()=>b.box(0,.34,0,.16,.75,.05,navy))
    })
    b.box(0,19.8,0,4.5,.5,4.5,gold)
    b.cylinder(0,21.4,0,2.7,1.5,2.8,0x6d4a94,4)
    b.cylinder(0,24.6,0,1.5,.06,3.8,0x6d4a94,4)
    b.box(6.6,2.5,-.4,9.6,6,3.4,0xa3648f)
    for (let i=0;i<7;i++) {
      b.cylinder(2.6+i*1.35,6.4,.9,.34,.05,2.2,0x8f558a,5)
      b.box(2.6+i*1.35,3.2,1.34,.5,2.6,.06,0xffd98a,.75)
    }
  })
  b.finish(scene).layers.set(unshadowedLayer)
}

/** One bay of tall arched window, drawn facing +Z. */
function archedWindow(s: Scenery): void {
  const half = bay/2, w = 1.42, sill = .5, spring = 3, steps = 8
  const arc = Array.from({length:steps+1},(_,i)=>{
    const angle = Math.PI/2*(1-i/steps)
    return [Math.cos(angle)*w,spring+Math.sin(angle)*w] as const
  })
  s.merged(()=>{
    s.prism([[w,0],[half,0],[half,top],[0,top],...arc],-.2,.4,emerald)
    s.prism([[-w,0],...arc.map(([x,y])=>[-x,y] as const).reverse(),[0,top],[-half,top],[-half,0]],-.2,.4,emerald)
    s.box(0,sill/2,0,w*2,sill,.4,emerald)
  })
  s.box(0,sill+.03,.12,w*2+.24,.08,.5,cream)
  for (let i=0;i<steps*2;i++) {
    const a = Math.PI*i/steps/2, b = Math.PI*(i+1)/steps/2, outer = w+.15
    s.prism([[Math.cos(a)*w,spring+Math.sin(a)*w],[Math.cos(a)*outer,spring+Math.sin(a)*outer],[Math.cos(b)*outer,spring+Math.sin(b)*outer],[Math.cos(b)*w,spring+Math.sin(b)*w]],.2,.07,gold)
  }
  for (const side of [-1,1]) {
    s.box(side*(w+.075),(sill+spring)/2,.235,.15,spring-sill,.07,gold)
    s.box(side*half,top/2,.26,.5,top,.16,cream)
    s.box(side*half,top-.5,.3,.62,.3,.24,gold)
    s.box(side*half,.2,.3,.62,.4,.24,gold)
    // Curtain, gathered at the tie.
    for (let fold=0;fold<4;fold++) {
      const x = side*(w-.02-fold*.11)
      s.prism([[x-.06,.55],[x+.06,.55],[x+.06-side*0,1.7],[x+.07,spring+.5],[x-.07,spring+.5],[x-.06,1.7]],.26+fold%2*.03,.07,fold%2 ? red : crimson)
    }
    s.box(side*(w-.18),1.72,.36,.46,.09,.06,gold)
  }
  for (const x of [-.47,.47]) s.box(x,(sill+spring+1.2)/2,0,.05,spring+1.2-sill,.06,navy)
  for (const y of [1.3,2.15,spring]) s.box(0,y,0,w*2,y===spring ? .1 : .05,.06,navy)
  for (const angle of [-.7,0,.7]) s.at(0,spring,0,{roll:angle},()=>s.box(0,.7,0,.05,1.4,.06,navy))
}

function bar(s: Scenery,scene: THREE.Scene): void {
  s.at(right-.06,0,-16.4,{yaw:-Math.PI/2},()=>{
    s.box(0,2.1,-.02,9.6,4.2,.12,wood)
    for (const x of [-3.2,0,3.2]) {
      s.box(x,2.3,.05,2.7,2.5,.04,0xffc98a,.55)
      for (let shelf=0;shelf<4;shelf++) {
        s.box(x,1.14+shelf*.62,.2,2.7,.05,.32,gold)
        if (shelf===3) continue
        for (let i=0;i<12;i++) s.at(x-1.2+i*.218,1.17+shelf*.62,.2,{scale:1+((i*5+shelf)%4)*.12},()=>bottle(s,[0x2f8a5c,0xc23a3a,0x3d72d8,gold,0x9c4fc0][(i*3+shelf+x*2)%5 | 0]))
      }
      s.at(x,3.62,.06,{},()=>s.prism([[-1.5,-.14],[1.5,-.14],[1.2,.34],[.4,.56],[-.4,.56],[-1.2,.34]],0,.12,gold))
    }
    for (const x of [-4.8,-1.6,1.6,4.8]) s.box(x,2.1,.16,.3,4.2,.4,0x6b3424)
    // Counter.
    s.box(0,.55,1.36,9,1.1,.5,0x6b3424)
    s.box(0,1.13,1.36,9.3,.08,.72,cream)
    s.box(0,.14,1.64,9,.07,.07,gold)
    for (let i=0;i<9;i++) s.box(-4+i,.6,1.62,.74,.7,.04,emerald)
    for (const x of [-3.4,-2.2,2.4,3.6]) {
      s.cylinder(x,.38,2.1,.04,.05,.74,gold,8)
      s.cylinder(x,.78,2.1,.21,.21,.1,red,12)
      s.cylinder(x,.03,2.1,.2,.16,.05,gold,12)
    }
  })
  s.sign('OPEN BAR · CLOSED BOOKS',right-.24,4.62,-16.4,5.6,.62,navy,gold,-Math.PI/2,.8)
  for (const [z,kind] of [[-13.4,'glasses'],[-15,'lamp'],[-17.6,'glasses'],[-19.4,'vase']] as const) fragile(scene,kind,right-1.42,1.18,z)
}

const shaking: Stance = {expression:'grin',pose:{leftX:.12,leftY:.3,leftZ:.24,rightX:-.12,rightY:.42,rightZ:.24,leftElbow:.7,rightElbow:.7,chestRoll:.12}}
const cowering: Stance = {expression:'shocked',feet:{spread:.15,forward:.3,height:0},pose:{hipY:-.36,chestPitch:.2,leftX:.22,leftY:.22,leftZ:.14,rightX:-.22,rightY:.22,rightZ:.14,leftGrip:0,rightGrip:0,leftElbow:1,rightElbow:1}}
const facePlant: Stance = {expression:'out',feet:{spread:.14,forward:.34,height:0},pose:{hipY:-.42,hipPitch:.1,chestPitch:.92,headPitch:1,headRoll:.5,leftX:.24,leftY:.04,leftZ:.36,rightX:-.24,rightY:.04,rightZ:.36,leftTwist:1,rightTwist:1}}
const recital: Stance = {expression:'smug',feet:{spread:.12,forward:.4,height:0},pose:{hipY:-.38,chestPitch:.26,chestRoll:.1,headPitch:-.24,headRoll:-.14,leftX:.2,leftY:-.2,leftZ:.46,rightX:-.2,rightY:-.14,rightZ:.46,leftTwist:1,rightTwist:1,leftGrip:.1,rightGrip:.1}}
const toasting: Stance = {expression:'grin',pose:{rightX:-.3,rightY:.34,rightZ:.26,rightGrip:1,leftX:.3,leftY:-.36,leftZ:.12,chestRoll:-.06,headPitch:-.1}}

function guests(scene: THREE.Scene): void {
  for (const [look,stance,x,z,yaw] of [
    [looks.waiter,shaking,right-.95,-16.2,-Math.PI/2],[looks.consultant,cowering,-5.3,-10.5,1.9],[looks.director,facePlant,-5.4,-17.2,1.3],
    [looks.ceo,toasting,5.7,-5.6,-1.2],[looks.oliver,cowering,5.4,-1.4,-1.7],[looks.vp,facePlant,5.6,-25.2,-1.5],[looks.brad,recital,1.35,-29.9,-1.45],
  ] as const) {
    const guest = statue(look,stance)
    guest.position.set(x,z===-29.9 ? .36 : 0,z)
    guest.rotation.y = yaw
    scene.add(guest)
  }
}

/** Bandstand at the far end, under a round window. */
function bandstand(s: Scenery,scene: THREE.Scene): void {
  s.box(0,.18,-29.6,8.4,.36,4.4,wood)
  s.box(0,.38,-29.6,8.5,.05,4.5,gold)
  s.box(0,.2,-27.36,8.4,.26,.04,crimson)
  s.at(-.4,.4,-30,{yaw:.12},()=>{
    s.prism([[-1.1,0],[1.05,0],[1.05,.5],[.5,1.2],[-.3,1.5],[-1.1,1.4]].map(([x,y])=>[x,y] as const),.62,.34,navy)
    s.at(0,1,0,{pitch:-Math.PI/2},()=>s.prism([[-1.1,-.3],[1.05,-.3],[1.05,.2],[.4,1.1],[-.4,1.35],[-1.1,1.25]],-.42,.4,navy))
    s.at(-1.08,1,-.4,{roll:.95},()=>s.at(1,0,0,{pitch:-Math.PI/2},()=>s.prism([[-1,-.5],[1,-.5],[1,0],[.4,.8],[-.4,1],[-1,.9]],-.02,.05,0x2c3f80)))
    s.box(1.16,.72,.02,.3,.08,1.1,cream)
    for (let i=0;i<12;i++) if (i%7!==2) s.box(1.12,.78,-.46+i*.085,.18,.05,.04,navy)
    for (const [x,z] of [[-.9,.2],[.9,.2],[-.6,-1]]) s.cylinder(x,.3,z,.05,.08,.62,gold,8)
  })
  s.at(0,3.3,back+.16,{},()=>{
    s.at(0,0,0,{pitch:Math.PI/2},()=>{
      s.cylinder(0,0,0,1.92,1.92,.1,gold,28)
      s.cylinder(0,.06,0,1.7,1.7,.06,0xffc27a,28,.9)
    })
    for (let i=0;i<12;i++) s.at(0,0,.12,{roll:i*Math.PI/6},()=>s.box(0,.86,0,.07,1.62,.05,navy))
    s.at(0,0,.12,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.42,.42,.07,gold,16))
  })
  for (const side of [-1,1]) {
    for (let fold=0;fold<7;fold++) s.cylinder(side*(4.6-fold*.3),2.6,back+.42,.19,.15,5.2,fold%2 ? red : crimson,8)
    s.box(side*3.7,2.1,back+.62,2.2,.12,.12,gold)
    s.at(side*3.4,.4,-28.6,{},()=>plantPot(s))
  }
  s.box(0,top-.36,back+.5,10,.72,.3,crimson)
  s.box(0,top-.74,back+.62,10,.08,.12,gold)
  s.sign('LIVE MUSIC UNTIL WE CLOSE',0,top-.36,back+.68,5,.5,crimson,gold,0,.6)
  fragile(scene,'vase',-1.1,1.44,-30.1,0,1.2)
  fragile(scene,'glasses',.2,1.44,-30)
}

function shellOfTheRoom(s: Scenery): void {
  const middle = (front+back)/2, length = front-back
  s.mat(0,0,middle,right-left+.4,length,0xffd9bc)
  for (let row=0;row<length/1.5;row++) for (let i=row%2;i<10;i+=2) s.mat(left+.75+i*1.5,.002,front-.75-row*1.5,1.5,1.5,0xe88f9a)
  s.mat(-.1,.005,middle,3.3,length,crimson)
  for (const x of [-1.6,1.4]) s.mat(x,.008,middle,.12,length,gold)
  for (let z=front-bay/2;z>back;z-=bay) s.at(left,0,z,{yaw:Math.PI/2},()=>archedWindow(s))
  const near = doorway.z+doorway.width/2, far = doorway.z-doorway.width/2
  s.merged(()=>{
    s.box(right+.1,top/2,(front+near)/2,.2,top,front-near,emerald)
    s.box(right+.1,top/2,(far+back)/2,.2,top,far-back,emerald)
    s.box(right+.1,(top+doorway.height)/2,doorway.z,.2,top-doorway.height,doorway.width,emerald)
  })
  for (const [from,to] of [[front,near],[far,back]]) {
    s.box(right-.03,.5,(from+to)/2,.1,1,from-to,cream)
    s.box(right-.05,1.03,(from+to)/2,.14,.08,from-to,gold)
  }
  s.box(right-.05,top-.3,middle,.16,.24,length,gold)
  s.box(0,top/2,back-.1,right-left+.6,top,.2,wine)
  s.box(0,top/2,front+.1,right-left+.6,top,.2,wine)
  s.box(0,top+.1,middle,right-left+.6,.2,length,0xb06cc0)
  for (let z=front;z>back;z-=bay) s.box(.2,top-.14,z,right-left,.28,.3,gold)
  for (const x of [-2.4,2.8]) s.box(x,top-.11,middle,.24,.22,length,gold)
}

function tastingRoomDoor(s: Scenery,scene: THREE.Scene): Curtains {
  const {z,width,height} = doorway
  s.at(right-.02,0,z,{yaw:-Math.PI/2},()=>{
    for (const side of [-1,1]) {
      s.box(side*(width/2+.12),height/2,.02,.24,height,.3,gold)
      s.box(side*(width/2+.12),height+.02,.04,.34,.2,.4,cream)
    }
    s.box(0,height+.22,.04,width+.8,.36,.4,crimson)
    s.box(0,height+.03,.06,width+.8,.07,.42,gold)
    for (let i=0;i<13;i++) s.cylinder(-1.44+i*.24,height-.02,.2,.09,.07,.16,i%2 ? red : crimson,7)
    s.box(0,height+.92,.02,4,.66,.12,navy)
  })
  s.sign('THE TASTING ROOM →',right-.1,height+.92,z,3.8,.5,navy,gold,-Math.PI/2,.8)
  return new Curtains(scene,{x:right+.06,z,yaw:-Math.PI/2,width},b=>{
    for (let fold=0;fold<7;fold++) b.cylinder(-.558+fold*.186,height/2,fold%2*.05,.13,.11,height,fold%2 ? red : crimson,8)
    b.box(0,.09,.04,1.3,.07,.3,gold)
  })
}

function houseRules(side: number): THREE.CanvasTexture {
  return painted(256,380,ctx=>{
    ctx.fillStyle = side<0 ? '#23a184' : '#7b3a86'
    ctx.fillRect(0,0,256,380)
    ctx.fillStyle = '#fff0d6'
    ctx.textAlign = 'center'
    ctx.font = '56px Anton, sans-serif'
    for (const [i,line] of (side<0 ? ['NO','LAPTOPS','EXCEPT','YOURS'] : ['TIPS','ARE NOT','CARRIED','INTEREST']).entries()) ctx.fillText(line,128,92+i*78,216)
  })
}

const portraits: readonly (readonly [title: string,color: string])[] = [['OUR FOUNDER','#3d72d8'],['HIS LAWYER','#7a4fd0'],['THEIR YACHT','#2fa58c']]

function portrait([title,color]: typeof portraits[number]): THREE.CanvasTexture {
  return painted(256,320,ctx=>{
    ctx.fillStyle = color
    ctx.fillRect(0,0,256,320)
    sunRays(ctx,128,150,300,14,'#ffffff2e')
    ctx.fillStyle = '#1c2a5c'
    if (title==='THEIR YACHT') {
      ctx.beginPath()
      for (const [i,[x,y]] of [[30,180],[226,180],[190,226],[64,226]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
      ctx.fill()
      ctx.fillStyle = '#fff3dc'
      ctx.beginPath()
      for (const [i,[x,y]] of [[120,60],[120,170],[50,170]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
      ctx.fill()
      ctx.fillRect(130,80,8,96)
    } else {
      ctx.beginPath()
      ctx.ellipse(128,262,86,66,0,Math.PI,0)
      ctx.fill()
      ctx.fillStyle = '#ffbd8a'
      ctx.beginPath()
      ctx.ellipse(128,138,42,54,0,0,7)
      ctx.fill()
      ctx.fillStyle = '#eef0ff'
      ctx.beginPath()
      ctx.ellipse(128,100,48,30,0,Math.PI,0)
      ctx.fill()
      ctx.fillRect(104,158,48,12)
      ctx.fillStyle = '#1c2a5c'
      ctx.fillRect(102,126,18,7)
      ctx.fillRect(136,126,18,7)
    }
    ctx.fillStyle = '#ffc338'
    ctx.fillRect(0,264,256,56)
    ctx.fillStyle = '#1c2a5c'
    ctx.font = '40px Anton, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(title,128,307,230)
  })
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function dining(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const picture = london()
  backdrop(scene,picture,270,101,{x:-66,y:16,z:-62,yaw:Math.PI/2})
  backdrop(scene,picture,270,101,{x:-122,y:16,z:-150})
  bigBen(scene)
  shellOfTheRoom(s)
  bar(s,scene)
  bandstand(s,scene)
  const curtains = tastingRoomDoor(s,scene)
  for (const [i,z] of [-1,-5.6,-26.6].entries()) {
    s.box(right-.06,2.7,z,.1,1.86,1.5,gold)
    s.panel(portrait(portraits[i]),right-.12,2.7,z,1.34,1.7,-Math.PI/2,.35)
  }
  for (const [stop,group] of posts.entries()) for (const [index,post] of group.entries()) {
    const toward = {x:Math.sin(post.yaw),z:Math.cos(post.yaw)}
    if (post.stance==='desk') {
      s.at(post.x+toward.x*.56,0,post.z+toward.z*.56,{yaw:post.yaw},()=>{
        if ((stop+index)%2) banquette(s,1.72,stop ? 0x3d72d8 : crimson,gold)
        else flippedTable(s,wood,gold,stop*2+index)
      })
    } else if (post.stance!=='open') {
      const side = post.stance==='left' ? -1 : 1
      const {x,z} = ahead(stops[stop],post.right+side*1.24*spread(),beat.encounters[stop].posts[index][1]-.5)
      s.at(x,0,z,{},()=>{
        column(s,1,.8,top,cream,gold)
        s.box(0,1.86,.42,.72,1.02,.05,gold)
      })
      s.panel(houseRules(side),x,1.86,z+.455,.62,.92,0,.35)
    }
  }
  for (const [i,[x,z]] of ([[-4.9,1.2],[-4.8,-7.8],[-4.9,-11.8],[-4.7,-16.2],[-4.4,-21.4],[4.6,1.8],[4.9,-2.6],[4.7,-6.6],[3.9,-26.2]] as const).entries()) {
    s.at(x,0,z,{},()=>{
      laidTable(s,.78,i%2 ? cream : 0xff8f8a,i%2 ? emerald : gold,i)
      for (const turn of [i*.7,i*.7+2.6]) s.at(Math.sin(turn)*1.15,0,Math.cos(turn)*1.15,{yaw:turn+Math.PI},()=>diningChair(s,i%2 ? crimson : emerald))
    })
    if (i%3) fragile(scene,'glasses',x+.3,.8,z+.34)
  }
  // The table for one, still laid, beside the way in.
  s.at(-1.6,0,1,{},()=>{ laidTable(s,.5,cream,gold,1); s.at(0,.79,.2,{},()=>candle(s,.1)) })
  for (const [x,z] of [[6.4,2.8],[6.4,-9.6],[-5.9,-25.6],[6.3,-27.4]]) fragile(scene,'plant',x,0,z,0,1.4)
  guests(scene)
  s.dress()
  for (const z of [-3,-11,-18.6,-23.4]) {
    const light = chandelier()
    light.position.set(0,z<-20 ? 4.1 : 3.7,z)
    light.scale.setScalar(1.15)
    scene.add(light)
  }
  const pieces = new Map<number,SetPiece>([[1,new Roller(champagneCart(),stops[1],5.2,.9,0,-1)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  const fires = flambes(scene,beat,track)
  scene.background = new THREE.Color(0x4a4fc0)
  scene.fog = new THREE.Fog(0xe08fae,24,90)
  const way = endOf(path)
  return {
    lighting:sunset,view:track,floor:()=>0,
    passage:{way:()=>way,seen:unveiled-.05-beat.duration,light:[-1.2,1.2]},cues:[[unveiled,'slide']],
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      curtains.animate((rail-unveiled)/.9)
      for (const fire of fires) fire.animate(rail,seconds)
    },
    piece:encounter=>pieces.get(encounter),
  }
}

function champagneCart(): THREE.Group {
  const cart = drinksCart()
  cart.add(assembled(b=>{
    for (let tier=0;tier<4;tier++) for (let i=0;i<4-tier;i++) for (let k=0;k<4-tier;k++) {
      const x = (i-(3-tier)/2)*.13, z = (k-(3-tier)/2)*.13, y = 1.38+tier*.17
      b.cylinder(x,y,z,.02,.055,.09,0xffe08a,8,.35)
      b.cylinder(x,y-.08,z,.008,.008,.08,0xe6f1ff,5)
    }
    b.box(0,1.28,0,.62,.03,.62,gold)
  }))
  return cart
}
