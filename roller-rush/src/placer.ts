import * as T from 'three'
import { center, heading } from './path.ts'

/** Places models beside the track, at any angle. */
export class Placer {
  readonly angles = new T.Euler(0, 0, 0, 'YXZ')
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly at = new T.Vector3()
  private readonly size = new T.Vector3()

  /** `angles` is how the model tilts and turns against the course. `aside` moves it within its own directions. */
  place(s: number, across: number, height: number, size = 1, aside?: T.Vector3): T.Matrix4 {
    const { x, y, z } = this.angles
    this.turn.setFromEuler(this.angles.set(x, y + heading(s), z))
    this.angles.set(x, y, z)
    this.at.set(0, 0, 0)
    if (aside) this.at.copy(aside).applyQuaternion(this.turn)
    this.at.x += center(s) + across
    this.at.y += height
    this.at.z -= s
    return this.matrix.compose(this.at, this.turn, this.size.setScalar(size))
  }
}
