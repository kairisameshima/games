import * as THREE from 'three'
import { airliner, apron, concourseHalf, concourseTop, surroundings, terminal } from './airfield'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { assembled } from './pieces'
import { unshadowedLayer } from './render/ink'
import { fillShape, painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { brow, calm, endOf, follow, placePosts, stride, type Knot, type PlacedPost, type Stage, type View } from './stage'

const eye = 1.62
const fov = 60
const half = 7.4
const front = 7
const foot = -1.6
const head = -16.6
const rise = 6.6
const back = -33
const top = 14.2
const lane = 2.2
/** Middle of the concourse that opens in the left wall of the landing. */
const turning = -27.2

const navy = 0x1c2a5c
const cream = 0xfbf1ec
const white = 0xf6f2ff
const chili = 0xd4473f
const red = 0xf5384f
const gold = 0xffc338
const teal = 0x24a79c
const coral = 0xff8a5c
const violet = 0x8a6fd8

const atrium: Lighting = {
  sun:[.55,.55,.55],sunColor:0xffe0bc,sunStrength:1.16,skyShade:0x9aa0ec,groundShade:0x9276c4,rim:0xffc28a,
  shafts:.2,ceiling:top-1,bloom:.38,saturation:1.14,shadowReach:14,
  lamps:[[0,8.4,-24,6]],
}

const path: readonly Knot[] = [
  {at:0,x:0,z:front+.2,stride},{at:3.2,x:0,z:-.2,pitch:.24},{at:6.2,x:0,z:-3.6,pitch:.26},{at:9.2,x:0,z:-7.4,pitch:.25},
  {at:12.8,x:0,z:-13.2,pitch:.16},{at:14.8,x:0,z:-16.8,pitch:.03},{at:16.8,x:0,z:-19.4,pitch:.03},{at:17.9,x:-1.9,z:-21.4,yaw:.55},
  {at:19.2,x:-4.6,z:-24.2,yaw:1.05},{at:20.4,x:-half-.35,z:turning+1.6,yaw:Math.PI/2,stride},
]

function climb(z: number): number {
  return rise*Math.min(1,Math.max(0,(foot-z)/(foot-head)))
}

/** The same for the rider's eye, eased on to the first step and off the last. */
function carried(z: number): number {
  return rise/(foot-head)*(brow(z-head,.8)-brow(z-foot,.8))
}

const treads = 34

function flight(s: Scenery,x: number,seed: number): void {
  const run = (foot-head)/treads, height = rise/treads
  for (let i=0;i<treads;i++) {
    s.box(x,height*(i+1)/2,foot-run*(i+.5),1.72,height*(i+1),run,i%2 ? 0xa8b2ea : 0x8f9ad8)
    s.box(x,height*(i+1)+.004,foot-run*i-.03,1.72,.012,.06,gold)
  }
  const middle = (foot+head)/2, length = Math.hypot(foot-head,rise), pitch = Math.atan2(rise,foot-head)
  for (const side of [-1,1]) s.at(x+side*1,rise/2+.42,middle,{pitch},()=>{
    s.box(0,-.1,0,.26,1,length,seed ? teal : chili)
    s.box(0,.47,0,.34,.12,length+1.1,navy)
    s.box(0,.54,0,.1,.03,length+1.1,red)
    for (let i=0;i<9;i++) s.box(side*-.135,-.05,(i/8-.5)*(length-1.4),.02,.5,.9,seed ? 0x1c8a84 : 0xb93a40)
  })
}

/** Full-height mural: the only honest chart in the building. */
function mural(): THREE.CanvasTexture {
  return painted(1536,768,ctx=>{
    ctx.fillStyle = '#ff8a5c'
    ctx.fillRect(0,0,1536,768)
    sunRays(ctx,760,620,1700,26,'#ffc33877')
    // Bear on the left, bull on the right.
    fillShape(ctx,'#6a4fc0',[[60,768],[90,470],[190,330],[330,290],[350,230],[400,220],[420,270],[520,262],[545,220],[595,236],[590,300],[640,380],[690,430],[650,480],[560,490],[520,620],[560,768]])
    fillShape(ctx,'#4a3aa0',[[60,768],[150,560],[330,470],[440,520],[430,768]])
    fillShape(ctx,'#24a79c',[[980,768],[940,560],[880,500],[850,430],[900,390],[930,300],[860,250],[850,160],[910,220],[1010,262],[1100,262],[1190,220],[1250,160],[1240,250],[1170,300],[1300,360],[1440,480],[1490,768]])
    fillShape(ctx,'#1c8a84',[[1100,768],[1150,560],[1330,500],[1430,600],[1470,768]])
    fillShape(ctx,'#fff3dc',[[560,360],[604,350],[596,378]])
    fillShape(ctx,'#fff3dc',[[930,350],[980,336],[976,366]])
    ctx.strokeStyle = '#fff3dc'
    ctx.lineWidth = 26
    ctx.lineJoin = 'miter'
    ctx.beginPath()
    for (const [i,[x,y]] of [[0,700],[260,610],[420,680],[700,470],[820,560],[1120,300],[1260,390],[1536,60]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
    ctx.stroke()
  })
}

function stands(scene: THREE.Object3D): void {
  surroundings(scene,terminal.escalator,[1])
  const b = new Scenery(scene)
  b.mat(0,apron,-60,180,110,0xb9b8e6)
  // A jumbo parked so close it seems to be reading the signs.
  b.at(0,9.7,-23.4,{yaw:-Math.PI/2,scale:1.5},()=>airliner(b,0,red))
  b.finish(scene).layers.set(unshadowedLayer)
}

/** The left wall, with nine terminals' worth of corridor starting halfway along the landing. */
function leftWall(s: Scenery): void {
  const x = -half-.2, ceiling = rise+concourseTop
  const from = turning+concourseHalf, to = turning-concourseHalf
  s.merged(()=>{
    s.box(x,top/2,(front+from)/2,.3,top,front-from,coral)
    s.box(x,top/2,(to+back)/2,.3,top,to-back,coral)
    s.box(x,rise/2,turning,.3,rise,from-to,coral)
    s.box(x,(ceiling+top)/2,turning,.3,top-ceiling,from-to,coral)
  })
  for (const z of [from,to]) s.box(-half-.02,rise+concourseTop/2,z,.4,concourseTop,.34,gold)
  s.box(-half-.02,ceiling+.14,turning,.4,.34,from-to+.34,gold)
  s.box(-half-.02,ceiling+.9,turning,.24,1.04,9.4,navy)
  s.sign('CONCOURSE F · GATES F61–F87 · RUN',-half+.12,ceiling+.9,turning,9,.8,navy,gold,Math.PI/2,.85)
  // Threshold, and a branch of the runner that leads through it.
  s.box(x,rise-.01,turning,.5,.05,from-to,gold)
  s.mat((-2.7-half)/2,rise+.008,turning,half-2.7,4.4,chili)
  for (const side of [-2.2,2.2]) s.mat((-2.7-half)/2,rise+.012,turning+side,half-2.7,.14,gold)
}

/** Round pod of help that nobody has ever received. */
function helpPod(s: Scenery,post: PlacedPost,serial: number): void {
  const color = [teal,violet,chili][serial%3]
  s.at(post.x+Math.sin(post.yaw)*.52,post.y,post.z+Math.cos(post.yaw)*.52,{yaw:post.yaw},()=>{
    s.cylinder(0,.52,0,.86,.98,1.04,color,18)
    s.cylinder(0,1.08,0,1.06,1.06,.08,cream,18)
    s.cylinder(0,.08,0,.92,.9,.16,navy,18)
    s.cylinder(0,.94,0,.985,.985,.06,gold,18)
    s.at(0,.56,.99,{},()=>{
      s.at(0,0,0,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.25,.25,.1,cream,18))
      s.box(0,-.05,.06,.08,.2,.02,color)
      s.box(0,.12,.06,.08,.07,.02,color)
    })
    for (const side of [-1,1]) s.at(side*.56,.54,.74,{yaw:side*.65},()=>{
      s.box(0,0,0,.36,.44,.03,navy)
      for (let i=0;i<3;i++) s.box(0,.12-i*.11,.02,.26,.035,.01,i ? cream : gold)
    })
  })
}

/** Slides folded into planes, which is the best use anyone has found for them. */
class PaperPlanes {
  private readonly planes: THREE.Group[]

  constructor(scene: THREE.Scene) {
    this.planes = Array.from({length:18},(_,i)=>{
      const plane = assembled(b=>{
        const color = [0xfffdf6,0xffe27a,0xffb3b9,0xbfe9ff][i%4]
        b.polygon([[0,0,.9],[-.62,.16,-.5],[0,0,-.5]],color)
        b.polygon([[0,0,.9],[0,0,-.5],[.62,.16,-.5]],color)
        b.polygon([[0,0,.9],[0,0,-.5],[-.62,.16,-.5]],color)
        b.polygon([[0,0,.9],[.62,.16,-.5],[0,0,-.5]],color)
        b.polygon([[0,0,.9],[0,-.3,-.5],[0,0,-.5]],0xd7dcf2)
        b.polygon([[0,0,.9],[0,0,-.5],[0,-.3,-.5]],0xd7dcf2)
        b.box(0,2.4,0,.012,4.8,.012,navy)
      })
      const z = -1-((i*29)%100)/100*24
      // Over the landing they hang higher, clear of the last fight.
      plane.position.set(((i*37)%100)/100*10-5,(z<-12 ? 11.4 : 8.6)+((i*53)%100)/100*(z<-12 ? 1.6 : 2.9),z)
      plane.scale.setScalar(.9+(i%3)*.25)
      scene.add(plane)
      return plane
    })
    this.animate(0)
  }

  animate(seconds: number): void {
    const clock = calm.matches ? 0 : seconds
    for (const [i,plane] of this.planes.entries()) plane.rotation.set(-.12,i*1.7+Math.sin(clock*.3+i)*.7,Math.sin(clock*.5+i*2)*.1)
  }
}

const dragging: Stance = {expression:'worried',feet:{spread:.13,forward:.24,height:0},pose:{chestPitch:.3,leftX:.3,leftY:-.34,leftZ:-.2,leftGrip:1,rightX:-.24,rightY:-.16,rightZ:.3,headPitch:-.24}}
const onCall: Stance = {expression:'shout',pose:{leftX:.2,leftY:.16,leftZ:.08,leftElbow:.8,rightX:-.46,rightY:.06,rightZ:.34,rightGrip:0,chestPitch:-.04}}
const givingUp: Stance = {expression:'out',feet:{spread:.15,forward:.42,height:-.1},pose:{hipY:-.52,chestPitch:.4,headPitch:.5,leftX:.2,leftY:-.3,leftZ:.4,rightX:-.2,rightY:-.3,rightZ:.4}}
const wavingOff: Stance = {expression:'smug',pose:{rightX:-.34,rightY:.3,rightZ:.2,rightGrip:0,leftX:.3,leftY:-.4,leftZ:.1}}

function floor(_x: number,z: number): number { return climb(z) }

function track(rail: number,_seconds: number,out: View): void {
  follow(path,rail,eye,fov,out)
  const height = carried(out.z)
  out.y += height
  // A footfall per step, only while climbing.
  if (!calm.matches) out.y += Math.abs(Math.sin(out.z*7.2))*.035*THREE.MathUtils.smoothstep(Math.min(height,rise-height),0,.5)
}

export function escalator(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,floor)
  const s = new Scenery(scene)
  const length = front-back, middle = (front+back)/2
  s.mat(0,0,(front+foot)/2-2,half*2+.6,front-foot+4,0xfbe9da)
  for (let i=0;i<4;i++) for (let k=0;k<7;k++) if ((i+k)%2) s.mat(-half+1+k*2.1,.003,front-1-i*2.1,2.1,2.1,0xf0c4b0)
  for (const x of [-lane,0,lane]) flight(s,x,x ? 1 : 0)
  // Upper floor.
  s.box(0,rise-.15,(head+back)/2-.02,half*2+.6,.3,head-back,cream)
  s.mat(0,rise+.006,(head+back)/2,5.4,head-back,chili)
  for (const x of [-2.7,2.7]) s.mat(x,rise+.01,(head+back)/2,.14,head-back,gold)
  for (const side of [-1,1]) {
    const x = side*(half+3.4)/2
    s.box(x,rise+.5,head+.04,half-3.4,.9,.1,0xbfd4ff)
    s.box(x,rise+.98,head+.04,half-3.3,.1,.16,navy)
    s.box(x,rise-.2,head+.1,half-3.3,.5,.16,gold)
    s.box(x,(rise-.4)/2,head-1.2,half-3.4,rise-.4,.3,side<0 ? violet : teal)
  }
  s.sign('BAGGAGE CLAIM: NOT OUR FAULT',-5.4,3.1,head-.98,3.4,.42,violet,cream,0,.5)
  s.sign('ARRIVALS: UNLIKELY',5.4,3.1,head-.98,3.2,.42,teal,cream,0,.5)
  // Mural on the left, glass on the right.
  leftWall(s)
  s.panel(mural(),-half+.02,5.6,-9.4,20,10,Math.PI/2,.3)
  s.box(-half,.5,middle,.2,1,length,navy)
  for (let z=front;z>back-.1;z-=2.6) s.box(half+.1,top/2,z,.2,top,.2,white)
  for (const y of [.4,3.6,6.8,10,13.2]) s.box(half+.1,y,middle,y===.4 ? .5 : .12,y===.4 ? .8 : .12,length,y===.4 ? cream : navy)
  // Front wall, open where the tunnel comes in.
  for (const side of [-1,1]) s.box(side*(half+4.6)/2,top/2,front+.1,half-4,top,.2,cream)
  s.box(0,(top+5.4)/2,front+.1,8.6,top-5.4,.2,cream)
  s.mat(0,.006,(front+foot)/2+.1,2.1,front-foot+.2,chili)
  for (const x of [-1.05,1.05]) s.mat(x,.01,(front+foot)/2+.1,.1,front-foot+.2,gold)
  // Back wall is one big window with the jumbo behind it.
  for (let x=-half;x<=half+.1;x+=half/4) s.box(x,(rise+top)/2,back,.16,top-rise,.2,white)
  for (const y of [rise+.3,rise+4.4]) s.box(0,y,back,half*2,y>rise+1 ? .14 : .6,.24,navy)
  for (let z=front;z>back;z-=3.6) {
    s.box(0,top-.2,z,half*2+.4,.5,.3,white)
    for (const x of [-half/2,half/2]) s.box(x,top-.2,z-1.8,.2,.3,3.4,gold)
  }
  s.box(0,top+.6,middle,half*2+.6,.2,length,0x9fb0f4)
  // Departures arch across the head of the stairs.
  s.box(0,rise+4.5,head-.6,half*2,1.15,.4,navy)
  s.box(0,rise+3.86,head-.6,half*2,.1,.5,gold)
  s.sign('DEPARTURES · DO NOT LOOK BACK',0,rise+4.5,head-.38,9,.76,navy,gold,0,.85)
  s.at(0,rise+3.1,head-.6,{},()=>s.at(0,0,0,{pitch:Math.PI/2},()=>{ s.cylinder(0,0,0,.6,.6,.2,navy,22); s.cylinder(0,.11,0,.5,.5,.04,cream,22,.5) }))
  for (const [roll,size,color] of [[-2.8,.3,navy],[.35,.42,red]] as const) s.at(0,rise+3.1,head-.45,{roll},()=>s.box(0,size/2,0,.06,size,.02,color))
  // The joke at the bottom, right where the player starts.
  for (const side of [-1,1]) s.at(side*1.05,0,.2,{},()=>{
    s.at(0,.5,.12,{pitch:-.2},()=>s.box(0,0,0,.7,1,.04,gold))
    s.at(0,.5,-.12,{pitch:.2},()=>s.box(0,0,0,.7,1,.04,gold))
  })
  const outside = new THREE.Group()
  scene.add(outside)
  stands(outside)
  for (const [i,post] of posts[2].entries()) {
    helpPod(s,post,i)
    if (i!==1) fragile(scene,i ? 'vase' : 'monitorBack',post.x+Math.sin(post.yaw)*.5+(i ? .5 : -.5),post.y+1.12,post.z+Math.cos(post.yaw)*.5,post.yaw,.9)
  }
  s.sign('INFORMATION: BEHIND A PAYWALL',0,rise+2.9,back+4.6,5,.46,navy,gold,0,.8)
  s.box(0,rise+2.9,back+4.53,5.3,.66,.1,navy)
  for (const x of [-2.2,2.2]) s.box(x,rise+5.4,back+4.53,.05,4.6,.05,navy)
  for (const [x,z] of [[-6.2,-20.4],[6.2,-20.6],[-3.4,-32],[6,-30.8]]) fragile(scene,'plant',x,rise,z,0,1.6)
  for (const [x,z] of [[-6.2,1.6],[6.3,-.6]]) s.at(x,0,z,{scale:1.5},()=>plantPot(s))
  for (const [x,y,z] of [[-5.4,0,-2],[5.2,0,2.4],[4.4,rise,-27.8],[-4.4,rise,-30.6]]) fragile(scene,'suitcase',x,y,z,x)
  for (const [look,stance,x,z,yaw] of [
    [looks.traveller,dragging,5.4,-1.6,-2.4],[looks.oliver,givingUp,-5.2,.6,.8],[looks.director,onCall,-4.6,head-1,.4],[looks.waiter,wavingOff,4.8,head-1,-.5],
    [looks.ceo,onCall,5.2,-28.6,-2.2],[looks.traveller,givingUp,-3,-30.8,1.8],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,climb(z),z)
    person.rotation.y = yaw
    scene.add(person)
  }
  s.dress()
  const planes = new PaperPlanes(scene)
  const signs = lowSigns(scene,beat,track,({y})=>y+3.2)
  scene.background = new THREE.Color(0x5b8fe8)
  scene.fog = new THREE.Fog(0xf4d8d0,30,130)
  const way = endOf(path,rise)
  return {
    lighting:atrium,view:track,floor,outside,
    // The landing's left wall shades the start of the concourse, so the hall stands until the cart is past that.
    passage:{way:()=>way,light:[-2,1.4],gone:5},
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      planes.animate(seconds)
      for (const sign of signs) sign.animate(rail)
    },
  }
}
