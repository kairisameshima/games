/** What is counted. All of them add up over every run, except `best`, the longest single one. */
export type Tally = 'falls' | 'stars' | 'grinds' | 'flips' | 'shields' | 'best'

export type Goal = { tally: Tally; target: number; task: string }

export type OutfitId = 'classic' | 'sea' | 'disco' | 'egirl' | 'punk' | 'stunt' | 'neon'

/** Hair dye at the roots, halfway down and at the tips. */
export type Dye = readonly [root: number, middle: number, tip: number]

export type Outfit = {
  id: OutfitId
  name: string
  /** What unlocks it. Null for the one she starts in. */
  goal: Goal | null
  dye: Dye
  /** Dye of her left half, where it differs. */
  split?: Dye
  /** Light of the wheels after dark. */
  wheels: number
  /** Metallic parts flash like sequins and mirror tiles. */
  glitters?: true
  /** Stars, shields and celebrations throw pixel hearts. */
  hearts?: true
  /** Light that the wheels leave behind, right behind them and at the far end. */
  trail?: readonly [near: number, far: number]
}

/** In the order a new player is likely to unlock them. */
export const OUTFITS: readonly Outfit[] = [
  { id: 'classic', name: 'Golden Hour', goal: null, dye: [0x401d52, 0x733491, 0xbf5db2], wheels: 0x8af9ff },
  { id: 'sea', name: 'Sea Legs', goal: { tally: 'falls', target: 5, task: 'Fall in the sea 5 times' }, dye: [0x0d3b44, 0x148088, 0x5fe0cb], wheels: 0x7de8ff },
  { id: 'disco', name: 'Glitterball', goal: { tally: 'stars', target: 500, task: 'Collect 500 stars' }, dye: [0x8a5a20, 0xe0a63c, 0xffe49a], wheels: 0xff7fc4, glitters: true },
  { id: 'egirl', name: 'Extra Life', goal: { tally: 'shields', target: 10, task: 'Use up 10 shields' }, dye: [0x17131d, 0x2b2436, 0x554a68], split: [0xc23578, 0xff70b4, 0xffc4e2], wheels: 0xff8ccc, hearts: true },
  { id: 'punk', name: 'Rail Punk', goal: { tally: 'grinds', target: 25, task: 'Land 25 rail grinds' }, dye: [0x1a1a1c, 0x5fae14, 0xd8ff3c], wheels: 0xc8ff4a },
  { id: 'stunt', name: 'Daredevil', goal: { tally: 'flips', target: 50, task: 'Land 50 flips' }, dye: [0x5a1c0c, 0xb8431a, 0xff8d42], wheels: 0xffd98a },
  { id: 'neon', name: 'Afterglow', goal: { tally: 'best', target: 1000, task: 'Skate 1,000 m in one run' }, dye: [0x5a6a8c, 0xb4cdf0, 0xf2fbff], wheels: 0xffa851, trail: [0xffa63c, 0xff2f8e] },
]

export function outfitNamed(id: OutfitId): Outfit {
  return OUTFITS.find(outfit => outfit.id === id)!
}
