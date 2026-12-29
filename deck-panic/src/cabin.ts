import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { fragile } from './furniture'
import { shadowOnlyLayer, InkMaterial, unshadowedLayer } from './render/ink'
import { painted, sunRays } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { calm, follow, placePosts, stride, type Knot, type Stage, type View } from './stage'

const eye = 1.56
const fov = 48
const near = 2.4
const far = -8.6
/** Aft of the seats: a galley, the door the player boards through, and a curtain in front of everyone else. */
const tail = 5.5
const doorZ = 3.9
const doorWidth = 1.24
const doorHeight = 1.9
/** The jet bridge, whose opening matches the gate at the end of the concourse. */
const bridge = {from:-12.6,width:2.2,height:2.4}
/** Rail second at which the plane starts to roll, with the player still looking for a seat. */
const pushback = 4.2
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
const white = 0xf4f1ff
const steel = 0xb9c4da

const sunrise: Lighting = {
  sun:[.84,.36,.3],sunColor:0xffd3a0,sunStrength:1.18,skyShade:0x9a96de,groundShade:0x8a6cb0,rim:0xffbf8a,
  shafts:.12,ceiling:2.2,bloom:.4,saturation:1.14,shadowReach:7,
  lamps:[[0,2.2,-1,3.4],[0,2.2,-4.6,3.8],[0,2,-7.8,3]],
}

const path: readonly Knot[] = [
  {at:0,x:bridge.from,z:doorZ,yaw:-Math.PI/2,stride},{at:3,x:-3.9,z:doorZ,yaw:-Math.PI/2},{at:4.2,x:-1.1,z:3.3,yaw:-1},
  {at:5.3,x:-.1,z:1.6,yaw:-.2},{at:6.4,x:0,z:0,yaw:0,pitch:-.02},{at:10.4,x:.1,z:-.8,yaw:.02},
]

/** Half of the fuselage lining, floor to centreline. */
const lining: readonly (readonly [x: number,y: number,color: number])[] = [
  [half-.22,0,0xcdbfd6],[half,.72,cream],[half-.04,1.56,cream],[half-.3,1.84,0xe2d3c4],[2.06,1.86,0xf3efe6],[1.78,2.02,0xf3efe6],[1.8,2.24,0xd9e0f4],[1.24,2.42,0xc7d2f0],[0,2.48,0xc7d2f0],
]

/** One layer of cloud across the picture, `row` pixels down and `depth` deep. */
function cloudBank(ctx: CanvasRenderingContext2D,row: number,depth: number,color: string): void {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0,row+depth)
  for (let x=0;x<=1024;x+=64) ctx.quadraticCurveTo(x-32,row-26-((x*7+row)%5)*5,x,row)
  ctx.lineTo(1024,row+depth)
  ctx.fill()
}

/** Everything a passenger sees on the way up, from the taxiway at the bottom to the sun above the clouds. */
function ascent(): THREE.CanvasTexture {
  const texture = painted(1024,1024,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,1024)
    for (const [stop,color] of [[0,'#4f6fd0'],[.11,'#e58ab0'],[.18,'#ffb872'],[.25,'#ffe6ae'],[.5,'#f7d8d2'],[.7,'#a9c4f2'],[.84,'#c9d6f4'],[.89,'#ffd8ae']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,1024,1024)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0,0,1024,256)
    ctx.clip()
    sunRays(ctx,512,176,900,22,'#ffe0a055')
    ctx.fillStyle = '#fff4cf'
    ctx.beginPath()
    ctx.arc(512,176,34,0,7)
    ctx.fill()
    ctx.restore()
    for (const [row,color] of [[186,'#f7b7b4'],[208,'#fbd2bd'],[232,'#fff0dc'],[330,'#ffe9dc'],[420,'#fdf3ee'],[500,'#f3dfe6'],[580,'#fff6f0']] as const) cloudBank(ctx,row,150,color)
    const below = ctx.createLinearGradient(0,660,0,730)
    below.addColorStop(0,'#fff6f0')
    below.addColorStop(1,'#fff6f000')
    ctx.fillStyle = below
    ctx.fillRect(0,660,1024,70)
    // Terminal and runway, for the few seconds they matter.
    for (const [row,height,color] of [[900,40,'#8d9be0'],[916,30,'#6f7cc8'],[934,90,'#7fc48f'],[958,66,'#6d79ad'],[1000,24,'#8fd09a']] as const) {
      ctx.fillStyle = color
      ctx.fillRect(0,row,1024,height)
    }
    for (let x=0;x<1024;x+=128) {
      ctx.fillStyle = '#5966b8'
      ctx.fillRect(x+10,886-(x*3)%5*8,58,54)
      ctx.fillStyle = '#ffe08a'
      ctx.fillRect(x+16,900-(x*3)%5*8,46,7)
      ctx.fillStyle = '#fff6e0'
      ctx.fillRect(x+30,976,58,7)
      ctx.fillStyle = '#ffc338'
      ctx.fillRect(x+96,950,5,12)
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

/** One side of the lining between two points along the cabin, from its `from`th panel up. */
function lined(wall: Scenery,side: number,z: number,end: number,from = 1): void {
  for (let i=from;i<lining.length;i++) {
    const [ax,ay] = lining[i-1], [bx,by,color] = lining[i]
    if (side>0) wall.polygon([[ax,ay,end],[ax,ay,z],[bx,by,z],[bx,by,end]],color)
    else wall.polygon([[-ax,ay,z],[-ax,ay,end],[-bx,by,end],[-bx,by,z]],color)
  }
}

/** The panel of the lining that starts above the boarding door. */
const overDoor = 4

function galley(s: Scenery,wall: Scenery,scene: THREE.Scene): void {
  const ahead = doorZ-doorWidth/2, behind = doorZ+doorWidth/2
  lined(wall,1,tail,near)
  lined(wall,-1,tail,behind)
  lined(wall,-1,behind,ahead,overDoor)
  lined(wall,-1,ahead,near)
  s.box(-half+.12,doorHeight+.02,doorZ,.5,.14,doorWidth+.16,gold)
  for (const z of [ahead,behind]) s.box(-half+.05,doorHeight/2,z,.42,doorHeight,.12,gold)
  s.box(-half+.05,.02,doorZ,.7,.05,doorWidth,gold)
  // Ovens, trolleys and the coffee, on the side opposite the door.
  s.at(half-.02,0,(near+tail)/2,{yaw:-Math.PI/2},()=>{
    s.box(0,.52,.3,2.9,1.04,.66,steel)
    s.box(0,1.07,.32,3,.07,.74,navy)
    for (let i=0;i<4;i++) {
      s.box(-1.08+i*.72,.5,.64,.62,.86,.03,i%2 ? 0xd7dcf2 : 0xe9ecf6)
      s.box(-1.08+i*.72,.84,.67,.34,.05,.03,red)
    }
    for (let i=0;i<3;i++) {
      s.box(-.94+i*.94,1.5,.2,.8,.5,.4,0xd7dcf2)
      s.box(-.94+i*.94,1.52,.41,.56,.3,.02,0xffb050,.85)
      s.cylinder(-.62+i*.6,1.2,.5,.08,.1,.2,i%2 ? 0x7d3b22 : 0xe6f1ff,10)
    }
  })
  s.at(1.9,0,doorZ-.1,{yaw:-Math.PI/2},()=>s.box(0,2.12,-.02,2.3,.3,.05,navy))
  s.sign('← 1A     EVERYONE ELSE →',1.87,2.12,doorZ-.1,2.2,.22,navy,gold,-Math.PI/2,.8)
  // Economy, behind a curtain so that nobody has to think about it.
  s.box(0,1.25,tail+.06,5.8,2.5,.12,plum)
  for (let i=0;i<13;i++) s.cylinder(-1.1+i*.18,1.08,tail-.06,.1,.085,2.16,i%2 ? 0xd2495f : 0xb93a55,7)
  s.box(0,2.18,tail-.08,2.6,.05,.1,gold)
  s.sign('41 ROWS OF ANALYSTS',0,2.32,tail-.04,1.9,.18,navy,cream,Math.PI,.6)
  const purser = statue(looks.waiter,welcoming)
  purser.position.set(-1.35,0,5)
  purser.rotation.y = -2.1
  scene.add(purser)
}

/** Two of the same photo with different captions, as in every jet bridge on earth. */
function viewpoint(caption: string,ground: string): THREE.CanvasTexture {
  return painted(512,320,ctx=>{
    ctx.fillStyle = ground
    ctx.fillRect(0,0,512,320)
    sunRays(ctx,256,190,460,16,'#ffffff2e')
    ctx.fillStyle = '#1c2a5c'
    ctx.fillRect(146,74,220,136)
    ctx.fillStyle = '#d9e2f3'
    ctx.fillRect(158,86,196,112)
    for (const [i,color] of ['#3d72d8','#2fc9b2','#ffc338','#f5384f'].entries()) {
      ctx.fillStyle = color
      ctx.fillRect(180+i*40,180-20*(i+1),26,20*(i+1))
    }
    ctx.fillStyle = '#23305f'
    ctx.beginPath()
    for (const [i,[x,y]] of [[120,226],[392,226],[366,210],[146,210]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.font = '62px Anton, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(caption,256,294,480)
  })
}

const welcoming: Stance = {expression:'smug',pose:{rightX:-.56,rightY:.14,rightZ:.12,rightPoint:1,leftX:.14,leftY:-.3,leftZ:.24,leftElbow:.4,headPitch:.04}}

/** Lit from inside, so that morning outside and evening on board can change over without anyone noticing. */
function jetBridge(s: Scenery): void {
  const {from,width,height} = bridge
  const side = width/2, length = -half-from
  s.at(from,0,doorZ,{yaw:-Math.PI/2},()=>{
    s.box(0,-.03,-length/2,width,.1,length,0x4a5a9c,.3)
    for (let k=0;k<8;k++) {
      const z = -(k+.5)*length/8
      for (const x of [-side-.05,side+.05]) s.box(x,height/2,z,.1,height,length/8,k%2 ? 0xe3e6fa : 0xcfd5f2,.42)
      s.box(0,height+.05,z,width+.2,.1,length/8,k%2 ? 0xc3cbef : 0xb4bde8,.42)
      s.box(0,height-.03,z,.5,.05,length/8*.62,0xfff6dc,1)
      for (const x of [-side+.03,side-.03]) s.box(x,height/2,z-length/16,.08,height,.1,navy,.2)
      s.mat(0,.026,z,width-.3,length/8*.5,0x5a6cb4,.35)
    }
    for (const x of [-side+.08,side-.08]) s.box(x,.92,-length/2,.05,.06,length,gold,.4)
    // The plane's own skin around the door, and the door folded back against it.
    for (const x of [-1,1]) s.box(x*(side+doorWidth/2)/2,doorHeight/2,-length+.04,side-doorWidth/2,doorHeight,.1,white,.4)
    s.box(0,(height+doorHeight)/2,-length+.04,width,height-doorHeight,.1,red,.4)
    s.box(-side+.12,doorHeight/2+.03,-length+.62,.1,doorHeight,doorWidth*.86,white,.42)
    s.box(-side+.18,1.36,-length+.62,.03,.3,.2,navy,.3)
    s.box(-side+.2,.9,-length+.62,.05,.07,.5,red,.4)
  })
  for (const [caption,ground,x,z,yaw] of [['HOLIDAY','#2fa58c',-7.6,doorZ-side+.012,0],['OFFICE','#f5384f',-7.6,doorZ+side-.012,Math.PI]] as const) {
    s.panel(viewpoint(caption,ground),x,1.5,z,1.9,1.19,yaw,.86)
  }
}

function fuselage(s: Scenery,wall: Scenery): void {
  for (let z=near;z>far+.01;z-=pitch*2) {
    const end = Math.max(far,z-pitch*2)
    for (const side of [-1,1]) lined(wall,side,z,end)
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
  // No daylight reaches the galley, nor the jet bridge, whose roof is too high up to count.
  blockers.box(half+.1,1.25,(near+tail)/2,.06,2.5,tail-near,0xffffff)
  blockers.box(0,2.12,(near+tail)/2,half*2+.2,.06,tail-near,0xffffff)
  blockers.box((bridge.from-half)/2,2.12,doorZ,-half-bridge.from+.3,.06,bridge.width+.3,0xffffff)
  blockers.box(bridge.from-.1,bridge.height/2,doorZ,.06,bridge.height+.4,bridge.width+.4,0xffffff)
  let column = 0
  for (let z=near-.5;z>far+.3;z-=pitch) {
    blockers.box(half+.1,windowHeight,z-pitch/2,.06,.8,pitch-.36,0xffffff)
    for (const side of [-1,1]) {
      s.at(side*(half-.01),windowHeight,z,{yaw:-side*Math.PI/2},()=>s.prism(ring,-.02,.05,0xfffaf0))
      const material = new InkMaterial({map:outside,glow:.8})
      material.window.value.set(0,0,.14,.24)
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

/** Take-off at the speed at which anyone who has a call to make experiences it. */
class Flight {
  private readonly views: readonly InkMaterial[]
  private age = 0
  private distance = 0
  /** 0 on the ground, 1 above the clouds. */
  private height = 0

  constructor(views: readonly InkMaterial[]) {
    this.views = views
    this.scroll()
  }

  /** How hard the plane is climbing, 0 to 1. */
  get effort(): number { return THREE.MathUtils.smoothstep(this.age,1.4,3.2)*(1-THREE.MathUtils.smoothstep(this.age,6,9.5)) }
  /** Rattle of the runway, 0 to 1. */
  get rumble(): number { return THREE.MathUtils.smoothstep(this.age,0,1.2)*(1-THREE.MathUtils.smoothstep(this.age,2.2,3.4)) }

  animate(rail: number,dt: number): void {
    if (rail<pushback) return
    this.age += dt
    this.height = calm.matches ? 1 : THREE.MathUtils.smootherstep(this.age,1.8,7.5)
    this.distance += calm.matches ? 0 : dt*THREE.MathUtils.lerp(.34*THREE.MathUtils.smoothstep(this.age,0,2),.004,this.height)
    this.scroll()
  }

  private scroll(): void {
    for (const [index,{window}] of this.views.entries()) {
      const right = index%2
      window.value.x = Math.floor(index/2)*.071+(right ? .4-this.distance : this.distance)
      window.value.y = .005+this.height*.75
    }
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
  s.mat(0,0,(tail+far)/2,6,tail-far,0x5d4a94)
  for (const x of [-.98,.98]) {
    s.mat(x,.004,(near+far)/2,.62,near-far,0x7a63b4)
    for (const edge of [-.3,.3]) s.mat(x+edge,.008,(near+far)/2,.03,near-far,teal,.7)
  }
  fuselage(s,wall)
  galley(s,wall,scene)
  wall.finish(scene).layers.set(unshadowedLayer)
  jetBridge(s)
  const flight = new Flight(portholes(scene,s,ascent()))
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
    lighting:sunrise,floor:()=>0,cues:[[pushback,'engine']],
    view(rail,seconds,out): void {
      track(rail,seconds,out)
      if (calm.matches) return
      out.pitch += flight.effort*.05
      out.y += Math.sin(seconds*37)*Math.sin(seconds*23)*.012*flight.rumble
    },
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,_seconds,dt): void { flight.animate(rail,dt) },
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
