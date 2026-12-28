import * as T from 'three'
import { Stamp, type Kit } from './kit.ts'

/** Pieces that can fly at once, of each of the three models. */
const LIMIT = 16
const GRAVITY = 13
/** Seconds that a piece flies, and at which it begins to shrink away. */
const LIFE = 1.5
const SHRINK = 1.1

type Piece = { at: T.Vector3; velocity: T.Vector3; axis: T.Vector3; turn: number; rate: number; age: number; size: number }

/** What is left of a stack that she broke through. */
export class Debris {
  private readonly stamps: readonly Stamp[]
  private readonly pieces: readonly Piece[][]

  /** `names` are the models of single pieces. */
  constructor(kit: Kit, names: readonly string[], root: T.Object3D) {
    this.stamps = names.map(name => new Stamp(kit.asset(name), LIMIT, root))
    this.pieces = names.map(() => [])
  }

  /** Throws pieces ahead and to all sides, from a point on the floor. */
  scatter(from: T.Vector3, travel: T.Vector3, count: number): void {
    for (let i = 0; i < count; i++) {
      const list = this.pieces[i % this.pieces.length], spread = Math.random() - 0.5
      const piece: Piece = {
        at: from.clone().add(new T.Vector3(spread * 1.7, 0.2 + Math.random() * 0.9, (Math.random() - 0.5) * 0.6)),
        // Faster than she is, or she would skate through a cloud of boxes.
        velocity: travel.clone().multiplyScalar(1.05 + Math.random() * 0.5).add(new T.Vector3(spread * 13, 2.4 + Math.random() * 4.6, 0)),
        axis: new T.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).addScalar(0.01).normalize(),
        turn: Math.random() * 6, rate: 4 + Math.random() * 9, age: 0, size: 0.8 + Math.random() * 0.5,
      }
      if (list.length < LIMIT) list.push(piece)
      else list[i % LIMIT] = piece
    }
  }

  clear(): void {
    for (const list of this.pieces) list.length = 0
  }

  /** `floor` is the height that the pieces bounce on. */
  update(dt: number, floor: number): void {
    if (this.pieces.every(list => list.length === 0)) return
    const matrix = new T.Matrix4(), turn = new T.Quaternion(), size = new T.Vector3()
    for (const [i, stamp] of this.stamps.entries()) {
      const list = this.pieces[i]
      stamp.clear()
      for (let k = list.length - 1; k >= 0; k--) if ((list[k].age += dt) > LIFE) list.splice(k, 1)
      for (const piece of list) {
        piece.velocity.y -= GRAVITY * dt
        piece.at.addScaledVector(piece.velocity, dt)
        piece.turn += piece.rate * dt
        if (piece.at.y < floor + 0.15 && piece.velocity.y < 0) {
          piece.at.y = floor + 0.15
          piece.velocity.set(piece.velocity.x * 0.6, piece.velocity.y * -0.4, piece.velocity.z * 0.7)
          piece.rate *= 0.6
        }
        size.setScalar(piece.size * (1 - T.MathUtils.smoothstep(piece.age, SHRINK, LIFE)))
        stamp.add(matrix.compose(piece.at, turn.setFromAxisAngle(piece.axis, piece.turn), size))
      }
      stamp.commit()
    }
  }
}
