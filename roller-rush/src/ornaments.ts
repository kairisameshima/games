/** What every fish tank has on its bed. This is a large tank, so its ornaments are large as well. */
export type Ornament = { name: 'tank_castle' | 'treasure_chest' | 'galleon' | 'old_diver' | 'temple'; s: number; across: number; yaw: number; size: number }

/** Metres from one to the next, and where the first one is. */
const SPACING = 42
const FIRST = 24
/** One after the other, each turned a little toward whoever comes along: metres to the left of the track, the turn in radians, and the size. */
const ORNAMENTS: readonly Omit<Ornament, 's'>[] = [
  { name: 'tank_castle', across: -14.2, yaw: 0.72, size: 0.92 }, { name: 'treasure_chest', across: -8.6, yaw: 0.6, size: 1.1 }, { name: 'galleon', across: -15.4, yaw: 1.2, size: 0.95 },
  { name: 'old_diver', across: -9.6, yaw: 0.45, size: 1.05 }, { name: 'temple', across: -15, yaw: 0.85, size: 0.95 }, { name: 'treasure_chest', across: -9.2, yaw: 0.9, size: 1.1 },
]
/** Metres along the course and across it that stay free of the reef around one, by its size. */
const CLEARED: Readonly<Record<Ornament['name'], readonly [along: number, across: number]>> = { tank_castle: [6.5, 5], treasure_chest: [3.2, 3], galleon: [9.5, 5.5], old_diver: [3.2, 3], temple: [7, 5.5] }

function ornament(n: number): Ornament {
  return { s: FIRST + n * SPACING, ...ORNAMENTS[((n % ORNAMENTS.length) + ORNAMENTS.length) % ORNAMENTS.length] }
}

/** All that stand between two points of the course. */
export function ornamentsBetween(from: number, to: number): Ornament[] {
  const list: Ornament[] = []
  for (let n = Math.ceil((from - FIRST) / SPACING); FIRST + n * SPACING < to; n++) list.push(ornament(n))
  return list
}

/** How much of the reef has made room for one of them at a point, from 0 to 1. The way from it to the glass is free as well. */
export function clearedAt(s: number, across: number): number {
  const { name, s: at, across: middle } = ornament(Math.round((s - FIRST) / SPACING)), [along, aside] = CLEARED[name]
  const beside = Math.max(0, 1 - Math.max(0, Math.abs(s - at) - along) / 3), behind = Math.max(0, 1 - Math.max(0, middle - aside - across) / 2.5), clear = beside * behind
  return clear * clear * (3 - 2 * clear)
}
