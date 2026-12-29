import * as THREE from 'three'
import { assembled } from './pieces'
import type { Builder } from './render/builder'

export interface Doorway { x: number; z: number; yaw?: number; width: number }

/** Two leaves hung from the sides of an opening. Each is drawn on the floor around its own middle, facing +Z. */
class Leaves {
  protected readonly leaves: readonly THREE.Group[]
  protected readonly width: number

  constructor(parent: THREE.Object3D,{x,z,yaw = 0,width}: Doorway,draw: (b: Builder,side: number) => void) {
    this.width = width/2
    const frame = new THREE.Group()
    frame.position.set(x,0,z)
    frame.rotation.y = yaw
    this.leaves = [-1,1].map(side=>{
      const leaf = assembled(b=>b.at(-side*width/4,0,0,{},()=>draw(b,side)))
      leaf.position.x = side*width/2
      frame.add(leaf)
      return leaf
    })
    parent.add(frame)
  }
}

/** Thrown open by the player's arrival, away from them. */
export class SwingDoors extends Leaves {
  /** `age` is how long ago they were pushed, and `reach` how far round they come to rest. */
  animate(age: number,reach = 1.75): void {
    const swing = age<=0 ? 0 : 1-Math.exp(-5*age)*Math.cos(8*age)
    for (const [i,leaf] of this.leaves.entries()) leaf.rotation.y = (i ? -1 : 1)*reach*swing
  }
}

/** Swept to both sides, where it stays bunched up. */
export class Curtains extends Leaves {
  /** 0 is drawn, 1 fully open. */
  animate(open: number): void {
    const gathered = 1-.78*THREE.MathUtils.smootherstep(open,0,1)
    for (const leaf of this.leaves) leaf.scale.x = gathered
  }
}

/** Parts in the middle and disappears into the walls. */
export class SlidingDoors extends Leaves {
  /** 0 is shut, 1 fully open. */
  animate(open: number): void {
    const eased = THREE.MathUtils.smootherstep(open,0,1)
    for (const [i,leaf] of this.leaves.entries()) leaf.position.x = (i ? 1 : -1)*this.width*(1+eased*.96)
  }
}
