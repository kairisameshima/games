export type Way = 'up' | 'down' | 'left' | 'right'
type Touch = Pick<PointerEvent, 'type' | 'pointerId' | 'clientX' | 'clientY'>
type Finger = { x: number; y: number; last: Way | null }

/** Pixels a finger travels before its movement counts as a swipe. */
const DISTANCE = 22
/** A second swipe in the same touch takes more, and a clear direction, because the end of a flick likes to curl. */
const NEXT_DISTANCE = 42
const NEXT_CLARITY = 1.5

/** Reads swipes from any number of fingers. One touch can hold several, as long as each goes another way than the one before. */
export class Swipes {
  private readonly fingers = new Map<number, Finger>()
  private readonly made: (way: Way) => void

  constructor(made: (way: Way) => void) {
    this.made = made
  }

  press({ pointerId, clientX: x, clientY: y }: Touch): void {
    this.fingers.set(pointerId, { x, y, last: null })
  }

  move({ pointerId, clientX, clientY }: Touch): void {
    const finger = this.fingers.get(pointerId)
    if (!finger) return
    const dx = clientX - finger.x, dy = clientY - finger.y
    const long = Math.max(Math.abs(dx), Math.abs(dy)), short = Math.min(Math.abs(dx), Math.abs(dy))
    if (long < (finger.last ? NEXT_DISTANCE : DISTANCE)) return
    const way = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'
    // The rest of a long swipe is not a second one.
    if (finger.last && way !== finger.last && long < short * NEXT_CLARITY) return
    finger.x = clientX
    finger.y = clientY
    if (way === finger.last) return
    finger.last = way
    this.made(way)
  }

  /** Returns whether the finger went up again without a swipe. */
  release(event: Touch): boolean {
    // A flick can be over before the browser reports any movement.
    if (event.type === 'pointerup') this.move(event)
    const finger = this.fingers.get(event.pointerId)
    this.fingers.delete(event.pointerId)
    return finger?.last === null
  }

  clear(): void {
    this.fingers.clear()
  }
}
