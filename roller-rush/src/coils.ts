import * as T from 'three'
import { corkscrewRoll, HEIGHT, LANE_WIDTH, loopAt, loopLength, METER, type Loop } from './course.ts'
import { center } from './path.ts'

/** Between two points this far apart, in radians, the direction is measured. */
const NEAR = 0.01
/** How much a helix leans inward, as the sideways part of its upright, and radians until it does. */
const BANK = 0.55
const BANKS_IN = 0.8

export type Spot = { readonly position: T.Vector3; readonly right: T.Vector3; readonly up: T.Vector3; readonly forward: T.Vector3 }

export function newSpot(): Spot {
  return { position: new T.Vector3(), right: new T.Vector3(), up: new T.Vector3(), forward: new T.Vector3() }
}

function place(loop: Loop, angle: number, out: T.Vector3): T.Vector3 {
  const { x, ahead, aside, y, lane } = loopAt(loop, angle), s = x / METER + ahead
  return out.set(center(s) + aside + lane * LANE_WIDTH, -y / HEIGHT, -s)
}

const before = new T.Vector3(), after = new T.Vector3()

/** Where the track of a loop is after `angle` radians, and which way it faces there. */
export function spotAt(loop: Loop, angle: number, out: Spot): Spot {
  const { position, right, up, forward } = out, full = loopLength(loop)
  place(loop, angle, position)
  forward.subVectors(place(loop, Math.min(full, angle + NEAR), after), place(loop, Math.max(0, angle - NEAR), before)).normalize()
  if (loop.shape === 'helix') {
    const lean = BANK * T.MathUtils.smoothstep(Math.min(angle, full - angle), 0, BANKS_IN)
    up.set(-lean * Math.cos(angle), 1, lean * Math.sin(angle))
  } else if (loop.shape === 'corkscrew') {
    // Upright always points to the line that it winds around.
    const roll = corkscrewRoll(loop, angle)
    up.set(-loop.side * Math.sin(roll), Math.cos(roll), 0)
  } else up.set(0, Math.cos(angle), Math.sin(angle))
  right.crossVectors(forward, up).normalize()
  up.crossVectors(right, forward)
  return out
}

const basis = new T.Matrix4(), back = new T.Vector3()

/** The turn of somebody who stands upright there and looks ahead. */
export function facing({ right, up, forward }: Spot, out: T.Quaternion): T.Quaternion {
  return out.setFromRotationMatrix(basis.makeBasis(right, up, back.copy(forward).negate()))
}
