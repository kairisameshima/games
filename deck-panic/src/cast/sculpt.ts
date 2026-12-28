import * as THREE from 'three'

export type Vec = readonly [x: number,y: number,z: number]

/** One horizontal slice of a loft, measured in the character's rest pose. */
export interface Ring {
  y: number
  width: number
  front: number
  back?: number
  x?: number
  z?: number
  /** Raises the front edge above the back edge. */
  tilt?: number
  bone: number
  blend?: readonly [bone: number,weight: number]
}

/** Maps facets that face forward onto a rectangle of the character's atlas. */
export interface Projection {
  left: number; right: number; bottom: number; top: number
  u: number; v: number; width: number; height: number
  /** Added to u so the shader can find and slide expression facets. */
  mark?: number
}

interface Corner { at: THREE.Vector3; bone: number; other: number; weight: number }

const across = new THREE.Vector3()
const down = new THREE.Vector3()
const facing = new THREE.Vector3()

// Facets keep their own normals on purpose: the hard shading steps match the
// angular portrait art, and smooth normals would lose them.
export class Sculptor {
  private positions: number[] = []
  private normals: number[] = []
  private colors: number[] = []
  private uvs: number[] = []
  private parts: number[] = []
  private bones: number[] = []
  private weights: number[] = []
  private indices: number[] = []
  private tint = new THREE.Color()
  private part = 0
  private serial = 0
  private readonly blank: readonly [number,number]

  constructor(blank: readonly [number,number]) {
    this.blank = blank
  }

  /** Starts a new line group, so ink appears where it meets the previous one. */
  begin(color: THREE.ColorRepresentation): this {
    this.part = (++this.serial*29 % 47)/46
    return this.recolor(color)
  }

  recolor(color: THREE.ColorRepresentation): this {
    this.tint.set(color)
    return this
  }

  loft(rings: readonly Ring[],sides: number,options: { squareness?: number; projection?: Projection; bottom?: boolean; top?: boolean; phase?: number } = {}): void {
    const {squareness = 2.6,projection,bottom = true,top = true,phase = .5} = options
    const grid = rings.map(ring=>Array.from({length:sides},(_,i): Corner=>{
      const angle = (i+phase)/sides*Math.PI*2
      const s = Math.sin(angle), c = Math.cos(angle)
      const depth = Math.sign(c)*Math.abs(c)**(2/squareness)
      const z = depth*(c>0 ? ring.front : ring.back ?? ring.front)
      const [other,weight] = ring.blend ?? [0,0]
      return {
        at:new THREE.Vector3((ring.x ?? 0)+Math.sign(s)*Math.abs(s)**(2/squareness)*ring.width,ring.y+(ring.tilt ?? 0)*z,(ring.z ?? 0)+z),
        bone:ring.bone,other,weight,
      }
    }))
    for (let j=0;j+1<grid.length;j++) {
      for (let i=0;i<sides;i++) {
        const k = (i+1)%sides
        this.facet([grid[j][i],grid[j][k],grid[j+1][k],grid[j+1][i]],projection)
      }
    }
    if (bottom) this.facet([...grid[0]].reverse(),projection)
    if (top) this.facet(grid[grid.length-1],projection)
  }

  /** Extrudes a counter-clockwise XY outline backward through scaled sections. */
  extrude(outline: readonly (readonly [number,number])[],sections: readonly { z: number; scale: number; drop?: number }[],bone: number): void {
    const flat = outline.map(([x,y])=>new THREE.Vector2(x,y))
    const triangles = THREE.ShapeUtils.triangulateShape(flat,[])
    const centre = flat.reduce((sum,point)=>sum.addScaledVector(point,1/flat.length),new THREE.Vector2())
    const layers = sections.map(({z,scale,drop = 0})=>flat.map((point): Corner=>({
      at:new THREE.Vector3(centre.x+(point.x-centre.x)*scale,centre.y+(point.y-centre.y)*scale-drop,z),
      bone,other:0,weight:0,
    })))
    const front = layers[0], back = layers[layers.length-1]
    for (const [a,b,c] of triangles) {
      this.facet([front[a],front[b],front[c]])
      this.facet([back[a],back[c],back[b]])
    }
    for (let j=0;j+1<layers.length;j++) {
      for (let i=0;i<flat.length;i++) {
        const k = (i+1)%flat.length
        this.facet([layers[j+1][i],layers[j+1][k],layers[j][k],layers[j][i]])
      }
    }
  }

  /** A single polygon, given counter-clockwise, bound to one bone. */
  plate(points: readonly Vec[],bone: number): void {
    this.facet(points.map(([x,y,z])=>({at:new THREE.Vector3(x,y,z),bone,other:0,weight:0})))
  }

  ball(x: number,y: number,z: number,radius: number,bone: number,detail = 1,flatten = 1): void {
    const shape = new THREE.IcosahedronGeometry(radius,detail).attributes.position
    for (let i=0;i<shape.count;i+=3) {
      this.facet([0,1,2].map((k): Corner=>({
        at:new THREE.Vector3(x+shape.getX(i+k),y+shape.getY(i+k)*flatten,z+shape.getZ(i+k)),bone,other:0,weight:0,
      })))
    }
  }

  geometry(): THREE.BufferGeometry {
    const shape = new THREE.BufferGeometry()
    shape.setAttribute('position',new THREE.Float32BufferAttribute(this.positions,3))
    shape.setAttribute('normal',new THREE.Float32BufferAttribute(this.normals,3))
    shape.setAttribute('color',new THREE.Float32BufferAttribute(this.colors,3))
    shape.setAttribute('uv',new THREE.Float32BufferAttribute(this.uvs,2))
    shape.setAttribute('part',new THREE.Float32BufferAttribute(this.parts,1))
    shape.setAttribute('skinIndex',new THREE.Uint8BufferAttribute(this.bones,4))
    shape.setAttribute('skinWeight',new THREE.Float32BufferAttribute(this.weights,4))
    shape.setIndex(this.indices)
    return shape
  }

  private facet(corners: readonly Corner[],projection?: Projection): void {
    across.copy(corners[1].at).sub(corners[0].at)
    down.copy(corners[corners.length-1].at).sub(corners[0].at)
    facing.crossVectors(across,down)
    if (facing.lengthSq()<1e-14) facing.crossVectors(across.copy(corners[2].at).sub(corners[1].at),down.copy(corners[0].at).sub(corners[1].at))
    if (facing.lengthSq()<1e-14) return
    facing.normalize()
    const projected = projection && facing.z>.3 ? projection : undefined
    const start = this.positions.length/3
    for (const {at,bone,other,weight} of corners) {
      this.positions.push(at.x,at.y,at.z)
      this.normals.push(facing.x,facing.y,facing.z)
      if (projected) {
        this.colors.push(1,1,1)
        this.uvs.push(
          projected.u+(at.x-projected.left)/(projected.right-projected.left)*projected.width+(projected.mark ?? 0),
          projected.v+(at.y-projected.bottom)/(projected.top-projected.bottom)*projected.height,
        )
      } else {
        this.colors.push(this.tint.r,this.tint.g,this.tint.b)
        this.uvs.push(...this.blank)
      }
      this.parts.push(this.part)
      this.bones.push(bone,other,0,0)
      this.weights.push(1-weight,weight,0,0)
    }
    for (let i=2;i<corners.length;i++) this.indices.push(start,start+i-1,start+i)
  }
}
