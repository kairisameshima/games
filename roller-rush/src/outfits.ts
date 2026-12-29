import { COLORWAYS } from './colorways.ts'

/**
 * What is counted. The first line adds up over every run. The second holds records of a single run: the longest distance, the highest combo
 * and score, and the most tricks in time without a miss.
 */
export const TALLIES = [
  'falls', 'stars', 'grinds', 'flips', 'shields', 'smashes', 'bounces', 'hops', 'rides', 'perfects', 'metres',
  'best', 'combo', 'score', 'streak',
] as const
export type Tally = (typeof TALLIES)[number]

export type Goal = { tally: Tally; target: number; task: string }

/** The outfits that are modelled from scratch. Every one of them has an alternate colourway. */
export type BaseId = 'classic' | 'sea' | 'disco' | 'egirl' | 'punk' | 'stunt' | 'neon' | 'matsuri' | 'parade' | 'jelly' | 'shark' | 'kitsune' | 'diver' | 'tide' | 'bunny' | 'dragon' | 'devil' | 'maid' | 'nurse' | 'race' | 'succubus' | 'cat' | 'vampire' | 'darkelf' | 'witch' | 'gym' | 'gal' | 'angel' | 'ninja' | 'cowgirl' | 'showgirl' | 'spy' | 'bond' | 'belly' | 'pinup' | 'cyber' | 'magic' | 'santa' | 'idol' | 'cow' | 'valkyrie' | 'pirate' | 'flamenco' | 'bride' | 'goth'

/** An alternate shares its original's id with `-alt` after it. */
export type OutfitId = BaseId | `${BaseId}-alt`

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
  /** Colour of her eyes, where it is not her own. */
  eyes?: number
  /** Light of the wheels after dark. */
  wheels: number
  /** Metallic parts flash like sequins and mirror tiles. */
  glitters?: true
  /** Part of it is as thin as tulle. */
  sheer?: true
  /** Stars, shields and celebrations throw pixel hearts. */
  hearts?: true
  /** Light that the wheels leave behind, right behind them and at the far end. */
  trail?: readonly [near: number, far: number]
  /** The original whose model, relief and mask files this one borrows. Set only on an alternate. */
  base?: BaseId
}

type Original = Outfit & { id: BaseId }

/** The modelled outfits, without their alternates, with their id narrowed so an alternate can index `COLORWAYS` by it. */
const BASES: readonly Original[] = [
  { id: 'classic', name: 'Golden Hour', goal: null, dye: [0x401d52, 0x733491, 0xbf5db2], wheels: 0x8af9ff },
  { id: 'sea', name: 'Sea Legs', goal: { tally: 'falls', target: 5, task: 'Fall in the sea 5 times' }, dye: [0x0d3b44, 0x148088, 0x5fe0cb], wheels: 0x7de8ff },
  { id: 'disco', name: 'Glitterball', goal: { tally: 'stars', target: 500, task: 'Collect 500 stars' }, dye: [0x8a5a20, 0xe0a63c, 0xffe49a], wheels: 0xff7fc4, glitters: true },
  { id: 'egirl', name: 'Extra Life', goal: { tally: 'shields', target: 10, task: 'Use up 10 shields' }, dye: [0x17131d, 0x2b2436, 0x554a68], split: [0xc23578, 0xff70b4, 0xffc4e2], wheels: 0xff8ccc, hearts: true },
  { id: 'punk', name: 'Rail Punk', goal: { tally: 'grinds', target: 25, task: 'Land 25 rail grinds' }, dye: [0x1a1a1c, 0x5fae14, 0xd8ff3c], wheels: 0xc8ff4a },
  { id: 'stunt', name: 'Daredevil', goal: { tally: 'flips', target: 50, task: 'Land 50 flips' }, dye: [0x5a1c0c, 0xb8431a, 0xff8d42], wheels: 0xffd98a },
  { id: 'neon', name: 'Afterglow', goal: { tally: 'best', target: 1000, task: 'Skate 1,000 m in one run' }, dye: [0x5a6a8c, 0xb4cdf0, 0xf2fbff], wheels: 0xffa851, trail: [0xffa63c, 0xff2f8e] },
  { id: 'matsuri', name: 'Festival Crew', goal: { tally: 'smashes', target: 30, task: 'Smash 30 stacks' }, dye: [0x0f0d14, 0x2a1820, 0xd1342a], wheels: 0xff6a4a },
  { id: 'parade', name: 'Drum Major', goal: { tally: 'bounces', target: 40, task: 'Bounce 40 times' }, dye: [0x3a1d12, 0x7a4424, 0xd9a05a], wheels: 0xffd36a, glitters: true },
  { id: 'jelly', name: 'Moon Jelly', goal: { tally: 'hops', target: 25, task: 'Hop to 25 rails' }, dye: [0x6a4fa8, 0xa58be8, 0x9ff0ff], wheels: 0x7ff5ff, glitters: true },
  { id: 'shark', name: 'Land Shark', goal: { tally: 'rides', target: 25, task: 'Ride 25 walls' }, dye: [0x0d1c33, 0x1f5fae, 0x7fd0ff], wheels: 0x9fe8ff },
  { id: 'kitsune', name: 'Fox Fire', goal: { tally: 'combo', target: 250, task: 'Reach a 250 combo' }, dye: [0x8d93a8, 0xd9def0, 0xffffff], wheels: 0x6fd4ff, trail: [0x9af4ff, 0x2a5cff] },
  { id: 'diver', name: 'Deep End', goal: { tally: 'metres', target: 20_000, task: 'Skate 20 km in all' }, dye: [0x2b1a12, 0x6e3a1e, 0xc9803f], wheels: 0xff3b2e },
  { id: 'tide', name: 'High Tide', goal: { tally: 'falls', target: 20, task: 'Fall in the water 20 times' }, dye: [0x5a2a18, 0xc06a2c, 0xffc46b], wheels: 0x5fe8e0 },
  { id: 'bunny', name: 'Lucky Bunny', goal: { tally: 'perfects', target: 77, task: 'Hit 77 perfect tricks' }, dye: [0x1a1014, 0x3a1626, 0x9c2f52], wheels: 0xffd36a, glitters: true },
  { id: 'dragon', name: 'Jade Dragon', goal: { tally: 'streak', target: 12, task: 'Time 12 tricks in a row' }, dye: [0x0c0f12, 0x12352e, 0x2fbf8f], wheels: 0x5fffc0 },
  { id: 'devil', name: 'Hell on Wheels', goal: { tally: 'score', target: 66_600, task: 'Score 66,600 in one run' }, dye: [0x2a0508, 0x8c0f1c, 0xff3b30], wheels: 0xff4a2a, trail: [0xff7a2a, 0xd0102a] },
  { id: 'maid', name: 'Clean Sweep', goal: { tally: 'smashes', target: 100, task: 'Smash 100 stacks' }, dye: [0x1b1420, 0x4a3050, 0x9d7fae], wheels: 0xf4ecff },
  { id: 'nurse', name: 'First Aid', goal: { tally: 'shields', target: 40, task: 'Use up 40 shields' }, dye: [0x6e2f4a, 0xd9789c, 0xffd0de], wheels: 0xff9fc0, hearts: true },
  { id: 'race', name: 'Pole Position', goal: { tally: 'metres', target: 50_000, task: 'Skate 50 km in all' }, dye: [0x14121a, 0x4a1420, 0xe0283c], wheels: 0xff4d4d, trail: [0xff5a4a, 0xffffff] },
  { id: 'gym', name: 'Personal Best', goal: { tally: 'bounces', target: 150, task: 'Bounce 150 times' }, dye: [0x2a1a14, 0x5a3322, 0xa8683c], wheels: 0x7dffd8 },
  { id: 'cat', name: 'Nine Lives', goal: { tally: 'flips', target: 200, task: 'Land 200 flips' }, dye: [0x1c1614, 0xd9772c, 0xfff0dc], eyes: 0x7ccf3a, wheels: 0xffb15a, hearts: true },
  { id: 'witch', name: 'Hex Appeal', goal: { tally: 'hops', target: 100, task: 'Hop to 100 rails' }, dye: [0x3a1206, 0xb8420e, 0xff9a3c], eyes: 0x59b84a, wheels: 0xb26bff, trail: [0xb26bff, 0x4dff9a] },
  { id: 'gal', name: 'Sugar Rush', goal: { tally: 'stars', target: 2000, task: 'Collect 2,000 stars' }, dye: [0xa87848, 0xecc890, 0xffb0cc], wheels: 0xffd36a, glitters: true, hearts: true },
  { id: 'vampire', name: 'Night Shift', goal: { tally: 'grinds', target: 100, task: 'Land 100 rail grinds' }, dye: [0x08070a, 0x18121a, 0x5c0c1c], eyes: 0xd01024, wheels: 0xff2a3c },
  { id: 'darkelf', name: 'Moonblade', goal: { tally: 'rides', target: 100, task: 'Ride 100 walls' }, dye: [0x9a96ac, 0xd4d2e2, 0xffffff], eyes: 0xe0a020, wheels: 0x9affc8, trail: [0x9affc8, 0x6a4cff] },
  { id: 'succubus', name: 'Heartbreaker', goal: { tally: 'perfects', target: 300, task: 'Hit 300 perfect tricks' }, dye: [0x3a0f4a, 0xa0309c, 0xff8ad8], eyes: 0xe0309c, wheels: 0xff5ac8, hearts: true, trail: [0xff5ac8, 0x7a2cff] },
  { id: 'angel', name: 'Halo Effect', goal: { tally: 'shields', target: 100, task: 'Use up 100 shields' }, dye: [0xb08a4a, 0xf0d890, 0xfffbe8], wheels: 0xfff0a8, trail: [0xfff4c0, 0x8ad8ff] },
  { id: 'ninja', name: 'Silent Step', goal: { tally: 'hops', target: 250, task: 'Hop to 250 rails' }, dye: [0x0c0a14, 0x1c1630, 0x5a3aa0], wheels: 0xc86aff },
  { id: 'cowgirl', name: 'High Noon', goal: { tally: 'smashes', target: 250, task: 'Smash 250 stacks' }, dye: [0x6a3014, 0xb8622a, 0xf0a860], wheels: 0xffb84a },
  { id: 'showgirl', name: 'Curtain Call', goal: { tally: 'perfects', target: 750, task: 'Hit 750 perfect tricks' }, dye: [0x2a0a14, 0x8a1838, 0xff5a7a], wheels: 0xff6ad0, glitters: true },
  { id: 'spy', name: 'Deep Cover', goal: { tally: 'metres', target: 100_000, task: 'Skate 100 km in all' }, dye: [0x0a0a0e, 0x16161e, 0x3a3e4c], wheels: 0x5ad8ff },
  { id: 'bond', name: 'Licence to Skate', goal: { tally: 'falls', target: 50, task: 'Fall in the water 50 times' }, dye: [0x4a2a14, 0x9a6430, 0xe0b070], wheels: 0xffffff },
  { id: 'belly', name: 'Hip Check', goal: { tally: 'bounces', target: 400, task: 'Bounce 400 times' }, dye: [0x120a0e, 0x34161e, 0x8a3a2a], wheels: 0xffc85a, glitters: true },
  { id: 'pinup', name: 'Shore Leave', goal: { tally: 'stars', target: 5000, task: 'Collect 5,000 stars' }, dye: [0x5a1810, 0xa8301a, 0xe8683a], wheels: 0xff5a5a },
  { id: 'cyber', name: 'Overclock', goal: { tally: 'rides', target: 250, task: 'Ride 250 walls' }, dye: [0x101a2a, 0x1878a0, 0x5affea], split: [0x2a1030, 0xb0208a, 0xff6ae0], eyes: 0x30e0ff, wheels: 0x5affea, trail: [0x5affea, 0xff3ad0] },
  { id: 'magic', name: 'Miracle Spin', goal: { tally: 'flips', target: 500, task: 'Land 500 flips' }, dye: [0xd06aa8, 0xffa8d8, 0xfff0fa], wheels: 0xffa8e0, hearts: true, trail: [0xffa8e0, 0x8af0ff] },
  { id: 'santa', name: 'Sleigh Ride', goal: { tally: 'smashes', target: 500, task: 'Smash 500 stacks' }, dye: [0x7a4a22, 0xc88a48, 0xf8dca0], wheels: 0xff4a4a, trail: [0xff5a5a, 0x5aff8a] },
  { id: 'idol', name: 'Encore', goal: { tally: 'perfects', target: 1500, task: 'Hit 1,500 perfect tricks' }, dye: [0x2a1a4a, 0x6a4ad0, 0x8ae0ff], wheels: 0x8ae0ff, glitters: true, hearts: true, trail: [0x8ae0ff, 0xff8ae0] },
  { id: 'cow', name: 'Holy Cow', goal: { tally: 'bounces', target: 800, task: 'Bounce 800 times' }, dye: [0x1a1414, 0x4a3a34, 0xf4ece4], wheels: 0xffb0c8 },
  { id: 'valkyrie', name: 'Valhalla', goal: { tally: 'grinds', target: 300, task: 'Land 300 rail grinds' }, dye: [0xa07a38, 0xe0c070, 0xfff2c8], eyes: 0x4a9aff, wheels: 0x9ad0ff, trail: [0x9ad0ff, 0xffe08a] },
  { id: 'pirate', name: 'Black Flag', goal: { tally: 'rides', target: 500, task: 'Ride 500 walls' }, dye: [0x1c0c08, 0x5a2214, 0xa8482a], wheels: 0xffc04a },
  { id: 'flamenco', name: 'Heel Turn', goal: { tally: 'streak', target: 25, task: 'Time 25 tricks in a row' }, dye: [0x0c080c, 0x1e1218, 0x4a1a22], wheels: 0xff5a3a },
  { id: 'bride', name: 'Cold Feet', goal: { tally: 'best', target: 3000, task: 'Skate 3,000 m in one run' }, dye: [0x4a2a18, 0x8a5430, 0xd8a468], wheels: 0xffd8e0, sheer: true, hearts: true },
  { id: 'goth', name: 'Dead Serious', goal: { tally: 'combo', target: 450, task: 'Reach a 450 combo' }, dye: [0x08070a, 0x121016, 0x1e1a24], split: [0xa8a4ac, 0xe4e0e6, 0xffffff], eyes: 0x8a90a8, wheels: 0xd8dcf0, sheer: true, trail: [0xe8ecff, 0x4a3a6a] },
]

/** In the order a new player is likely to unlock them. For the wardrobe grid and stepping. */
export const ORIGINALS: readonly Outfit[] = BASES

/** Builds the alternate colourway of an original. It wears the original's model, relief and mask files. */
function alternate(original: Original): Outfit {
  const colorway = COLORWAYS[original.id]
  return {
    id: `${original.id}-alt`, name: colorway.name, goal: colorway.goal, dye: colorway.dye, split: colorway.split, eyes: colorway.eyes,
    wheels: colorway.wheels, glitters: original.glitters, sheer: original.sheer, hearts: original.hearts, trail: colorway.trail, base: original.id,
  }
}

/** Every original, followed by its alternate colourway. For lookups, saving and unlocking. */
export const OUTFITS: readonly Outfit[] = BASES.flatMap(original => [original, alternate(original)])

export function outfitNamed(id: OutfitId): Outfit {
  return OUTFITS.find(outfit => outfit.id === id)!
}

/** The original of an outfit: itself, if it already is one. */
export function originalOf(outfit: Outfit): Outfit {
  return outfit.base ? outfitNamed(outfit.base) : outfit
}

/** The alternate colourway of an outfit, or of its original if it is already the alternate. */
export function alternateOf(outfit: Outfit): Outfit {
  const original = originalOf(outfit)
  return outfitNamed(`${original.id}-alt` as OutfitId)
}
