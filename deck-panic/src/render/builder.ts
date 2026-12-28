import * as THREE from 'three'
import { InkMaterial } from './ink'

const corner = new THREE.Vector3()
const facing = new THREE.Vector3()
const edge = new THREE.Vector3()
const spin = new THREE.Euler()
const placement = new THREE.Matrix4()
const boxFaces = [
  [[0,0,1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
  [[0,0,-1],[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],
  [[-1,0,0],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],
  [[1,0,0],[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],
  [[0,1,0],[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],
  [[0,-1,0],[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],
] as const

export interface Turn { yaw?: number; pitch?: number; roll?: number; scale?: number }
export type Point = readonly [x: number,y: number]

function shrink(value: number,centre: number,factor: number): number { return centre+(value-centre)*factor }

/** Collects simple solids into one mesh with real normals, colours and line groups. */
export class Builder {
  private positions: number[] = []
  private normals: number[] = []
  private colors: number[] = []
  private glows: number[] = []
  private parts: number[] = []
  private indices: number[] = []
  private place = new THREE.Matrix4()
  private tint = new THREE.Color()
  private emission = 0
  private serial = 0
  private merging = false

  get empty(): boolean { return !this.indices.length }

  /** Runs `draw` in a moved and turned coordinate frame. */
  at(x: number,y: number,z: number,turn: Turn,draw: () => void): void {
    const outer = this.place
    placement.makeRotationFromEuler(spin.set(turn.pitch ?? 0,turn.yaw ?? 0,turn.roll ?? 0,'YXZ')).setPosition(x,y,z)
    this.place = outer.clone().multiply(placement)
    if (turn.scale) this.place.scale(corner.setScalar(turn.scale))
    draw()
    this.place = outer
  }

  /** Solids drawn inside share a line group, so no outline appears where they meet. */
  merged(draw: () => void): void {
    this.serial++
    this.merging = true
    draw()
    this.merging = false
  }

  box(x: number,y: number,z: number,w: number,h: number,d: number,color: number,glow = 0): void {
    this.begin(color,glow)
    for (const [normal,...corners] of boxFaces) {
      const start = this.count
      for (const [cx,cy,cz] of corners) this.vertex(x+cx*w/2,y+cy*h/2,z+cz*d/2,normal[0],normal[1],normal[2])
      this.indices.push(start,start+1,start+2,start,start+2,start+3)
    }
  }

  /** Upright tapered cylinder centred on y. */
  cylinder(x: number,y: number,z: number,bottom: number,top: number,height: number,color: number,sides = 12,glow = 0): void {
    this.begin(color,glow)
    const half = height/2
    const slope = (bottom-top)/height
    const start = this.count
    for (let i=0;i<=sides;i++) {
      const angle = i/sides*Math.PI*2
      const s = Math.sin(angle), c = Math.cos(angle)
      this.vertex(x+s*bottom,y-half,z+c*bottom,s,slope,c)
      this.vertex(x+s*top,y+half,z+c*top,s,slope,c)
    }
    for (let i=0;i<sides;i++) {
      const a = start+i*2
      this.indices.push(a,a+2,a+3,a,a+3,a+1)
    }
    for (const side of [-1,1]) {
      const radius = side<0 ? bottom : top
      if (radius<.001) continue
      const hub = this.count
      this.vertex(x,y+side*half,z,0,side,0)
      for (let i=0;i<=sides;i++) {
        const angle = i/sides*Math.PI*2*side
        this.vertex(x+Math.sin(angle)*radius,y+side*half,z+Math.cos(angle)*radius,0,side,0)
      }
      for (let i=0;i<sides;i++) this.indices.push(hub,hub+1+i,hub+2+i)
    }
  }

  /** Extrudes a counter-clockwise outline in the XY plane toward +Z. */
  prism(outline: readonly Point[],z: number,depth: number,color: number,glow = 0,inset = 1): void {
    this.begin(color,glow)
    const flat = outline.map(([px,py])=>new THREE.Vector2(px,py))
    const triangles = THREE.ShapeUtils.triangulateShape(flat,[])
    let cx = 0, cy = 0
    for (const [px,py] of outline) { cx += px/outline.length; cy += py/outline.length }
    for (const front of [true,false]) {
      const start = this.count
      for (const [px,py] of outline) this.vertex(front ? px : shrink(px,cx,inset),front ? py : shrink(py,cy,inset),front ? z+depth : z,0,0,front ? 1 : -1)
      for (const [a,b,c] of triangles) this.indices.push(start+a,start+(front ? b : c),start+(front ? c : b))
    }
    for (let i=0;i<outline.length;i++) {
      const [ax,ay] = outline[i]
      const [bx,by] = outline[(i+1)%outline.length]
      const length = Math.hypot(bx-ax,by-ay) || 1
      const nx = (by-ay)/length, ny = (ax-bx)/length
      const start = this.count
      this.vertex(ax,ay,z+depth,nx,ny,0)
      this.vertex(shrink(ax,cx,inset),shrink(ay,cy,inset),z,nx,ny,0)
      this.vertex(shrink(bx,cx,inset),shrink(by,cy,inset),z,nx,ny,0)
      this.vertex(bx,by,z+depth,nx,ny,0)
      this.indices.push(start,start+1,start+2,start,start+2,start+3)
    }
  }

  /** A flat-shaded polygon given in counter-clockwise order. */
  polygon(points: readonly (readonly [number,number,number])[],color: number,glow = 0): void {
    this.begin(color,glow)
    corner.fromArray(points[1]).sub(edge.fromArray(points[0]))
    facing.fromArray(points[2]).sub(edge)
    corner.cross(facing).normalize()
    const [nx,ny,nz] = corner.toArray()
    const start = this.count
    for (const [x,y,z] of points) this.vertex(x,y,z,nx,ny,nz)
    for (let i=2;i<points.length;i++) this.indices.push(start,start+i-1,start+i)
  }

  /** Paint on the floor: no sides, so it never picks up a stray outline. */
  mat(x: number,y: number,z: number,width: number,depth: number,color: number,glow = 0): void {
    const w = width/2, d = depth/2
    this.polygon([[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d]],color,glow)
  }

  geometry(): THREE.BufferGeometry {
    const shape = new THREE.BufferGeometry()
    shape.setAttribute('position',new THREE.Float32BufferAttribute(this.positions,3))
    shape.setAttribute('normal',new THREE.Float32BufferAttribute(this.normals,3))
    shape.setAttribute('color',new THREE.Float32BufferAttribute(this.colors,3))
    shape.setAttribute('glow',new THREE.Float32BufferAttribute(this.glows,1))
    shape.setAttribute('part',new THREE.Float32BufferAttribute(this.parts,1))
    shape.setIndex(this.indices)
    return shape
  }

  finish(parent: THREE.Object3D,material = new InkMaterial()): THREE.Mesh<THREE.BufferGeometry,InkMaterial> {
    const mesh = new THREE.Mesh(this.geometry(),material)
    parent.add(mesh)
    return mesh
  }

  private get count(): number { return this.positions.length/3 }

  private begin(color: number,glow: number): void {
    this.tint.set(color)
    this.emission = glow
    if (!this.merging) this.serial++
  }

  private vertex(x: number,y: number,z: number,nx: number,ny: number,nz: number): void {
    corner.set(x,y,z).applyMatrix4(this.place)
    facing.set(nx,ny,nz).transformDirection(this.place)
    this.positions.push(corner.x,corner.y,corner.z)
    this.normals.push(facing.x,facing.y,facing.z)
    this.colors.push(this.tint.r,this.tint.g,this.tint.b)
    this.glows.push(this.emission)
    // A stride coprime with the range keeps neighbouring solids far apart in line group.
    this.parts.push((this.serial*37 % 101)/100)
  }
}
