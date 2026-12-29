import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile } from './furniture'
import { assembled, Dropper, potRack } from './pieces'
import { InkMaterial, sky, unshadowedLayer } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { calm, follow, placePosts, stride, type Knot, type PlacedPost, type SetPiece, type Stage, type View } from './stage'
import { bottle, flambes, plate } from './tableware'

const eye = 1.6
const fov = 58
const half = 5.8
const front = 6
const back = -31
const top = 4.4
/** Tiled passage behind the swing doors, whose opening it matches. */
const entrance = {x:.4,width:2,height:2.4,from:8.2}

const navy = 0x263274
const cream = 0xfff3e2
const mint = 0x7fdcc4
const teal = 0x23a99a
const steel = 0xc6cdf0
const steelDark = 0x8f9ad2
const copper = 0xe8854a
const copperLight = 0xffb27a
const gold = 0xffc338
const red = 0xf5384f

const service: Lighting = {
  sun:[-.5,.78,.38],sunColor:0xffe6c4,sunStrength:1.12,skyShade:0x9aa2ea,groundShade:0x9a78c0,rim:0xffa05c,
  shafts:.1,ceiling:4,bloom:.44,saturation:1.16,shadowReach:11,
  lamps:[[-4.6,1.6,-6.4,3.4],[4.4,2,-14.6,3.6],[0,2.2,-29,5.2],[0,3,-20,4]],
}

const path: readonly Knot[] = [
  {at:0,x:entrance.x,z:entrance.from,yaw:0,stride},{at:3.2,x:1,z:0,yaw:.6},{at:4.7,x:2.4,z:-2.4,yaw:.36},{at:6.4,x:2.2,z:-5.2,yaw:.1},{at:8.8,x:.2,z:-8,yaw:-.1},
  {at:11.8,x:-1.1,z:-10,yaw:-.62},{at:15.4,x:-2,z:-15.2,yaw:-.2},{at:19.8,x:0,z:-20.2,yaw:0,pitch:.02},{at:22.8,x:0,z:-22.4,yaw:0},
]

const tongue: readonly (readonly [number,number])[] = [[-.05,0],[.05,0],[.11,.09],[.08,.2],[.1,.3],[0,.52],[-.05,.3],[-.11,.2],[-.1,.08]]

/** Gas rings that never stop, animated by stretching one shared mesh per burner row. */
class Burners {
  private readonly rows: THREE.Group[] = []

  add(scene: THREE.Scene,x: number,y: number,z: number,yaw: number,rings: readonly number[],scale = 1): void {
    const row = assembled(b=>{
      for (const [i,offset] of rings.entries()) for (let k=0;k<5;k++) {
        const angle = k*1.257+i
        b.at(offset+Math.sin(angle)*.13,0,Math.cos(angle)*.13,{yaw:angle,scale:scale*(.62+(k+i)%3*.18)},()=>{
          b.prism(tongue,-.015,.03,k%2 ? 0xff8a3a : 0xffc247,1)
        })
      }
    })
    row.position.set(x,y,z)
    row.rotation.y = yaw
    row.userData.ghost = true
    this.rows.push(row)
    scene.add(row)
  }

  animate(seconds: number): void {
    if (calm.matches) return
    for (const [i,row] of this.rows.entries()) row.scale.y = 1+Math.sin(seconds*13+i*2)*.14+Math.sin(seconds*29+i)*.1
  }
}

/** One range under one copper hood, facing the way `yaw` points. */
function rangeRow(s: Scenery,burners: Burners,scene: THREE.Scene,x: number,z: number,yaw: number,seed: number): void {
  s.at(x,0,z,{yaw},()=>{
    s.box(0,.46,0,2.3,.92,.86,steel)
    s.box(0,.95,.02,2.36,.07,.94,navy)
    for (const door of [-.56,.56]) {
      s.box(door,.44,.44,1,.56,.03,navy)
      s.box(door,.44,.46,.72,.32,.02,0xffa04a,.8)
      s.box(door,.76,.49,.8,.05,.06,steelDark)
    }
    for (let i=0;i<6;i++) s.at(-.9+i*.36,.87,.45,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.04,.04,.04,i%3 ? cream : red,8))
    for (const ring of [-.7,0,.7]) s.cylinder(ring,1,0,.2,.2,.03,steelDark,12)
    if (seed%2) s.at(.7,1.12,0,{},()=>{
      s.cylinder(0,.14,0,.24,.25,.28,copper,14)
      s.cylinder(0,.29,0,.27,.27,.03,copperLight,14)
      for (const side of [-1,1]) s.box(side*.3,.2,0,.1,.04,.14,navy)
    })
    s.at(0,2.26,-.02,{},()=>{
      s.prism([[-1.2,0],[1.2,0],[1.2,.22],[.52,.98],[.52,2],[-.52,2],[-.52,.98],[-1.2,.22]],-.42,.9,copper)
      s.box(0,.1,.5,2.46,.16,.05,copperLight)
      for (let i=0;i<9;i++) s.at(-1.04+i*.26,.1,.535,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.022,.022,.02,navy,6))
      s.box(0,-.01,0,1.9,.03,.6,0xffe2ac,.9)
    })
  })
  const c = Math.cos(yaw), n = Math.sin(yaw)
  burners.add(scene,x,1.02,z,yaw,seed%2 ? [-.7,0] : [-.7,0,.7])
  s.glow(x+n*.2,1.3,z+c*.2,2.2,1.1,0xff8a3a,.34)
}

const vegetables: readonly (readonly [color: number,radius: number])[] = [[red,.075],[0x57c07a,.09],[gold,.07],[0x9c5fd0,.085],[copper,.06]]

/** Prep station with everything still on it. The working side faces away from the player. */
function prepBench(s: Scenery,post: PlacedPost,seed: number): void {
  const x = post.x+Math.sin(post.yaw)*.6, z = post.z+Math.cos(post.yaw)*.6
  s.at(x,0,z,{yaw:post.yaw},()=>{
    s.box(0,1.04,0,1.86,.08,.74,steel)
    s.box(0,1.1,-.31,1.86,.06,.06,steelDark)
    for (const side of [-1,1]) {
      s.box(side*.86,.52,.28,.07,1,.07,steelDark)
      s.box(side*.86,.52,-.28,.07,1,.07,steelDark)
    }
    s.box(0,.54,-.06,1.66,.9,.5,seed%2 ? teal : mint)
    if (seed%3===0) {
      for (const [i,drawer] of [-.42,.42].entries()) for (const y of [.36,.72]) {
        s.box(drawer,y,.21,.74,.3,.04,cream)
        s.box(drawer,y+.06,.25,.3,.04,.04,i ? red : gold)
      }
    } else if (seed%3===1) {
      s.box(0,.52,.2,1.5,.74,.03,navy)
      for (let i=0;i<5;i++) {
        const tall = .24+(i*7+seed)%3*.08
        s.cylinder(-.58+i*.29,.2+tall/2,.32,.12,.13,tall,[copper,steel,copperLight][(i+seed)%3],12)
        s.box(-.58+i*.29,.2+tall+.02,.32,.05,.04,.05,navy)
      }
    } else {
      s.box(-.36,.56,.21,.8,.66,.04,cream)
      s.box(-.36,.74,.235,.6,.1,.02,red)
      for (let i=0;i<3;i++) s.box(-.36,.58-i*.1,.235,.6,.035,.02,navy)
      s.at(.46,.72,.3,{roll:.04},()=>{ s.box(0,0,0,.42,.6,.03,cream); for (const y of [-.2,-.12]) s.box(0,y,.02,.42,.03,.01,red) })
    }
    s.at(-.5,1.08,.06,{yaw:.2},()=>{
      s.box(0,.02,0,.52,.04,.32,0xd9985a)
      for (let i=0;i<4;i++) {
        const [color,radius] = vegetables[(i+seed)%vegetables.length]
        s.cylinder(-.17+i*.11,.04+radius*.8,(i%2)*.09-.04,radius*.7,radius*.8,radius*1.6,color,8)
      }
    })
    s.at(.2,1.08,.14,{},()=>plate(s,[red,0x57c07a,gold][seed%3]))
    s.at(.8,1.08,-.1,{},()=>bottle(s,seed%2 ? 0x2f8a5c : 0xc23a3a))
  })
}

function tileWall(): THREE.CanvasTexture {
  const texture = painted(512,512,ctx=>{
    ctx.fillStyle = '#e7dcf4'
    ctx.fillRect(0,0,512,512)
    for (let row=0;row<8;row++) for (let i=0;i<5;i++) {
      ctx.fillStyle = row===6 ? '#23a99a' : row===5 || row===7 ? '#ffc338' : (i*3+row*5)%7===0 ? '#cfeee6' : '#fff3e2'
      ctx.fillRect(((i+(row%2)*.5)*128+3)%640-64,row*64+3,122,58)
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

function tiled(scene: THREE.Scene,texture: THREE.Texture,x: number,z: number,width: number,yaw: number,height = top): void {
  const map = texture.clone()
  map.repeat.set(width/2.4,height/2.4)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new InkMaterial({map,glow:.34}))
  wall.position.set(x,height/2,z)
  wall.rotation.y = yaw
  scene.add(wall)
}

function ticketRail(s: Scenery,x: number,y: number,z: number,length: number,yaw: number,seed: number): void {
  s.at(x,y,z,{yaw},()=>{
    s.box(0,0,0,length,.06,.06,steelDark)
    const count = Math.floor(length/.34)
    for (let i=0;i<count;i++) {
      const tall = .34+(i*5+seed)%4*.09
      s.at(-length/2+.2+i*.34,-.02,.05,{roll:((i*7+seed)%5-2)*.04},()=>{
        s.box(0,-tall/2,0,.24,tall,.012,(i+seed)%5===0 ? 0xffb3b9 : cream)
        for (let line=0;line<3;line++) s.box(0,-.1-line*.08,.01,.16,.02,.006,line===0 ? red : navy)
      })
    }
  })
}

function freezer(s: Scenery): void {
  const z = -16.4
  s.at(half-.08,0,z,{yaw:-Math.PI/2},()=>{
    s.box(0,1.55,-.02,3.2,3.1,.1,steelDark)
    s.box(0,1.45,.06,2.1,2.8,.06,0x9fe6ff,.75)
    // Shelves of frozen dinners behind the open door.
    for (const y of [.7,1.35,2]) {
      s.box(0,y,.14,2,.05,.18,cream)
      for (let i=0;i<7;i++) s.box(-.82+i*.27,y+.15,.16,.2,.24,.14,[0x5a86f0,cream,mint,0x9fb8ff][(i*3+Math.round(y*7))%4])
    }
    s.at(1.12,1.45,.1,{yaw:-1.05},()=>{
      s.box(1.02,0,0,2.04,2.76,.18,steel)
      s.box(1.02,0,.1,1.7,2.4,.02,0xdfe4ff)
      s.box(1.78,0,.17,.1,.6,.1,red)
    })
    s.box(0,3.24,.1,3.3,.34,.2,navy)
    s.pool(half-1,.01,z,3,3,0xcff4ff,.5)
  })
  s.sign('WALK-IN · NO WALK-OUTS',half-.32,3.24,z,3,.26,navy,0x9fe6ff,-Math.PI/2,.9)
}

function nightWindow(): THREE.CanvasTexture {
  return painted(1024,420,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,420)
    for (const [stop,color] of [[0,'#4a3fb0'],[.6,'#b44fae'],[1,'#ff9a6e']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,1024,420)
    sunRays(ctx,512,420,900,24,'#ffc86a3a')
    ctx.fillStyle = '#fff3d0'
    ctx.beginPath()
    ctx.arc(760,110,46,0,7)
    ctx.fill()
    ctx.fillStyle = '#5b3f9c'
    for (let i=0;i<26;i++) ctx.fillRect(i*42-10,420-90-((i*73)%100)*1.5,38,300)
    ctx.fillStyle = '#ffd98a'
    for (let i=0;i<70;i++) ctx.fillRect((i*137)%1024,300+((i*53)%100),8,11)
  })
}

/** Victoria's pass: the far wall, a wood oven like a furnace door, and every version so far. */
function thePass(s: Scenery,scene: THREE.Scene,burners: Burners): void {
  const z = back+.2
  s.at(0,0,z,{},()=>{
    // Oven mouth, drawn as nested arches.
    for (const [radius,depth,color,glow] of [[2.35,.5,copper,0],[2.05,.56,copperLight,0],[1.8,.6,0x8a2f3c,.3],[1.55,.64,0xff7a35,.9],[1.1,.68,0xffc247,1]] as const) {
      const arch = Array.from({length:13},(_,i): [number,number]=>[Math.cos(i/12*Math.PI)*radius,1.35+Math.sin(i/12*Math.PI)*radius])
      s.prism([[-radius,.9],[radius,.9],...arch],0,depth,color,glow)
    }
    for (let i=0;i<11;i++) {
      const angle = Math.PI*(i+.5)/11
      s.at(Math.cos(angle)*2.2,1.35+Math.sin(angle)*2.2,.52,{roll:angle-Math.PI/2},()=>s.box(0,0,0,.42,.26,.06,i%2 ? red : gold))
    }
    s.box(0,.45,.4,5.2,.9,.9,teal)
    s.box(0,.92,.44,5.4,.08,1,cream)
    for (const side of [-1,1]) {
      s.box(side*4.2,1.02,.42,2.8,2.04,.8,steel)
      for (let shelf=0;shelf<3;shelf++) {
        s.box(side*4.2,.36+shelf*.64,.84,2.5,.05,.12,navy)
        for (let i=0;i<8;i++) s.cylinder(side*4.2-1.1+i*.31,.5+shelf*.64,.86,.1,.12,.2+(i+shelf)%3*.05,[copper,cream,mint,steelDark][(i+shelf)%4],9)
      }
      s.box(side*4.2,2.1,.44,2.9,.1,.9,cream)
    }
  })
  burners.add(scene,0,1,z+.95,0,[-1,-.4,.3,.95],2.1)
  s.glow(0,1.9,z+1.1,6,4.4,0xff8a3a,.4)
  s.sign('ORDER UP: V17',0,3.98,z+.4,3.4,.52,navy,red,0,1)
  s.box(0,3.98,z+.3,3.6,.68,.14,navy)
  ticketRail(s,-4.1,3.3,z+.4,3,0,2)
  ticketRail(s,4.1,3.3,z+.4,3,0,5)
}

const tossing: Stance = {expression:'shocked',pose:{chestPitch:-.14,headPitch:-.4,leftX:.34,leftY:.3,leftZ:.3,rightX:-.2,rightY:-.12,rightZ:.5,leftGrip:0,rightGrip:1}}
const stirring: Stance = {expression:'focus',pose:{chestPitch:.24,chestYaw:.12,leftX:.2,leftY:-.24,leftZ:.4,rightX:-.14,rightY:-.08,rightZ:.44,rightGrip:1}}
const hiding: Stance = {expression:'shocked',feet:{spread:.16,forward:.24,height:0},pose:{hipY:-.5,chestPitch:.3,leftX:.2,leftY:.24,leftZ:.14,rightX:-.2,rightY:.24,rightZ:.14,leftElbow:1,rightElbow:1}}

function wayIn(s: Scenery,scene: THREE.Scene,texture: THREE.Texture): void {
  const {x,width,height,from} = entrance
  const middle = (from+front)/2, length = from-front
  const left = x-width/2, right = x+width/2
  s.merged(()=>{
    s.box((left-half)/2,top/2,front+.1,left+half,top,.2,cream)
    s.box((right+half)/2,top/2,front+.1,half-right,top,.2,cream)
    s.box(x,(top+height)/2,front+.1,width,top-height,.2,cream)
  })
  for (const side of [-1,1]) {
    tiled(scene,texture,x+side*width/2,middle,length,-side*Math.PI/2,height)
    s.box(x+side*(width/2+.06),height/2,middle,.1,height,length,cream)
  }
  s.box(x,height+.05,middle,width+.2,.1,length,0xb3b6f0,.3)
  s.box(x,height-.03,middle,.8,.05,1.2,0xfff6dc,1)
  s.box(x,-.03,middle,width,.06,length+.2,0x5fc4b4)
  s.mat(x,.004,middle,width*.72,length,0xfff0dc)
  s.sign('0 DAYS SINCE LAST REVISION',right-.02,1.62,middle,1.7,.3,red,0xffffff,-Math.PI/2,.8)
}

function room(s: Scenery,scene: THREE.Scene): void {
  const middle = (front+back)/2, length = front-back
  s.mat(0,0,middle,half*2+.2,length,0xfff0dc)
  s.merged(()=>{
    for (let row=0;row<length/.9;row++) for (let i=row%2;i<13;i+=2) s.mat(-half+.45+i*.9,.002,front-.45-row*.9,.9,.9,0x5fc4b4)
  })
  const texture = tileWall()
  for (const side of [-1,1]) {
    tiled(scene,texture,side*half,middle,length,-side*Math.PI/2)
    s.box(side*(half+.2),top/2,middle,.2,top,length,cream)
    s.box(side*(half-.04),.12,middle,.1,.24,length,navy)
  }
  tiled(scene,texture,0,back,half*2,0)
  wayIn(s,scene,texture)
  s.box(0,top+.1,middle,half*2+.4,.2,length,0xb3b6f0)
  for (let z=front-1.5;z>back;z-=3) {
    s.box(0,top-.1,z,half*2,.2,.16,0x7f88d8)
    for (const x of [-1.9,1.9]) {
      s.box(x,top-.34,z-1.5,.44,.08,1.9,0xfff6dc,1)
      s.box(x,top-.26,z-1.5,.56,.1,2,navy)
    }
  }
  // Extraction duct the length of the room.
  s.at(0,top-.42,middle,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.32,.32,length,steel,12))
  for (let z=front-1;z>back;z-=2.2) s.at(0,top-.42,z,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.36,.36,.1,steelDark,12))
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

export function kitchen(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const burners = new Burners()
  room(s,scene)
  for (const [i,z] of [2.6,-.6,-4.2,-6.8,-9.4,-13.2,-15.8,-18.6].entries()) rangeRow(s,burners,scene,-half+.62,z,Math.PI/2,i)
  freezer(s)
  thePass(s,scene,burners)
  const evening = new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.9),sky(nightWindow()))
  evening.position.set(half-.1,2.6,-7.6)
  evening.rotation.y = -Math.PI/2
  evening.layers.set(unshadowedLayer)
  scene.add(evening)
  s.at(half-.08,2.6,-7.6,{yaw:-Math.PI/2},()=>{
    for (const y of [-1,1]) s.box(0,y,.04,5.5,.12,.16,navy)
    for (const x of [-2.7,-.9,.9,2.7]) s.box(x,0,.04,.12,2,.14,navy)
  })
  for (const [x,z] of [[half-.62,2],[half-.62,-1.4],[half-.62,-5.6],[half-.62,-9.6],[half-.62,-21.6],[half-.62,-24.4]]) s.at(x,0,z,{yaw:-Math.PI/2},()=>{
    s.box(0,.46,0,2.6,.92,.84,mint)
    s.box(0,.95,.02,2.7,.07,.92,cream)
    for (const door of [-.86,0,.86]) { s.box(door,.46,.43,.78,.68,.03,cream); s.box(door+.28,.5,.46,.04,.24,.04,navy) }
  })
  for (const [x,z] of [[half-.62,1.6],[half-.7,-1.6],[half-.62,-21.4]]) fragile(scene,'stockpot',x,.98,z)
  for (const [x,z] of [[half-.6,-5.2],[half-.6,-9.8],[half-.6,-24.6]]) fragile(scene,'bottles',x,.98,z)
  for (const [x,z] of [[half-.6,-6.2],[half-.6,-10.4],[half-.6,-22.4],[half-.6,-.8]]) fragile(scene,'cloche',x,.98,z)
  ticketRail(s,half-.16,3.3,-1,6,-Math.PI/2,1)
  ticketRail(s,half-.16,3.3,-23,7,-Math.PI/2,3)
  s.sign('YES CHEF · YES CLIENT',half-.14,3.86,-1,4.6,.5,red,0xffffff,-Math.PI/2,.7)
  let serial = 0
  for (const group of posts) for (const post of group) if (post.stance==='desk') {
    prepBench(s,post,serial)
    if (serial%2) fragile(scene,'stockpot',post.x+Math.sin(post.yaw)*.6+.42*Math.cos(post.yaw),1.08,post.z+Math.cos(post.yaw)*.6-.42*Math.sin(post.yaw),post.yaw,.72)
    serial++
  }
  for (const [look,stance,x,z,yaw] of [
    [looks.chef,tossing,-half+1.6,-9.2,-Math.PI/2],[looks.waiter,hiding,half-1.6,-3.6,-1.9],[looks.chef,stirring,-half+1.6,-15.8,-Math.PI/2],
    [looks.oliver,hiding,-half+1.7,2.6,2.2],[looks.chef,hiding,3.9,-26.6,-2.4],
  ] as const) {
    const cook = statue(look,stance)
    cook.position.set(x,0,z)
    cook.rotation.y = yaw
    scene.add(cook)
  }
  s.dress()
  const pieces = new Map<number,SetPiece>([[1,new Dropper(potRack(),stops[1],6.2,2.9,1)]])
  for (const piece of pieces.values()) scene.add(piece.object)
  const spareRack = potRack()
  spareRack.position.set(1.8,3,-3.4)
  spareRack.rotation.y = .3
  scene.add(spareRack)
  const fires = flambes(scene,beat,track)
  scene.background = new THREE.Color(0xb9a8e8)
  scene.fog = new THREE.Fog(0xe8c4d8,22,80)
  return {
    lighting:service,view:track,floor:()=>0,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      burners.animate(seconds)
      for (const fire of fires) fire.animate(rail,seconds)
    },
    piece:encounter=>pieces.get(encounter),
  }
}
