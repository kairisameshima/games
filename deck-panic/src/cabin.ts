import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile } from './furniture'
import { shadowOnlyLayer, InkMaterial, unshadowedLayer } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { calm, follow, placePosts, type Knot, type Stage, type View } from './stage'

const eye = 1.56
const fov = 48
const near = 2.4
const far = -8.6
const pitch = 1.02
const windowHeight = 1.22
const half = 2.95

const navy = 0x1c2a5c
const cream = 0xf3e6d2
const shell = 0x3a5fb4
const shellDark = 0x27407c
const leather = 0xc9703f
const gold = 0xffc338
const teal = 0x2fc9b2
const red = 0xf5384f
const plum = 0x6b3f78

const sunrise: Lighting = {
  sun:[.84,.36,.3],sunColor:0xffd3a0,sunStrength:1.18,skyShade:0x9a96de,groundShade:0x8a6cb0,rim:0xffbf8a,
  shafts:.12,ceiling:2.2,bloom:.4,saturation:1.14,shadowReach:7,
  lamps:[[0,2.2,-1,3.4],[0,2.2,-4.6,3.8],[0,2,-7.8,3]],
}

const path: readonly Knot[] = [{at:0,x:-.5,z:1.7,yaw:-.16},{at:2,x:0,z:0,yaw:0,pitch:-.02},{at:6,x:.1,z:-.8,yaw:.02}]

/** Half of the fuselage lining, floor to centreline. */
const lining: readonly (readonly [x: number,y: number,color: number])[] = [
  [half-.22,0,0xcdbfd6],[half,.72,cream],[half-.04,1.56,cream],[half-.3,1.84,0xe2d3c4],[2.06,1.86,0xf3efe6],[1.78,2.02,0xf3efe6],[1.8,2.24,0xd9e0f4],[1.24,2.42,0xc7d2f0],[0,2.48,0xc7d2f0],
]

function skyAboveClouds(): THREE.CanvasTexture {
  const texture = painted(1024,256,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,256)
    for (const [stop,color] of [[0,'#4f6fd0'],[.45,'#e58ab0'],[.7,'#ffb872'],[1,'#ffe6ae']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,1024,256)
    sunRays(ctx,512,176,900,22,'#ffe0a055')
    ctx.fillStyle = '#fff4cf'
    ctx.beginPath()
    ctx.arc(512,176,34,0,7)
    ctx.fill()
    for (const [row,color] of [[186,'#f7b7b4'],[208,'#fbd2bd'],[232,'#fff0dc']] as const) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0,256)
      for (let x=0;x<=1024;x+=64) ctx.quadraticCurveTo(x-32,row-26-((x*7+row)%5)*5,x,row)
      ctx.lineTo(1024,256)
      ctx.fill()
    }
  })
  texture.wrapS = THREE.RepeatWrapping
  return texture
}

function flightMap(): THREE.CanvasTexture {
  return painted(512,300,ctx=>{
    ctx.fillStyle = '#163a6b'
    ctx.fillRect(0,0,512,300)
    ctx.fillStyle = '#2fa58c'
    for (const land of [[[0,40],[110,30],[150,90],[96,150],[120,230],[40,300],[0,300]],[[400,20],[512,10],[512,150],[440,140],[410,90]]]) {
      ctx.beginPath()
      for (const [i,[x,y]] of land.entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
      ctx.fill()
    }
    ctx.strokeStyle = '#ffc338'
    ctx.lineWidth = 7
    ctx.setLineDash([18,12])
    ctx.beginPath()
    ctx.moveTo(130,130)
    ctx.quadraticCurveTo(270,20,430,96)
    ctx.stroke()
    ctx.fillStyle = '#fff3dc'
    ctx.font = '40px Anton, sans-serif'
    ctx.fillText('LONDON 6:59',150,214)
    ctx.fillStyle = '#ff6b78'
    ctx.fillText('DEADLINE 0:45',150,262)
  })
}

function fuselage(s: Scenery,wall: Scenery): void {
  for (let z=near;z>far+.01;z-=pitch*2) {
    const end = Math.max(far,z-pitch*2)
    for (let i=1;i<lining.length;i++) {
      const [ax,ay] = lining[i-1], [bx,by,color] = lining[i]
      wall.polygon([[ax,ay,end],[ax,ay,z],[bx,by,z],[bx,by,end]],color)
      wall.polygon([[-ax,ay,z],[-ax,ay,end],[-bx,by,end],[-bx,by,z]],color)
    }
  }
  for (const side of [-1,1]) {
    s.box(side*1.76,2.06,(near+far)/2,.03,.035,near-far,0xffb98a,.95)
    s.box(side*(half-.05),.74,(near+far)/2,.05,.04,near-far,gold)
    // Bin doors, one of them never quite shut.
    for (let z=near-.6;z>far+.6;z-=pitch*2) s.at(side*1.79,2.13,z-.45,{yaw:-side*Math.PI/2},()=>{
      s.box(0,0,.02,1.86,.2,.02,0xe6e9f2)
      s.box(0,-.07,.035,.3,.03,.02,0x8d97b8)
    })
  }
}

function portholes(scene: THREE.Scene,s: Scenery,outside: THREE.Texture): InkMaterial[] {
  const ring = Array.from({length:18},(_,i): [number,number]=>[Math.cos(i/9*Math.PI)*.2,Math.sin(i/9*Math.PI)*.285])
  const blockers = new Scenery(scene)
  const views: InkMaterial[] = []
  const pane = new THREE.CircleGeometry(1,22)
  blockers.box(half+.1,.45,(near+far)/2,.06,.95,near-far,0xffffff)
  blockers.box(half+.1,1.95,(near+far)/2,.06,.9,near-far,0xffffff)
  let column = 0
  for (let z=near-.5;z>far+.3;z-=pitch) {
    blockers.box(half+.1,windowHeight,z-pitch/2,.06,.8,pitch-.36,0xffffff)
    for (const side of [-1,1]) {
      s.at(side*(half-.01),windowHeight,z,{yaw:-side*Math.PI/2},()=>s.prism(ring,-.02,.05,0xfffaf0))
      const material = new InkMaterial({map:outside,glow:.8})
      material.window.value.set(column*.071+(side>0 ? .4 : 0),.02,.14,.96)
      views.push(material)
      const glass = new THREE.Mesh(pane,material)
      glass.position.set(side*(half-.045),windowHeight,z)
      glass.rotation.y = -side*Math.PI/2
      glass.scale.set(.162,.246,1)
      glass.layers.set(unshadowedLayer)
      scene.add(glass)
      // A blind that is down here and there breaks up the row.
      if ((column*5+side+7)%6===0) s.at(side*(half-.05),windowHeight+.09,z,{yaw:-side*Math.PI/2},()=>s.box(0,0,0,.34,.3,.012,0xe9dcc8))
    }
    column++
  }
  blockers.finish(scene).layers.set(shadowOnlyLayer)
  return views
}

/** Seen from behind: the shell is the cover, and its screen faces the player. */
function pod(s: Scenery,x: number,z: number,width: number,color: number,picture: THREE.Texture): void {
  s.at(x,0,z,{},()=>{
    s.prism([[-width/2,0],[width/2,0],[width/2,.96],[width/2-.16,1.12],[-width/2+.16,1.12],[-width/2,.96]],-.1,.18,color)
    s.box(0,1.1,-.02,width-.28,.06,.24,gold)
    s.box(0,.46,.095,width-.24,.05,.03,cream)
    s.box(-width/2+.24,.27,.1,.28,.3,.04,shellDark)
    s.box(-width/2+.22,.34,.125,.18,.26,.02,red)
    s.box(width/2-.24,.3,.12,.26,.36,.06,cream)
    s.box(width/2-.24,.38,.155,.16,.06,.012,teal)
    for (const side of [-1,1]) s.box(side*(width/2-.05),.42,-.62,.1,.84,1.05,color)
    s.box(0,.4,-.55,width-.24,.2,.8,leather)
    s.box(0,.86,-.18,width-.4,.62,.14,leather)
    s.box(0,1.16,-.18,.42,.24,.13,cream)
    s.box(0,.78,.092,width*.56+.06,.44,.02,navy)
  })
  s.panel(picture,x,.78,z+.106,width*.56,.38,0,.78)
}

const asleep: Stance = {
  expression:'out',feet:{spread:.14,forward:.55,height:.02},
  pose:{hipY:-.46,chestPitch:-.14,headRoll:.46,headPitch:.16,leftX:.2,leftY:-.42,leftZ:.34,rightX:-.2,rightY:-.42,rightZ:.34},
}
const alarmed: Stance = {
  expression:'shocked',feet:{spread:.14,forward:.5,height:.02},
  pose:{hipY:-.4,chestPitch:.1,headYaw:.6,leftX:.24,leftY:.12,leftZ:.2,rightX:-.24,rightY:.12,rightZ:.2,leftGrip:0,rightGrip:0},
}

function passengers(scene: THREE.Scene): void {
  for (const [look,stance,x,z,yaw] of [
    [looks.traveller,asleep,-2.24,-5.3,Math.PI-.2],[looks.consultant,asleep,2.3,-2.55,Math.PI+.3],[looks.oliver,alarmed,2.28,-7.1,Math.PI+.4],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,0,z)
    person.rotation.y = yaw
    scene.add(person)
  }
}

function bulkhead(s: Scenery,picture: THREE.Texture): void {
  s.box(0,1.25,far+.06,5.8,2.5,.12,plum)
  s.box(0,2.3,far+.14,5.6,.05,.06,gold)
  for (const side of [-1,1]) {
    s.box(side*2,1.02,far+.15,.92,2.04,.06,0xe9dcf0)
    s.box(side*2,1.02,far+.17,.8,1.92,.04,0xcdbfe0)
    s.sign(side<0 ? 'OCCUPIED: ON A CALL' : 'QUIET CABIN',side*2,1.62,far+.2,.74,.15,side<0 ? red : navy,0xffffff,0,.6)
  }
  for (let i=0;i<9;i++) s.cylinder(-.6+i*.15,1.1,far+.2,.085,.075,2.2,i%2 ? 0xd2495f : 0xb93a55,7)
  s.box(0,2.2,far+.22,1.5,.05,.1,gold)
  s.panel(picture,0,2.02,far+.32,1.05,.44,0,.8)
  s.box(0,2.02,far+.29,1.14,.52,.04,navy)
}

/** Mail merge gone wrong: the emergency has reached every seat. */
function masks(s: Scenery): void {
  for (const [x,z,drop] of [[-1.3,-2.3,.5],[.9,-2.9,.42],[-.62,-6.4,.55],[1.5,-5.4,.6],[2.2,-3.7,.36],[-2.1,-3.1,.44]]) {
    s.box(x,2.38-drop/2,z,.008,drop,.008,0xfffaf0)
    s.cylinder(x,2.36-drop,z,.045,.06,.09,gold,9)
  }
}

function track(rail: number,seconds: number,out: View): void {
  follow(path,rail,eye,fov,out)
  if (calm.matches) return
  out.y += Math.sin(seconds*2.1)*.012+Math.sin(seconds*5.3)*.004
  out.roll += Math.sin(seconds*.9)*.014
  out.pitch += Math.sin(seconds*1.3)*.005
}

export function cabin(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const s = new Scenery(scene)
  const wall = new Scenery(scene)
  const picture = flightMap()
  s.mat(0,0,(near+far)/2,6,near-far,0x5d4a94)
  for (const x of [-.98,.98]) {
    s.mat(x,.004,(near+far)/2,.62,near-far,0x7a63b4)
    for (const edge of [-.3,.3]) s.mat(x+edge,.008,(near+far)/2,.03,near-far,teal,.7)
  }
  fuselage(s,wall)
  wall.finish(scene).layers.set(unshadowedLayer)
  const views = portholes(scene,s,skyAboveClouds())
  for (const [index,{x,z}] of posts[0].entries()) {
    if (index) pod(s,x,z+.62,1.3,index%2 ? shell : 0x2f9aa0,picture)
  }
  throne(s,scene,posts[0][0],picture)
  for (const [x,z] of [[-2.2,-1.7],[2.25,-2],[-2.24,-4.7],[2.28,-6.5],[-2.3,-7.6]]) pod(s,x,z,1.1,shellDark,picture)
  passengers(scene)
  bulkhead(s,picture)
  masks(s)
  s.box(0,2.4,-3.2,.66,.05,.3,0xe9ecf6)
  s.sign('FASTEN SEATBELT · STAY ON CALL',0,2.24,-3.05,1.3,.15,navy,gold,0,.75)
  for (const [x,z,kind] of [[-1.62,-3.1,'glasses'],[1.72,-3.3,'glasses'],[-2.3,-1.66,'lamp'],[2.3,-1.98,'vase'],[-1.55,-5.6,'glasses'],[2,-5.1,'lamp']] as const) {
    fragile(scene,kind,x,1.13,z+.02,0,kind==='glasses' ? 1 : .8)
  }
  for (const [x,z,yaw] of [[-.98,-6.9,.4],[1,-7.3,-.3]]) fragile(scene,'suitcase',x,0,z,yaw,.8)
  s.dress()
  scene.background = new THREE.Color(0xf3b79a)
  scene.fog = new THREE.Fog(0xd9a0b8,9,30)
  return {
    lighting:sunrise,view:track,floor:()=>0,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(_rail,seconds): void {
      const drift = calm.matches ? 0 : seconds*.004
      for (const [index,material] of views.entries()) material.window.value.x = Math.floor(index/2)*.071+(index%2 ? .4 : 0)+drift
    },
  }
}

/** Seat 1A, upgraded at the client's expense. */
function throne(s: Scenery,scene: THREE.Scene,post: { x: number; z: number },picture: THREE.Texture): void {
  const {x,z} = post
  s.at(x,0,z+.66,{},()=>{
    s.prism([[-1.02,0],[1.02,0],[1.02,.9],[.8,1.1],[-.8,1.1],[-1.02,.9]],-.14,.26,0x7a3f24)
    s.box(0,1.1,-.02,1.68,.07,.34,gold)
    for (const side of [-1,1]) {
      s.box(side*1.06,.55,-.4,.1,1.1,1.1,0x5b2d1e)
      s.box(side*1.06,1.12,-.4,.16,.06,1.14,gold)
      s.cylinder(side*1.06,1.24,.14,.06,.09,.2,gold,10)
    }
    s.box(0,.62,.13,1.24,.66,.03,gold)
    s.box(0,.62,.142,1.14,.56,.02,navy)
  })
  s.panel(picture,x,.62,z+.66+.158,1.08,.5,0,.8)
  s.sign('1A · RICHARD',x,1,z+.66+.128,.9,.13,gold,navy,0,.4)
  s.box(x,1.75,far+.16,2,1.1,.04,0x8a5296)
  fragile(scene,'glasses',x-.55,1.14,z+.64)
  fragile(scene,'trophy',x+.6,1.14,z+.64,0,.8)
}
