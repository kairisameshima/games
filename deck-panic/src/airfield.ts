import * as THREE from 'three'
import type { Builder } from './render/builder'
import { painted, sunRays } from './render/paint'
import { backdrop } from './scenery'

/** Ground level outside, one floor below the concourse. */
export const apron = -3.6

const navy = 0x1c2a5c
const cream = 0xfff0d6
const white = 0xf4f1ff

export function airfield(): THREE.CanvasTexture {
  return painted(2048,512,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,440)
    for (const [stop,color] of [[0,'#5b8fe8'],[.5,'#a9c4f2'],[.8,'#ffd0a4'],[1,'#ffe9b4']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,2048,512)
    sunRays(ctx,820,392,1900,26,'#fff0b84d')
    ctx.fillStyle = '#fff6d6'
    ctx.beginPath()
    ctx.arc(820,392,74,0,7)
    ctx.fill()
    ctx.fillStyle = '#fffaf0'
    for (const [x,y,w] of [[90,150,340],[560,96,260],[1180,170,420],[1660,110,300],[1500,260,240]]) {
      for (let k=0;k<4;k++) {
        ctx.beginPath()
        ctx.ellipse(x+w*(k+.6)/4,y-(k%2)*16,w/5.4,26-(k%3)*5,0,0,7)
        ctx.fill()
      }
      ctx.fillRect(x+w*.06,y,w*.92,18)
    }
    for (const [layer,color] of ['#8d9be0','#6f7cc8'].entries()) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0,512)
      for (let x=0;x<=2048;x+=64) ctx.lineTo(x,432-layer*-22-((x*(7+layer*4))%90)*.7)
      ctx.lineTo(2048,512)
      ctx.fill()
    }
    ctx.fillStyle = '#4d5bb0'
    ctx.fillRect(1290,250,34,220)
    ctx.beginPath()
    for (const [i,[x,y]] of [[1262,250],[1352,250],[1372,206],[1242,206]].entries()) ctx[i ? 'lineTo' : 'moveTo'](x,y)
    ctx.fill()
    ctx.fillStyle = '#ffe08a'
    ctx.fillRect(1254,214,106,20)
  })
}

/** How far down the terminal each of its sets begins, so that they all look out on one and the same morning. */
export const terminal = {checkin:67.6,walkway:0,escalator:-53.2}

/** Cross-section of the concourse that leaves the terminal at the top of the escalators. */
export const concourseHalf = 5.4
export const concourseTop = 4.5

/** The painted airfield around the terminal, as seen from a set that begins `along` it and has windows on the given `sides`. */
export function surroundings(parent: THREE.Object3D,along: number,sides: readonly number[]): void {
  const picture = airfield()
  for (const side of sides) backdrop(parent,picture,260,58,{x:side*80,y:15,z:-24-along,yaw:-side*Math.PI/2})
  backdrop(parent,picture,260,58,{y:15,z:-150-along})
}

export const tubeRadius = 2.5

/** Cross-section of the red-carpeted tubes between halls, walked from the right foot over the top to the left. */
export function tubeRing(radius: number): (readonly [x: number,y: number])[] {
  return Array.from({length:17},(_,i)=>{
    const angle = -.38+i/16*(Math.PI+.76)
    return [Math.cos(angle)*radius,1.7+Math.sin(angle)*radius*.94]
  })
}

/** Wall with one of those tubes running through it, in two halves so that each outline stays simple. */
export function tubeWall(b: Builder,half: number,height: number,z: number,color: number): void {
  const outer: (readonly [number,number])[] = [[half,0],[half,height],[-half,height],[-half,0]]
  const mouth = tubeRing(tubeRadius)
  const cut = mouth.length>>1
  b.merged(()=>{
    b.prism([[mouth[0][0],0],outer[0],outer[1],[0,height],...mouth.slice(0,cut+1).reverse()],z-.3,.3,color)
    b.prism([outer[3],[mouth[16][0],0],...mouth.slice(cut).reverse(),[0,height],outer[2]],z-.3,.3,color)
  })
}

/** Parked nose toward +X, with its cabin at eye level for someone one floor up. */
export function airliner(b: Builder,z: number,livery: number): void {
  const y = .9
  b.merged(()=>{
    b.at(-24,y,z,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,2.1,2.1,23,white,20))
    b.at(-11.1,y-.12,z,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,2.1,1.2,2.8,white,20))
    b.at(-9.35,y-.22,z,{roll:-Math.PI/2},()=>b.cylinder(0,0,0,1.2,.3,.8,white,20))
  })
  b.at(-10.75,y+.95,z,{roll:-.42},()=>b.box(0,0,0,1.2,.46,2.3,navy))
  b.box(-23.4,y+.08,z,24,.42,4.24,livery)
  for (let k=0;k<11;k++) for (const side of [-1,1]) b.box(-14-k*1.7,y+.62,z+side*2.03,.7,.42,.14,0x3a4a86)
  for (const side of [-1,1]) {
    b.at(-24,y-.9,z+side*8.4,{yaw:side*.42},()=>b.box(0,0,0,4.2,.32,14.6,0xd7dcf2))
    b.at(-20.6,y-1.75,z+side*6.4,{roll:-Math.PI/2},()=>{
      b.cylinder(0,0,0,1.02,1.14,3.4,livery,14)
      b.cylinder(0,1.74,0,.86,.86,.06,navy,14)
    })
  }
  b.prism([[-37,2.4],[-31,2.4],[-34.6,9],[-37.4,9]],z-.18,.36,livery)
  b.box(-35.6,6.7,z,1.5,.9,.42,cream)
  for (const [x,side] of [[-12.6,0],[-25,-1],[-25,1]]) {
    b.box(x,-2.1,z+side*2,.28,1.9,.28,0x8d97b8)
    b.at(x,apron+.6,z+side*2,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.6,.6,.7,navy,12))
  }
}
