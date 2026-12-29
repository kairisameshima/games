import type * as T from 'three'
import type { Stretch } from './route.ts'

/** Height of the ground beside the track. */
export const FLOOR = -0.48

/** What the scenery needs to know in every frame. */
export type Frame = {
  /** Where she is, in metres along the course. */
  s: number
  time: number
  dt: number
  camera: T.Camera
  /** The part of the course to fill, the same object for as long as it stays the same. Nothing near the track may stand outside of it, or it would show inside a tunnel. */
  stretch: Stretch
  /** Metres by which the track stands above its usual height at a point, for whatever hangs over it. */
  lift: (s: number) => number
}

/** Everything around the track in one venue. */
export interface Scenery {
  readonly root: T.Group
  update(frame: Frame): void
}
