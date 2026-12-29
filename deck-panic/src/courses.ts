import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { SwingDoors } from './doors'
import { fragile, plantPot } from './furniture'
import { assembled, dessertTower, Toppler } from './pieces'
import { InkMaterial, shadowOnlyLayer, unshadowedLayer } from './render/ink'
import { painted } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { calm, endOf, follow, placePosts, stride, type Knot, type PlacedPost, type SetPiece, type Stage, type View } from './stage'
import { diningChair, flambes, laidTable } from './tableware'

const eye = 1.6
const fov = 58
const half = 6.2
const front = 6
const back = -28
const top = 4.5
const goboHeight = 4
/** Opening that matches the curtained doorway in the dining room. */
const entrance = {x:.4,width:2.6,height:3.2}
/** The pass stops short of the right wall, to leave room for the kitchen's swing doors. */
const passEnd = 3.2
const passHalf = (half+passEnd)/2
const passMiddle = (passEnd-half)/2
const kitchenDoor = {x:4.6,width:2,height:2.4}
/** Rail second at which the player barges through them. */
const doorsAt = 20.4

const navy = 0x2c2f6c
const plum = 0xa8559a
const cream = 0xfff0d6
const gold = 0xffc338
const magenta = 0xe0529c
const teal = 0x2fd0c0
const red = 0xf5384f
const wood = 0x7d4030

const spotlights: Lighting = {
  sun:[.2,.93,.32],sunColor:0xffd9b0,sunStrength:1.16,skyShade:0x9088d2,groundShade:0x9468b4,rim:0x7ff0e4,
  shafts:.2,ceiling:goboHeight+.1,bloom:.42,saturation:1.1,shadowReach:12,
  lamps:[[4.4,2.2,-15.4,4.4],[0,2.4,-26,5]],
}

const path: readonly Knot[] = [
  {at:0,x:entrance.x,z:front+.2,yaw:0,stride},{at:2.6,x:1,z:0,yaw:.74,pitch:.01},{at:4.1,x:2.3,z:-2.6,yaw:.46},{at:5.8,x:1.8,z:-5.6,yaw:.16},{at:8,x:.1,z:-7.9,yaw:-.2},
  {at:10.2,x:-1.1,z:-9.6,yaw:-.76,pitch:.01},{at:13.6,x:-1.6,z:-14.6,yaw:-.26},{at:15.6,x:-.9,z:-17,yaw:0},{at:18,x:0,z:-19,yaw:0},
  {at:19.25,x:2.6,z:-21.2,yaw:-.44},{at:20.3,x:4.4,z:-23.6,yaw:-.12},{at:21.9,x:kitchenDoor.x,z:back-.1,yaw:0,stride},
]

const tankLength = 10
const tankMiddle = -6.6

function tankWater(): THREE.CanvasTexture {
  return painted(1280,440,ctx=>{
    const water = ctx.createLinearGradient(0,0,0,440)
    for (const [stop,color] of [[0,'#8ff5e6'],[.4,'#33c3d8'],[1,'#2a62c4']] as const) water.addColorStop(stop,color)
    ctx.fillStyle = water
    ctx.fillRect(0,0,1280,440)
    ctx.fillStyle = '#eafff64a'
    for (let i=0;i<9;i++) {
      ctx.beginPath()
      ctx.moveTo(60+i*150,0)
      ctx.lineTo(130+i*150,0)
      ctx.lineTo(20+i*150,440)
      ctx.lineTo(-90+i*150,440)
      ctx.fill()
    }
    for (let i=0;i<22;i++) {
      const x = i*62+(i*37)%30, tall = 60+(i*53)%130
      ctx.fillStyle = ['#ff7d8f','#ffb35c','#9c5fd0','#2f8fa8'][i%4]
      ctx.beginPath()
      ctx.moveTo(x-26,440)
      ctx.bezierCurveTo(x-50,440-tall*.6,x-8,440-tall*.7,x,440-tall)
      ctx.bezierCurveTo(x+14,440-tall*.7,x+44,440-tall*.5,x+28,440)
      ctx.fill()
    }
    ctx.fillStyle = '#ffe2a6'
    ctx.beginPath()
    ctx.moveTo(0,440)
    for (let x=0;x<=1280;x+=80) ctx.quadraticCurveTo(x-40,396+(x*3)%22,x,412)
    ctx.lineTo(1280,440)
    ctx.fill()
  })
}

/** The loan shark. He is the only guest who is relaxed. */
function shark(): THREE.Group {
  return assembled(b=>{
    b.prism([[-1.5,.1],[-1.2,-.12],[-.4,-.36],[.7,-.3],[1.3,0],[.9,.22],[.2,.4],[-.8,.24],[-1.2,.16]],-.03,.06,0x6f86d8,.55)
    b.prism([[-.3,-.35],[.7,-.3],[1.25,-.02],[.4,-.14]],.031,.01,0xf4f1ff,.7)
    b.prism([[-.05,.36],[.35,.34],[-.12,.8]],-.03,.06,0x6f86d8,.55)
    b.prism([[-1.42,.06],[-1.2,.08],[-1.72,.62]],-.03,.06,0x6f86d8,.55)
    b.prism([[-1.42,.04],[-1.72,-.34],[-1.2,.02]],-.03,.06,0x6f86d8,.55)
    b.prism([[.1,-.3],[.42,-.3],[-.1,-.72]],.02,.05,0x5870c4,.55)
    b.box(.92,.1,.045,.09,.09,.02,navy)
    b.box(.92,.17,.05,.2,.035,.02,navy)
    b.prism([[.62,-.3],[.76,-.3],[.8,-.62],[.69,-.76],[.58,-.62]],.05,.03,red,.6)
    for (let i=0;i<4;i++) b.prism([[.86+i*.09,-.06],[.94+i*.09,-.06],[.9+i*.09,-.13]],.05,.015,cream,.9)
  })
}

const fishColors = [0xffc338,0xff7d5c,0xf4f1ff,0xe0529c]

class Aquarium {
  private readonly shark = shark()
  private readonly school: THREE.Group[]
  private readonly tank = new THREE.Group()

  constructor(scene: THREE.Scene,s: Scenery) {
    this.tank.position.set(-half+.12,2.15,tankMiddle)
    this.tank.rotation.y = Math.PI/2
    this.school = Array.from({length:12},(_,i)=>assembled(b=>{
      b.prism([[-.16,0],[-.02,-.1],[.14,-.02],[.16,.02],[-.02,.11]],-.01,.02,fishColors[i%4],.7)
      b.prism([[-.14,0],[-.27,-.09],[-.27,.09]],-.01,.02,fishColors[i%4],.7)
      b.box(.08,.025,.012,.025,.025,.008,navy)
    }))
    this.tank.add(this.shark,...this.school)
    this.tank.traverse(node=>node.layers.set(unshadowedLayer))
    scene.add(this.tank)
    s.panel(tankWater(),-half+.04,2.15,tankMiddle,tankLength,3.3,Math.PI/2,.88)
    s.at(-half+.1,0,tankMiddle,{yaw:Math.PI/2},()=>{
      s.box(0,.25,.1,tankLength+.5,.5,.5,navy)
      s.box(0,.52,.16,tankLength+.6,.08,.62,gold)
      s.box(0,3.98,.1,tankLength+.5,.4,.5,navy)
      s.box(0,3.78,.16,tankLength+.6,.06,.62,gold)
      for (const side of [-1,1]) s.box(side*(tankLength/2+.12),2.1,.1,.26,3.5,.5,navy)
      for (const x of [-tankLength/6,tankLength/6]) s.box(x,2.1,.3,.1,3.3,.06,navy)
    })
    s.sign('PLEASE DO NOT FEED THE LENDERS',-half+.4,4,tankMiddle,4.6,.28,navy,gold,Math.PI/2,.8)
    this.animate(0)
  }

  animate(seconds: number): void {
    const clock = calm.matches ? 3 : seconds
    const lap = clock*.16
    const heading = Math.cos(lap)>=0 ? 1 : -1
    this.shark.position.set(Math.sin(lap)*3.4,.42+Math.sin(clock*.9)*.12,.14)
    this.shark.scale.set(heading,1+Math.sin(clock*4)*.02,1)
    for (const [i,fish] of this.school.entries()) {
      const swim = clock*(.22+(i%4)*.05)+i*1.9
      fish.position.set(Math.sin(swim)*4.5,-1.05+(i*.37%1)*2.3+Math.sin(clock*1.7+i)*.08,.1+(i%3)*.02)
      fish.scale.set(Math.cos(swim)>=0 ? 1 : -1,1,1)
    }
  }
}

/** Light through a stencil, so each table sits in its own spot. */
function gobo(scene: THREE.Scene,spots: readonly { x: number; z: number; radius: number }[]): void {
  // It ends with the room, because the ones before and after it have their own light.
  const sheet = new THREE.Shape([[-12,-front],[12,-front],[12,1.7-back],[-12,1.7-back]].map(([x,y])=>new THREE.Vector2(x,y)))
  const [sx,sy,sz] = spotlights.sun
  for (const {x,z,radius} of spots) {
    const hole = new THREE.Path()
    hole.absarc(x+sx/sy*goboHeight,-(z+sz/sy*goboHeight),radius,0,Math.PI*2,true)
    sheet.holes.push(hole)
  }
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(sheet,24),new InkMaterial())
  mesh.rotation.x = -Math.PI/2
  mesh.position.y = goboHeight
  mesh.layers.set(shadowOnlyLayer)
  scene.add(mesh)
}

const dishes: readonly (readonly [name: string,price: string])[] = [
  ['AIR','£85'],['FOAM OF SYNERGY','£110'],['A SINGLE PEA','£95'],['REGRET, ON ICE','£140'],['DECONSTRUCTED BILL','£900'],['SMOKE','£70'],['GARNISH ONLY','£65'],['LEFTOVERS, 2008','£320'],
]

/** Gallery plinth with one very small dish. */
function plinth(s: Scenery,post: PlacedPost,serial: number): void {
  const [name,price] = dishes[serial%dishes.length]
  const accent = [magenta,teal,gold][serial%3]
  const x = post.x+Math.sin(post.yaw)*.58, z = post.z+Math.cos(post.yaw)*.58
  s.at(x,0,z,{yaw:post.yaw},()=>{
    s.prism([[-.62,.1],[.62,.1],[.8,.94],[.8,1.06],[-.8,1.06],[-.8,.94]],-.28,.56,0xf0dcd0)
    s.box(0,.05,0,1.18,.1,.5,accent,.9)
    s.box(0,1.08,0,1.64,.05,.62,navy)
    s.box(0,.62,.29,.86,.36,.02,navy)
    s.box(0,.4,.29,1.1,.02,.02,accent,.6)
    s.cylinder(-.46,1.12,.02,.22,.24,.03,0xf4f1ff,18)
    s.cylinder(-.46,1.16,.02,.035,.02,.05,[0x57c07a,magenta,gold][serial%3],7)
    s.at(.42,1.1,.02,{yaw:-.2},()=>s.prism([[-.16,0],[.16,0],[.12,.24],[-.12,.24]],-.01,.02,accent))
  })
  s.sign(`${name} ${price}`,x+Math.sin(post.yaw)*.305,.66,z+Math.cos(post.yaw)*.305,.8,.16,navy,gold,post.yaw,.7)
}

function menuBoard(): THREE.CanvasTexture {
  return painted(512,720,ctx=>{
    ctx.fillStyle = '#232f70'
    ctx.fillRect(0,0,512,720)
    ctx.fillStyle = '#ffc338'
    ctx.textAlign = 'center'
    ctx.font = '70px Anton, sans-serif'
    ctx.fillText('19 COURSES',256,96)
    ctx.fillRect(60,122,392,6)
    for (const [i,[name,price]] of dishes.entries()) {
      ctx.fillStyle = i%2 ? '#8ff5e6' : '#fff0d6'
      ctx.font = '42px Anton, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(name,40,190+i*58,310)
      ctx.textAlign = 'right'
      ctx.fillText(price,472,190+i*58)
    }
    ctx.fillStyle = '#ff7d8f'
    ctx.textAlign = 'center'
    ctx.font = '36px Anton, sans-serif'
    ctx.fillText('SERVICE CHARGE: YES',256,676)
  })
}

const reaching: Stance = {expression:'focus',feet:{spread:.12,forward:0,height:0},pose:{chestPitch:-.12,leftX:.12,leftY:.4,leftZ:.4,rightX:-.3,rightY:-.1,rightZ:.34,rightGrip:1,headPitch:-.3}}
const plating: Stance = {expression:'focus',pose:{chestPitch:.5,headPitch:.3,leftX:.18,leftY:-.28,leftZ:.4,rightX:-.1,rightY:-.2,rightZ:.46,leftTwist:1,rightTwist:1,rightPoint:1}}
const fainting: Stance = {expression:'wince',feet:{spread:.15,forward:.42,height:0},pose:{hipY:-.4,chestPitch:-.34,headPitch:-.4,headRoll:.3,leftX:.42,leftY:-.42,leftZ:-.06,rightX:-.18,rightY:.24,rightZ:.1,rightElbow:.8}}
const squinting: Stance = {expression:'worried',feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.4,chestPitch:.3,headPitch:.2,leftX:.2,leftY:-.18,leftZ:.42,rightX:-.12,rightY:-.02,rightZ:.38,rightGrip:.9}}

function wineWall(s: Scenery,scene: THREE.Scene): void {
  const middle = -15.6, length = 11
  s.at(half-.06,0,middle,{yaw:-Math.PI/2},()=>{
    s.box(0,2.1,0,length,3.9,.1,0xff9a6a,.42)
    const cell = .92
    for (let row=0;row<4;row++) for (let i=0;i<12;i++) {
      const x = (i-5.5)*cell, y = .28+cell*(row+.5)
      for (const lean of [-1,1]) s.at(x,y,.18,{roll:lean*Math.PI/4},()=>s.box(0,0,0,.05,cell*1.4,.22,wood))
    }
    for (let row=0;row<9;row++) for (let i=-6;i<=6;i++) {
      const x = (i+(row%2)*.5)*cell, y = .42+row*cell/2
      if (Math.abs(x)>length/2-.3 || y>3.9) continue
      s.at(x,y,.24,{pitch:Math.PI/2},()=>{
        s.cylinder(0,0,0,.1,.1,.16,[0x2f8a5c,0x8a2f52,0x2f8a5c,0x3d5ac4][(i*3+row*5+40)%4],10)
        s.cylinder(0,.1,0,.045,.045,.06,[gold,red,cream][(i+row+20)%3],8)
      })
    }
    for (const side of [-1,1]) s.box(side*(length/2+.1),2.2,.2,.4,4.4,.5,navy)
    s.box(0,4.2,.2,length+.6,.6,.5,navy)
    s.box(0,.14,.2,length+.6,.28,.5,navy)
    s.box(0,3.88,.4,length,.06,.12,gold)
    // Library ladder on its rail.
    s.at(2.9,0,.7,{pitch:-.14},()=>{
      for (const x of [-.24,.24]) s.box(x,1.9,0,.06,3.8,.07,gold)
      for (let i=0;i<10;i++) s.box(0,.3+i*.37,0,.44,.045,.06,gold)
    })
  })
  s.sign('PAIRS WELL WITH ANOTHER BOTTLE',half-.33,4.2,middle,5.6,.42,navy,gold,-Math.PI/2,.8)
  const sommelier = statue(looks.waiter,reaching)
  sommelier.position.set(half-.94,1.02,middle+2.9)
  sommelier.rotation.y = Math.PI/2
  scene.add(sommelier)
}

/** A bright slot into the kitchen, which is where this is all heading. */
function thePass(s: Scenery,scene: THREE.Scene): void {
  const z = back, x0 = passMiddle, length = passHalf*2
  s.box(x0,.5,z+.5,length,1,.7,navy)
  s.box(x0,1.03,z+.56,length,.08,.9,cream)
  s.box(x0,.86,z+.87,length,.05,.03,gold)
  s.box(x0,3.66,z+.3,length,1.7,.5,plum)
  s.box(x0,2.8,z+.5,length,.1,.6,gold)
  s.box(x0,2.4,z-1.6,length,3.2,.1,0xffdca0,.62)
  s.box(passEnd-.05,top/2,z-.55,.1,top,2.2,plum)
  for (let i=0;i<7;i++) s.box(-half+.7+i*1.36,1.86,z-1.5,.06,1.7,.06,0xf0a860,.5)
  for (const y of [1.62,2.2]) {
    s.box(x0,y,z-1.4,length,.05,.3,0xc98a5a)
    for (let i=0;i<13;i++) s.cylinder(-5.4+i*.67,y+.13,z-1.4,.13,.15,.2+(i%3)*.04,[0xe08a4c,0xd3daf4,0xe08a4c][i%3],10)
  }
  for (let i=0;i<6;i++) {
    const x = -4.7+i*1.3
    s.box(x,2.5,z+.6,.025,.5,.025,gold)
    s.cylinder(x,2.22,z+.6,.2,.06,.18,red,12)
    s.cylinder(x,2.12,z+.6,.13,.13,.03,0xffe7a8,12,1)
    s.glow(x,2.05,z+.7,.7,.6,0xffa04a,.4)
  }
  s.sign('NO SUBSTITUTIONS · NO WEEKENDS',x0,3.6,z+.57,7,.6,0x7a3a80,gold,0,.7)
  for (const [x,stance] of [[-4.2,plating],[-1.7,plating],[1.6,plating]] as const) {
    const cook = statue(looks.chef,stance)
    cook.position.set(x,.12,z-.35)
    scene.add(cook)
  }
  for (const [x,kind] of [[-3.4,'cloche'],[-2.6,'cloche'],[-.4,'cloche'],[.5,'bottles'],[2.6,'cloche'],[-5.2,'cloche']] as const) fragile(scene,kind,x,1.07,z+.62)
}

function critics(): THREE.CanvasTexture {
  return painted(640,480,ctx=>{
    ctx.fillStyle = '#fff0d6'
    ctx.fillRect(0,0,640,480)
    ctx.fillStyle = '#e0529c'
    ctx.fillRect(0,0,640,104)
    ctx.fillStyle = '#ffffff'
    ctx.font = '76px Anton, sans-serif'
    ctx.fillText('RAVE REVIEWS',34,82,572)
    for (const [i,[stars,quote]] of ([[5,'“TINY.”'],[5,'“I FELT NOTHING.”'],[1,'“STILL HUNGRY.” — YOU']] as const).entries()) {
      const y = 132+i*114
      ctx.fillStyle = '#ffc338'
      for (let star=0;star<5;star++) {
        ctx.globalAlpha = star<stars ? 1 : .28
        ctx.beginPath()
        for (let k=0;k<10;k++) {
          const angle = k*Math.PI/5-Math.PI/2, radius = k%2 ? 8 : 19
          ctx[k ? 'lineTo' : 'moveTo'](56+star*44+Math.cos(angle)*radius,y+20+Math.sin(angle)*radius)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = '#2c2f6c'
      ctx.font = '50px Anton, sans-serif'
      ctx.fillText(quote,34,y+92,572)
    }
  })
}

/** Where the food comes out, and where nobody in a suit has any business going in. */
function serviceDoors(s: Scenery,scene: THREE.Scene): SwingDoors {
  const {x,width,height} = kitchenDoor
  const left = x-width/2, right = x+width/2
  s.merged(()=>{
    s.box((passEnd+left)/2,top/2,back-.02,left-passEnd,top,.16,plum)
    s.box((right+half)/2,top/2,back-.02,half-right,top,.16,plum)
    s.box(x,(top+height)/2,back-.02,width,top-height,.16,plum)
  })
  for (const side of [-1,1]) s.box(x+side*(width/2+.05),height/2,back+.03,.1,height,.24,0xd3daf4)
  s.box(x,height+.05,back+.03,width+.2,.1,.24,0xd3daf4)
  s.box(x,.01,back-.04,width,.03,.24,gold)
  s.box(x,3.02,back+.1,2.5,.6,.1,navy)
  s.sign('STAFF ONLY · SO, YOU',x,3.02,back+.16,2.36,.42,navy,teal,0,.9)
  return new SwingDoors(scene,{x,z:back-.02,width},(b,side)=>{
    b.box(0,height/2,0,width/2-.01,height-.02,.06,0xd3daf4)
    b.box(0,.34,0,width/2-.08,.5,.08,0x8f9ad2)
    b.box(-side*.3,1.1,0,.2,.34,.09,0x8f9ad2)
    b.at(0,1.62,0,{pitch:Math.PI/2},()=>{
      b.cylinder(0,0,0,.25,.25,.09,0x8f9ad2,18)
      b.cylinder(0,0,0,.2,.2,.11,0xffdca0,18,.9)
    })
  })
}

function room(s: Scenery): void {
  const middle = (front+back)/2, length = front-back
  s.mat(0,0,middle,half*2+.2,length,0xb092d0)
  for (let z=front-1;z>back;z-=2) s.mat(0,.002,z,half*2,.05,0x8468b4)
  for (let x=-half+.2;x<half;x+=2) s.mat(x,.002,middle,.05,length,0x8468b4)
  for (const side of [-1,1]) {
    s.box(side*(half+.1),top/2,middle,.2,top,length,plum)
    s.box(side*(half-.03),.1,middle,.08,.2,length,gold)
  }
  const {x,width,height} = entrance
  const left = x-width/2, right = x+width/2
  s.merged(()=>{
    s.box((left-half)/2,top/2,front+.1,left+half,top,.2,plum)
    s.box((right+half)/2,top/2,front+.1,half-right,top,.2,plum)
    s.box(x,(top+height)/2,front+.1,width,top-height,.2,plum)
  })
  s.box(x,0,front+.1,width,.03,.3,gold)
  s.box(0,top+.1,middle,half*2+.4,.2,length,0x6f62b4)
  for (let z=front-1.6;z>back;z-=3.2) s.box(0,top-.12,z,half*2,.24,.16,navy)
  for (const x of [-3.1,0,3.1]) s.box(x,top-.26,middle,.12,.06,length,gold)
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function courses(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const s = new Scenery(scene)
  room(s)
  const aquarium = new Aquarium(scene,s)
  wineWall(s,scene)
  thePass(s,scene)
  const doors = serviceDoors(s,scene)
  s.panel(menuBoard(),-half+.12,2.3,-16.6,1.9,2.7,Math.PI/2,.6)
  s.box(-half+.05,2.3,-16.6,.08,2.86,2.06,gold)
  s.panel(menuBoard(),half-.12,2.3,-5,1.9,2.7,-Math.PI/2,.6)
  s.box(half-.05,2.3,-5,.08,2.86,2.06,gold)
  s.panel(critics(),half-.12,2.2,-24.9,2.5,1.88,-Math.PI/2,.55)
  s.box(half-.05,2.2,-24.9,.08,2.04,2.66,gold)

  const spots = posts.flat().map(({x,z,yaw})=>({x:x+Math.sin(yaw)*.3,z:z+Math.cos(yaw)*.3,radius:1.24}))
  const tables: readonly (readonly [number,number])[] = [[4.4,2.2],[4.5,-1.6],[4.4,-6.8],[-4.6,-11.6],[-4.4,-15],[-4.5,-19.4],[4.4,-20.4],[-4.6,-23.6]]
  for (const [x,z] of tables) spots.push({x,z,radius:1.2})
  // Spots must clear their neighbours, because overlapping holes break the stencil.
  const lit = spots.filter((spot,i)=>spots.slice(0,i).every(other=>Math.hypot(other.x-spot.x,other.z-spot.z)>other.radius+spot.radius+.02))
  gobo(scene,lit)
  for (const {x,z,radius} of lit) {
    s.cylinder(x,.004,z,radius+.12,radius+.12,.006,gold,28)
    s.cylinder(x,.007,z,radius+.04,radius+.04,.008,0xf0c4c8,28)
    s.glow(x,top-.3,z,.9,.7,0xffe0a8,.35)
    s.cylinder(x,top-.34,z,.17,.12,.26,navy,10)
    s.cylinder(x,top-.48,z,.13,.13,.03,0xfff0c8,10,1)
  }
  let serial = 0
  for (const group of posts) for (const post of group) {
    if (post.stance!=='desk') continue
    plinth(s,post,serial++)
    fragile(scene,'cloche',post.x+Math.sin(post.yaw)*.58,1.1,post.z+Math.cos(post.yaw)*.58,0,.95)
  }
  for (const [i,[x,z]] of tables.entries()) {
    s.at(x,0,z,{},()=>{
      laidTable(s,.74,i%2 ? magenta : 0xf4f1ff,i%2 ? gold : teal,i)
      for (const turn of [i,i+2.7]) s.at(Math.sin(turn)*1.1,0,Math.cos(turn)*1.1,{yaw:turn+Math.PI},()=>diningChair(s,i%2 ? teal : magenta))
    })
  }
  for (const [look,stance,x,z,yaw] of [
    [looks.director,fainting,4.4,-.4,Math.PI-.4],[looks.ceo,squinting,3.3,-6.4,1.7],[looks.vp,squinting,-3.5,-15.3,-1.4],[looks.consultant,fainting,-3.6,-19.9,-1.9],
  ] as const) {
    const guest = statue(look,stance)
    guest.position.set(x,0,z)
    guest.rotation.y = yaw
    scene.add(guest)
  }
  for (const [x,z] of [[5.6,3.6],[-5.6,.6],[-5.6,-26.2],[-5.6,-13.2]]) s.at(x,0,z,{scale:1.25},()=>plantPot(s,0x23a184))
  s.dress()

  const pieces = new Map<number,SetPiece>([[1,new Toppler(dessertTower(),frozen(track,beat,1),6,1.3)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  const fires = flambes(scene,beat,track)
  scene.background = new THREE.Color(0x5a4a9c)
  scene.fog = new THREE.Fog(0x9a6cc0,18,62)
  const way = endOf(path)
  return {
    lighting:spotlights,view:track,floor:()=>0,
    passage:{way:()=>way,seen:doorsAt-.05-beat.duration,light:[-1.2,.8]},cues:[[doorsAt,'burst']],
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      aquarium.animate(seconds)
      doors.animate(rail-doorsAt)
      for (const fire of fires) fire.animate(rail,seconds)
    },
    piece:encounter=>pieces.get(encounter),
  }
}

function frozen(view: (rail: number,seconds: number,out: View) => void,beat: Beat,stop: number): View {
  const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
  view(beat.encounters[stop].at,0,out)
  return out
}
