import * as THREE from 'three'
import { chalet, snowColor, snowfield, type Terrain } from './alpine'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { SlidingDoors } from './doors'
import { counter } from './furniture'
import { assembled } from './pieces'
import type { Builder } from './render/builder'
import { shadowOnlyLayer } from './render/ink'
import { Scenery } from './scenery'
import { spread } from './stage'

const navy = 0x1c2a5c
const cream = 0xfff3dc
const gold = 0xffc338
const red = 0xf5384f
const teal = 0x24b0a4
const coral = 0xff7d4f
const steel = 0xb4bdea
const wood = 0x9a5a38
const woodDark = 0x7a4630
const blue = 0x3d72d8

export const cheering: Stance = {expression:'grin',pose:{leftX:.34,leftY:.42,leftZ:.1,rightX:-.34,rightY:.36,rightZ:.14,leftGrip:0,rightGrip:0,chestPitch:-.08}}
export const filming: Stance = {expression:'focus',pose:{leftX:.1,leftY:.08,leftZ:.4,rightX:-.1,rightY:.08,rightZ:.4,leftElbow:.6,rightElbow:.6}}
export const booing: Stance = {expression:'shout',pose:{leftX:.14,leftY:.1,leftZ:.22,rightX:-.14,rightY:.1,rightZ:.22,leftElbow:.9,rightElbow:.9,chestPitch:.14}}

/** Sideways offsets of the chair lines. The player's is the middle one, and the last carries the empties back down. */
export const chairLines = [-2.1,0,2.1,4.4] as const
/** Metres the cable climbs per metre travelled, and its height above whoever sits below it. */
export const cable = {rise:.17,height:3.1}

/** Where the chair sets its passenger down, in metres before the crest, on a platform that begins just ahead of that. */
export const arrival = 17
const lip = 17.5
/** From its lip the platform rises to this point as steeply as the cable, or it would catch the tips of the skis. */
const levelFrom = 13.9
const gantry = 13
const wheelAt = 7.4
const wheelRadius = 2.2

function standing(scene: THREE.Object3D,people: readonly (readonly [look: typeof looks[keyof typeof looks],stance: Stance,x: number,y: number,z: number,yaw: number])[]): void {
  for (const [look,stance,x,y,z,yaw] of people) {
    const person = statue(look,stance)
    person.position.set(x,y,z)
    person.rotation.y = yaw
    scene.add(person)
  }
}

/** Top of the chairlift: a level platform with the crest of the run at its far end, z 0. */
export class SummitStation {
  private readonly wheel: THREE.Group

  /** `profile` is the height of the snow across the run, which the platform carries on. */
  constructor(scene: THREE.Object3D,profile: (x: number) => number,columns: readonly number[]) {
    const s = new Scenery(scene)
    const level: Terrain = {length:lip,slope:0,shape:(x,z)=>profile(x)-Math.max(0,lip+z-levelFrom)*cable.rise}
    s.at(0,0,lip,{},()=>snowfield(s,level,columns,5,[[-.46,.2],[.26,.2],[-1.9,.2],[1.6,.2]],0xcfd8fc))
    const behind = 44, drop = (lip-levelFrom)*cable.rise
    const bank: Terrain = {length:behind,slope:0,shape:(x,z)=>profile(x)-drop-Math.min((behind+z)*.8,7+(behind+z)*cable.rise)}
    s.at(0,0,lip+behind,{},()=>snowfield(s,bank,columns,14,[],0xcfd8fc))

    const line = cable.height+.05+(arrival-gantry)*cable.rise
    for (const side of [-1,1]) for (const z of [gantry,3.6]) {
      s.cylinder(side*4.4,2.2,z,.34,.26,5.6,teal,12)
      for (let i=0;i<3;i++) s.cylinder(side*4.4,.9+i*1.4,z,.38,.38,.22,cream,12)
    }
    s.box(0,line+.86,gantry,9.6,.34,.5,teal)
    s.box(0,line+1.1,gantry,9.8,.2,.6,snowColor)
    for (const x of chairLines) {
      s.box(x*spread(),line+.42,gantry,.42,.7,.14,navy)
      for (const dz of [-.34,0,.34]) s.at(x*spread(),line+.13,gantry+dz,{roll:Math.PI/2},()=>s.cylinder(0,0,0,.14,.14,.12,gold,10))
      s.at(x*spread(),line-34*cable.rise,gantry+34,{pitch:Math.atan(cable.rise)+Math.PI/2},()=>s.cylinder(0,0,0,.05,.05,68*Math.hypot(1,cable.rise),navy,6))
      const round = x===0 || x===chairLines[3], end = round ? wheelAt : 10
      s.box(x*spread(),line,(gantry+end)/2,.09,.09,gantry-end,navy)
      if (!round) s.box(x*spread(),line+.36,end,.34,1,.5,navy)
    }
    // Winding house on top, with the bull wheel turning underneath.
    s.box(0,line+1,7.4,9.6,.24,8,navy)
    s.box(0,line+1.75,7.4,9.2,1.3,7.6,coral)
    s.box(0,line+2.54,7.4,9.8,.34,8.2,snowColor)
    for (let i=0;i<4;i++) {
      s.box(-3.6+i*2.4,line+.86,7.4,1.5,.06,.3,0xfff3d0,1)
      for (const side of [-1,1]) s.box(side*4.62,line+1.8,4.6+i*1.9,.05,.6,.9,0xffe2a0,.7)
    }
    s.box(0,line+1.72,11.24,8,1,.1,navy)
    s.sign('SUMMIT 2,417 M · DOWNHILL FROM HERE',0,line+1.72,11.3,7.7,.78,navy,gold,0,.8)
    // Start gate on the crest.
    for (const side of [-1,1]) {
      s.cylinder(side*4.1,2.1,.7,.12,.1,4.4,red,10)
      s.cylinder(side*4.1,4.4,.7,.2,.2,.24,gold,10)
    }
    s.box(0,3.66,.7,8.2,.94,.1,red)
    for (let i=0;i<20;i++) s.box(-3.8+i*.4,3.06,.7,.4,.24,.06,i%2 ? navy : cream)
    s.sign('START · NO REFUNDS',0,3.68,.76,6,.74,red,0xffffff,0,.7)
    // Everyone who took the first chair and then thought better of it.
    s.at(-8.4,profile(-8.4)-.3,9.4,{yaw:1.25},()=>chalet(s,3.8,.9))
    for (let i=0;i<7;i++) {
      const z = 9.2+i*.46
      s.at(5.5,profile(5.5),z,{roll:-.14+(i%3)*.05,yaw:Math.PI/2},()=>{
        for (const x of [-.09,.09]) s.box(x,.84,0,.12,1.9,.05,[red,gold,blue,teal,coral][i%5])
      })
    }
    s.dress()
    standing(scene,[
      [looks.traveller,cheering,-3.2,0,11.6,.5],[looks.director,filming,3.4,0,9.6,-.42],[looks.consultant,booing,-3.7,0,5.6,.4],[looks.ceo,cheering,3.6,0,3.4,-.36],
    ])
    this.wheel = assembled(b=>{
      const radius = wheelRadius*spread()
      for (let i=0;i<22;i++) {
        const angle = i/22*Math.PI*2
        b.at(Math.sin(angle)*radius,0,Math.cos(angle)*radius,{yaw:angle},()=>b.box(0,0,0,radius*Math.PI/11+.03,.2,.18,gold))
      }
      for (let i=0;i<4;i++) b.at(0,0,0,{yaw:i*Math.PI/4},()=>b.box(0,0,0,radius*1.96,.1,.16,red))
      b.cylinder(0,0,0,.42,.42,.36,navy,14)
      b.cylinder(0,.5,0,.16,.16,.9,steel,10)
    })
    this.wheel.position.set(wheelRadius*spread(),line,wheelAt)
    scene.add(this.wheel)
  }

  /** `travelled` is how far the cable has run. */
  animate(travelled: number): void { this.wheel.rotation.y = -travelled/(wheelRadius*spread()) }
}

/** Facing -Z, standing on the snow. */
export function snowmobileBody(b: Builder,color: number): void {
  b.merged(()=>{
    b.prism([[-.46,.34],[.46,.34],[.5,.6],[.34,.82],[-.34,.82],[-.5,.6]],-1.5,1.5,color)
    b.at(0,.56,-1.62,{pitch:.5},()=>b.box(0,0,0,.72,.34,.7,color))
  })
  b.box(0,.8,.02,.62,.16,.72,navy)
  b.box(0,.8,-.8,.6,.16,.7,navy)
  b.at(0,1.1,-1.3,{pitch:-.5},()=>b.box(0,0,0,.66,.5,.03,0xbfe9ff,.3))
  b.box(0,.5,.5,1,.1,.34,cream)
  b.box(0,.34,.68,1.1,.2,.06,navy)
  for (const side of [-1,1]) {
    b.box(side*.36,.5,.71,.2,.12,.03,0xff4a3a,1)
    b.at(side*.5,.12,-1.5,{pitch:0},()=>{ b.box(0,0,0,.16,.06,1.2,gold); b.at(0,.1,-.68,{pitch:.6},()=>b.box(0,0,0,.15,.05,.34,gold)) })
    b.box(side*.42,.3,-1.4,.06,.4,.06,steel)
  }
  b.box(0,.2,-.2,.5,.3,1.7,navy)
  for (let i=0;i<7;i++) b.box(0,.05,-1+i*.26,.52,.06,.08,0x5a66b0)
  b.box(0,.62,-1.96,.4,.1,.04,0xfff0b8,1)
}

/** How long the rental shed is, from its open mouth on the piste to the doors at z 0. */
export const shedLength = 15
const shedHalf = 3.7
const shedTop = 3.6
const exit = {width:5.2,height:3.1}

/** Straddles the end of the piste. Nobody has ever returned anything to it. */
export class RentalShed {
  private readonly doors: SlidingDoors

  constructor(scene: THREE.Object3D) {
    const s = new Scenery(scene)
    const middle = shedLength/2
    s.box(0,-1.5,middle,shedHalf*2,3,shedLength,0xb07a58)
    for (let z=.7;z<shedLength;z+=.7) s.mat(0,.004,z,shedHalf*2,.05,woodDark)
    s.mat(0,.008,middle,2.5,shedLength,0x3f4f94)
    for (const x of [-1.3,1.3]) s.mat(x,.011,middle,.1,shedLength,gold)
    for (const side of [-1,1]) {
      s.box(side*(shedHalf+.1),.3,middle,.2,6.6,shedLength,wood)
      for (let z=.4;z<shedLength;z+=1.6) s.box(side*(shedHalf-.05),shedTop/2,z,.1,shedTop,.14,woodDark)
      s.box(side*(shedHalf-.05),1.5,middle,.1,.12,shedLength,woodDark)
      s.box(side*(shedHalf+.1),shedTop/2,shedLength+.02,.34,shedTop,.3,woodDark)
      s.at(side*2.36,4.98,middle,{roll:-side*.537},()=>s.box(0,.16,0,5.7,.34,shedLength+1.3,snowColor))
      // The wall round the doors.
      s.box(side*(shedHalf+exit.width/2)/2,shedTop/2,.06,shedHalf-exit.width/2,shedTop,.12,wood)
    }
    s.box(0,(shedTop+exit.height)/2,.06,exit.width,shedTop-exit.height,.12,wood)
    s.prism([[-4.7,3.5],[4.7,3.5],[0,6.3]],-.5,shedLength+1,wood)
    for (let z=1.6;z<shedLength;z+=3.2) s.box(0,3.42,z,shedHalf*2,.2,.26,woodDark)
    s.box(0,4.36,shedLength+.56,6,.96,.1,navy)
    s.sign('SNOWMOBILE HIRE · WAIVER PENDING',0,4.36,shedLength+.62,5.7,.72,navy,gold,0,.8)
    s.sign('YOU BREAK IT, YOU EXPENSE IT',0,3.34,.14,4.4,.4,red,0xffffff,0,.8)
    for (const z of [4.8,8.8,12.8]) {
      s.box(0,3.16,z,.05,.5,.05,navy)
      s.cylinder(0,2.9,z,.36,.1,.22,red,12)
      s.cylinder(0,2.77,z,.17,.17,.06,0xffe7a8,12,1)
      s.glow(0,2.7,z,1.5,1.5,0xffb060,.4)
    }
    this.stock(s)
    s.dress()
    for (const [x,z,yaw,color] of [[-2.5,4.4,.5,teal],[2.55,5.4,-.5,gold]] as const) {
      const spare = assembled(b=>snowmobileBody(b,color))
      spare.position.set(x,0,z)
      spare.rotation.y = yaw
      scene.add(spare)
    }
    standing(scene,[[looks.traveller,cheering,-2.5,0,7.6,.5],[looks.director,booing,2.3,0,11.4,-.3]])
    // Afternoon outside the mouth must not turn to dusk on the floor inside.
    const lid = new Scenery(scene)
    lid.box(0,shedTop/2,shedLength+.1,shedHalf*2,shedTop,.06,0xffffff)
    lid.finish(scene).layers.set(shadowOnlyLayer)
    this.doors = new SlidingDoors(scene,{x:0,z:-.14,width:exit.width},(b,side)=>{
      const {height} = exit, width = exit.width/2
      b.box(0,height/2+.05,0,width-.02,height+.1,.1,0xb5443f)
      for (const y of [.14,height/2+.05,height-.04]) b.box(0,y,.06,width-.02,.18,.05,cream)
      for (const x of [-width/2+.1,width/2-.1]) b.box(x,height/2+.05,.06,.18,height+.1,.05,cream)
      for (const [y,lean] of [[height*.27,1],[height*.76,-1]] as const) b.at(0,y+.02,.06,{roll:side*lean*.52},()=>b.box(0,0,0,width*1.06,.13,.04,cream))
    })
  }

  /** What there is to rent, repair and trip over. */
  private stock(s: Scenery): void {
    s.at(shedHalf-.55,0,8.6,{yaw:-Math.PI/2},()=>{
      counter(s,3,teal,cream,gold)
      s.box(0,2.1,-.42,3,1.3,.06,0xd9a878)
      for (let i=0;i<7;i++) {
        const tall = .34+(i*5)%3*.14
        s.box(-1.2+i*.4,2.4-tall/2,-.36,.06,tall,.04,woodDark)
        s.box(-1.2+i*.4,2.42,-.35,.2,.12,.06,i%2 ? steel : red)
      }
      s.cylinder(.9,1.24,.05,.1,.12,.24,red,10)
      s.box(-.7,1.2,0,.5,.18,.3,blue)
    })
    for (const [x,y,z,color] of [[-3.1,.44,10.6,red],[-3.1,.44,9.7,blue],[-3.05,1.32,10.1,gold],[-3.1,.44,12.6,teal]] as const) {
      s.cylinder(x,y,z,.36,.36,.86,color,14)
      for (const rim of [-.3,.3]) s.cylinder(x,y+rim,z,.38,.38,.05,navy,14)
    }
    for (let i=0;i<5;i++) {
      const z = 6.6+i*.62
      s.cylinder(-shedHalf+.26,2.12,z,.2,.13,.24,[red,gold,teal,coral,blue][i],12)
      s.box(-shedHalf+.42,2.04,z,.06,.12,.26,navy)
    }
  }

  /** 0 is shut, 1 fully open. */
  animate(open: number): void { this.doors.animate(open) }
}
