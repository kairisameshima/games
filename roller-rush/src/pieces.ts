import type { Venue } from './route.ts'

// What a place brings along for the track. A new one needs `gadgets_<place>.glb` with all of these models, a `_lite` one for phones, and `gadgets_<place>_signs_c.webp`.

/** Models of which there is one in every place, and the most copies of each that can be in sight. */
export const PIECES = {
  barrier_wide: 16, gate_wide: 16, stack: 24,
  arch: 1, crawl: 32, crawl_front: 8, pad_rim: 12, pad_skin: 12, board: 40, board_end: 8, mover: 8, mover_left: 8, mover_right: 8,
} as const
/** What flies when a stack breaks. */
export const DEBRIS = ['stack_piece_a', 'stack_piece_b', 'stack_piece_c'] as const
/**
 * Things of which a place has as many different ones as it likes, and the most copies of each. Their models are named after the kind and a letter, like `school_barrier_a`.
 * To add one, add such a model to the file of the place. It is found by its name, stands on the track from then on, and on foot she knows how to get over it.
 */
export const KINDS = { barrier: 16, gate: 16, wall: 24 } as const
export type Piece = keyof typeof PIECES
export type Kind = keyof typeof KINDS

/** The first obstacles of the boardwalk are older and have no prefix. */
const OLD: ReadonlySet<string> = new Set(['arch', 'barrier_wide', 'gate_wide'])

/** The name of a model in a place. */
export function modelOf(venue: Venue, piece: Piece | (typeof DEBRIS)[number]): string {
  return venue === 'pier' && OLD.has(piece) ? piece : `${venue}_${piece}`
}

/** What the names of all models of a kind look like in a place. */
export function modelsOf(venue: Venue, kind: Kind): RegExp {
  return new RegExp(`^${venue === 'pier' ? '(pier_)?' : `${venue}_`}${kind}_[a-z]$`)
}
