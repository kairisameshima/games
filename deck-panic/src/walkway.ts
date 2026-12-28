import * as THREE from 'three'
import { airfield, airliner, apron } from './airfield'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { luggageCart, Roller } from './pieces'
import { InkMaterial, shadowOnlyLayer, unshadowedLayer, veil } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { ahead, calm, follow, placePosts, spread, type Knot, type SetPiece, type Stage, type View } from './stage'

const eye = 1.62
const fov = 58
const radius = 4
const centre = 1.35
const lobbyRadius = 9.4
const lobbyZ = -22.5
const near = 7
const far = -47

const navy = 0x1c2a5c
const cream = 0xfbf1ec
const white = 0xf6f2ff
const chili = 0xd4473f
const red = 0xf5384f
const gold = 0xffc338
const teal = 0x24a79c
const coral = 0xff8a5c

const tunnelLight: Lighting = {
  sun:[.82,.44,.34],sunColor:0xffe0bc,sunStrength:1.16,skyShade:0x9a96e4,groundShade:0x9670c0,rim:0xff9fc4,
  shafts:.18,ceiling:4.9,bloom:.46,saturation:1.14,shadowReach:11,
  lamps:[[0,3,-2,3.6],[0,3,-9,3.6],[0,3.4,-23,5],[0,3,-36,3.6],[0,3,-44,4.6]],
}

const path: readonly Knot[] = [
  {at:0,x:0,z:4,yaw:0},{at:2,x:0,z:0,yaw:0},{at:6,x:0,z:-7,yaw:0},{at:7.6,x:0,z:-10,yaw:0},{at:10,x:-.6,z:-14.4,yaw:-.16,pitch:.05},
  {at:12.4,x:.9,z:-18.6,yaw:-.06},{at:14.6,x:2.9,z:-23.6,yaw:.1},{at:16.8,x:0,z:-29.6,yaw:0},{at:19,x:0,z:-34.4,yaw:0},{at:22,x:0,z:-40,yaw:0},
]

const spectrum = [0x46d8e8,0x5a9cf5,0x8a78f0,0xc46ae0,0xf5609c,0xff8a5c,0xffc338]

const ringPoint = (angle: number,size: number): readonly [number,number] => [Math.cos(angle)*size,centre+Math.sin(angle)*size]
const segments = 18
const first = -.35
const ringAngle = (i: number): number => first+i/segments*(Math.PI-2*first)

/** Tube lining with round windows on the sunny side, and a light ring at every joint. */
function tube(s: Scenery,wall: Scenery,from: number,to: number,step: number): number[] {
  const windows: number[] = []
  for (let z=from;z>to+.01;z-=step) {
    const end = z-step, glazed = Math.round((from-z)/step)%2===1
    for (let i=0;i<segments;i++) {
      if (glazed && i>=1 && i<=4) continue
      const [ax,ay] = ringPoint(ringAngle(i),radius), [bx,by] = ringPoint(ringAngle(i+1),radius)
      wall.polygon([[ax,ay,end],[ax,ay,z],[bx,by,z],[bx,by,end]],i%2 ? cream : 0xf1e8f8)
    }
    if (glazed) {
      windows.push((z+end)/2)
      porthole(wall,(z+end)/2,step)
    }
    const color = spectrum[Math.abs(Math.round(z/step))%spectrum.length]
    for (let i=0;i<segments;i++) {
      const a = ringAngle(i), b = ringAngle(i+1), inner = radius-.1
      s.prism([ringPoint(a,inner),ringPoint(a,radius),ringPoint(b,radius),ringPoint(b,inner)],z-.09,.18,color,.92)
    }
  }
  return windows
}

/** Flat plate with a round hole, filling the gap left in the lining. */
function porthole(b: Scenery,z: number,step: number): void {
  const [x0,y0] = ringPoint(ringAngle(1),radius), [x1,y1] = ringPoint(ringAngle(5),radius)
  const height = Math.hypot(x1-x0,y1-y0), half = step/2, hole = 1.02
  const arc = Array.from({length:13},(_,i)=>{
    const angle = Math.PI*(i/12-.5)
    return [Math.cos(angle)*hole,Math.sin(angle)*hole] as const
  })
  b.at((x0+x1)/2,(y0+y1)/2,z,{yaw:-Math.PI/2},()=>b.at(0,0,0,{pitch:Math.atan2(x0-x1,y1-y0)},()=>{
    b.merged(()=>{
      b.prism([[0,-height/2],[half,-height/2],[half,height/2],[0,height/2],...[...arc].reverse()],-.1,.12,white)
      b.prism([[0,height/2],[-half,height/2],[-half,-height/2],[0,-height/2],...arc.map(([x,y])=>[-x,y] as const)],-.1,.12,white)
    })
    for (let i=0;i<24;i++) {
      const p = i/24*Math.PI*2, q = (i+1)/24*Math.PI*2, wide = hole+.14
      b.prism([[Math.cos(p)*hole,Math.sin(p)*hole],[Math.cos(p)*wide,Math.sin(p)*wide],[Math.cos(q)*wide,Math.sin(q)*wide],[Math.cos(q)*hole,Math.sin(q)*hole]],.02,.07,gold)
    }
  }))
}

/** Lets the sun through the round windows only. */
function stencil(scene: THREE.Scene,windows: readonly number[],from: number,to: number): void {
  const sheet = new THREE.Shape([[from,-2],[from,7],[to,7],[to,-2]].map(([z,y])=>new THREE.Vector2(-z,y)))
  for (const z of windows) {
    const hole = new THREE.Path()
    hole.absarc(-z,centre+.95,1.05,0,Math.PI*2,true)
    sheet.holes.push(hole)
  }
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(sheet,20),new InkMaterial({doubleSided:true}))
  mesh.rotation.y = Math.PI/2
  mesh.position.x = radius-.1
  mesh.layers.set(shadowOnlyLayer)
  scene.add(mesh)
}

function treadTexture(): THREE.CanvasTexture {
  const texture = painted(128,256,ctx=>{
    ctx.fillStyle = '#5663a8'
    ctx.fillRect(0,0,128,256)
    for (let i=0;i<4;i++) {
      ctx.fillStyle = '#7d8ad0'
      ctx.fillRect(0,i*64,128,50)
      ctx.fillStyle = '#ffc338'
      ctx.fillRect(0,i*64+50,128,5)
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

/** Both belts run toward the player, so walking on them gets nobody anywhere. */
class Walkways {
  private readonly material = new InkMaterial({map:treadTexture(),glow:.16})
  private readonly length: number

  constructor(scene: THREE.Scene,s: Scenery,from: number,to: number) {
    this.length = from-to
    const middle = (from+to)/2
    for (const side of [-1,1]) {
      const belt = new THREE.Mesh(new THREE.PlaneGeometry(1.5,this.length),this.material)
      belt.rotation.x = -Math.PI/2
      belt.position.set(side*2.1,.05,middle)
      scene.add(belt)
      for (const x of [side*1.24,side*2.96]) {
        s.box(x,.04,middle,.2,.12,this.length,navy)
        s.box(x,.98,middle,.12,.09,this.length,navy)
        s.box(x,1.03,middle,.05,.02,this.length,red)
        const pane = veil(new THREE.PlaneGeometry(this.length,.86),{color:0xbfe9ff,opacity:.16})
        pane.position.set(x,.52,middle)
        pane.rotation.y = side*-Math.PI/2
        pane.userData.ghost = true
        scene.add(pane)
      }
      for (const z of [from,to]) s.box(side*2.1,.03,z,1.9,.06,.5,gold)
    }
  }

  animate(seconds: number): void { this.material.window.value.set(0,calm.matches ? 0 : seconds*.42%1,1,this.length/2.4) }
}

function worldMap(): THREE.CanvasTexture {
  const texture = painted(1024,512,ctx=>{
    ctx.fillStyle = '#3f8fe0'
    ctx.fillRect(0,0,1024,512)
    ctx.fillStyle = '#57c98f'
    for (const land of [
      [[70,120],[200,70],[330,90],[290,190],[230,230],[250,280],[190,240],[120,210]],[[250,290],[340,300],[350,360],[290,470],[262,400]],
      [[470,110],[560,80],[590,140],[520,190],[470,170]],[[470,210],[580,200],[640,270],[590,400],[540,440],[520,330],[460,280]],
      [[600,100],[800,60],[940,120],[900,210],[820,250],[780,300],[720,230],[640,200]],[[820,340],[930,330],[950,400],[850,420]],
    ]) {
      ctx.beginPath()
      for (const [i,[x,y]] of land.entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
      ctx.fill()
    }
    ctx.strokeStyle = '#ffffff44'
    ctx.lineWidth = 3
    for (let i=0;i<=12;i++) ctx.strokeRect(i*85.3,0,1,512)
    for (let i=1;i<6;i++) ctx.strokeRect(0,i*85.3,1024,1)
    ctx.fillStyle = '#ff4d5e'
    for (const [x,y] of [[250,170],[500,140],[540,180],[790,230],[900,370],[700,200],[300,360],[180,190]]) {
      ctx.beginPath()
      ctx.arc(x,y,11,0,7)
      ctx.fill()
    }
  })
  texture.wrapS = THREE.RepeatWrapping
  return texture
}

const lobbySides = 24

/** Corner of the lobby's plan, or of the ring above it. */
function rim(i: number,size = lobbyRadius): readonly [x: number,z: number] {
  const angle = i/lobbySides*Math.PI*2
  return [Math.sin(angle)*size,lobbyZ+Math.cos(angle)*size]
}

/** Round lobby between the two tunnels, with the firm's globe turning over it. */
function lobby(scene: THREE.Scene,s: Scenery): THREE.Object3D {
  for (let i=0;i<lobbySides;i++) {
    const [ax,az] = rim(i), [bx,bz] = rim(i+1)
    const angle = (i+.5)/lobbySides*Math.PI*2
    const onAxis = Math.abs(Math.sin(angle))<.42
    s.polygon([[0,0,lobbyZ],[ax,0,az],[bx,0,bz]],i%2 ? 0xfbe9da : 0xf0cdbd)
    const width = Math.hypot(bx-ax,bz-az)
    if (onAxis) {
      const ends = Math.sign(Math.cos(angle))
      // Above the tunnel mouths the drum is solid.
      s.at((ax+bx)/2,5.9,(az+bz)/2,{yaw:angle},()=>s.box(0,0,0,width+.06,1.2,.3,ends>0 ? cream : white))
    } else {
      s.at((ax+bx)/2,0,(az+bz)/2,{yaw:angle},()=>{
        s.box(0,.3,0,width,.6,.34,white)
        s.box(0,.62,-.06,width+.04,.08,.5,chili)
        s.box(0,6.2,0,width+.05,.9,.3,white)
        for (const y of [2.4,4.2]) s.box(0,y,0,width,.07,.08,navy)
        s.box(width/2,3.3,0,.14,5.6,.2,navy)
      })
    }
    s.polygon([[bx,6.5,bz],[ax,6.5,az],[ax*.42,7.7,lobbyZ+(az-lobbyZ)*.42],[bx*.42,7.7,lobbyZ+(bz-lobbyZ)*.42]],i%2 ? 0xf0e8fa : cream)
    const [cx,cz] = rim(i,lobbyRadius*.42), [dx,dz] = rim(i+1,lobbyRadius*.42)
    s.at((cx+dx)/2,7.6,(cz+dz)/2,{yaw:angle},()=>s.box(0,0,0,Math.hypot(dx-cx,dz-cz)+.05,.24,.2,spectrum[i%spectrum.length],.9))
  }
  for (const [size,color] of [[5.4,gold],[5.2,chili],[2.4,gold],[2.2,cream]] as const) s.cylinder(0,.004+(5.4-size)*.002,lobbyZ,size,size,.008,color,36)
  const globe = new THREE.Mesh(new THREE.SphereGeometry(2.05,28,18),new InkMaterial({map:worldMap(),glow:.22,group:.3}))
  globe.position.set(0,4.5,lobbyZ-1.6)
  globe.rotation.z = .3
  scene.add(globe)
  s.at(0,4.5,lobbyZ-1.6,{},()=>{
    for (let i=0;i<30;i++) {
      const angle = i/30*Math.PI*2
      s.at(Math.sin(angle)*2.6,Math.cos(angle)*2.6,0,{roll:-angle},()=>s.box(0,0,0,.56,.1,.16,gold))
    }
    s.box(0,2.8,0,.06,1.6,.06,navy)
  })
  s.sign('87 OFFICES · ONE STAPLER',0,1.42+.4,lobbyZ-1.2,3.6,.34,navy,gold,0,.8)
  s.box(0,1.82,lobbyZ-1.27,3.8,.5,.1,navy)
  for (const side of [-1,1]) s.box(side*1.4,.8,lobbyZ-1.27,.08,1.7,.08,navy)
  return globe
}

function outside(scene: THREE.Scene): void {
  const picture = airfield()
  for (const side of [-1,1]) backdrop(scene,picture,260,58,{x:side*80,y:15,z:-24,yaw:-side*Math.PI/2})
  backdrop(scene,picture,260,58,{y:15,z:-150})
  const b = new Scenery(scene)
  b.mat(0,apron,-22,170,120,0xb9b8e6)
  for (const x of [-16,16,-44,44]) b.mat(x,apron+.02,-22,.6,120,gold)
  b.at(0,0,0,{yaw:Math.PI},()=>{ for (const [z,color] of [[2,red],[27,teal]]) b.at(-7,0,0,{},()=>airliner(b,z,color)) })
  b.at(-7,0,0,{},()=>airliner(b,-24,0x7a4fc4))
  b.finish(scene).layers.set(unshadowedLayer)
}

const slogans: readonly (readonly [line: string,small: string,ground: string])[] = [
  ['LEVERAGE','IS A LOVE|LANGUAGE','#f5609c'],['WE BUY','THE DIP.|AND THE CHIPS.','#7a4fd0'],['REST IS','A RUNNER-UP|PRIZE','#24a79c'],
]

function slogan([line,small,ground]: typeof slogans[number]): THREE.CanvasTexture {
  return painted(290,640,ctx=>{
    ctx.fillStyle = ground
    ctx.fillRect(0,0,290,640)
    sunRays(ctx,250,90,800,18,'#ffffff2e')
    ctx.fillStyle = '#ffffff'
    ctx.font = '88px Anton, sans-serif'
    ctx.fillText(line,20,330,250)
    ctx.fillStyle = '#ffe27a'
    ctx.font = '46px Anton, sans-serif'
    for (const [i,word] of small.split('|').entries()) ctx.fillText(word,20,404+i*56,250)
    ctx.fillStyle = '#ffffffc0'
    ctx.font = '28px Anton, sans-serif'
    ctx.fillText('BULL & BEAR',20,606)
  })
}

const gliding: Stance = {expression:'out',pose:{chestPitch:.1,headPitch:.4,headRoll:.3,leftX:.3,leftY:-.46,rightX:-.3,rightY:-.46}}
const jogging: Stance = {expression:'shocked',feet:{spread:.12,forward:.3,height:0},pose:{chestPitch:.2,leftX:.3,leftY:-.1,leftZ:.4,rightX:-.3,rightY:-.2,rightZ:-.1,leftGrip:1,rightGrip:1}}
const flattened: Stance = {expression:'shocked',pose:{chestPitch:-.1,leftX:.56,leftY:.1,leftZ:-.06,rightX:-.56,rightY:.16,rightZ:-.06,leftGrip:0,rightGrip:0}}

/** Wall of three moving stairs that leads into the next chapter of the terminal. */
function stairs(s: Scenery): void {
  const z = far+3
  for (const x of [-2.1,0,2.1]) {
    for (let step=0;step<16;step++) s.box(x,.1+step*.24,z-step*.42,1.5,.24,.44,step%2 ? 0x8f9ad2 : 0xb9c4ea)
    for (const side of [-1,1]) {
      s.at(x+side*.86,2.3,z-3.3,{pitch:Math.atan2(.24,.42)},()=>{
        s.box(0,0,0,.14,.9,8.2,x ? teal : chili)
        s.box(0,.52,0,.18,.12,8.3,navy)
      })
    }
  }
  s.polygon([[-5,0,z-7.2],[5,0,z-7.2],[5,7,z-7.2],[-5,7,z-7.2]],0xffd890,.8)
  s.sign('DEPARTURES ↑',0,3.5,z+.5,3.6,.6,navy,gold,0,.9)
  s.box(0,3.5,z+.43,3.8,.78,.1,navy)
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function walkway(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const wall = new Scenery(scene)
  const step = 2.6
  const mouth = lobbyZ+Math.sqrt(lobbyRadius**2-radius**2)
  const exit = lobbyZ-Math.sqrt(lobbyRadius**2-radius**2)
  const windows = [...tube(s,wall,near,mouth-.4,step),...tube(s,wall,exit+.6,far,step)]
  wall.finish(scene).layers.set(unshadowedLayer)
  stencil(scene,windows,near+4,mouth)
  stencil(scene,windows,exit,far-6)
  for (const [from,to] of [[near+2,mouth],[exit,far]]) {
    s.mat(0,0,(from+to)/2,7.6,from-to,0xf0cdbd)
    s.mat(0,.012,(from+to)/2,2.1,from-to,chili)
    for (const x of [-1.05,1.05]) s.mat(x,.016,(from+to)/2,.1,from-to,gold)
  }
  const belts = [new Walkways(scene,s,near,mouth-.2),new Walkways(scene,s,exit+.2,far+4.6)]
  const globe = lobby(scene,s)
  outside(scene)
  stairs(s)
  s.box(0,2,near+.6,9,7,.2,cream)

  for (const [stop,group] of posts.entries()) for (const [index,post] of group.entries()) {
    if (post.stance==='open' || post.stance==='desk') continue
    const side = post.stance==='left' ? -1 : 1
    const {x,z} = ahead(stops[stop],post.right+side*1.02*spread(),beat.encounters[stop].posts[index][1]-.5)
    s.at(x,0,z,{yaw:stops[stop].yaw},()=>{
      s.box(0,1.4,0,.96,2.8,.56,navy)
      s.box(0,2.76,0,1.04,.12,.64,gold)
      s.box(0,.12,0,1.04,.24,.64,gold)
    })
    s.panel(slogan(slogans[(stop+index)%slogans.length]),x+Math.sin(stops[stop].yaw)*.29,1.6,z+Math.cos(stops[stop].yaw)*.29,.86,1.9,stops[stop].yaw,.75)
  }
  for (const [x,z] of [[-6.9,-19],[6.9,-19.4],[-7,-26.4],[7,-26]]) fragile(scene,'plant',x,0,z,0,1.5)
  for (const [x,z,kind] of [[-5.4,-28.4,'suitcase'],[5.2,-28.8,'suitcase'],[5.8,-16.4,'suitcase'],[0,-24.9,'trophy']] as const) fragile(scene,kind,x,0,z,x)
  for (const side of [-1,1]) s.at(side*6.2,0,lobbyZ+.2,{yaw:-side*Math.PI/2},()=>{
    for (let i=0;i<4;i++) {
      s.box(-1.05+i*.7,.4,0,.62,.14,.6,side>0 ? teal : coral)
      s.at(-1.05+i*.7,.76,-.3,{pitch:-.16},()=>s.box(0,0,0,.62,.66,.1,side>0 ? teal : coral))
    }
    s.box(0,.2,0,2.9,.2,.12,navy)
  })
  for (const x of [-3.4,3.4]) s.at(x,0,far+4.4,{scale:1.2},()=>plantPot(s))
  for (const [look,stance,x,z,yaw,y] of [
    [looks.traveller,gliding,2.1,-9.4,0,.06],[looks.oliver,jogging,-2.1,-11.4,Math.PI,.06],[looks.director,flattened,-5.9,-22.6,Math.PI/2,0],
    [looks.traveller,flattened,5.9,-21.6,-Math.PI/2,0],[looks.waiter,jogging,-3.4,-25.6,2.4,0],[looks.consultant,gliding,-2.1,-42,0,.06],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,y,z)
    person.rotation.y = yaw
    scene.add(person)
  }
  s.dress()
  const pieces = new Map<number,SetPiece>([[1,new Roller(luggageCart(),stops[1],5.6,.8)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  const signs = lowSigns(scene,beat,track,()=>4.6)
  scene.background = new THREE.Color(0x5b8fe8)
  scene.fog = new THREE.Fog(0xf4d8d8,26,100)
  return {
    lighting:tunnelLight,view:track,floor:()=>0,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      for (const belt of belts) belt.animate(seconds)
      for (const sign of signs) sign.animate(rail)
      globe.rotation.y = calm.matches ? 0 : seconds*.18
    },
    piece:encounter=>pieces.get(encounter),
  }
}
