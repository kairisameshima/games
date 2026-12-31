import type * as T from 'three'
import type { Stretch } from './route.ts'

/** Height of the ground beside the track. */
export const FLOOR = -0.48

/** A gap in the track, in metres along the course. `height` is the one of the deck behind it, and `wall` the side on which she rides a wall over it, or 0. It is `tight` where the track winds through right below that deck, so that nothing may hang there. */
export type Gap = { from: number; to: number; height: number; wall: -1 | 0 | 1; tight: boolean }

/** A point of something that leads above the decks, or of her flight through the air: metres along the course, and how high it reaches there. */
export type Peak = { s: number; top: number }

/** Metres of the course that whatever hangs across the track keeps away from a loop, a corkscrew or a flight that leads up through it. */
const ROOM = 6

/** Whether something can hang across the track at a point, `height` metres up. */
export function clearAt(peaks: readonly Peak[], s: number, height: number): boolean {
  return !peaks.some(peak => peak.top > height && Math.abs(peak.s - s) < ROOM)
}

/** What the scenery needs to know in every frame. */
export type Frame = {
  /** Where she is, in metres along the course. */
  s: number
  /** What is laid out around her belongs to this point. It is where she is, or further back for as long as the camera looks back from the top of a loop. */
  anchor: number
  time: number
  dt: number
  camera: T.Camera
  /** The part of the course to fill, the same object for as long as it stays the same. Nothing near the track may stand outside of it, or it would show inside a tunnel. */
  stretch: Stretch
  /** Metres by which the track stands above its usual height at a point, for whatever hangs over it. */
  lift: (s: number) => number
  /** The gaps between here and as far as the course is known. */
  gaps: () => readonly Gap[]
  /** Everything above the decks as far as the course is known, in points a few metres apart, for whatever has a roof. */
  peaks: () => readonly Peak[]
}

/** Everything around the track in one venue. */
export interface Scenery {
  readonly root: T.Group
  update(frame: Frame): void
}
