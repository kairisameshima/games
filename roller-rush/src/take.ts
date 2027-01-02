import { Quaternion, Vector3 } from 'three'
import { through } from './curve.ts'
import type { Channel, Pose } from './moves.ts'

/** A move as a real person did it: at some shares of it (`at`, from 0 to 1) her shape, how the whole of her is turned away from how she stood before, and where that takes her away from her path, in metres. */
type Reading = {
  /** How long it takes a person. */
  seconds: number
  at: readonly number[]
  pose: Partial<Record<Channel, readonly number[]>>
  turn?: readonly (readonly [x: number, y: number, z: number, w: number])[]
  moved?: readonly (readonly [x: number, y: number, z: number])[]
  /** Where the board is and how it is turned in her own space, if a hand takes it from her feet, and the shares between which it is off them. */
  board?: readonly (readonly [x: number, y: number, z: number, qx: number, qy: number, qz: number, qw: number])[]
  off?: readonly [from: number, to: number]
}
type Curve = (share: number) => number

/** Shares of a take by which she is all in it, and from which on she goes back to what she was doing. */
const TAKEN = 0.12
const LEAVES = 0.86
/** Share of a take in which the board goes over from her feet to her hand, or back. It lies the same in both at that moment, so this only hides what is left of a gap. */
const HANDED = 0.005

const HAND = new Vector3()
const TURN = new Quaternion()

/** Plays a move that was read from a video. */
export class Take {
  readonly seconds: number
  private readonly shaped: readonly (readonly [Channel, Curve])[]
  private readonly turned: readonly Curve[]
  private readonly moved: readonly Curve[]
  private readonly carried: readonly Curve[]
  private readonly off: readonly [from: number, to: number] | null

  constructor({ seconds, at, pose, turn, moved, board, off }: Reading) {
    this.seconds = seconds
    const curve = (values: readonly number[]): Curve => through(at.map((share, i) => [share, values[i]] as const))
    this.shaped = (Object.entries(pose) as [Channel, readonly number[]][]).map(([channel, values]) => [channel, curve(values)] as const)
    this.turned = turn ? [0, 1, 2, 3].map(i => curve(turn.map(q => q[i]))) : []
    this.moved = moved ? [0, 1, 2].map(i => curve(moved.map(way => way[i]))) : []
    this.carried = board ? [0, 1, 2, 3, 4, 5, 6].map(i => curve(board.map(place => place[i]))) : []
    this.off = off ?? null
  }

  /** How much of it shows, from 0 to 1, or she would jump into it and out of it. */
  shown(share: number): number {
    const into = Math.min(1, share / TAKEN), out = Math.min(1, Math.max(0, (share - LEAVES) / (1 - LEAVES)))
    return into * into * (3 - 2 * into) * (1 - out * out * (3 - 2 * out))
  }

  /** Her shape at a share of it. `base` has what the take does not say. */
  shape(share: number, base: Pose): Pose {
    const out = { ...base }
    for (const [channel, value] of this.shaped) out[channel] = value(share)
    return out
  }

  /** How the whole of her is turned at a share of it. */
  turn(share: number, out: Quaternion): Quaternion {
    if (!this.turned.length) return out.identity()
    const [x, y, z, w] = this.turned.map(value => value(share))
    return out.set(x, y, z, w).normalize()
  }

  /** Where she is beside her path at a share of it. A hand or a foot on the ground stays on its spot that way while she passes over it. */
  away(share: number, out: Vector3): Vector3 {
    if (!this.moved.length) return out.set(0, 0, 0)
    const [x, y, z] = this.moved.map(value => value(share))
    return out.set(x, y, z)
  }

  /** How far the board is away from her feet at a share of it, from 0 to 1. */
  loose(share: number): number {
    if (!this.off) return 0
    const [from, to] = this.off
    return Math.max(0, Math.min(1, (share - from) / HANDED, (to - share) / HANDED))
  }

  /** Puts the board where her hand has it at a share of it, as far as it is away from her feet. */
  carry(share: number, position: Vector3, quaternion: Quaternion): void {
    const loose = this.loose(share)
    if (!loose) return
    const [x, y, z, ...turn] = this.carried.map(value => value(share))
    position.lerp(HAND.set(x, y, z), loose)
    quaternion.slerp(TURN.fromArray(turn).normalize(), loose)
  }
}
