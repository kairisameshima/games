import { clamp } from './course.ts'

/** A band of the screen the skater has to herself, as heights from 0 at the top to 1 at the bottom. */
export type Room = { top: number; bottom: number }

/** Least height of the band around the middle of the screen, and how much more it takes with the distance from there. No lens shows all of her in less. */
const LEAST = 0.1
const LEAST_ASIDE = 1
/** Where the middle of the band may be. */
const HIGHEST = 0.2
const LOWEST = 0.8

/** The band itself, or the nearest one that a lens can fill. Large text on a small phone leaves her next to nothing, and then she rather stands behind the text. */
export function usable({ top, bottom }: Room): Room {
  const middle = clamp((top + bottom) / 2, HIGHEST, LOWEST), half = Math.max(bottom - top, LEAST + LEAST_ASIDE * Math.abs(middle - 0.5)) / 2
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
