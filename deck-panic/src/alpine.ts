import * as THREE from 'three'
import type { Builder } from './render/builder'
import { unshadowedLayer, veilLayer, VeilMaterial } from './render/ink'
import { fillShape, painted, sunRays } from './render/paint'
import { backdrop, Scenery } from './scenery'
import { calm, type View } from './stage'

const snow = 0xe9eeff
const rock = 0x6f78bd
const rockDark = 0x565da6
const wood = 0x9a5a38
const navy = 0x1c2a5c

export interface AlpineMood {
  air: readonly (readonly [stop: number,color: string])[]
  sun: readonly [x: number,y: number]
  disc: string
  rays: string
  cloud: string
  /** Lit snow, shaded snow, lit rock and shaded rock for each painted range, far to near. */
  ranges: readonly (readonly [string,string,string,string])[]
}

function paintedRange(ctx: CanvasRenderingContext2D,base: number,height: number,seed: number,[litSnow,shadeSnow,litRock,shadeRock]: AlpineMood['ranges'][number]): void {
  for (let i=-1;i<10;i++) {
    const noise = ((i*47+seed*31)%100+100)%100/100
    const x = i*250+noise*120, tall = height*(.6+noise*.55), wide = 200+noise*130
    const top = base-tall, ridge = x+wide*.16
    fillShape(ctx,litRock,[[x-wide,base+4],[x,top],[ridge,base-tall*.42],[x+wide*.05,base+4]])
    fillShape(ctx,shadeRock,[[x,top],[x+wide,base+4],[x+wide*.05,base+4],[ridge,base-tall*.42]])
    fillShape(ctx,litSnow,[[x,top],[x+wide*.1,base-tall*.62],[x+wide*.02,base-tall*.5],[x-wide*.1,base-tall*.6],[x-wide*.2,base-tall*.44],[x-wide*.32,base-tall*.55],[x-wide*.42,base-tall*.52]])
    fillShape(ctx,shadeSnow,[[x,top],[x+wide*.44,base-tall*.52],[x+wide*.32,base-tall*.46],[x+wide*.24,base-tall*.56],[x+wide*.14,base-tall*.4],[x+wide*.1,base-tall*.62]])
  }
}

function alpineSky({air,sun,disc,rays,cloud,ranges}: AlpineMood): THREE.CanvasTexture {
  return painted(2048,900,ctx=>{
    const gradient = ctx.createLinearGradient(0,0,0,820)
    for (const [stop,color] of air) gradient.addColorStop(stop,color)
    ctx.fillStyle = gradient
    ctx.fillRect(0,0,2048,900)
    sunRays(ctx,sun[0],sun[1],2400,26,rays)
    ctx.fillStyle = disc
    ctx.beginPath()
    ctx.arc(sun[0],sun[1],78,0,7)
    ctx.fill()
    ctx.fillStyle = cloud
    for (const [x,y,w] of [[120,210,420],[760,120,300],[1360,240,460],[1780,140,320]]) {
      for (let k=0;k<5;k++) {
        ctx.beginPath()
        ctx.ellipse(x+w*(k+.5)/5,y-(k%2)*22-(k===2 ? 14 : 0),w/6.4,30-(k%3)*5,0,0,7)
        ctx.fill()
      }
      ctx.fillRect(x+w*.04,y,w*.94,20)
    }
    for (const [i,range] of ranges.entries()) paintedRange(ctx,780+i*50,430-i*110,i*3+2,range)
    ctx.fillStyle = ranges[ranges.length-1][1]
    ctx.fillRect(0,824,2048,80)
  })
}

/** Painted sky and range that keep their distance however far the ride goes. */
export class Horizon {
  private readonly group = new THREE.Group()

  constructor(scene: THREE.Scene,mood: AlpineMood,drop: number) {
    backdrop(this.group,alpineSky(mood),460,202,{y:68-drop,z:-170})
    scene.add(this.group)
  }

  follow(view: View,slope: number): void {
    // Looking along a slope, the vanishing point sits on the slope line.
    this.group.position.set(view.x*.9,view.y+slope*170,view.z)
  }
}

const contourPoints = 14

/** Uneven ring around a summit; `jag` alternates its height. */
function contour(x: number,y: number,z: number,radius: number,jag: number,seed: number): (readonly [number,number,number])[] {
  return Array.from({length:contourPoints},(_,i)=>{
    const angle = i/contourPoints*Math.PI*2+seed, reach = radius*(1+Math.sin(i*2.7+seed*5)*.16)
    return [x+Math.sin(angle)*reach,y+(i%2 ? jag : -jag),z+Math.cos(angle)*reach] as const
  })
}

/** Faceted summit with a ragged snow line. */
export function peak(b: Builder,x: number,y: number,z: number,width: number,height: number,seed: number): void {
  const foot = contour(x,y,z,width,0,seed), line = contour(x,y+height*.5,z,width*.5,height*.075,seed)
  const apex = [x+Math.sin(seed)*width*.08,y+height,z] as const
  b.merged(()=>{
    for (let i=0;i<foot.length;i++) {
      const j = (i+1)%foot.length
      b.polygon([foot[i],foot[j],line[j],line[i]],i%3 ? rock : rockDark)
    }
  })
  b.merged(()=>{ for (let i=0;i<line.length;i++) b.polygon([line[i],line[(i+1)%line.length],apex],snow) })
}

export function pine(b: Builder,height: number,green = 0x2f8f6a): void {
  b.cylinder(0,height*.1,0,height*.045,height*.035,height*.2,wood,6)
  for (let tier=0;tier<3;tier++) {
    const y = height*(.18+tier*.24), radius = height*(.25-tier*.055), tall = height*.36
    b.cylinder(0,y+tall/2,0,radius,.01,tall,tier%2 ? green : 0x257a5c,7)
    b.cylinder(0,y+tall*.72,0,radius*.72,.01,tall*.6,snow,7)
  }
}

export function chalet(b: Builder,width: number,glow: number): void {
  const w = width/2
  b.box(0,1.1,0,width,2.2,width*.8,wood)
  b.box(0,.3,0,width+.1,.6,width*.8+.1,0x8d92cc)
  b.prism([[-w,2.2],[w,2.2],[0,2.2+w*.8]],-width*.4,width*.8,wood)
  for (const side of [-1,1]) b.at(side*w*.56,2.3+w*.42,0,{roll:-side*.68},()=>{
    b.box(0,0,0,w*1.62,.12,width*.98,0x7a3f2a)
    b.box(0,.2,0,w*1.6,.3,width*1,snow)
  })
  for (const x of [-w*.5,w*.5]) for (const y of [.95,1.85]) {
    b.box(x,y,width*.4+.02,.5,.5,.04,0xffd070,glow)
    for (const side of [-1,1]) b.box(x+side*.36,y,width*.4+.04,.16,.56,.04,0xd2495f)
  }
  b.box(0,1.42,width*.4+.24,width*.96,.08,.5,0x7a3f2a)
  b.box(0,.62,width*.4+.03,.6,1.24,.05,navy)
}

const range = 22
const flake = new THREE.Object3D()

/** Snow in the air, drawn as streaks that lengthen with speed. */
export class Snowfall {
  private readonly mesh: THREE.InstancedMesh
  private readonly seeds: Float32Array

  constructor(scene: THREE.Scene,count: number,speed: number) {
    const size = .034
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(size,size,size+speed*.012),new VeilMaterial({color:0xffffff,opacity:.85}),count)
    this.seeds = Float32Array.from({length:count*3},(_,i)=>{
      const scatter = Math.sin(i*127.1+311.7)*43758.5453
      return scatter-Math.floor(scatter)
    })
    this.mesh.frustumCulled = false
    // Drawn after the inking, or every flake would be nothing but its outline.
    this.mesh.layers.set(veilLayer)
    this.mesh.userData.ghost = true
    scene.add(this.mesh)
  }

  animate(view: View,travelled: number,seconds: number,slope: number): void {
    this.mesh.visible = !calm.matches
    if (calm.matches) return
    const {seeds,mesh} = this
    for (let i=0;i<mesh.count;i++) {
      const near = (seeds[i*3]*range+travelled)%range
      const height = 6-(seeds[i*3+1]*8+seconds*(.7+seeds[i*3]*.5))%8
      const depth = near-range
      flake.position.set(view.x+(seeds[i*3+2]-.5)*17+Math.sin(seconds*.8+i)*.4,view.y+height+depth*slope-1.4,view.z+depth)
      flake.updateMatrix()
      mesh.setMatrixAt(i,flake.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }
}

export interface Terrain {
  readonly length: number
  /** Metres of descent per metre travelled. Negative climbs. */
  readonly slope: number
  /** Height above the fall line, repeating along the strip. */
  shape(x: number,z: number): number
}

export function groundAt({slope,shape}: Terrain,x: number,z: number): number {
  return z*slope+shape(x,z)
}

function onGround(terrain: Terrain,x: number,z: number,lift = 0): readonly [number,number,number] {
  return [x,groundAt(terrain,x,z)+lift,z]
}

/**
 * Snow surface in large facets. Rows and columns are chosen so strips meet exactly.
 * Tracks share its line group, so they read as colour rather than as railway lines.
 */
export function snowfield(b: Builder,terrain: Terrain,columns: readonly number[],rows: number,tracks: readonly (readonly [x: number,width: number])[],trackColor: number): void {
  const step = terrain.length/rows
  b.merged(()=>{
    for (let row=0;row<rows;row++) for (const [x,width] of tracks) {
      const near = -row*step, far = near-step
      b.polygon([onGround(terrain,x,near,.025),onGround(terrain,x+width,near,.025),onGround(terrain,x+width,far,.025),onGround(terrain,x,far,.025)],trackColor)
    }
    for (let row=0;row<rows;row++) for (let i=1;i<columns.length;i++) {
      const near = -row*step, far = near-step, a = columns[i-1], c = columns[i]
      const nearA = onGround(terrain,a,near), nearC = onGround(terrain,c,near), farA = onGround(terrain,a,far), farC = onGround(terrain,c,far)
      if ((row+i)%2) {
        b.polygon([nearA,nearC,farC],snow)
        b.polygon([nearA,farC,farA],snow)
      } else {
        b.polygon([nearA,nearC,farA],snow)
        b.polygon([nearC,farC,farA],snow)
      }
    }
  })
}

/** Summits far enough away to drift past slowly. */
export class Summits {
  private readonly group = new THREE.Group()

  constructor(scene: THREE.Scene,places: readonly (readonly [x: number,y: number,z: number,width: number,height: number])[]) {
    const b = new Scenery(this.group)
    for (const [i,[x,y,z,width,height]] of places.entries()) peak(b,x,y,z,width,height,i*1.3+.4)
    b.finish(this.group).layers.set(unshadowedLayer)
    scene.add(this.group)
  }

  follow(view: View,travelled: number,slope: number): void {
    this.group.position.set(0,view.y+slope*70,view.z+Math.min(40,travelled*.04))
  }
}

export const snowColor = snow
