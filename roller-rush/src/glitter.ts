import * as T from 'three'
import { newSpot, spotAt } from './coils.ts'
import { BOARD_FOOT, GOLDEN_EDGE, groundAt, HALF_TRACK, HEIGHT, laneOf, LANE_WIDTH, loopLength, METER, type Course } from './course.ts'
import { center } from './path.ts'
import type { Run } from './run.ts'

/** Metres ahead within which golden things glitter. */
const REACH = 55
/** Metres that they are high: a sign or a wall to ride, and a rail. */
const TALL = 2.3
const LOW = 0.15

type Golden = Course['hazards'][number] | Course['rails'][number] | Course['boards'][number] | Course['loops'][number] | Course['decks'][number]

/** A random place on something golden ahead of her, or null if there is nothing. */
export function goldenSpot(run: Run): T.Vector3 | null {
  const { course, x: here } = run, far = here + REACH * METER, choices: Golden[] = []
  for (const hazard of course.hazards) if (hazard.golden && hazard.x > here && hazard.x < far) choices.push(hazard)
  for (const list of [course.rails, course.boards, course.loops]) for (const part of list) if (part.golden && part.end > here && part.start < far) choices.push(part)
  for (const deck of course.decks) if (deck.golden && deck.end > here && deck.end < far) choices.push(deck)
  if (!choices.length) return null
  const part = choices[Math.floor(Math.random() * choices.length)], share = Math.random(), aside = Math.random() - 0.5, up = Math.random()
  if ('shape' in part) return spotAt(part, share * loopLength(part), newSpot()).position.clone()
  const place = (x: number, across: number, height: number): T.Vector3 => new T.Vector3(center(x / METER) + across, height, -x / METER)
  if ('kind' in part) return place(part.x + aside * 2 * part.half, (laneOf(part, (part.x - here) / Math.max(run.speed, 1)) + aside * part.span) * LANE_WIDTH, -part.y / HEIGHT + up * TALL)
  if ('side' in part) return place(part.start + (part.end - part.start) * share, part.side * BOARD_FOOT, -(part.from + (part.to - part.from) * share) / HEIGHT + up * TALL)
  if ('slopes' in part) {
    const x = part.end - share * GOLDEN_EDGE * METER
    return place(x, aside * 2 * HALF_TRACK, -groundAt(part, x) / HEIGHT + up * LOW)
  }
  return place(part.start + (part.end - part.start) * share, part.lane * LANE_WIDTH, -part.y / HEIGHT + up * LOW)
}
