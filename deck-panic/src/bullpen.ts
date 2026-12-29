import * as THREE from 'three'
import { looks, type Look } from './cast/looks'
import { ducking } from './cast/moves'
import { statue, type Stance } from './cast/statue'
import { SwingDoors } from './doors'
import { column, copier, cubicle, desk, fragile, officeChair, plantPot, roundTable, shelves } from './furniture'
import { Dropper, mailCart, projectorScreen, Roller } from './pieces'
import { unshadowedLayer, veil } from './render/ink'
import { fillShape, painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { ahead, endOf, follow, placePosts, spread, stride, type Knot, type SetPiece, type Stage, type View } from './stage'

const eye = 1.6
const fov = 48
const left = -8
const right = 8
const top = 3.7
const hallEnd = -64
const corridorEnd = -84
const doorWidth = 2.6
const doorHeight = 2.7
/** Rail second at which the managing director's doors fly open. */
const doorsAt = 31.2

const navy = 0x1c2a5c
const cream = 0xfff3dc
const carpet = 0xd3748c
const carpetDark = 0xc2637f
const wood = 0x8a4b2c
const gold = 0xffc338
const teal = 0x2fc9b2
const red = 0xf5384f
const fabrics = [0x3f6fc4,0x2f9fae,0x5c74c9]

const path: readonly Knot[] = [
  {at:0,x:.3,z:3.8,yaw:.08},{at:1.6,x:0,z:0,yaw:.6},{at:3.7,x:1.15,z:-5.6,yaw:.1},
  {at:6.4,x:-.3,z:-14,yaw:-.62},{at:8.9,x:-1.1,z:-20.4,yaw:-.02},{at:11.6,x:.4,z:-28,yaw:.62},
  {at:14.2,x:2.4,z:-34.4,yaw:.06},{at:17,x:1.8,z:-42,yaw:.42},{at:18.7,x:3.7,z:-46.6,yaw:.12},{at:20.2,x:2.1,z:-50.6,yaw:-.24},
  {at:22.4,x:-.8,z:-57,yaw:-1.35},{at:24.6,x:-.3,z:-62,yaw:-.1},{at:27.4,x:0,z:-69,yaw:0},{at:32.8,x:0,z:corridorEnd+.1,yaw:0,stride},
]
const office: readonly Knot[] = [{at:0,x:0,z:5.5,yaw:0,stride},{at:2.8,x:0,z:0,yaw:0,pitch:-.02},{at:6.4,x:0,z:-1.4,yaw:0}]

const dusk: Lighting = {
  sun:[-.8,.4,.44],sunColor:0xffe2b8,sunStrength:1.16,skyShade:0x9a8fd8,groundShade:0x7a5fa6,rim:0xffb56b,
  shafts:.1,ceiling:3.3,bloom:.36,saturation:1.16,shadowReach:12,
}

/** Sunset over Manhattan, in the same bands and rays as the title poster. */
function sunset(): THREE.CanvasTexture {
  return painted(2048,768,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,768)
    for (const [stop,color] of [[0,'#3c3a8f'],[.3,'#8d56a8'],[.52,'#ef6f7f'],[.7,'#ffb063'],[1,'#ffe39a']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,2048,768)
    sunRays(ctx,1240,520,2200,24,'#ffd98a55')
    ctx.fillStyle = '#fff1c4'
    ctx.beginPath()
    ctx.arc(1240,520,96,0,7)
    ctx.fill()
    ctx.fillStyle = '#ff9d8a'
    for (const [x,y,w] of [[200,210,420],[760,150,300],[1500,240,460],[300,360,360],[1700,390,300]]) {
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+w,y-14)
      ctx.lineTo(x+w*.7,y+16)
      ctx.lineTo(x+w*.2,y+20)
      ctx.fill()
    }
    for (const [layer,color] of ['#b0628f','#7a4a8c','#4a3a7c'].entries()) {
      ctx.fillStyle = color
      for (let i=0;i<34;i++) {
        const seed = (i*73+layer*41)%100
        const width = 44+seed*.7, height = 70+layer*46+(seed*7%100)*(1.5+layer*.4)
        const x = i*64-20+layer*17
        ctx.fillRect(x,768-height,width,height)
        if (seed%5===0) ctx.fillRect(x+width/2-3,768-height-46,6,46)
        if (layer) for (let k=0;k<18;k++) {
          if ((k*37+seed)%3) continue
          ctx.fillStyle = '#ffd98a'
          ctx.fillRect(x+8+(k%4)*(width-16)/4,768-height+14+Math.floor(k/4)*26,7,12)
          ctx.fillStyle = color
        }
      }
    }
  })
}

/** Nearer towers in real geometry, so the view shifts as the camera runs past. */
function towers(scene: THREE.Object3D,length: number): void {
  const b = new Scenery(scene)
  for (let i=0;i<15;i++) {
    const seed = (i*61+17)%100
    const x = left-16-(seed%5)*6, z = 12-i*length/13
    const height = 10+seed*.22, width = 5+(seed%4)*1.4
    b.box(x,height/2-14,z,width,height,width,[0x54407f,0x64478a,0x453873][i%3])
    for (let k=0;k<26;k++) {
      if ((k*29+seed)%3===0) continue
      b.box(x+width/2+.02,height-15.2-Math.floor(k/4)*1.3,z-width/2+.8+(k%4)*(width-1.2)/4,.05,.62,.5,(k*7+seed)%4 ? 0xffcf7a : 0xff9d6b,.8)
    }
  }
  b.finish(scene).layers.set(unshadowedLayer)
}

function skyline(scene: THREE.Object3D,length: number): void {
  const picture = sunset()
  backdrop(scene,picture,length+90,56,{x:left-58,y:9,z:-length/2+8,yaw:Math.PI/2})
  backdrop(scene,picture,length+90,56,{x:left-58+length/2,y:9,z:-length-60})
  towers(scene,length)
}

function windows(s: Scenery,x: number,from: number,to: number,facing: number): void {
  const length = from-to, middle = (from+to)/2
  s.box(x-facing*.12,.27,middle,.3,.54,length,0xe8dcc8)
  s.box(x+facing*.06,.57,middle,.34,.07,length,cream)
  s.box(x-facing*.05,top-.16,middle,.3,.34,length,navy)
  s.box(x,2.62,middle,.09,.07,length,navy)
  for (let z=from;z>=to-.01;z-=1.9) s.box(x,top/2+.2,z,.14,top-.4,.11,navy)
  for (let z=from-7.6;z>to;z-=7.6) {
    s.box(x+facing*.1,top/2,z,.5,top,.7,0xd9cbe6)
    s.box(x+facing*.37,1.5,z,.04,.42,.3,red)
  }
}

function ceilingRun(s: Scenery,width: number,from: number,to: number): void {
  const middle = (from+to)/2, length = from-to
  s.box(0,top+.08,middle,width,.16,length,0x5a5f9a)
  for (let z=from-2;z>to;z-=4.4) {
    s.box(0,top-.12,z,width,.24,.2,0x3d4382)
    for (const x of [-3.6,0,3.6]) {
      if (Math.abs(x)>width/2-1) continue
      s.box(x,3.16,z-2.2,.26,.07,2.6,0xfff6dc,1)
      s.box(x,3.23,z-2.2,.34,.08,2.7,navy)
      for (const end of [-1.1,1.1]) s.box(x,3.46,z-2.2+end,.02,.42,.02,navy)
    }
  }
  if (width<10) return
  s.at(5.4,3.42,middle,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.24,.24,length,0x9aa6cf,10))
  for (let z=from-1;z>to;z-=3.1) s.at(5.4,3.42,z,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.27,.27,.09,0x6f7bb0,10))
}

function tickerTape(): THREE.CanvasTexture {
  const texture = painted(2048,96,ctx=>{
    ctx.fillStyle = '#0c1130'
    ctx.fillRect(0,0,2048,96)
    ctx.font = '62px Anton, sans-serif'
    let x = 20
    for (const [name,move] of [['ATLAS','▲ 47.0'],['SYNERGY','▼ 12.4'],['COFFEE','▲ 88.1'],['SLEEP','▼ 99.9'],['EBITDA*','▲ 3.3'],['MORALE','▼ 41.7']]) {
      ctx.fillStyle = '#fff3cf'
      ctx.fillText(name,x,72)
      x += ctx.measureText(name).width+18
      ctx.fillStyle = move[0]==='▲' ? '#3ff0b0' : '#ff5a68'
      ctx.fillText(move,x,72)
      x += ctx.measureText(move).width+52
    }
  })
  texture.wrapS = THREE.RepeatWrapping
  return texture
}

function marketScreen(kind: number): THREE.CanvasTexture {
  return painted(512,320,ctx=>{
    ctx.fillStyle = '#0d1638'
    ctx.fillRect(0,0,512,320)
    ctx.strokeStyle = '#27407c'
    ctx.lineWidth = 2
    for (let x=0;x<512;x+=48) ctx.strokeRect(x,0,1,320)
    for (let y=20;y<320;y+=48) ctx.strokeRect(0,y,512,1)
    ctx.lineJoin = 'round'
    if (kind===2) {
      for (const [i,color] of ['#ffc338','#f5384f','#2fc9b2','#3d72d8'].entries()) {
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.moveTo(180,170)
        ctx.arc(180,170,112,i*1.57,i*1.57+1.4+i*.05)
        ctx.fill()
        ctx.fillRect(340,70+i*52,130-i*22,28)
      }
      return
    }
    ctx.strokeStyle = kind ? '#ff5a68' : '#3ff0b0'
    ctx.lineWidth = 9
    ctx.beginPath()
    for (let i=0;i<=16;i++) {
      const rise = kind ? 60+i*13 : 270-i*13
      ctx[i ? 'lineTo' : 'moveTo'](i*32,rise+Math.sin(i*2.4+kind)*26)
    }
    ctx.stroke()
    ctx.fillStyle = '#fff3cf'
    ctx.font = '44px Anton, sans-serif'
    ctx.fillText(kind ? 'WEEKEND PLANS' : 'PROJECT ATLAS',24,56)
  })
}

/** Somebody in the deal team has been investigating version control. */
function suspectBoard(): THREE.CanvasTexture {
  return painted(1820,432,ctx=>{
    ctx.fillStyle = '#e39a55'
    ctx.fillRect(0,0,1820,432)
    ctx.fillStyle = '#c97f41'
    for (let i=0;i<420;i++) ctx.fillRect((i*137)%1820,(i*89)%432,5,4)
    const suspects = [
      ['BRAD',150,150,'#4b2a1c','#ffd0a1'],['LEGAL',420,270,'#9aa3bf','#bb6d4a'],['THE CLIENT',700,140,'#1c2144','#ffbd83'],
      ['OLIVER',1040,270,'#1c2144','#8a4b2c'],['BOTH VPS',1330,140,'#ffc338','#ffd0a1'],['YOU?',1640,250,'#233a7a','#ffbd83'],
    ] as const
    for (const [i,[name,x,y,hair,skin]] of suspects.entries()) {
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate((i%2 ? 1 : -1)*(.04+i*.008))
      ctx.fillStyle = '#8f5528'
      ctx.fillRect(-72,-82,156,196)
      ctx.fillStyle = '#fffdf2'
      ctx.fillRect(-78,-90,156,196)
      ctx.fillStyle = ['#2fc9b2','#8f86c8','#f5a83c'][i%3]
      ctx.fillRect(-66,-78,132,128)
      fillShape(ctx,'#1c2a5c',[[-58,50],[-34,14],[34,14],[58,50]])
      fillShape(ctx,'#fffdf2',[[-12,14],[12,14],[0,36]])
      fillShape(ctx,skin,[[-26,-42],[26,-42],[24,2],[0,20],[-24,2]])
      fillShape(ctx,hair,[[-32,-14],[-34,-52],[-6,-68],[34,-56],[32,-14],[22,-36],[-18,-34]])
      ctx.fillStyle = '#1c2144'
      ctx.fillRect(-18,-18,12,6)
      ctx.fillRect(6,-18,12,6)
      ctx.font = '34px Anton, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(name,0,92,146)
      ctx.restore()
    }
    ctx.strokeStyle = '#f5384f'
    ctx.lineWidth = 6
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (const from of [0,1,2,3,4,5,3,1,4,2,0]) ctx.lineTo(suspects[from][1],suspects[from][2]-78)
    ctx.stroke()
    ctx.fillStyle = '#f5384f'
    for (const [,x,y] of suspects) {
      ctx.beginPath()
      ctx.arc(x,y-78,11,0,7)
      ctx.fill()
    }
    ctx.textAlign = 'center'
    for (const [text,x,y,color] of [['V12',290,96,'#ffe066'],['FINAL',560,330,'#8ff0c8'],['FINAL 2',860,70,'#ffb0c0'],['REAL FINAL',1186,330,'#ffe066'],['V47?!',1486,330,'#8ff0c8']] as const) {
      ctx.fillStyle = color
      ctx.fillRect(x-62,y-44,124,88)
      ctx.fillStyle = '#1c2144'
      ctx.font = '40px Anton, sans-serif'
      ctx.fillText(text,x,y+16,112)
    }
  })
}

const napping: Stance = {expression:'out',feet:{spread:.13,forward:.34,height:0},pose:{
  hipY:-.44,hipPitch:.1,chestPitch:.95,headPitch:1.1,headRoll:.5,leftX:.16,leftY:.1,leftZ:.42,rightX:-.18,rightY:.1,rightZ:.42,leftTwist:1,rightTwist:1,leftElbow:1,rightElbow:1,
}}
const hiding: Stance = {expression:'worried',feet:{spread:.13,forward:.34,height:0},pose:ducking}
const typing: Stance = {expression:'tired',feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.3,chestPitch:.1,headPitch:-.06,leftX:.14,leftY:-.3,leftZ:.4,rightX:-.14,rightY:-.26,rightZ:.4,leftTwist:1,rightTwist:1}}
const onHold: Stance = {expression:'shout',pose:{leftX:.2,leftY:.16,leftZ:.08,leftElbow:.8,rightX:-.46,rightY:.1,rightZ:.3,rightGrip:0,chestPitch:-.04}}
const surrendering: Stance = {expression:'shocked',pose:{leftX:.24,leftY:.3,leftZ:.08,rightX:-.24,rightY:.3,rightZ:.08,leftElbow:1,rightElbow:1,chestPitch:.08}}

// Pale jackets mark everyone who is only trying to work here.
const pale: Look = {...looks.oliver,outfit:'suit',eyewear:'none',suit:'#dfe8fb',dark:'#6f86b8',light:'#ffffff'}
const deskmates: readonly Look[] = [
  looks.oliver,
  {...pale,hair:'bob',hairColor:'#a4502c',hairLight:'#e08a4c',skin:'#ffd9b5',shade:'#e59a7a',tie:'#2fc9b2'},
  {...pale,hair:'part',hairColor:'#2a2038',hairLight:'#5b4a6c',skin:'#e79a68',shade:'#a95a44',tie:'#f5384f',build:'square'},
  {...pale,hair:'bun',hairColor:'#e0a63e',hairLight:'#ffd77a',skin:'#c98058',shade:'#8f4d40',tie:'#8f6bd6',eyewear:'glasses'},
]
/** Who sits at which spare cubicle, keyed by the number that also varies its clutter. */
const residents = new Map<number,readonly [deskmate: number,stance: Stance]>([
  [21,[1,typing]],[31,[2,hiding]],[45,[3,surrendering]],[79,[0,onHold]],[83,[3,typing]],[91,[2,onHold]],
  [98,[1,napping]],[101,[0,surrendering]],[129,[2,typing]],[133,[1,surrendering]],[143,[3,onHold]],
])

function colleague(scene: THREE.Scene,look: Look,stance: Stance,x: number,z: number,yaw: number): void {
  const figure = statue(look,stance)
  figure.position.set(x,0,z)
  figure.rotation.y = yaw
  scene.add(figure)
}

function track(rail: number,_seconds: number,out: View): void { follow(path,rail,eye,fov,out) }

function officeTrack(rail: number,_seconds: number,out: View): void { follow(office,rail,eye,fov,out) }

/** True where furniture would stand in the way of a fight, a shot or the camera. */
function blocked(posts: readonly (readonly { x: number; z: number }[])[],stops: readonly View[],x: number,z: number,gap: number): boolean {
  return posts.some((group,stop)=>group.some(post=>Math.hypot(post.x-x,post.z-z)<gap+.55 || toSegment(x,z,stops[stop].x,stops[stop].z,post.x,post.z)<gap)) ||
    path.some((knot,i)=>i>0 && toSegment(x,z,path[i-1].x,path[i-1].z,knot.x,knot.z)<gap)
}

function hall(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const stops = beat.encounters.map(({at})=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov}
    track(at,0,out)
    return out
  })
  const s = new Scenery(scene)
  const outside = new THREE.Group()
  scene.add(outside)
  skyline(outside,96)
  s.merged(()=>{
    s.mat(0,0,(8+hallEnd)/2,right-left,8-hallEnd,carpet)
    for (let z=6;z>hallEnd;z-=4) for (let x=left+1;x<right;x+=4) s.mat(x+(z%8 ? 1 : 0),.003,z-1,2,2,carpetDark)
  })
  windows(s,left,7,hallEnd,1)
  ceilingRun(s,right-left,8,hallEnd)
  // Right-hand wall: market screens over a long ticker.
  s.box(right+.1,top/2,(8+hallEnd)/2,.2,top,8-hallEnd,0xe9dff0)
  s.box(right-.02,.5,(8+hallEnd)/2,.1,1,8-hallEnd,0x8f86c8)
  s.box(right-.04,1.02,(8+hallEnd)/2,.12,.07,8-hallEnd,cream)
  const tape = tickerTape()
  const tapes = [-15,-39].map(z=>{
    s.box(right-.08,3.02,z,.14,.62,19,navy)
    const material = s.panel(tape,right-.16,3.02,z,18.6,.5,-Math.PI/2,.82)
    material.window.value.z = 2.4
    return material
  })
  for (let i=0;i<8;i++) {
    const z = -6-i*5.4
    s.box(right-.06,2.02,z,.1,1.28,2.1,navy)
    s.panel(marketScreen(i%3),right-.13,2.02,z,1.96,1.14,-Math.PI/2,.8)
  }
  s.box(0,top/2,8.1,right-left,top,.2,0xe9dff0)

  // Post cover first; ordinary desks then fill whatever room is left.
  for (const [stop,group] of posts.entries()) {
    for (const [index,post] of group.entries()) {
      if (stop===5) continue
      const facing = stop===4 ? -Math.PI/2 : 0
      if (post.stance==='desk') {
        if (stop===4) continue
        const toCamera = {x:Math.sin(post.yaw),z:Math.cos(post.yaw)}
        s.at(post.x+toCamera.x*.42,0,post.z+toCamera.z*.5,{yaw:facing},()=>{
          if (stop===2) copier(s)
          else cubicle(s,fabrics[(stop+index)%3],cream,stop*3+index)
        })
        if (stop!==2) {
          const across = index%2 ? .55 : -.55
          fragile(scene,'monitorBack',post.x+toCamera.x*.42+across,.79,post.z+toCamera.z*.5-.02,facing+(index%2 ? -.3 : .3))
          if (index%2) fragile(scene,'lamp',post.x+toCamera.x*.42-.78,.79,post.z+toCamera.z*.5-.1)
        }
      } else if (post.stance!=='open') {
        const side = post.stance==='left' ? -1 : 1
        const {x,z} = ahead(stops[stop],post.right+side*1.28*spread(),beat.encounters[stop].posts[index][1]-.5)
        s.at(x,0,z,{},()=>column(s,1.05,.7,top,0xd9cbe6,navy))
        s.at(x,1.62,z+.37,{},()=>{ s.box(0,0,0,.5,.62,.03,red); s.box(0,.06,.02,.3,.32,.02,cream) })
      }
    }
  }
  for (let row=0;row<24;row++) {
    const z = 4-row*2.9
    for (const [column,x] of [-6.3,-4.1,3.4,5.7].entries()) {
      if (z<hallEnd+2 || (z<-48 && x>0) || blocked(posts,stops,x,z,1.5)) continue
      const seed = row*7+column*3
      const resident = residents.get(seed)
      s.at(x,0,z,{yaw:seed%4===0 ? Math.PI : 0},()=>{
        cubicle(s,fabrics[seed%3],cream,seed)
        s.at(.1,0,-.85,{yaw:seed*1.3},()=>officeChair(s,seed%2 ? navy : 0x6b4b9a))
      })
      if (resident) colleague(scene,deskmates[resident[0]],resident[1],x+.1,z-.72,(seed%5-2)*.16)
      if (seed%3) fragile(scene,'monitor',x-.42,.79,z-.08,Math.PI+(seed%5-2)*.12)
      if (seed%5===1) fragile(scene,'plant',x+.95,1.16,z+.44,0,.5)
      if (seed%4===2) fragile(scene,'lamp',x+.7,.79,z)
    }
  }
  for (const [x,z] of [[-7.2,-9],[-7.2,-36],[7.2,-22],[7.2,-47]]) if (!blocked(posts,stops,x,z,.9)) fragile(scene,'plant',x,0,z,0,1.35)
  for (const [x,z] of [[7.4,-1.5],[7.4,-27]]) fragile(scene,'cooler',x,0,z,-Math.PI/2)
  colleague(scene,deskmates[0],napping,-6.2,-20.2,.2)
  colleague(scene,deskmates[2],napping,5.6,-6.4,Math.PI-.4)
  colleague(scene,deskmates[1],hiding,-6.6,-46.5,.8)
  s.sign('THE BULLPEN',-1.9,3.02,-8.6,3.2,.52,navy,gold)
  s.box(-1.9,3.02,-8.66,3.4,.64,.08,navy)
  s.sign('NO EXIT BEFORE MIDNIGHT',-2.2,3.02,-34.6,4,.44,red,0xffffff)
  s.box(-2.2,3.02,-34.66,4.2,.64,.08,navy)
  dealRoom(s,scene)
  const doors = corridor(s,scene,posts[5],stops[5],beat)
  s.dress()

  const pieces = new Map<number,SetPiece>([
    [1,new Roller(mailCart(),stops[1],5.4,.75)],
    [4,new Dropper(projectorScreen(),stops[4],6,2.75,.86,1.1)],
  ])
  for (const piece of pieces.values()) scene.add(piece.object)
  scene.background = new THREE.Color(0xffb98a)
  scene.fog = new THREE.Fog(0xb886bd,22,86)
  const way = endOf(path)
  return {
    lighting:{...dusk,lamps:[0,1,2,3,4,5,6,7,8,9,10,11].flatMap((i): [number,number,number,number][]=>[[3.6,3,1-i*6,5.4],[-2.6,3,-2-i*6,3.6]]).concat([[0,2.7,-67,4.6],[0,2.7,-73,4.6],[0,2.7,-79,4.6],[5.4,2.8,-57,5]])},
    view:track,floor:()=>0,outside,
    passage:{way:()=>way,seen:doorsAt-.05-beat.duration,light:[-1.4,.8]},cues:[[doorsAt,'burst']],
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      for (const tapeMaterial of tapes) tapeMaterial.window.value.x = seconds*.06
      doors.animate(rail-doorsAt)
    },
    piece:encounter=>pieces.get(encounter),
  }
}

function dealRoom(s: Scenery,scene: THREE.Scene): void {
  const near = 2.5, front = -51.6, back = -62.6
  const middle = (front+back)/2, length = front-back
  s.mat((near+right)/2,.006,middle,right-near,length,0x8f4a74)
  for (const z of [front,back]) s.box((near+right)/2,top/2,z,right-near,top,.14,0xd9cbe6)
  s.box(near,.09,middle,.12,.18,length,navy)
  s.box(near,2.72,middle,.12,.12,length,navy)
  s.box(near,3.2,middle,.1,.86,length,0xd9cbe6)
  for (const z of [front,-53.4,-60.8,back]) s.box(near,1.4,z,.12,2.8,.12,navy)
  for (const z of [-52.5,-61.7]) {
    const pane = veil(new THREE.PlaneGeometry(1.7,2.5),{color:0xbfe9ff,opacity:.2})
    pane.position.set(near,1.44,z)
    pane.rotation.y = -Math.PI/2
    scene.add(pane)
  }
  // The first thing in view on the way round the corner.
  s.box(5.3,2.02,front+.1,3.5,1.7,.06,navy)
  s.sign('DAYS SINCE LAST WEEKEND',5.3,2.56,front+.14,3.1,.4,navy,cream)
  s.sign('214',5.3,1.76,front+.14,1.7,.96,cream,red,0,.2)
  s.sign('DEAL ROOM · ATLAS',near-.08,2.7,-57,3.1,.36,navy,gold,-Math.PI/2)
  // One long table screens the whole row of posts.
  s.box(3.9,.78,middle,1.15,.07,7.6,0xc97f45)
  s.box(3.62,.4,middle,.08,.76,7.2,wood)
  for (let i=0;i<6;i++) {
    s.box(3.75,.83,-54-i*1.2,.34,.05,.26,0xfffdf2)
    s.box(4.05,.87,-54.4-i*1.2,.26,.12,.32,[0x3d72d8,red,teal][i%3])
  }
  for (let i=0;i<4;i++) fragile(scene,i%2 ? 'vase' : 'monitorBack',3.66,.82,-53.9-i*2.05,-Math.PI/2)
  s.box(right-.1,top/2,middle,.08,top,length,0x4c5fc4)
  s.box(right-.14,.5,middle,.06,1,length,0x3a4398)
  s.box(right-.16,1.98,middle,.06,2.36,9.3,navy)
  s.panel(suspectBoard(),right-.2,1.98,middle,9.1,2.16,-Math.PI/2)
}

/** Panelled walk to the corner office, past everyone who used to run the place. */
function corridor(s: Scenery,scene: THREE.Scene,posts: readonly { x: number; z: number; stance: string; right: number }[],stop: View,beat: Beat): SwingDoors {
  const half = 3, from = hallEnd, to = corridorEnd
  const length = from-to, middle = (from+to)/2
  s.box(0,-.05,middle,half*2,.1,length,0x5a2a3c)
  s.merged(()=>{
    s.mat(0,.004,middle,2.2,length,0xb5304a)
    for (const x of [-1.02,1.02]) s.mat(x,.008,middle,.08,length,gold)
  })
  ceilingRun(s,half*2,from,to)
  for (const side of [-1,1]) {
    s.box(side*(half+3),top/2,from,5.6,top,.24,0xe9dff0)
    s.box(side*(half+.1),top/2,middle,.2,top,length,wood)
    s.box(side*(half-.03),1.02,middle,.08,.09,length,gold)
    s.box(side*(half-.02),.12,middle,.06,.24,length,0x5b2d1e)
    s.box(side*(half-.03),top-.3,middle,.08,.12,length,gold)
    for (let z=from-1.6;z>to;z-=2.6) {
      s.box(side*(half-.02),.58,z,.05,.62,1.9,0xa8623a)
      if (Math.round((from-z)/2.6)%2) portrait(s,side*(half-.05),z,side)
      else {
        s.cylinder(side*(half-.16),2.1,z,.05,.11,.22,0xffe9a3,8,1)
        s.box(side*(half-.06),2,z,.06,.3,.1,gold)
        s.glow(side*(half-.3),2.1,z,1.3,1.6,0xffc46b,.3)
      }
    }
  }
  for (const [index,post] of posts.entries()) {
    if (post.stance==='open') continue
    const side = post.stance==='left' ? -1 : 1
    const {x,z} = ahead(stop,post.right+side*1.3*spread(),beat.encounters[5].posts[index][1]-.45)
    s.at(x,0,z,{},()=>column(s,1.1,.62,top,0x7a3f24,gold))
    fragile(scene,'trophy',x-side*.62,0,z+.2,0,2)
  }
  s.at(0,0,to+.2,{},()=>{
    const jamb = (half*2-doorWidth)/2
    for (const side of [-1,1]) {
      s.box(side*(doorWidth+jamb)/2,top/2,0,jamb,top,.12,wood)
      s.box(side*(doorWidth/2+.07),doorHeight/2+.03,.06,.14,doorHeight+.06,.2,gold)
    }
    s.box(0,(top+doorHeight)/2,0,doorWidth,top-doorHeight,.12,wood)
    s.box(0,doorHeight+.1,.06,doorWidth+.42,.16,.2,gold)
    s.box(0,.012,0,doorWidth,.03,.36,gold)
  })
  s.sign('MANAGING DIRECTOR',0,3.12,to+.42,3,.4,gold,navy)
  return new SwingDoors(scene,{x:0,z:to+.22,width:doorWidth},(b,side)=>{
    b.box(0,doorHeight/2,0,doorWidth/2-.01,doorHeight-.02,.07,0x6b341f)
    for (const y of [.28,.7]) for (const face of [-1,1]) b.box(0,doorHeight*y,face*.04,.84,doorHeight*.3,.02,gold)
    for (const face of [-1,1]) b.cylinder(-side*.5,1.24,face*.08,.035,.035,.1,gold,8)
  })
}

function portrait(s: Scenery,x: number,z: number,side: number): void {
  s.at(x,2.02,z,{yaw:-side*Math.PI/2},()=>{
    s.box(0,0,0,.94,1.16,.06,gold)
    s.box(0,0,.02,.78,1,.04,0x27407c)
    s.box(0,-.28,.045,.52,.4,.02,navy)
    s.box(0,.1,.05,.26,.34,.02,[0xffbd83,0xbb6d4a,0xffd0a1][Math.abs(Math.round(z))%3])
    s.box(0,.27,.055,.32,.12,.02,[0xd8deef,0x442641,0x9aa3bf][Math.abs(Math.round(z*.7))%3])
    s.box(0,-.2,.058,.06,.24,.01,red)
  })
}

function cornerOffice(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,officeTrack,()=>0)
  const s = new Scenery(scene)
  const half = 5.6, back = -9.4
  const outside = new THREE.Group()
  scene.add(outside)
  skyline(outside,60)
  backdrop(outside,sunset(),130,50,{x:8,y:8,z:back-52})
  // Front wall, which the player only ever sees from the corridor side.
  for (const side of [-1,1]) s.box(side*(half+doorWidth/2)/2,top/2,5.55,half-doorWidth/2,top,.1,wood)
  s.box(0,(top+doorHeight)/2,5.55,doorWidth,top-doorHeight,.1,wood)
  s.box(0,-.05,-2,half*2,.1,15,0x6b341f)
  s.merged(()=>{
    s.mat(0,.004,-4.4,7.4,6.4,0x27407c)
    s.mat(0,.008,-4.4,6.8,5.8,0x3d5aa3)
    s.mat(0,.012,-4.4,2.1,1.9,gold)
  })
  s.box(0,top+.08,-2,half*2,.16,15,0x5a5f9a)
  s.box(0,top-.05,-4.4,6,.1,4.6,0x3d4382)
  for (const x of [-1.9,0,1.9]) s.box(x,top-.13,-4.4,.5,.06,3.4,0xfff6dc,.95)
  windows(s,-half,5,back,1)
  // Rear glazing, split by a pair of columns that frame the boss.
  s.box(0,.27,back-.1,half*2,.54,.3,0xe8dcc8)
  s.box(0,.57,back+.06,half*2,.07,.34,gold)
  s.box(0,top-.16,back,half*2,.34,.3,wood)
  for (let x=-half;x<=half+.01;x+=1.4) s.box(x,top/2+.2,back,.1,top-.4,.14,navy)
  for (const side of [-1,1]) s.at(side*3.7,0,back+.35,{},()=>column(s,.6,.6,top,wood,gold))
  s.box(half+.1,top/2,-2,.2,top,15,0x7a3f24)
  for (const z of [-1.4,-4.2,-7]) s.at(half-.2,0,z,{yaw:-Math.PI/2},()=>shelves(s,2.4,2.9,0x5b2d1e,Math.abs(z*10)))
  for (const [index,post] of posts[0].entries()) {
    const forward = beat.encounters[0].posts[index][1]
    if (post.stance==='desk') {
      s.at(post.x,0,post.z+.72,{},()=>{
        desk(s,3.1,0xc97f45,wood,.82,1)
        s.box(0,.52,.5,3,1.02,.08,wood)
        s.box(0,1.05,.5,3.1,.05,.14,gold)
        s.box(0,.55,.55,1.1,.34,.02,gold)
        s.box(0,.55,.565,.98,.24,.01,navy)
      })
      s.sign('BRAD · STILL ONLINE',post.x,.55,post.z+.72+.58,.92,.2,navy,gold,0,.3)
      fragile(scene,'monitorBack',post.x-1.05,.86,post.z+.7,.3)
      fragile(scene,'monitorBack',post.x+1.05,.86,post.z+.7,-.3)
      fragile(scene,'trophy',post.x+.62,1.08,post.z+1.2)
      fragile(scene,'trophy',post.x-.62,1.08,post.z+1.2)
    } else {
      const side = post.stance==='left' ? -1 : 1
      const x = post.right+side*1.25*spread(), z = -(forward-.5)
      s.at(x,0,z,{},()=>shelves(s,1.15,2.7,0x5b2d1e,side+5))
      s.box(x,1.35,z+.21,1.2,2.76,.03,0x6b341f)
      s.box(x,1.75,z+.23,.72,.9,.03,gold)
      s.box(x,1.75,z+.25,.6,.78,.03,side<0 ? teal : red)
    }
  }
  // Brad's gym, technically a business expense.
  for (const [x,z,color] of [[-4.2,-6.6,red],[4.1,-7.6,teal]] as const) {
    s.cylinder(x,.42,z,.2,.42,.42,color,12)
    s.cylinder(x,.74,z,.42,.2,.36,color,12)
  }
  s.at(-4.4,0,-3.2,{yaw:.5},()=>{
    s.box(0,.42,0,.42,.1,1.3,navy)
    for (const z of [-.5,.5]) s.box(0,.2,z,.5,.4,.08,0xb9c4da)
    s.at(0,.98,-.42,{roll:Math.PI/2},()=>{
      s.cylinder(0,0,0,.025,.025,1.8,0xb9c4da,8)
      for (const end of [-.75,.75]) s.cylinder(0,end,0,.24,.24,.12,navy,12)
    })
    for (const x of [-.3,.3]) s.box(x,.55,-.42,.06,1.1,.06,0xb9c4da)
  })
  s.at(3.6,0,-2.8,{},()=>roundTable(s,.46,0xfffdf2,gold))
  s.at(4.7,0,.6,{},()=>plantPot(s))
  fragile(scene,'vase',3.6,.82,-2.8)
  fragile(scene,'plant',-4.9,0,-8.6,0,1.5)
  fragile(scene,'plant',4.7,0,-9,0,1.5)
  s.dress()
  scene.background = new THREE.Color(0xffb98a)
  scene.fog = new THREE.Fog(0xc58fb8,20,90)
  return {
    lighting:{...dusk,sun:[-.72,.42,-.12],shafts:.14,lamps:[[0,3.2,-4.4,6],[3,3,-2,4.5],[-3,3,-2,4],[0,3,1,4.4]]},
    view:officeTrack,floor:()=>0,outside,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
  }
}

function toSegment(x: number,z: number,ax: number,az: number,bx: number,bz: number): number {
  const dx = bx-ax, dz = bz-az
  const t = Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz || 1)))
  return Math.hypot(x-ax-dx*t,z-az-dz*t)
}

export function bullpen(scene: THREE.Scene,beat: Beat): Stage {
  return beat.id==='corner' ? cornerOffice(scene,beat) : hall(scene,beat)
}
