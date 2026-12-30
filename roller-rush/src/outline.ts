import { flightAt, groundAt, HEIGHT, loopAt, loopLength, METER, type Course } from './course.ts'
import type { Gap, Peak } from './scenery.ts'

/** Metres between two points of an outline. */
const STEP = 3
/** Metres by which a coiled track stands out above its middle line, and from the soles of her skates to the tips of her raised hands. */
const COIL = 0.5
const HER = 2.1

/** Metres by which the track is higher than the ground at a point of the course. */
export function liftAt({ decks }: Course, s: number): number {
  const x = s * METER, deck = decks.find(({ end }) => end >= x)
  return deck ? Math.max(0, -groundAt(deck, Math.max(x, deck.start)) / HEIGHT) : 0
}

/** The gaps between the decks. */
export function gapsOf({ decks, boards }: Course): Gap[] {
  return decks.slice(1).map((next, i): Gap => {
    const { end } = decks[i]
    return { from: end / METER, to: next.start / METER, height: -next.y / HEIGHT, wall: boards.find(board => board.start < next.start && board.end > end)?.side ?? 0 }
  }).filter(({ from, to }) => to > from)
}

/** Loops, corkscrews and flights in points a few metres apart, each with what stands out above it. */
export function peaksOf({ loops, flights }: Course): Peak[] {
  const peaks: Peak[] = []
  for (const loop of loops) {
    const steps = Math.ceil(loopLength(loop) * loop.radius / STEP)
    for (let i = 0; i <= steps; i++) {
      const { x, ahead, y } = loopAt(loop, loopLength(loop) * i / steps)
      peaks.push({ s: x / METER + ahead, top: -y / HEIGHT + COIL })
    }
  }
  for (const flight of flights) {
    const steps = Math.ceil((flight.end - flight.start) / METER / STEP)
    for (let i = 0; i <= steps; i++) {
      const x = flight.start + (flight.end - flight.start) * i / steps
      peaks.push({ s: x / METER, top: -flightAt(flight, x).y / HEIGHT + HER })
    }
  }
  return peaks
}
