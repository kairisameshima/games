import { clamp } from './course.ts'

/** A band of the screen the skater has to herself, as heights from 0 at the top to 1 at the bottom. `middle` is where she stands from left to right, if that is not her usual place. */
export type Room = { top: number; bottom: number; middle?: number }

/** Least height of the band around the middle of the screen, and how much more it takes with the distance from there. No lens shows all of her in less, unless it stands further away. */
const LEAST = 0.1
const LEAST_ASIDE = 1
/** The most times as far away as usual that the lens may stand. */
const FURTHEST = 2.2
/** Where the middle of the band may be. */
const HIGHEST = 0.2
const LOWEST = 0.8

function middleOf({ top, bottom }: Room): number {
  return clamp((top + bottom) / 2, HIGHEST, LOWEST)
}

function leastAt(middle: number): number {
  return LEAST + LEAST_ASIDE * Math.abs(middle - 0.5)
}

/** How many times as far away the lens has to stand, so that a narrow band can hold her. */
export function standoff(room: Room): number {
  return clamp(leastAt(middleOf(room)) / Math.max(room.bottom - room.top, 1e-3), 1, FURTHEST)
}

/** The band itself, or the nearest one that a lens can fill from `away` times the usual distance. Large text on a small phone leaves her next to nothing, and then she rather stands behind the text. */
export function usable(room: Room, away: number): Room {
  const middle = middleOf(room), half = Math.max(room.bottom - room.top, leastAt(middle) / away) / 2
  return { top: middle - half, bottom: middle + half }
}

/** Slope of the view and tangent of half its angle that make her fill a usable band, seen from `eye` metres up. */
export function fitted(room: Room, eye: number, distance: number, height: number): { slope: number; spread: number } {
  const a = 1 - 2 * room.top, b = 1 - 2 * room.bottom
  const head = (height - eye) / distance, feet = -eye / distance
  // Both ends have to land on their line, which leaves one quadratic for the slope. This form of the root survives a tiny square term.
  const square = a * head - b * feet, linear = (a - b) * (1 - head * feet), rest = b * head - a * feet
  const slope = -2 * rest / (linear + Math.sqrt(linear ** 2 - 4 * square * rest))
  const tangent = (t: number): number => (t - slope) / (1 + t * slope)
  return { slope, spread: (tangent(head) - tangent(feet)) / (a - b) }
}
