import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { cloud, crest, dawn, tower } from './city'
import { SwingDoors } from './doors'
import { column, fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { assembled, chandelier, Dropper } from './pieces'
import type { Builder } from './render/builder'
import { unshadowedLayer } from './render/ink'
import { fillShape, painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { ahead, endOf, follow, placePosts, spread, stride, type Knot, type PlacedPost, type SetPiece, type Stage, type View } from './stage'

const eye = 1.62
const fov = 58
const half = 8
const front = 7
const back = -31.5
const top = 6.2
/** Way in from the lift, through the left wall. */
const entrance = {z:4,width:2.8,height:2.4}
/** Way out to the roof, and the rail second at which the player goes through it without approval. */
const exit = {width:3,height:3.3}
const doorsAt = 22
/** From here on the right wall is solid, because the helipad stands on the roof next to it. */
const glassEnds = -24.5

const navy = 0x232f6e
const cream = 0xfff0dc
const gold = 0xffc338
const red = 0xf5384f
const crimson = 0xc23a58
const teal = 0x24a79c
const violet = 0x7a5fd0
const walnut = 0xa85a3a
const bronze = 0xd98a4a

const firstLight: Lighting = {
  sun:[.78,.38,.42],sunColor:0xffd2a0,sunStrength:1.18,skyShade:0x9690e6,groundShade:0x9c66b4,rim:0xffb27a,
  shafts:.14,bloom:.4,saturation:1.15,shadowReach:13,
  lamps:[[-5.4,3,-18,5.4],[0,4,-11,5],[0,2.8,-29,5]],
}

/** The last fight's desk stands in the middle, so the way out leads between it and the right-hand column. */
const detour = (.6+3.54*spread())/2
const path: readonly Knot[] = [
  {at:0,x:-half-.3,z:entrance.z,yaw:-Math.PI/2,stride},{at:1.4,x:-4.5,z:3.5,yaw:-1.35},{at:3,x:-1.8,z:0,yaw:-.7,pitch:.02},{at:5.8,x:-2.6,z:-4.6,yaw:-.16},{at:8.6,x:-.3,z:-8.2,yaw:.2},
  {at:11,x:2.2,z:-10.8,yaw:.7,pitch:.03},{at:14.2,x:3.1,z:-15.4,yaw:.2},{at:16.6,x:1.7,z:-18,yaw:.03},{at:19.4,x:0,z:-20,yaw:0,pitch:.02},
  {at:20.9,x:detour,z:-23.8,yaw:-.14},{at:21.8,x:detour*.8,z:-26.6,yaw:.24},{at:23.6,x:0,z:back-.1,yaw:0,stride},
]

/** The deal so far, updated live and wrong. */
function dealWall(): THREE.CanvasTexture {
  return painted(1536,640,ctx=>{
    ctx.fillStyle = '#141d4a'
    ctx.fillRect(0,0,1536,640)
    ctx.strokeStyle = '#2c3f86'
    ctx.lineWidth = 3
    for (let x=0;x<1536;x+=96) ctx.strokeRect(x,0,1,640)
    for (let y=40;y<640;y+=80) ctx.strokeRect(0,y,1536,1)
    ctx.fillStyle = '#ffc338'
    ctx.font = '96px Anton, sans-serif'
    ctx.fillText('PROJECT ATLAS',44,118)
    ctx.fillStyle = '#fff3dc'
    ctx.font = '168px Anton, sans-serif'
    ctx.fillText('$4.7B',44,310)
    ctx.fillStyle = '#7dffb0'
    ctx.font = '58px Anton, sans-serif'
    ctx.fillText('▲ SYNERGIES 47%',44,392)
    ctx.fillStyle = '#ff7d8a'
    ctx.fillText('▼ SLEEP 100%',44,470)
    for (let i=0;i<13;i++) {
      ctx.fillStyle = i===12 ? '#f5384f' : i%2 ? '#2fc9b2' : '#3d72d8'
      const tall = 60+i*i*2.4
      ctx.fillRect(690+i*62,560-tall,46,tall)
    }
    ctx.strokeStyle = '#ffc338'
    ctx.lineWidth = 14
    ctx.beginPath()
    for (let i=0;i<13;i++) ctx[i ? 'lineTo' : 'moveTo'](713+i*62,500-i*i*2.5+Math.sin(i*2)*16)
    ctx.stroke()
    ctx.fillStyle = '#f5384f'
    ctx.fillRect(0,576,1536,64)
    ctx.fillStyle = '#ffffff'
    ctx.font = '44px Anton, sans-serif'
    ctx.fillText('SIGNING 09:00  ·  DRAFT 47  ·  FINAL_FINAL_V2  ·  DO NOT PRINT  ·  PRINTING…',36,624,1470)
  })
}

function founder(): THREE.CanvasTexture {
  return painted(480,640,ctx=>{
    ctx.fillStyle = '#c23a58'
    ctx.fillRect(0,0,480,640)
    sunRays(ctx,240,300,700,20,'#ffc33855')
    fillShape(ctx,'#232f6e',[[40,640],[70,470],[190,400],[290,400],[410,470],[440,640]])
    fillShape(ctx,'#fff3dc',[[190,400],[240,520],[290,400]])
    fillShape(ctx,'#f5384f',[[226,420],[254,420],[264,540],[240,580],[216,540]])
    // The bull half of the partnership.
    fillShape(ctx,'#a8623a',[[160,210],[320,210],[300,350],[270,420],[210,420],[180,350]])
    fillShape(ctx,'#fff0dc',[[160,220],[80,190],[40,90],[110,150],[170,170]])
    fillShape(ctx,'#fff0dc',[[320,220],[400,190],[440,90],[370,150],[310,170]])
    fillShape(ctx,'#7d4427',[[200,350],[280,350],[270,420],[210,420]])
    ctx.strokeStyle = '#ffc338'
    ctx.lineWidth = 9
    ctx.beginPath()
    ctx.arc(240,418,26,.2,Math.PI-.2)
    ctx.stroke()
    fillShape(ctx,'#1b2142',[[186,262],[226,274],[222,288],[186,280]])
    fillShape(ctx,'#1b2142',[[294,262],[254,274],[258,288],[294,280]])
  })
}

/** Seen from behind: a wall of leather with the firm's opinion of itself on it. */
function wingChair(s: Builder,color: number): void {
  s.prism([[-.54,.16],[.54,.16],[.64,.62],[.62,1.12],[.42,1.36],[-.42,1.36],[-.62,1.12],[-.64,.62]],-.13,.26,color)
  s.prism([[-.42,.3],[.42,.3],[.5,.64],[.48,1.06],[.34,1.24],[-.34,1.24],[-.48,1.06],[-.5,.64]],.131,.02,gold)
  s.prism([[-.38,.34],[.38,.34],[.46,.64],[.44,1.04],[.31,1.2],[-.31,1.2],[-.44,1.04],[-.46,.64]],.14,.03,color)
  s.at(0,.82,.17,{},()=>crest(s,.24,color,gold,.05))
  for (const side of [-1,1]) {
    s.box(side*.58,.56,-.4,.16,.5,.76,color)
    s.box(side*.58,.82,-.4,.2,.06,.8,gold)
  }
  s.box(0,.44,-.4,1,.2,.72,color)
  s.cylinder(0,.24,-.3,.07,.07,.28,navy,10)
  for (let i=0;i<5;i++) s.at(Math.sin(i*1.257)*.2,.08,-.3+Math.cos(i*1.257)*.2,{yaw:i*1.257},()=>s.box(0,0,0,.07,.07,.42,navy))
}

/** A slab of boardroom table, still set for a meeting that began on Tuesday. */
function tableSection(s: Scenery,post: PlacedPost,serial: number): void {
  s.at(post.x+Math.sin(post.yaw)*.62,0,post.z+Math.cos(post.yaw)*.62,{yaw:post.yaw},()=>{
    s.prism([[-.86,.1],[.86,.1],[.98,.92],[-.98,.92]],-.3,.6,walnut)
    s.box(0,.05,0,1.6,.1,.5,gold)
    s.box(0,.97,0,2.16,.12,.92,0x8a3f34)
    s.box(0,1.04,0,2.1,.03,.86,0xc9734a)
    s.box(0,.86,.31,1.86,.04,.02,gold)
    s.at(0,.5,.3,{},()=>crest(s,.25,navy,gold,.04))
    for (const side of [-1,1]) s.box(side*.6,.5,.305,.4,.46,.02,0x8a3f34)
    s.box(.5,1.13,.1,.42,.14,.3,cream)
    s.box(.5,1.23,.1,.38,.06,.27,[red,teal,violet][serial%3])
    s.box(-.52,1.1,.26,.36,.1,.03,gold)
    s.box(-.52,1.1,.28,.28,.05,.01,navy)
  })
}

/** Charging bull in bronze. Interns polish it. It has never once helped. */
function bull(s: Builder): void {
  s.merged(()=>{
    s.at(0,1.5,0,{pitch:Math.PI/2-.12},()=>{
      s.cylinder(0,0,0,.72,.62,2,bronze,12)
      s.cylinder(0,1.1,0,.62,.4,.5,bronze,12)
    })
    s.at(0,1.62,1.2,{pitch:.5},()=>s.box(0,0,.2,.62,.8,.8,bronze))
    s.at(0,1.34,1.82,{pitch:.66},()=>s.prism([[-.3,.34],[.3,.34],[.2,-.36],[-.2,-.36]],-.2,.42,bronze))
    s.at(0,1.18,2.12,{pitch:.5},()=>s.box(0,-.12,.02,.34,.24,.2,0xb56f38))
  })
  for (const side of [-1,1]) {
    s.at(side*.34,1.68,1.8,{},()=>{
      s.at(side*.16,.06,0,{roll:-side*1.1},()=>s.cylinder(0,.1,0,.1,.07,.34,gold,8))
      s.at(side*.42,.3,.12,{roll:-side*.2,pitch:.3},()=>s.cylinder(0,.1,0,.07,.01,.44,gold,8))
    })
    s.at(side*.4,.62,.74,{pitch:-.24},()=>s.box(0,0,0,.26,1.2,.34,bronze))
    s.at(side*.36,.62,-.8,{pitch:.3},()=>s.box(0,0,0,.26,1.2,.4,bronze))
    for (const z of [.94,-1.02]) s.box(side*.38,.07,z,.3,.14,.36,0x8d5a34)
  }
  s.at(0,2.1,-1.1,{pitch:-.7},()=>s.cylinder(0,.3,0,.05,.03,.9,0xb56f38,6))
  s.at(0,2.42,-1.5,{},()=>s.cylinder(0,0,0,.1,.02,.24,0x8d5a34,6))
}

function bear(s: Builder): void {
  s.merged(()=>{
    s.cylinder(0,1.1,0,.7,.56,1.5,bronze,12)
    s.cylinder(0,2,0,.56,.4,.4,bronze,12)
    s.at(0,2.44,.06,{},()=>{ s.cylinder(0,0,0,.44,.4,.56,bronze,12); s.box(0,-.08,.4,.32,.24,.34,0xb56f38) })
    for (const side of [-1,1]) {
      s.at(side*.28,2.78,.02,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.13,.13,.1,bronze,10))
      s.at(side*.66,1.9,.34,{roll:side*-.5,pitch:-1},()=>s.cylinder(0,.24,0,.2,.16,1,bronze,8))
      s.cylinder(side*.34,.28,.04,.3,.26,.56,bronze,10)
      for (let i=-1;i<=1;i++) s.box(side*.98+i*.07,2.1,.9,.03,.16,.06,cream)
    }
  })
  s.box(0,2.4,.66,.12,.09,.06,navy)
}

function plinth(s: Builder,width: number): void {
  s.box(0,.34,0,width,.68,width,navy)
  s.box(0,.72,0,width+.16,.1,width+.16,gold)
  s.box(0,.06,0,width+.2,.12,width+.2,gold)
}

const applauding: Stance = {expression:'grin',pose:{leftX:.06,leftY:-.04,leftZ:.36,rightX:-.06,rightY:-.02,rightZ:.38,leftGrip:0,rightGrip:0,headPitch:-.08}}
const napping: Stance = {expression:'out',feet:{spread:.14,forward:.5,height:0},pose:{hipY:-.42,chestPitch:-.12,headRoll:.5,headPitch:.2,leftX:.2,leftY:-.42,leftZ:.3,rightX:-.2,rightY:-.42,rightZ:.3}}
const signing: Stance = {expression:'worried',pose:{chestPitch:.42,headPitch:.3,leftX:.18,leftY:-.3,leftZ:.42,rightX:-.1,rightY:-.24,rightZ:.44,rightPoint:1,rightTwist:1}}
const panicking: Stance = {expression:'shocked',pose:{leftX:.22,leftY:.28,leftZ:.06,rightX:-.22,rightY:.28,rightZ:.06,leftElbow:1,rightElbow:1,chestPitch:.1}}

/** Panelling on the left, with the lift doors let into it. */
function leftWall(s: Scenery): void {
  const middle = (front+back)/2, length = front-back
  const {z: at,width,height} = entrance
  const near = at+width/2, far = at-width/2
  s.merged(()=>{
    s.box(-half-.1,top/2,(front+near)/2,.2,top,front-near,walnut)
    s.box(-half-.1,top/2,(far+back)/2,.2,top,far-back,walnut)
    s.box(-half-.1,(top+height)/2,at,.2,top-height,width,walnut)
  })
  for (const z of [near+.1,far-.1]) s.box(-half+.04,height/2+.05,z,.2,height+.1,.2,gold)
  s.box(-half+.04,height+.1,at,.2,.2,width+.4,gold)
  s.box(-half-.1,.01,at,.5,.03,width,gold)
  for (let z=front-1.6;z>back;z-=3.2) {
    if (Math.abs(z-at)>width/2+.3) s.box(-half+.06,2.6,z,.12,4.2,.24,0x8a3f34)
    if (Math.abs(z-1.6-at)>width/2+1.2) s.box(-half+.03,1.1,z-1.6,.06,1.4,2.5,0xc9734a)
  }
  s.box(-half+.05,2,(far-.2+back)/2,.16,.1,far-.2-back,gold)
  s.box(-half+.05,top-.5,middle,.2,.16,length,gold)
}

/** The city, seen through the glass on the right. */
function skyline(outside: THREE.Object3D): void {
  const picture = dawn()
  backdrop(outside,picture,420,184,{x:150,y:18,z:-26,yaw:-Math.PI/2})
  backdrop(outside,picture,420,184,{x:180,y:18,z:-210})
  const b = new Scenery(outside)
  for (let i=0;i<20;i++) {
    const seed = (i*61+17)%100
    tower(b,36+((i*37)%100)*.6,-64,14-i*4.6,9+(seed%4)*2,44+seed*.3+((i*37)%100)*.22,seed,[0x8d6fc8,0xa878c4,0x7560b8,0xc286b8][i%4])
  }
  for (let i=0;i<9;i++) b.at(24+(i%3)*9,-9+(i*5)%7,8-i*6.4,{yaw:-Math.PI/2},()=>cloud(b,0,0,0,1.3+(i%3)*.5))
  b.finish(outside).layers.set(unshadowedLayer)
}

/** Drawn apart from the walls because it casts no shadow. The sun has to get in, and on the roof outside nothing holds it back. */
function roof(scene: THREE.Scene): void {
  const b = new Scenery(scene)
  const middle = (front+back)/2, length = front-back
  b.box(0,top+.1,middle,half*2+.4,.2,length,0x8f78d8)
  for (let z=front-1.2;z>back;z-=2.4) b.box(0,top-.16,z,half*2,.32,.26,0x6b56b8)
  for (const x of [-3.4,3.4]) b.box(x,top-.34,middle,.2,.12,length,gold)
  b.box(half,top-.3,(front+glassEnds)/2,.4,.7,front-glassEnds,navy)
  b.finish(scene).layers.set(unshadowedLayer)
}

function shell(s: Scenery): void {
  const middle = (front+back)/2, length = front-back
  s.mat(0,0,middle,half*2+.4,length,0xffdcc6)
  for (let row=0;row<length/2.2;row++) for (let i=0;i<7;i++) {
    const x = -half+1.4+i*2.2+(row%2)*1.1, z = front-1.1-row*2.2
    if (x<half-1) s.polygon([[x,.003,z+.8],[x+.8,.003,z],[x,.003,z-.8],[x-.8,.003,z]],(row+i)%3 ? 0xf2b9a8 : violet)
  }
  for (const x of [-half+.5,half-.5]) s.mat(x,.004,middle,.2,length,gold)
  // Glass on the right, from the floor to the money.
  const glass = (front+glassEnds)/2, glazed = front-glassEnds
  s.box(half,.14,glass,.4,.28,glazed,navy)
  s.box(half,3.5,glass,.12,.12,glazed,gold)
  for (let z=front;z>=glassEnds;z-=2.4) s.box(half,top/2,z,z%4.8 ? .1 : .24,top,z%4.8 ? .1 : .3,gold)
  s.box(half+.1,top/2,(glassEnds+back)/2,.2,top,glassEnds-back,walnut)
  s.box(half-.05,2,(glassEnds+back)/2,.16,.1,glassEnds-back,gold)
  for (const z of [glassEnds,glassEnds-3.4,back+.2]) s.box(half-.06,top/2,z,.14,top,.3,0x8a3f34)
  s.box(half-.08,3.4,-28,.1,.8,3.2,navy)
  s.sign('EMERGENCY EXIT: RESIGN',half-.14,3.4,-28,3,.6,0x1d7a55,0xffffff,-Math.PI/2,.9)
  leftWall(s)
  s.box(0,top/2,front+.1,half*2+.6,top,.2,walnut)
  // First thing on the right for anyone coming in from the lift.
  s.at(0,0,front,{yaw:Math.PI},()=>{
    for (let i=0;i<5;i++) {
      const x = (i-2)*3.2
      s.box(x+1.6,2.6,.06,.24,4.2,.12,0x8a3f34)
      s.box(x,1.1,.03,2.5,1.4,.06,0xc9734a)
    }
    s.box(0,2,.05,half*2,.1,.16,gold)
    s.box(0,top-.5,.05,half*2,.16,.2,gold)
    s.at(2.4,4.1,.08,{},()=>crest(s,1.05,navy,gold,.08))
    s.box(-2.6,4.05,.06,5,1,.1,navy)
  })
  s.sign('EST. 1869 · REST: TBC',2.6,4.05,front-.13,4.7,.76,navy,gold,Math.PI,.75)
  const seat = founder()
  s.panel(seat,-half+.16,3.3,-3.2,1.9,2.5,Math.PI/2,.3)
  s.box(-half+.08,3.3,-3.2,.12,2.8,2.2,gold)
  const deals = dealWall()
  s.box(-half+.1,3.1,-17.6,.2,4,9.2,navy)
  s.panel(deals,-half+.22,3.1,-17.6,8.8,3.66,Math.PI/2,.88)
  s.box(-half+.2,1,-17.6,.4,.1,9.4,gold)
}

/** Doors to the helipad, held shut by process. */
function farEnd(s: Scenery,scene: THREE.Scene): SwingDoors {
  const z = back
  const {width,height} = exit
  s.merged(()=>{
    for (const side of [-1,1]) s.box(side*(half+.3+width/2)/2,top/2,z-.1,half+.3-width/2,top,.2,violet)
    s.box(0,(top+height)/2,z-.1,width,top-height,.2,violet)
  })
  s.box(0,.01,z-.1,width,.03,.4,gold)
  for (const side of [-1,1]) {
    s.box(side*(width/2+.2),1.9,z+.2,.36,3.8,.4,gold)
    s.box(side*5,2.6,z+.1,2.8,3.6,.1,0x9f7fe0)
    s.box(side*5,2.6,z+.12,2.4,3.2,.1,0x6b56b8)
  }
  s.box(0,3.86,z+.2,4.4,.36,.5,gold)
  s.at(0,4.85,z+.12,{},()=>{
    s.prism(Array.from({length:13},(_,i)=>[Math.cos(i/12*Math.PI)*1.9,-.8+Math.sin(i/12*Math.PI)*1.9] as const),0,.1,0xffc27a,.9)
    for (let i=0;i<7;i++) s.at(0,-.8,.12,{roll:(i-3)*.45},()=>s.box(0,.98,0,.07,1.9,.05,gold))
  })
  s.sign('BOARD APPROVAL REQUIRED',0,3.42,z+.46,3.8,.4,red,cream,0,.7)
  return new SwingDoors(scene,{x:0,z:z+.02,width},(b,side)=>{
    b.box(0,height/2,0,width/2-.01,height-.02,.12,walnut)
    for (const y of [height*.27,height*.73]) for (const face of [-1,1]) b.box(0,y,face*.07,1.1,1.2,.04,0xc9734a)
    for (const face of [-1,1]) b.box(-side*.62,1.6,face*.11,.08,.9,.1,gold)
  })
}

function projector(): THREE.Group {
  return assembled(b=>{
    b.box(0,0,0,1.1,.4,.8,cream)
    b.box(0,-.02,.42,1,.28,.04,navy)
    b.at(-.24,0,.48,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.17,.2,.2,navy,14))
    b.at(-.24,0,.59,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.14,.14,.02,0xfff3c8,14,1))
    b.box(.26,.04,.445,.28,.06,.01,0x7dffb0,1)
    b.box(0,2.4,0,.08,4.4,.08,navy)
    b.box(0,.26,0,.5,.14,.5,gold)
  })
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function penthouse(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const outside = new THREE.Group()
  scene.add(outside)
  skyline(outside)
  shell(s)
  roof(scene)
  const doors = farEnd(s,scene)
  let serial = 0
  for (const [stop,group] of posts.entries()) for (const [index,post] of group.entries()) {
    const facing = {x:Math.sin(post.yaw),z:Math.cos(post.yaw)}
    if (post.stance==='desk') {
      if ((stop+index)%2) s.at(post.x+facing.x*.56,0,post.z+facing.z*.56,{yaw:post.yaw},()=>wingChair(s,[crimson,teal,navy][serial%3]))
      else {
        tableSection(s,post,serial)
        fragile(scene,serial%3 ? 'glasses' : 'bottles',post.x+facing.x*.6,1.06,post.z+facing.z*.6,post.yaw)
      }
      serial++
    } else if (post.stance!=='open') {
      const side = post.stance==='left' ? -1 : 1
      const {x,z} = ahead(stops[stop],post.right+side*1.24*spread(),beat.encounters[stop].posts[index][1]-.5)
      s.at(x,0,z,{},()=>{
        column(s,1,.84,top,cream,gold)
        s.at(0,1.9,.44,{},()=>crest(s,.34,navy,gold))
      })
    }
  }
  s.at(6.2,0,-10.8,{yaw:-1.9},()=>{ plinth(s,2.6); s.at(0,.77,0,{scale:1.05},()=>bull(s)) })
  s.at(-5.4,0,-28.4,{yaw:.6},()=>{ plinth(s,1.9); s.at(0,.77,0,{scale:.95},()=>bear(s)) })
  s.at(5.4,0,-28.4,{yaw:-.6,scale:.72},()=>{ plinth(s,2.6); s.at(0,.77,0,{},()=>bull(s)) })
  for (const [x,z,yaw,color] of [[5.6,.4,2.2,teal],[6.2,-4.8,1.7,crimson],[-6,-7.8,-1.8,navy],[5.9,-17.6,1.6,violet],[5.8,-21.4,1.4,crimson]] as const) s.at(x,0,z,{yaw},()=>wingChair(s,color))
  for (const [x,z] of [[-6.8,1.4],[6.9,2.6],[-6.9,-23.6],[6.8,-24.4]]) s.at(x,0,z,{scale:1.7},()=>plantPot(s))
  for (const [x,z,kind] of [[-6.6,-10.4,'vase'],[-6.6,-24.8,'lamp']] as const) {
    s.at(x,0,z,{},()=>{ s.cylinder(0,.45,0,.3,.24,.9,walnut,12); s.cylinder(0,.92,0,.36,.36,.05,gold,14) })
    fragile(scene,kind,x,.95,z,0,1.3)
  }
  for (const [look,stance,x,z,yaw] of [
    [looks.ceo,napping,5.7,.2,-.9],[looks.director,signing,-5.6,-11.8,-1.9],[looks.oliver,panicking,5.2,-14.4,-2.4],[looks.waiter,applauding,-6.6,-4.8,1.4],[looks.vp,panicking,-3.6,-29.6,.3],
  ] as const) {
    const guest = statue(look,stance)
    guest.position.set(x,0,z)
    guest.rotation.y = yaw
    scene.add(guest)
  }
  s.dress()
  const pieces = new Map<number,SetPiece>([[1,new Dropper(chandelier(),stops[1],6.2,3.9,.5,1.15)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  for (const z of [-1.6,-24.6]) {
    const light = chandelier()
    light.position.set(0,4.7,z)
    scene.add(light)
  }
  const arms = lowSigns(scene,beat,track,()=>top-1,.6,projector)
  scene.background = new THREE.Color(0x3548b8)
  scene.fog = new THREE.Fog(0xf0a8b8,30,150)
  const way = endOf(path)
  return {
    lighting:firstLight,view:track,floor:()=>0,outside,
    // The boardroom shades the foot of the stairs, so it stands until the player is on them.
    passage:{way:()=>way,seen:doorsAt-.05-beat.duration,light:[-1.3,1.2],gone:2.8},cues:[[doorsAt,'burst']],
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail): void {
      for (const arm of arms) arm.animate(rail)
      doors.animate(rail-doorsAt)
    },
    piece:encounter=>pieces.get(encounter),
  }
}
