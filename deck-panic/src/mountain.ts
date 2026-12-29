import * as THREE from 'three'
import { chalet, CloudBank, groundAt, Horizon, ownSkis, pine, skis, snowColor, Snowfall, snowfield, Summits, type AlpineMood, type Terrain } from './alpine'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { Drive } from './drive'
import { officeChair } from './furniture'
import { hazardBoard, Oncoming } from './low-sign'
import { assembled, Sweeper } from './pieces'
import type { Lighting } from './render/renderer'
import { arrival, booing, cable, chairLines, cheering, filming, RentalShed, shedLength, snowmobileBody, SummitStation } from './resort'
import type { Beat } from './route'
import { Scenery } from './scenery'
import { fullPace, secondsToLeave } from './shift'
import { ahead, brow, calm, follow, spread, Treadmill, type Knot, type Ride, type Spot, type Stage, type View } from './stage'

const navy = 0x1c2a5c
const cream = 0xfff3dc
const gold = 0xffc338
const red = 0xf5384f
const teal = 0x24b0a4
const coral = 0xff7d4f
const violet = 0x8a6fe0
const steel = 0xb4bdea
const wood = 0x9a5a38
const blue = 0x3d72d8

const tumbling: Stance = {expression:'shocked',feet:{spread:.4,forward:.2,height:.2},pose:{hipY:-.3,chestPitch:-.3,chestRoll:.3,leftX:.5,leftY:.4,leftZ:0,rightX:-.5,rightY:.2,rightZ:.1,leftGrip:0,rightGrip:0}}

/** Repeating bumps that vanish on the piste itself. */
function drift(x: number,z: number,length: number): number {
  const turn = z/length*Math.PI*2
  return Math.sin(turn*2+x*.7)*.6+Math.sin(turn*3-x*1.3)*.4
}

/** Where the last fight of an area is won. */
function lastFight({encounters}: Beat): number { return encounters[encounters.length-1].at }

// ------------------------------------------------------------------ lift ----

const liftSpeed = 3.4
const liftLength = 40
const seatedEye = 1.42
/** Metres into each strip at which its pylon stands, and how far ahead of the camera none may be when the slope is swapped for the summit. */
const pylonAt = 22
const clearAhead = 11
/** Metres per second at which the cloud comes to meet the chair. */
const cloudDrift = 4
/** Rail seconds before the end at which the cloud is thickest, and everything outside it changes. */
const whiteout = 2.6

const liftTerrain: Terrain = {
  length:liftLength,slope:-cable.rise,
  shape(x: number,z: number): number {
    const side = Math.abs(x)
    const bank = side<6 ? 0 : (side-6)*.42+(side-6)**2*.012
    return -7.4+bank+drift(x,z,liftLength)*Math.min(1.6,.25+side*.07)
  },
}

const bluebird: AlpineMood = {
  air:[[0,'#2f6fe0'],[.45,'#74b0f7'],[.8,'#cfe6ff'],[1,'#fff0d2']],sun:[420,250],disc:'#fffbe6',rays:'#ffffff2b',cloud:'#ffffff',
  ranges:[['#f4f6ff','#b9c8f8','#9fb0ec','#8798dd'],['#ffffff','#a6b8f5','#8292dc','#6a78c8']],
}

const brightMorning: Lighting = {
  sun:[-.62,.66,.42],sunColor:0xfff0d8,sunStrength:1.1,skyShade:0x9db0f8,groundShade:0x9a96e8,rim:0xffe0b0,
  bloom:.26,saturation:1.14,shadowReach:15,
}

function liftChair(): THREE.Group {
  return assembled(b=>{
    b.box(0,.44,.02,1.36,.1,.54,coral)
    b.at(0,.82,-.28,{pitch:-.14},()=>{
      b.box(0,0,0,1.36,.7,.09,coral)
      for (const y of [-.16,.16]) b.box(0,y,.05,1.3,.05,.02,cream)
    })
    for (const side of [-1,1]) {
      b.box(side*.7,.62,-.02,.08,.5,.6,navy)
      b.box(side*.7,.88,.04,.12,.06,.66,cream)
      b.box(side*.38,.26,.38,.05,.34,.05,navy)
    }
    b.box(0,.1,.44,1,.06,.16,navy)
    b.box(0,.5,-.4,1.4,.08,.08,navy)
    b.box(0,1.84,-.42,.1,2.7,.1,steel)
    b.at(0,1.2,-.42,{},()=>{ for (const side of [-1,1]) b.at(side*.34,-.3,0,{roll:side*.9},()=>b.box(0,0,0,.07,.9,.07,steel)) })
    b.box(0,cable.height,-.42,.34,.22,.56,navy)
    for (const z of [-.6,-.24]) b.at(0,cable.height+.05,z,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.12,.12,.16,gold,10))
    b.box(0,.06,.53,.5,.2,.02,gold)
  })
}

const riding: Ride = {
  mount:liftChair,hip:-.34,feet:[.15,.16,.44],
  pose:{chestPitch:.04,leftX:.3,leftY:-.36,leftZ:.24,rightX:-.3,rightY:-.36,rightZ:.24,leftGrip:.8,rightGrip:.8},
}

function pylon(s: Scenery,z: number): void {
  const y = -z*cable.rise
  for (const side of [-1,1]) {
    s.at(side*4.8,y-1.6,z,{},()=>{
      s.cylinder(0,0,0,.34,.22,12.4,teal,12)
      for (let i=0;i<5;i++) s.cylinder(0,-4.6+i*2.3,0,.36,.36,.24,cream,12)
    })
    s.at(side*4.1,y+3.2,z,{roll:side*.7},()=>s.box(0,0,0,.18,2.2,.2,teal))
  }
  s.box(0,y+4.2,z,10.2,.34,.4,teal)
  s.box(0,y+4.5,z,10.4,.24,.5,snowColor)
  for (const x of chairLines.slice(0,3)) {
    s.box(x*spread(),y+3.7,z,.5,.8,.12,navy)
    for (const dz of [-.5,-.17,.17,.5]) s.at(x*spread(),y+cable.height-.04,z+dz,{roll:Math.PI/2},()=>s.cylinder(0,0,0,.14,.14,.12,gold,10))
  }
}

function onSlope(s: Scenery,x: number,z: number,draw: () => void,yaw = 0): void { s.at(x,groundAt(liftTerrain,x,z),z,{yaw},draw) }

function liftSlope(s: Scenery,strip: THREE.Object3D): void {
  snowfield(s,liftTerrain,[-34,-24,-17,-12,-8,-5,-2,1,4,7,10,14,19,26,34],10,[[-1.6,.16],[-1.2,.16],[.5,.16],[.9,.16],[2.2,.16],[2.6,.16]],0xb9c8f8)
  for (let i=0;i<30;i++) {
    const side = i%2 ? 1 : -1, x = side*(7+((i*37)%100)*.2), z = -((i*61)%100)/100*liftLength
    onSlope(s,x,z,()=>pine(s,4.6+(i*29%100)*.045,i%3 ? 0x2f8f6a : 0x379b7d))
  }
  for (const [x,z,yaw] of [[-13.5,-9,.9],[14.5,-29,-1]] as const) onSlope(s,x,z,()=>chalet(s,5,.9),yaw)
  for (const [look,stance,x,z,yaw] of [
    [looks.traveller,tumbling,-1.4,-7,.5],[looks.oliver,booing,3.2,-13,-.6],[looks.consultant,cheering,-4.4,-22,.9],[looks.director,filming,4.6,-26,-.8],[looks.ceo,tumbling,.8,-33,2.4],
  ] as const) {
    const person = statue(look,stance)
    person.position.set(x,groundAt(liftTerrain,x,z)+.05,z)
    person.rotation.y = yaw
    strip.add(person)
    onSlope(s,x,z,()=>skis(s,[red,gold,teal,blue,coral][Math.abs(Math.round(z))%5]),yaw)
  }
  onSlope(s,5.6,-6,()=>{
    s.cylinder(0,.5,0,.62,.62,1,snowColor,12)
    s.cylinder(0,1.3,0,.44,.44,.7,snowColor,12)
    s.cylinder(0,1.92,0,.32,.32,.5,snowColor,12)
    s.cylinder(0,2.24,0,.4,.4,.05,navy,12)
    s.cylinder(0,2.44,0,.26,.26,.4,navy,12)
    s.prism([[-.07,1.5],[.07,1.5],[.1,1],[0,.86],[-.1,1]],.42,.04,red)
  },-.4)
  pylon(s,-pylonAt)
}

function fondueCabin(): THREE.Group {
  const group = assembled(b=>{
    b.prism([[-1,.2],[1,.2],[1.16,.6],[1.16,1.9],[.9,2.2],[-.9,2.2],[-1.16,1.9],[-1.16,.6]],-.9,1.8,red)
    for (const z of [-.91,.91]) {
      b.box(0,1.42,z,1.9,.8,.04,0xffe2a0,.7)
      b.box(0,1.42,z*1.02,.07,.84,.04,cream)
      b.box(0,.72,z*1.02,1.7,.36,.04,cream)
    }
    for (const side of [-1,1]) b.box(side*1.17,1.4,0,.04,.8,1.4,0xffe2a0,.7)
    b.box(0,2.3,0,2.1,.2,2,snowColor)
    b.box(0,2.74,0,.12,.9,.12,steel)
    b.box(0,cable.height+.06,0,.4,.24,.7,navy)
    // The pot is the point.
    b.cylinder(0,.3,1.2,.34,.4,.4,gold,14)
    b.cylinder(0,.5,1.2,.37,.37,.06,0xffe27a,14,.4)
    b.box(0,.1,1.1,1.5,.08,.6,navy)
  })
  new Scenery(group).sign('FONDUE',0,.72,.95,1.5,.28,cream,red,0,.4)
  const cook = statue(looks.chef,cheering)
  cook.scale.setScalar(.8)
  cook.position.set(0,.2,.1)
  group.add(cook)
  return group
}

/** The bar across the player's lap, pivoting on the chair's arms. */
function lapBar(): THREE.Group {
  const bar = assembled(b=>{
    b.at(0,-.36,-1.21,{pitch:Math.PI/2},()=>{ for (const side of [-1,1]) b.box(side*.86,.3,0,.07,.7,.07,navy) })
    b.at(0,-.36,-1.25,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.045,.045,1.74,gold,10))
  })
  bar.position.set(0,-.3,.15)
  const seat = new THREE.Group()
  seat.add(bar)
  seat.userData.ghost = true
  bar.traverse(node=>{ node.userData.ghost = true })
  return seat
}

function cables(): THREE.Group {
  return assembled(b=>{
    for (const x of chairLines) b.at(x*spread(),cable.height+40*cable.rise,-40,{pitch:Math.atan(cable.rise)+Math.PI/2},()=>b.cylinder(0,0,0,.05,.05,130,navy,6))
  })
}

/** Height of the chairs' footrests, which climbs with the cable. */
function cableLine(_x: number,z: number): number { return z*liftTerrain.slope }

const clearSky = {near:34,far:140,color:new THREE.Color(0xd5e4ff),background:new THREE.Color(0x2f6fe0)}
const insideCloud = {near:1.4,far:9,color:new THREE.Color(0xeef3ff)}

export function lift(scene: THREE.Scene,beat: Beat): Stage {
  const current: View = {x:0,y:seatedEye,z:0,yaw:0,pitch:0,roll:0,fov:58}
  const {slope} = liftTerrain
  const last = lastFight(beat), swap = beat.duration-whiteout
  const outside = new THREE.Group()
  scene.add(outside)
  const slopes = new Treadmill(outside,liftLength,4,liftSlope,liftLength*slope)
  const horizon = new Horizon(outside,bluebird,10)
  const summits = new Summits(outside,[[-46,-26,-88,30,46],[38,-28,-104,34,58],[-4,-34,-130,40,54],[74,-24,-92,26,36],[-82,-22,-104,28,42]])
  const flurry = new Snowfall(outside,90,liftSpeed)
  const wires = cables()
  outside.add(wires)
  const seat = lapBar(), own = ownSkis()
  scene.add(seat,own)
  const bank = new CloudBank(scene)
  const cabin = new Sweeper(fondueCabin(),current,cableLine,{side:4.4,forward:7,centre:1.3,radius:1.25,spin:1.2,hop:-.5})
  const beams = new Oncoming(scene,beat,liftSpeed*1.6,slope,hazardBoard)
  const drive = new Drive(liftSpeed)
  const lighting: Lighting = {...brightMorning}
  const background = scene.background = clearSky.background.clone()
  const fog = scene.fog = new THREE.Fog(clearSky.color,clearSky.near,clearSky.far)
  let way: Spot | undefined
  let advanced = 0
  return {
    lighting,ride:riding,wind:new THREE.Vector3(-1.4,0,2.4),outside,
    passage:{way:()=>way,seen:-whiteout,light:[-whiteout,-whiteout+.7],haze:[-whiteout+.3,-.1],gone:0},
    floor:(x,z)=>groundAt(liftTerrain,x,z),
    view(_rail,seconds,out): void {
      const sway = calm.matches ? 0 : 1
      const z = -drive.distance
      Object.assign(out,{x:0,y:cableLine(0,z)+seatedEye+Math.sin(seconds*1.1)*.03*sway,z,yaw:Math.sin(seconds*.33)*.03*sway,pitch:.1+Math.sin(seconds*.8)*.008*sway,roll:Math.sin(seconds*.9)*.016*sway,fov:58})
      Object.assign(current,out)
    },
    place(encounter,post,seconds,spot): void {
      const [right,forward] = beat.encounters[encounter].posts[post]
      const bob = calm.matches ? 0 : Math.sin(seconds*1.3+post*2)*.05
      spot.x = right*spread()
      spot.z = current.z-forward
      spot.y = cableLine(0,spot.z)+bob
      spot.yaw = Math.atan2(current.x-spot.x,current.z-spot.z)*.5
    },
    animate(rail,seconds,dt,eye): void {
      if (!way && rail>last) {
        const blind = secondsToLeave(swap-last), whole = secondsToLeave(beat.duration-last)
        const there = drive.distance+liftSpeed*blind
        const gap = ((pylonAt-there)%liftLength+liftLength)%liftLength
        // Slightly faster or slower, whichever keeps the next pylon out of sight at the swap.
        const shift = gap>=clearAhead ? 0 : gap<clearAhead/2 ? gap+1.2 : gap-clearAhead
        drive.aim(liftSpeed*blind+shift,blind,liftSpeed)
        const end = there+shift+liftSpeed*(whole-blind)
        way = {x:0,y:cableLine(0,-end)-.05,z:-end,yaw:0}
      }
      drive.advance(dt)
      if (way) advanced += (drive.speed+cloudDrift)*dt
      bank.animate(eye,advanced,THREE.MathUtils.smoothstep(rail,last,last+.9)*(1-THREE.MathUtils.smoothstep(rail,swap+.7,swap+1.9)),-slope)
      const cloud = THREE.MathUtils.smoothstep(rail,last+.2,swap-.1)
      lighting.mist = cloud
      fog.near = THREE.MathUtils.lerp(clearSky.near,insideCloud.near,cloud)
      fog.far = THREE.MathUtils.lerp(clearSky.far,insideCloud.far,cloud)
      fog.color.lerpColors(clearSky.color,insideCloud.color,cloud)
      background.lerpColors(clearSky.background,insideCloud.color,cloud)
      const travelled = drive.distance
      slopes.animate(travelled)
      horizon.follow(current,-slope)
      summits.follow(current,travelled,-slope)
      flurry.animate(current,travelled,seconds,-slope)
      wires.position.set(0,cableLine(0,current.z),current.z)
      for (const mine of [seat,own]) {
        mine.position.set(eye.x,eye.y,eye.z)
        mine.rotation.set(0,eye.yaw,eye.roll)
      }
      seat.children[0].rotation.x = THREE.MathUtils.smootherstep(rail,beat.duration-1.9,beat.duration-.7)*2.3
      beams.animate(rail,current)
    },
    piece:encounter=>encounter===1 ? cabin : undefined,
  }
}

// ----------------------------------------------------------------- piste ----

const pisteSpeed = 13
const pisteLength = 36
const skiEye = 1.6
/** Metres from the eye to the tips of the skis. */
const tipsAhead = 3.4
/** Speed at which the skis run out onto the floor of the rental shed. */
const brakingSpeed = 6.5
/** Far enough down the run for the shed to appear as part of the haze. */
const pisteHaze = 110
/** Metres into a strip where the shed's mouth clears the inflatable arch. */
const shedSpots = [0,2,19.6,24,30,36]

const pisteTerrain: Terrain = {
  length:pisteLength,slope:.2,
  shape(x: number,z: number): number {
    const side = Math.abs(x)
    if (side<4.7) return 0
    return Math.min(.8,(side-4.7)*.9)+Math.max(0,side-6)*.34+drift(x,z,pisteLength)*Math.min(1.4,(side-4.7)*.14)
  },
}

const golden: AlpineMood = {
  air:[[0,'#3f63d8'],[.4,'#8a9cf0'],[.72,'#ffc7a8'],[1,'#ffe6b0']],sun:[1240,470],disc:'#fff6d2',rays:'#ffe6a842',cloud:'#fff1e2',
  ranges:[['#ffe9d6','#c3b8f0','#b3a5e2','#9789d2'],['#fff6ea','#ab9ff0','#9384d6','#7768c2']],
}

const afternoon: Lighting = {
  sun:[.66,.5,.36],sunColor:0xffe0b4,sunStrength:1.12,skyShade:0x9a9ff4,groundShade:0x9f8ae0,rim:0xffc890,
  bloom:.3,saturation:1.16,shadowReach:14,
}

/** Snow thrown up behind a runner. */
const spray: readonly (readonly [number,number])[] = [[0,0],[.5,0],[.9,.14],[1.06,.36],[.84,.32],[.76,.54],[.54,.38],[.36,.5],[.2,.26]]

/** Company chairs, one wax each. */
function chairSled(): THREE.Group {
  return assembled(b=>{
    officeChair(b,navy)
    b.box(0,1.06,-.29,.5,.06,.1,red)
    for (const side of [-1,1]) {
      b.box(side*.29,.66,-.02,.06,.05,.36,cream)
      b.box(side*.29,.57,-.1,.05,.16,.05,steel)
    }
    b.box(0,.1,0,.62,.05,.4,gold)
    skis(b,red,.27,1.7)
    // Rooster tails of snow.
    for (const side of [-1,1]) b.at(side*.36,.04,-.1,{yaw:side>0 ? -.9 : Math.PI+.9,scale:.8},()=>b.prism(spray,-.03,.06,0xffffff,.5))
  })
}

const sledding: Ride = {
  mount:chairSled,hip:-.34,feet:[.27,.2,.36],
  pose:{chestPitch:.1,leftX:.34,leftY:-.3,leftZ:.26,rightX:-.34,rightY:-.3,rightZ:.26,leftGrip:.8,rightGrip:.8},
}

const pisteColumns = [-34,-24,-17,-12,-8.4,-6,-4.7,-1.6,1.6,4.7,6,8.4,12,17,24,34] as const

function crossSection(x: number): number { return pisteTerrain.shape(x,0) }

/** The run falls away from z 0. Before that comes the level platform of the summit station. */
function pisteFloor(x: number,z: number): number { return z>0 ? crossSection(x) : groundAt(pisteTerrain,x,z) }

/** What the knees still give after the ground, rising or falling at `speed` metres per second, turned level at the start of an area. */
function knees(speed: number,rail: number): number {
  const since = rail/fullPace
  return speed*since*Math.exp(-since/.22)
}

function flag(s: Scenery,x: number,z: number,color: number): void {
  s.at(x,pisteFloor(x,z),z,{},()=>{
    for (const dx of [-.42,.42]) s.cylinder(dx,.85,0,.03,.03,1.7,color,6)
    s.box(0,1.2,0,.84,.7,.03,color)
    s.box(0,1.2,.02,.84,.12,.01,cream)
  })
}

function pisteStrip(s: Scenery,strip: THREE.Object3D): void {
  // Corduroy left by the groomer.
  snowfield(s,pisteTerrain,pisteColumns,9,Array.from({length:12},(_,i)=>[-4.3+i*.74,.3] as const),0xcfd8fc)
  for (let i=0;i<30;i++) {
    const side = i%2 ? 1 : -1, x = side*(8.4+((i*37)%100)*.18), z = -((i*61)%100)/100*pisteLength
    s.at(x,pisteFloor(x,z),z,{},()=>pine(s,3.8+(i*29%100)*.04,i%3 ? 0x2f8f6a : 0x3f9f7c))
  }
  for (const [x,z,color] of [[-4.5,-4,red],[4.5,-13,blue],[-4.5,-22,red],[4.5,-31,blue]] as const) flag(s,x,z,color)
  // Sponsor fence with the rest of the offsite behind it.
  for (const side of [-1,1]) for (let k=0;k<6;k++) {
    const z = -3-k*6, x = side*5.9
    s.at(x,pisteFloor(x,z)+.36,z,{yaw:side*-Math.PI/2,roll:side*.2},()=>{
      s.box(0,.16,0,5.4,.74,.06,[red,gold,teal,violet,coral,blue][(k+(side>0 ? 3 : 0))%6])
      s.box(0,.55,0,5.5,.06,.1,cream)
      for (const dx of [-2.6,0,2.6]) s.box(dx,.02,-.05,.08,1.1,.08,navy)
    })
  }
  for (const [look,stance,x,z] of [
    [looks.oliver,cheering,-6.7,-5],[looks.consultant,booing,-6.8,-8],[looks.traveller,cheering,6.7,-7.4],[looks.director,filming,6.8,-15],[looks.vp,booing,-6.7,-19.4],
    [looks.ceo,cheering,6.8,-23],[looks.waiter,cheering,-6.8,-27.6],[looks.brad,filming,6.7,-32.4],
  ] as const) {
    const fan = statue(look,stance)
    fan.position.set(x,pisteFloor(x,z)-.05,z)
    fan.rotation.y = -Math.sign(x)*Math.PI/2+.4*Math.sign(x)
    strip.add(fan)
  }
  // Inflatable arch.
  const at = -18, base = pisteFloor(0,at)
  for (let i=0;i<12;i++) {
    const a = Math.PI*(i+.5)/12
    s.at(Math.cos(a)*6.4,base+.6+Math.sin(a)*4.7,at,{roll:a},()=>s.cylinder(0,0,0,.56,.56,1.72,i%2 ? red : cream,12))
  }
  s.box(0,base+4.2,at+.4,6.4,.86,.12,navy)
  s.sign('STRATEGY OFFSITE ↓ DOWN AS PLANNED',0,base+4.2,at+.48,6.1,.62,navy,gold,0,.6)
  s.at(13.5,pisteFloor(13.5,-10),-10,{yaw:-.9},()=>chalet(s,5,.7))
  s.at(-15,pisteFloor(-15,-29),-29,{yaw:.9},()=>chalet(s,5.6,.7))
}

/** Rolling since the first tee. It has picked up two analysts and a laptop bag. */
function giantSnowball(): THREE.Group {
  const group = new THREE.Group()
  const ball = assembled(b=>{
    const shape = new THREE.IcosahedronGeometry(1.15,2)
    const at = shape.attributes.position
    b.merged(()=>{
      for (let i=0;i<at.count;i+=3) {
        const corners = [0,1,2].map(k=>{
          const bump = 1+Math.sin(at.getX(i+k)*5)*Math.cos(at.getY(i+k)*4+at.getZ(i+k)*3)*.05
          return [at.getX(i+k)*bump,at.getY(i+k)*bump,at.getZ(i+k)*bump] as const
        })
        b.polygon(corners,snowColor)
      }
    })
    shape.dispose()
    for (const [pitch,yaw,color] of [[.4,.3,blue],[1.6,2,coral],[2.8,4,navy],[4.2,1.1,red],[5.2,3.1,teal]]) b.at(0,0,0,{pitch,yaw},()=>{
      b.box(0,1.36,0,.13,.62,.13,color)
      b.box(0,1.68,.06,.14,.1,.3,navy)
    })
    b.at(0,0,0,{pitch:2.1,yaw:.8},()=>{ b.box(0,1.2,0,.7,.44,.2,0x8a4a2a); b.box(0,1.46,0,.22,.1,.05,navy) })
    b.at(0,0,0,{pitch:3.6,yaw:2.4},()=>b.box(0,1.3,0,.1,1.3,.04,gold))
  })
  ball.position.y = 1.1
  group.add(ball)
  return group
}

/** Nearest place at least `reach` metres below the crest where the shed can stand. */
function shedBeyond(reach: number): number {
  const start = Math.floor(reach/pisteLength)*pisteLength
  return start+(shedSpots.find(spot=>start+spot>=reach) ?? pisteLength)
}

export function piste(scene: THREE.Scene,beat: Beat): Stage {
  const current: View = {x:0,y:skiEye,z:arrival,yaw:0,pitch:0,roll:0,fov:62}
  const {slope} = pisteTerrain
  const last = lastFight(beat)
  const drive = new Drive(liftSpeed)
  const station = new SummitStation(scene,crossSection,pisteColumns)
  let away = false
  let way: Spot | undefined
  const run = new Treadmill(scene,pisteLength,5,pisteStrip,pisteLength*slope)
  const horizon = new Horizon(scene,golden,26)
  const summits = new Summits(scene,[[-58,-34,-110,32,52],[52,-36,-120,36,60],[4,-44,-150,46,52],[90,-30,-110,28,44]])
  const flurry = new Snowfall(scene,120,pisteSpeed)
  const own = ownSkis()
  scene.add(own)
  const ball = giantSnowball()
  const snowball = new Sweeper(ball,current,pisteFloor,{side:3.9,forward:6.8,centre:1.1,radius:1.3,spin:.6,hop:.5})
  const beams = new Oncoming(scene,beat,pisteSpeed,slope,hazardBoard)
  scene.background = new THREE.Color(0x3f63d8)
  scene.fog = new THREE.Fog(0xf2d6e2,34,150)
  return {
    lighting:afternoon,ride:sledding,floor:pisteFloor,wind:new THREE.Vector3(0,.6,7),
    passage:{way:()=>way,light:[-.2,1.4],gone:0},
    get rush(): number { return .26*drive.speed/pisteSpeed },
    view(rail,seconds,out): void {
      const sway = calm.matches ? 0 : THREE.MathUtils.smoothstep(rail,3,5.4)*(1-THREE.MathUtils.smoothstep(rail,last+.4,beat.duration-2.2))
      const carve = Math.sin(seconds*.72)*1.15*sway, turning = Math.cos(seconds*.72)*1.15*.72*sway
      const z = arrival-drive.distance
      const upright = THREE.MathUtils.smoothstep(rail,0,1.4), downhill = THREE.MathUtils.smoothstep(-z,-7,6)
      const pace = drive.speed/pisteSpeed
      Object.assign(out,{
        x:carve,y:slope*brow(z,4)+THREE.MathUtils.lerp(seatedEye+.05,skiEye,upright)+knees(liftSpeed*cable.rise,rail)+Math.abs(Math.sin(seconds*5.1))*.03*sway,z,
        yaw:-turning*.12,pitch:-.17*downhill,roll:-turning*.13,fov:THREE.MathUtils.lerp(58,62,upright)+(calm.matches ? 0 : Math.max(0,pace-1)*7),
      })
      Object.assign(current,out)
    },
    place(encounter,post,seconds,spot): void {
      const [right,forward] = beat.encounters[encounter].posts[post]
      const slalom = calm.matches ? 0 : Math.sin(seconds*1.5+post*2.1)*.32
      const {x,z} = ahead(current,(right+slalom)*spread(),forward+Math.sin(seconds*.9+post)*.25)
      spot.x = x
      spot.z = z
      spot.y = pisteFloor(x,z)
      spot.yaw = Math.atan2(current.x-x,current.z-z)*.6+(calm.matches ? 0 : Math.cos(seconds*1.5+post*2.1)*.16)
    },
    animate(rail,seconds,dt,eye): void {
      if (rail>0 && !away) {
        away = true
        if (rail>4) drive.cruise(pisteSpeed,pisteLength*3)
        else drive.reach(pisteSpeed,3.9)
      }
      if (!way && rail>last) {
        const below = drive.distance-arrival
        const end = shedBeyond(below+pisteHaze)
        way = {x:0,y:pisteFloor(0,-end),z:-end,yaw:0}
        drive.aim(end-below,secondsToLeave(beat.duration-last),brakingSpeed)
      }
      if (away) drive.advance(dt)
      const travelled = drive.distance
      station.animate(seconds*liftSpeed)
      run.animate(Math.max(0,travelled-arrival))
      horizon.follow(eye,-slope)
      summits.follow(eye,travelled,-slope)
      flurry.animate(eye,travelled,seconds,-slope)
      ball.children[0].rotation.x = -travelled/1.15
      own.visible = away
      own.position.set(eye.x,eye.y,eye.z)
      // The tips reach the level floor of the shed first, and must not dip into it.
      const sloping = way ? THREE.MathUtils.clamp((eye.z-way.z)/tipsAhead,0,1) : 1
      own.rotation.set(eye.pitch*.6*THREE.MathUtils.smoothstep(rail,0,2)*sloping,eye.yaw,eye.roll,'YXZ')
      beams.animate(rail,current)
    },
    piece:encounter=>encounter===1 ? snowball : undefined,
  }
}

// --------------------------------------------------------------- pursuit ----

const pursuitSpeed = 16
const pursuitLength = 40
/** The skis come to rest here inside the shed, and the snowmobile stands with its rider's eyes there. */
const restAt = 8.6
const saddle = {z:6.6,eye:1.7}
const secondsToGlide = 1.45
/** Rail seconds: skis at rest, doors start to part, in the saddle and off. */
const parked = 1.7
const doorsPart = 2.3
const astride = 3

const forest: Terrain = {
  length:pursuitLength,slope:.05,
  shape(x: number,z: number): number {
    const side = Math.abs(x)
    if (side<4.6) return 0
    return Math.min(.9,(side-4.6)*1.1)+Math.max(0,side-6)*.2+drift(x,z,pursuitLength)*Math.min(1.1,(side-4.6)*.16)
  },
}

const nightfall: AlpineMood = {
  air:[[0,'#3a2f9a'],[.4,'#8a48b4'],[.68,'#f0648c'],[.88,'#ff9c6a'],[1,'#ffcf88']],sun:[1000,640],disc:'#ffe9b8',rays:'#ffb87a3a',cloud:'#ff8fa0',
  ranges:[['#ffb9b0','#9a72cc','#a56ab8','#7d55b0'],['#ffa7a2','#7a5cc4','#7c4fae','#5c3f9c']],
}

const dusk: Lighting = {
  sun:[-.5,.42,-.62],sunColor:0xffa988,sunStrength:1.14,skyShade:0x8e86ec,groundShade:0x9668cc,rim:0xff9a70,
  bloom:.46,saturation:1.2,shadowReach:15,
}

/** Driver faces forward, passenger faces the player, and nobody has read the waiver. */
function snowmobile(): THREE.Group {
  const group = assembled(b=>{
    snowmobileBody(b,red)
    for (const side of [-1,1]) b.at(side*.46,.02,.5,{yaw:side>0 ? -.8 : Math.PI+.8,scale:.95},()=>b.prism(spray,-.03,.06,0xffe6f0,.4))
  })
  const driver = statue(looks.traveller,{expression:'focus',feet:{spread:.2,forward:.26,height:.36},pose:{hipY:-.12,chestPitch:.3,leftX:.26,leftY:-.24,leftZ:.42,rightX:-.26,rightY:-.24,rightZ:.42}})
  driver.position.set(0,.02,-.72)
  driver.rotation.y = Math.PI
  group.add(driver)
  return group
}

const passenger: Ride = {
  mount:snowmobile,hip:-.06,feet:[.2,.52,.46],
  pose:{chestPitch:.08,leftX:.32,leftY:-.34,leftZ:.2,rightX:-.32,rightY:-.34,rightZ:.2,leftGrip:.8,rightGrip:.8},
}

/** The trail runs from the shed's doors at z 0. Its floor is level. */
function forestFloor(x: number,z: number): number { return z>0 ? 0 : groundAt(forest,x,z) }

function torch(s: Scenery,x: number,z: number): void {
  const y = forestFloor(x,z)
  s.at(x,y,z,{},()=>{
    s.cylinder(0,.85,0,.05,.04,1.7,wood,6)
    s.cylinder(0,1.72,0,.09,.14,.2,navy,8)
    for (const [turn,size,color] of [[0,1,0xff7a35],[1.1,.8,0xffa62b],[2.2,.56,0xffe27a]] as const) s.at(0,1.8,0,{yaw:turn,scale:size},()=>{
      s.prism([[-.06,0],[.06,0],[.17,.2],[.1,.4],[.02,.74],[-.08,.42],[-.17,.2]],-.03,.06,color,1)
    })
  })
  s.glow(x,y+2.1,z,2.6,2.6,0xff8a3a,.42)
  s.pool(x,y+.03,z,5,5,0xff9a50,.34)
}

function forestStrip(s: Scenery,strip: THREE.Object3D): void {
  snowfield(s,forest,[-34,-24,-16,-11,-8,-6,-4.6,-1.6,1.6,4.6,6,8,11,16,24,34],10,[-3.1,-2.5,-1.2,-.6,.6,1.2,2.5,3.1].map(x=>[x,.26] as const),0xbdb8f6)
  for (let i=0;i<46;i++) {
    const side = i%2 ? 1 : -1, x = side*(7+((i*37)%100)*.17), z = -((i*61)%100)/100*pursuitLength
    s.at(x,forestFloor(x,z),z,{},()=>pine(s,5.4+(i*29%100)*.05,i%3 ? 0x2a7f7c : 0x35938a))
  }
  for (let k=0;k<5;k++) {
    torch(s,-5.2,-4-k*8)
    torch(s,5.2,-8+-k*8+4)
  }
  // Timber gate with lanterns, close enough overhead to feel the speed.
  const at = -26, y = forestFloor(0,at)
  for (const side of [-1,1]) {
    s.cylinder(side*5,y+2.4,at,.3,.24,4.8,wood,8)
    s.at(side*4.2,y+4,at,{roll:side*.8},()=>s.box(0,0,0,.2,2,.2,wood))
  }
  s.at(0,y+4.7,at,{roll:Math.PI/2},()=>s.cylinder(0,0,0,.28,.28,11.6,wood,8))
  s.box(0,y+5.04,at,11.4,.24,.6,snowColor)
  s.box(0,y+3.9,at+.1,5.4,.78,.12,navy)
  s.sign('TRUST EXERCISE AHEAD',0,y+3.9,at+.18,5.1,.56,navy,gold,0,.7)
  for (const x of [-3.6,3.6]) {
    s.box(x,y+4.2,at,.03,.7,.03,navy)
    s.box(x,y+3.7,at,.34,.42,.34,0xffd070,1)
    s.box(x,y+3.94,at,.42,.08,.42,navy)
    s.glow(x,y+3.7,at+.2,1.6,1.6,0xffb060,.4)
  }
  s.at(11,forestFloor(11,-13),-13,{yaw:-1},()=>chalet(s,5,1))
  s.at(-12,forestFloor(-12,-34),-34,{yaw:1},()=>chalet(s,5.6,1))
  for (const [look,stance,x,z] of [[looks.waiter,tumbling,5.9,-18],[looks.consultant,cheering,-6,-10.6],[looks.oliver,filming,-6,-20.4],[looks.director,booing,6,-36]] as const) {
    const fan = statue(look,stance)
    fan.position.set(x,forestFloor(x,z)-.05,z)
    fan.rotation.y = -Math.sign(x)*1.1
    strip.add(fan)
  }
}

function champagneSled(): THREE.Group {
  return assembled(b=>{
    for (const side of [-1,1]) {
      b.box(side*.5,.14,0,.1,.08,2.9,gold)
      b.at(side*.5,.34,1.62,{pitch:-.8},()=>b.box(0,0,0,.1,.07,.6,gold))
      for (const z of [-1,0,1]) b.box(side*.5,.28,z,.07,.24,.07,wood)
    }
    b.box(0,.44,0,1.24,.1,2.7,wood)
    for (const [x,z,yaw] of [[-.3,.8,.1],[.3,.86,-.1],[-.28,.1,0]]) b.at(x,.74,z,{yaw},()=>{
      b.box(0,0,0,.54,.5,.54,0xc98a4a)
      for (const y of [-.14,.1]) b.box(0,y,.275,.54,.06,.02,wood)
      for (let i=0;i<4;i++) b.cylinder(-.13+(i%2)*.26,.34,-.13+(i>>1)*.26,.06,.03,.24,0x2f8a5c,8)
    })
    b.at(.12,1.12,-.6,{pitch:-1.2,yaw:.2},()=>{
      b.cylinder(0,0,0,.42,.42,1.5,0x2f8a5c,14)
      b.cylinder(0,.98,0,.42,.14,.5,0x2f8a5c,14)
      b.cylinder(0,1.44,0,.14,.14,.5,gold,12)
      b.cylinder(0,.05,0,.43,.43,.6,cream,14)
    })
  })
}

/** Cowl and handlebars at the bottom of the frame, and the rest of it for whoever walks up from behind. */
function ownSnowmobile(): THREE.Group {
  const group = assembled(b=>{
    b.box(0,-1.02,-.55,.6,.2,1.5,navy)
    b.box(0,-1.32,-.5,.66,.42,1.7,violet)
    b.box(0,-1.5,-.4,.5,.36,1.9,navy)
    b.box(0,-1.1,.42,.84,.1,.3,gold)
    for (const side of [-1,1]) {
      b.box(side*.26,-1.24,.37,.18,.12,.03,0xff4a3a,1)
      b.box(side*.62,-1.62,-2.2,.18,.07,1.3,gold)
      b.at(side*.62,-1.52,-2.92,{pitch:.6},()=>b.box(0,0,0,.17,.06,.36,gold))
    }
    b.prism([[-.62,-1.5],[.62,-1.5],[.5,-1.02],[.28,-.86],[-.28,-.86],[-.5,-1.02]],-2.3,.9,violet)
    b.box(0,-.88,-1.86,.3,.03,.8,gold)
    b.at(0,-.76,-1.36,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.035,.035,1.24,navy,8))
    for (const side of [-1,1]) b.at(side*.6,-.76,-1.36,{roll:Math.PI/2},()=>b.cylinder(0,0,0,.06,.06,.2,red,10))
    b.box(0,-.9,-2.32,.44,.12,.04,0xfff0b8,1)
  })
  group.userData.ghost = true
  return group
}

/** How fast the skis are still going down when they reach the floor of the shed. */
const offThePiste = -brakingSpeed*pisteTerrain.slope

const mounting: readonly Knot[] = [
  {at:parked,x:0,z:restAt,pitch:-.12},{at:parked+.75,x:.12,z:restAt-1.1,y:.34,pitch:-.2},{at:astride,x:0,z:saddle.z,y:saddle.eye-skiEye,pitch:-.07},
]

export function pursuit(scene: THREE.Scene,beat: Beat): Stage {
  const current: View = {x:0,y:skiEye,z:shedLength,yaw:0,pitch:0,roll:0,fov:64}
  const {slope} = forest
  // Everything behind the barn doors, which nobody may see over the roof of the shed.
  const outdoors = new THREE.Group()
  scene.add(outdoors)
  const trail = new Treadmill(outdoors,pursuitLength,4,forestStrip,pursuitLength*slope)
  const horizon = new Horizon(outdoors,nightfall,14)
  const summits = new Summits(outdoors,[[-60,-20,-120,34,48],[56,-22,-126,36,56],[100,-18,-110,26,40]])
  const flurry = new Snowfall(outdoors,140,pursuitSpeed)
  const shed = new RentalShed(scene)
  const own = ownSnowmobile(), shoes = ownSkis()
  own.position.set(0,saddle.eye,saddle.z)
  scene.add(own,shoes)
  const drive = new Drive(brakingSpeed)
  const glide = shedLength-restAt
  let inside = false, riding = false
  const sled = new Sweeper(champagneSled(),current,forestFloor,{side:3.3,forward:6.6,centre:.9,radius:1.2})
  const beams = new Oncoming(scene,beat,pursuitSpeed,slope,hazardBoard)
  scene.background = new THREE.Color(0x3a2f9a)
  scene.fog = new THREE.Fog(0xd878a8,30,130)
  return {
    lighting:dusk,ride:passenger,floor:forestFloor,wind:new THREE.Vector3(0,.4,8),cues:[[doorsPart,'slide'],[astride,'engine']],
    get rush(): number { return riding ? .32*drive.speed/pursuitSpeed : 0 },
    view(rail,seconds,out): void {
      if (rail<parked) Object.assign(out,{x:0,y:skiEye+knees(offThePiste,rail),z:shedLength-drive.distance,yaw:0,pitch:-.12*THREE.MathUtils.smoothstep(rail,0,parked),roll:0,fov:64})
      else if (rail<astride) follow(mounting,rail,skiEye,64,out)
      else {
        const sway = calm.matches ? 0 : THREE.MathUtils.smoothstep(rail,astride+1.8,astride+3.6)
        const weave = Math.sin(seconds*.62)*1*sway, turning = Math.cos(seconds*.62)*.62*sway
        const z = saddle.z+glide-drive.distance
        const rattle = calm.matches ? 0 : (Math.sin(seconds*27)*.008+Math.sin(seconds*43)*.005)*THREE.MathUtils.smoothstep(rail,astride,astride+.5)
        const hop = Math.max(0,Math.sin(seconds*1.9))*.05*sway
        Object.assign(out,{x:weave,y:slope*brow(z,1)+saddle.eye+rattle+hop,z,yaw:-turning*.15,pitch:-.07+rattle*.3,roll:-turning*.12,fov:64})
      }
      Object.assign(current,out)
    },
    place(encounter,post,seconds,spot): void {
      const [right,forward] = beat.encounters[encounter].posts[post]
      const swerve = calm.matches ? 0 : Math.sin(seconds*1.2+post*2.1)*.28
      const {x,z} = ahead(current,(right+swerve)*spread(),forward+Math.sin(seconds*.8+post)*.3)
      spot.x = x
      spot.z = z
      spot.y = forestFloor(x,z)+(calm.matches ? 0 : Math.max(0,Math.sin(seconds*3.1+post*1.7))*.07)
      spot.yaw = Math.atan2(current.x-x,current.z-z)*.6
    },
    animate(rail,seconds,dt,eye): void {
      if (rail>0 && !inside) {
        inside = true
        drive.aim(glide,secondsToGlide,0)
      }
      if (!riding && rail>=astride) {
        riding = true
        if (rail>astride+1) drive.cruise(pursuitSpeed,pursuitLength*2)
        else drive.reach(pursuitSpeed,3.3)
      }
      if (inside) drive.advance(dt)
      shed.animate((rail-doorsPart)/1.1)
      outdoors.visible = rail>=doorsPart-.05
      const travelled = Math.max(0,-current.z)
      trail.animate(travelled)
      horizon.follow(eye,-slope)
      summits.follow(eye,travelled,-slope)
      flurry.animate(eye,travelled,seconds,-slope)
      shoes.visible = inside
      if (rail<parked) {
        shoes.position.set(eye.x,eye.y-knees(offThePiste,rail),eye.z)
        shoes.rotation.set(0,eye.yaw,eye.roll,'YXZ')
      }
      if (riding) {
        own.position.set(eye.x,eye.y,eye.z)
        own.rotation.set(eye.pitch*.5*THREE.MathUtils.smoothstep(rail,astride,astride+1),eye.yaw,eye.roll*1.6,'YXZ')
      }
      beams.animate(rail,current)
    },
    piece:encounter=>encounter===1 ? sled : undefined,
  }
}
