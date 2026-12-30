import * as T from 'three'
import { Boardwalk } from './boardwalk.ts'
import { Coast } from './coast.ts'
import type { Kit } from './kit.ts'
import type { Frame, Scenery } from './scenery.ts'

/** The boardwalk by the sea: shops, hotels and a sky ride to the right, the ocean and its fun park to the left. */
export class Pier implements Scenery {
  readonly root = new T.Group()
  private readonly boardwalk: Boardwalk
  private readonly coast: Coast

  private constructor(kit: Kit, ground: Record<string, T.IUniform>) {
    this.boardwalk = new Boardwalk(kit, ground)
    this.coast = new Coast(kit)
    this.root.add(this.boardwalk.root, this.coast.root)
  }

  static async load(kit: Kit, ground: Record<string, T.IUniform>): Promise<Pier> {
    await kit.add(['shops', 'resort', 'props', 'rides', 'people'], ['signs', 'resort_signs', 'leaf'])
    return new Pier(kit, ground)
  }

  update(frame: Frame): void {
    this.boardwalk.update(frame)
    this.coast.update(frame)
  }
}
