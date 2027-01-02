import { Quaternion, Vector3 } from 'three'
import { evenly, through } from './curve.ts'
import type { Channel, Pose } from './moves.ts'

/** A move as a real person did it: at some shares of it (`at`, from 0 to 1) her shape, how the whole of her is turned away from how she stood before, and where that takes her away from her path, in metres. */
type Reading = {
  /** How long it takes a person. */
  seconds: number
  at: readonly number[]
  pose: Partial<Record<Channel, readonly number[]>>
  turn?: readonly (readonly [x: number, y: number, z: number, w: number])[]
  moved?: readonly (readonly [x: number, y: number, z: number])[]
  /** Where the board is and how it is turned in her own space, if a hand takes it from her feet or it flies, and the shares between which it is off them. */
  board?: readonly (readonly [x: number, y: number, z: number, qx: number, qy: number, qz: number, qw: number])[]
  off?: readonly [from: number, to: number]
  /** In a flip, the share at which the board has turned all the way and her feet come down on it again. */
  caught?: number
}
type Curve = (share: number) => number

function eased(x: number): number {
  const t = Math.max(0, Math.min(1, x))
  return t * t * (3 - 2 * t)
}

/** Shares of a take by which she is all in it, and from which on she goes back to what she was doing. */
const TAKEN = 0.12
export const LEAVES = 0.86
/** How much of her own way up is left where she counts as upside down, or nearly so. */
const TIPPED = 0.2
/** Share of a take in which the board goes over from her feet to her hand, or back. It lies the same in both at that moment, so this only hides what is left of a gap. */
const HANDED = 0.005
/** Share of a flip in which the board leaves her feet. */
const KICKED_OFF = 0.06
/** Share of its flight in which the feet still set a flipping board turning, and in which they begin to stop it. */
const SET_TURNING = 0.12

const HAND = new Vector3()
const TURN = new Quaternion()

/** Plays a move that was read from a video. */
export class Take {
  readonly seconds: number
  /** Whether it takes her over her head, or at least flat through the air. */
  readonly upends: boolean
  private readonly shaped: readonly (readonly [Channel, Curve])[]
  private readonly spun: readonly Curve[]
  private readonly moved: readonly Curve[]
  private readonly carried: readonly Curve[]
  private readonly off: readonly [from: number, to: number] | null
  private readonly caught: number | null

  constructor({ seconds, at, pose, turn, moved, board, off, caught }: Reading) {
    this.seconds = seconds
    this.upends = turn?.some(([x, , z]) => 1 - 2 * (x * x + z * z) < TIPPED) ?? false
    const curve = (values: readonly number[]): Curve => through(at.map((share, i) => [share, values[i]] as const))
    this.shaped = (Object.entries(pose) as [Channel, readonly number[]][]).map(([channel, values]) => [channel, curve(values)] as const)
    this.spun = turn ? [0, 1, 2, 3].map(i => curve(turn.map(q => q[i]))) : []
    this.moved = moved ? [0, 1, 2].map(i => curve(moved.map(way => way[i]))) : []
    this.carried = board ? [0, 1, 2, 3, 4, 5, 6].map(i => curve(board.map(place => place[i]))) : []
    this.off = off ?? null
    this.caught = caught ?? null
  }

  /** How much of it shows, from 0 to 1, or she would jump into it and out of it. From `leaves` on she goes back. */
  shown(share: number, leaves = LEAVES): number {
    return eased(share / TAKEN) * (1 - eased((share - leaves) / (1 - leaves)))
  }

  /** Her shape at a share of it. `base` has what the take does not say. */
  shape(share: number, base: Pose): Pose {
    const out = { ...base }
    for (const [channel, value] of this.shaped) out[channel] = value(share)
    return out
  }

  /** How the whole of her is turned at a share of it. */
  turn(share: number, out: Quaternion): Quaternion {
    if (!this.spun.length) return out.identity()
    const [x, y, z, w] = this.spun.map(value => value(share))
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
    const { off: [from, to], caught } = this
    if (caught === null) return Math.max(0, Math.min(1, (share - from) / HANDED, (to - share) / HANDED))
    return eased((share - from) / KICKED_OFF) * eased((to - share) / (to - caught))
  }

  /** How much of its turn a flipping board has done at a share of it, from 0 to 1. In the air nothing speeds it up or slows it down. */
  turned(share: number): number {
    if (!this.off || this.caught === null) return 0
    return evenly((share - this.off[0]) / (this.caught - this.off[0]), SET_TURNING)
  }

  /** Puts the board where her hand has it or where it flies at a share of it, as far as it is away from her feet. */
  carry(share: number, position: Vector3, quaternion: Quaternion): void {
    const loose = this.loose(share)
    if (!loose) return
    const [x, y, z, ...turn] = this.carried.map(value => value(share))
    position.lerp(HAND.set(x, y, z), loose)
    quaternion.slerp(TURN.fromArray(turn).normalize(), loose)
  }
}
