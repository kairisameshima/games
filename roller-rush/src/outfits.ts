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
export type BaseId =
  | 'classic' | 'sea' | 'disco' | 'egirl' | 'punk' | 'stunt' | 'neon' | 'matsuri' | 'parade' | 'jelly' | 'shark' | 'kitsune' | 'diver' | 'tide'
  | 'bunny' | 'dragon' | 'devil' | 'maid' | 'nurse' | 'race' | 'succubus' | 'cat' | 'vampire' | 'darkelf' | 'witch' | 'gym' | 'gal' | 'angel'
  | 'ninja' | 'cowgirl' | 'showgirl' | 'spy' | 'bond' | 'belly' | 'pinup' | 'cyber' | 'magic' | 'santa' | 'idol' | 'cow' | 'valkyrie' | 'pirate'
  | 'flamenco' | 'bride' | 'goth' | 'strawberry' | 'diner' | 'ice' | 'jazz' | 'tennis' | 'player' | 'panda' | 'ballet' | 'boba' | 'rocka'
  | 'poodle' | 'harajuku' | 'army' | 'fire' | 'aerobics' | 'sailor' | 'alice' | 'wonder' | 'dirndl' | 'campus' | 'serafuku' | 'bloom' | 'mainstage'
  | 'overtime' | 'heatwave' | 'grease' | 'apres' | 'pilates' | 'lowbattery' | 'redeye' | 'inkrush' | 'medusa'
  | 'ninetails' | 'primeval' | 'potion' | 'jackpot' | 'solarflare' | 'blackout' | 'sugarcircuit' | 'mirage' | 'acidrain' | 'blackbox'
  | 'disconight' | 'bloomnight' | 'midnight' | 'cowgirlnight' | 'cybernight' | 'bridenight' | 'kitsunenight' | 'idolnight' | 'gothnight'
  | 'racenight' | 'flamenconight' | 'angelnight' | 'balletnight' | 'dragonnight' | 'piratenight' | 'witchnight' | 'spynight' | 'galnight'
  | 'campusnight' | 'serafukunight' | 'velvetthorn' | 'pearldiver' | 'deconoir' | 'silkmoth'
  | 'walkoff' | 'whaletail' | 'viponly' | 'sincity' | 'wetwild' | 'baddecisions' | 'privatedance' | 'roomservice' | 'nostrings' | 'beachclub'
  | 'overtimenight' | 'heatwavenight' | 'greasenight' | 'apresnight' | 'pilatesnight' | 'lowbatterynight' | 'redeyenight' | 'inkrushnight' | 'medusanight'
  | 'ninetailsnight' | 'primevalnight' | 'potionnight' | 'jackpotnight' | 'solarflarenight' | 'blackoutnight' | 'sugarcircuitnight' | 'miragenight' | 'acidrainnight'
  | 'badhabit' | 'splithare' | 'hotpursuit' | 'foolaround' | 'fullmoon' | 'fallingleaves' | 'afterhours'
  | 'portofcall' | 'rabbithole' | 'jadebloom' | 'plumwine'
  | 'vespers' | 'laneeight' | 'doubletake' | 'clockworkrose'

/** An alternate shares its original's id with `-alt` after it. */
export type OutfitId = BaseId | `${BaseId}-alt`

/** Hair dye at the roots, halfway down and at the tips. */
export type Dye = readonly [root: number, middle: number, tip: number]

export type Outfit = {
  id: OutfitId
  name: string
  /** Null for the first outfit in each collection. */
  goal: Goal | null
  afterDark?: true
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
  /** The sheer skirt is removable independently of the cut beneath it. */
  detachable?: true
  /** The skirt lies so close to the front of the hip that a full thigh would show through it in a bend. */
  snug?: true
  /** Straps hang from the corset to the stockings, over the front of the thighs. */
  garters?: true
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
  { id: 'sea', name: 'Sea Legs', goal: { tally: 'falls', target: 3, task: 'Fall in the sea 3 times' }, dye: [0x0d3b44, 0x148088, 0x5fe0cb], wheels: 0x7de8ff },
  { id: 'disco', name: 'Glitterball', goal: { tally: 'stars', target: 200, task: 'Collect 200 stars' }, dye: [0x8a5a20, 0xe0a63c, 0xffe49a], wheels: 0xff7fc4, glitters: true },
  { id: 'egirl', name: 'Extra Life', goal: { tally: 'shields', target: 5, task: 'Use up 5 shields' }, dye: [0x17131d, 0x2b2436, 0x554a68], split: [0xc23578, 0xff70b4, 0xffc4e2], wheels: 0xff8ccc, hearts: true },
  { id: 'punk', name: 'Rail Punk', goal: { tally: 'grinds', target: 10, task: 'Land 10 rail grinds' }, dye: [0x1a1a1c, 0x5fae14, 0xd8ff3c], wheels: 0xc8ff4a },
  { id: 'stunt', name: 'Daredevil', goal: { tally: 'flips', target: 20, task: 'Land 20 flips' }, dye: [0x5a1c0c, 0xb8431a, 0xff8d42], wheels: 0xffd98a },
  { id: 'neon', name: 'Afterglow', goal: { tally: 'best', target: 600, task: 'Skate 600 m in one run' }, dye: [0x5a6a8c, 0xb4cdf0, 0xf2fbff], wheels: 0xffa851, trail: [0xffa63c, 0xff2f8e] },
  { id: 'matsuri', name: 'Festival Crew', goal: { tally: 'smashes', target: 12, task: 'Smash 12 stacks' }, dye: [0x0f0d14, 0x2a1820, 0xd1342a], wheels: 0xff6a4a },
  { id: 'parade', name: 'Drum Major', goal: { tally: 'bounces', target: 15, task: 'Bounce 15 times' }, dye: [0x3a1d12, 0x7a4424, 0xd9a05a], wheels: 0xffd36a, glitters: true },
  { id: 'jelly', name: 'Moon Jelly', goal: { tally: 'hops', target: 10, task: 'Hop to 10 rails' }, dye: [0x6a4fa8, 0xa58be8, 0x9ff0ff], wheels: 0x7ff5ff, glitters: true },
  { id: 'shark', name: 'Land Shark', goal: { tally: 'rides', target: 10, task: 'Ride 10 walls' }, dye: [0x0d1c33, 0x1f5fae, 0x7fd0ff], wheels: 0x9fe8ff },
  { id: 'kitsune', name: 'Fox Fire', goal: { tally: 'combo', target: 120, task: 'Reach a 120 combo' }, dye: [0x8d93a8, 0xd9def0, 0xffffff], wheels: 0x6fd4ff, trail: [0x9af4ff, 0x2a5cff] },
  { id: 'diver', name: 'Deep End', goal: { tally: 'metres', target: 8000, task: 'Skate 8 km in all' }, dye: [0x2b1a12, 0x6e3a1e, 0xc9803f], wheels: 0xff3b2e },
  { id: 'tide', name: 'High Tide', goal: { tally: 'falls', target: 8, task: 'Fall in the water 8 times' }, dye: [0x5a2a18, 0xc06a2c, 0xffc46b], wheels: 0x5fe8e0 },
  { id: 'bunny', name: 'Lucky Bunny', goal: { tally: 'perfects', target: 33, task: 'Hit 33 perfect tricks' }, dye: [0x1a1014, 0x3a1626, 0x9c2f52], wheels: 0xffd36a, glitters: true },
  { id: 'dragon', name: 'Jade Dragon', goal: { tally: 'streak', target: 7, task: 'Time 7 tricks in a row' }, dye: [0x0c0f12, 0x12352e, 0x2fbf8f], wheels: 0x5fffc0 },
  { id: 'devil', name: 'Hell on Wheels', goal: { tally: 'score', target: 33_300, task: 'Score 33,300 in one run' }, dye: [0x2a0508, 0x8c0f1c, 0xff3b30], wheels: 0xff4a2a, trail: [0xff7a2a, 0xd0102a] },
  { id: 'maid', name: 'Clean Sweep', goal: { tally: 'smashes', target: 40, task: 'Smash 40 stacks' }, dye: [0x1b1420, 0x4a3050, 0x9d7fae], wheels: 0xf4ecff },
  { id: 'nurse', name: 'First Aid', goal: { tally: 'shields', target: 15, task: 'Use up 15 shields' }, dye: [0x6e2f4a, 0xd9789c, 0xffd0de], wheels: 0xff9fc0, hearts: true },
  { id: 'race', name: 'Pole Position', goal: { tally: 'metres', target: 20_000, task: 'Skate 20 km in all' }, dye: [0x14121a, 0x4a1420, 0xe0283c], wheels: 0xff4d4d, trail: [0xff5a4a, 0xffffff] },
  { id: 'gym', name: 'Personal Best', goal: { tally: 'bounces', target: 50, task: 'Bounce 50 times' }, dye: [0x2a1a14, 0x5a3322, 0xa8683c], wheels: 0x7dffd8 },
  { id: 'cat', name: 'Nine Lives', goal: { tally: 'flips', target: 70, task: 'Land 70 flips' }, dye: [0x1c1614, 0xd9772c, 0xfff0dc], eyes: 0x7ccf3a, wheels: 0xffb15a, hearts: true },
  { id: 'witch', name: 'Hex Appeal', goal: { tally: 'hops', target: 35, task: 'Hop to 35 rails' }, dye: [0x3a1206, 0xb8420e, 0xff9a3c], eyes: 0x59b84a, wheels: 0xb26bff, trail: [0xb26bff, 0x4dff9a] },
  { id: 'gal', name: 'Sugar Rush', goal: { tally: 'stars', target: 750, task: 'Collect 750 stars' }, dye: [0xa87848, 0xecc890, 0xffb0cc], wheels: 0xffd36a, glitters: true, hearts: true },
  { id: 'vampire', name: 'Night Shift', goal: { tally: 'grinds', target: 40, task: 'Land 40 rail grinds' }, dye: [0x08070a, 0x18121a, 0x5c0c1c], eyes: 0xd01024, wheels: 0xff2a3c },
  { id: 'darkelf', name: 'Moonblade', goal: { tally: 'rides', target: 35, task: 'Ride 35 walls' }, dye: [0x9a96ac, 0xd4d2e2, 0xffffff], eyes: 0xe0a020, wheels: 0x9affc8, trail: [0x9affc8, 0x6a4cff] },
  { id: 'succubus', name: 'Heartbreaker', goal: { tally: 'perfects', target: 100, task: 'Hit 100 perfect tricks' }, dye: [0x3a0f4a, 0xa0309c, 0xff8ad8], eyes: 0xe0309c, wheels: 0xff5ac8, hearts: true, trail: [0xff5ac8, 0x7a2cff] },
  { id: 'angel', name: 'Halo Effect', goal: { tally: 'shields', target: 40, task: 'Use up 40 shields' }, dye: [0xb08a4a, 0xf0d890, 0xfffbe8], wheels: 0xfff0a8, trail: [0xfff4c0, 0x8ad8ff] },
  { id: 'ninja', name: 'Silent Step', goal: { tally: 'hops', target: 80, task: 'Hop to 80 rails' }, dye: [0x0c0a14, 0x1c1630, 0x5a3aa0], wheels: 0xc86aff },
  { id: 'cowgirl', name: 'High Noon', goal: { tally: 'smashes', target: 90, task: 'Smash 90 stacks' }, dye: [0x6a3014, 0xb8622a, 0xf0a860], wheels: 0xffb84a },
  { id: 'showgirl', name: 'Curtain Call', goal: { tally: 'perfects', target: 250, task: 'Hit 250 perfect tricks' }, dye: [0x2a0a14, 0x8a1838, 0xff5a7a], wheels: 0xff6ad0, glitters: true },
  { id: 'spy', name: 'Deep Cover', goal: { tally: 'metres', target: 40_000, task: 'Skate 40 km in all' }, dye: [0x0a0a0e, 0x16161e, 0x3a3e4c], wheels: 0x5ad8ff },
  { id: 'bond', name: 'Licence to Skate', goal: { tally: 'falls', target: 20, task: 'Fall in the water 20 times' }, dye: [0x4a2a14, 0x9a6430, 0xe0b070], wheels: 0xffffff },
  { id: 'belly', name: 'Hip Check', goal: { tally: 'bounces', target: 130, task: 'Bounce 130 times' }, dye: [0x120a0e, 0x34161e, 0x8a3a2a], wheels: 0xffc85a, glitters: true },
  { id: 'pinup', name: 'Shore Leave', goal: { tally: 'stars', target: 1800, task: 'Collect 1,800 stars' }, dye: [0x5a1810, 0xa8301a, 0xe8683a], wheels: 0xff5a5a },
  { id: 'cyber', name: 'Overclock', goal: { tally: 'rides', target: 80, task: 'Ride 80 walls' }, dye: [0x101a2a, 0x1878a0, 0x5affea], split: [0x2a1030, 0xb0208a, 0xff6ae0], eyes: 0x30e0ff, wheels: 0x5affea, trail: [0x5affea, 0xff3ad0] },
  { id: 'magic', name: 'Miracle Spin', goal: { tally: 'flips', target: 175, task: 'Land 175 flips' }, dye: [0xd06aa8, 0xffa8d8, 0xfff0fa], wheels: 0xffa8e0, hearts: true, trail: [0xffa8e0, 0x8af0ff] },
  { id: 'santa', name: 'Sleigh Ride', goal: { tally: 'smashes', target: 180, task: 'Smash 180 stacks' }, dye: [0x7a4a22, 0xc88a48, 0xf8dca0], wheels: 0xff4a4a, trail: [0xff5a5a, 0x5aff8a] },
  { id: 'idol', name: 'Encore', goal: { tally: 'perfects', target: 500, task: 'Hit 500 perfect tricks' }, dye: [0x2a1a4a, 0x6a4ad0, 0x8ae0ff], wheels: 0x8ae0ff, glitters: true, hearts: true, trail: [0x8ae0ff, 0xff8ae0] },
  { id: 'cow', name: 'Holy Cow', goal: { tally: 'bounces', target: 260, task: 'Bounce 260 times' }, dye: [0x1a1414, 0x4a3a34, 0xf4ece4], wheels: 0xffb0c8 },
  { id: 'valkyrie', name: 'Valhalla', goal: { tally: 'grinds', target: 110, task: 'Land 110 rail grinds' }, dye: [0xa07a38, 0xe0c070, 0xfff2c8], eyes: 0x4a9aff, wheels: 0x9ad0ff, trail: [0x9ad0ff, 0xffe08a] },
  { id: 'pirate', name: 'Black Flag', goal: { tally: 'rides', target: 160, task: 'Ride 160 walls' }, dye: [0x1c0c08, 0x5a2214, 0xa8482a], wheels: 0xffc04a },
  { id: 'flamenco', name: 'Heel Turn', goal: { tally: 'streak', target: 14, task: 'Time 14 tricks in a row' }, dye: [0x0c080c, 0x1e1218, 0x4a1a22], wheels: 0xff5a3a, snug: true },
  { id: 'bride', name: 'Cold Feet', goal: { tally: 'best', target: 1500, task: 'Skate 1,500 m in one run' }, dye: [0x4a2a18, 0x8a5430, 0xd8a468], wheels: 0xffd8e0, sheer: true, hearts: true },
  { id: 'goth', name: 'Dead Serious', goal: { tally: 'combo', target: 220, task: 'Reach a 220 combo' }, dye: [0x08070a, 0x121016, 0x1e1a24], split: [0xa8a4ac, 0xe4e0e6, 0xffffff], eyes: 0x8a90a8, wheels: 0xd8dcf0, sheer: true, snug: true, trail: [0xe8ecff, 0x4a3a6a] },
  { id: 'strawberry', name: 'Short & Sweet', goal: { tally: 'stars', target: 400, task: 'Collect 400 stars' }, dye: [0x7a1c2c, 0xe04a64, 0xffb8c4], wheels: 0xff6a7e, hearts: true },
  { id: 'diner', name: 'Order Up', goal: { tally: 'smashes', target: 25, task: 'Smash 25 stacks' }, dye: [0x5a2410, 0xb8481e, 0xf08a48], wheels: 0xff8a8e },
  { id: 'ice', name: 'First Frost', goal: { tally: 'rides', target: 20, task: 'Ride 20 walls' }, dye: [0x7aa8d0, 0xc8e4f8, 0xffffff], eyes: 0x4aa8e8, wheels: 0xa8e4ff, glitters: true, sheer: true, trail: [0xd8f4ff, 0x5aa0ff] },
  { id: 'jazz', name: 'Speakeasy', goal: { tally: 'streak', target: 10, task: 'Time 10 tricks in a row' }, dye: [0x120c0a, 0x2a1a14, 0x5a3a24], wheels: 0xffd88a, glitters: true },
  { id: 'tennis', name: 'Match Point', goal: { tally: 'perfects', target: 60, task: 'Hit 60 perfect tricks' }, dye: [0x7a4a1c, 0xd8a040, 0xffe8a0], wheels: 0xdcff5a },
  { id: 'player', name: 'Player Two', goal: { tally: 'shields', target: 10, task: 'Use up 10 shields' }, dye: [0x0c0a0e, 0x1c181e, 0x3a323c], split: [0x9a0c24, 0xff2e4e, 0xff94a4], wheels: 0xff4a64, hearts: true },
  { id: 'panda', name: 'Bamboo Break', goal: { tally: 'grinds', target: 15, task: 'Land 15 rail grinds' }, dye: [0x2a1a14, 0x6a3a22, 0xd8a468], wheels: 0xf0c48a },
  { id: 'ballet', name: 'On Pointe', goal: { tally: 'perfects', target: 45, task: 'Hit 45 perfect tricks' }, dye: [0x3a2414, 0x8a5a30, 0xe8c080], wheels: 0xffc4de, sheer: true },
  { id: 'boba', name: 'Extra Pearls', goal: { tally: 'stars', target: 90, task: 'Collect 90 stars' }, dye: [0x241a10, 0x5a3c20, 0xc89050], wheels: 0xe8c080 },
  { id: 'rocka', name: 'Hot Rod', goal: { tally: 'flips', target: 35, task: 'Land 35 flips' }, dye: [0x0c080a, 0x1c1014, 0x6a1420], wheels: 0xff8a3a, trail: [0xffc24a, 0xff3a1a] },
  { id: 'poodle', name: 'Sock Hop', goal: { tally: 'bounces', target: 30, task: 'Bounce 30 times' }, dye: [0x7a4a1c, 0xe0a848, 0xffe4a0], wheels: 0xff9cc8, hearts: true },
  { id: 'harajuku', name: 'Cat Street', goal: { tally: 'streak', target: 5, task: 'Time 5 tricks in a row' }, dye: [0xff7ab8, 0xffb8d8, 0x9ae8ff], split: [0x7ac8ff, 0xb0e4ff, 0xfff0a0], wheels: 0xffe06a, hearts: true, trail: [0xffa8d8, 0x8af0ff] },
  { id: 'army', name: 'Boot Camp', goal: { tally: 'metres', target: 3000, task: 'Skate 3 km in all' }, dye: [0x1c120c, 0x3e2618, 0x7a4e2c], wheels: 0xffc06a },
  { id: 'fire', name: 'Five Alarm', goal: { tally: 'smashes', target: 18, task: 'Smash 18 stacks' }, dye: [0x4a1408, 0xa83410, 0xff8a30], wheels: 0xff5a2a, trail: [0xffc040, 0xff3a10] },
  { id: 'aerobics', name: 'Feel the Burn', goal: { tally: 'hops', target: 20, task: 'Hop to 20 rails' }, dye: [0x6a3a14, 0xd89a3c, 0xffe08a], wheels: 0xff5aa8, trail: [0xff5aa8, 0x3ae0ea] },
  { id: 'sailor', name: 'Shore Leave', goal: { tally: 'rides', target: 12, task: 'Ride 12 walls' }, dye: [0x5a3414, 0xb87a34, 0xf4cc80], wheels: 0xffd24a, trail: [0xffffff, 0x3a6aff] },
  { id: 'alice', name: 'Wonderland', goal: { tally: 'stars', target: 300, task: 'Collect 300 stars' }, dye: [0x8a5a20, 0xe8b850, 0xfff0b8], wheels: 0x8ad0ff, hearts: true },
  { id: 'wonder', name: 'Down the Hole', goal: { tally: 'perfects', target: 80, task: 'Hit 80 perfect tricks' }, dye: [0x5a3818, 0xb8803c, 0xf0cc88], wheels: 0x3ad0ff, hearts: true },
  { id: 'dirndl', name: 'Festival', goal: { tally: 'grinds', target: 28, task: 'Land 28 rail grinds' }, dye: [0x7a4c18, 0xd8a040, 0xffe49c], wheels: 0xffd24a },
  { id: 'campus', name: 'Honor Roll', goal: { tally: 'perfects', target: 12, task: 'Hit 12 perfect tricks' }, dye: [0x201522, 0x4a2830, 0x9c523d], wheels: 0xff5366, trail: [0xffda84, 0xe63452] },
  { id: 'serafuku', name: 'Serafuku', goal: { tally: 'hops', target: 15, task: 'Hop to 15 rails' }, dye: [0x10101f, 0x24203c, 0x534269], wheels: 0xff6475, trail: [0xffdfec, 0xff4960] },
  { id: 'bloom', name: 'Bass Bloom', goal: { tally: 'bounces', target: 24, task: 'Bounce 24 times' }, dye: [0x9d1d59, 0xfd5558, 0xffac66], eyes: 0x50c8ee, wheels: 0xcaff25, glitters: true, trail: [0xeaff76, 0xff258f] },
  { id: 'mainstage', name: 'Mainstage', goal: { tally: 'grinds', target: 24, task: 'Land 24 rail grinds' }, dye: [0x371260, 0x9140c6, 0xe4a8ff], wheels: 0x48f4f8, trail: [0x48f4f8, 0x9748fc] },
  { id: 'overtime', name: 'Overtime', goal: { tally: 'perfects', target: 24, task: 'Hit 24 perfect tricks' }, dye: [0x180f1b, 0x422135, 0x88424b], wheels: 0xff384f, trail: [0xffbd74, 0xc42043] },
  { id: 'heatwave', name: 'Heat Advisory', goal: { tally: 'bounces', target: 32, task: 'Bounce 32 times' }, dye: [0x673119, 0xdb8840, 0xffde94], eyes: 0x38bfb7, wheels: 0x43f6db, trail: [0xffc167, 0x22decf] },
  { id: 'grease', name: 'Grease Monkey', goal: { tally: 'smashes', target: 32, task: 'Smash 32 stacks' }, dye: [0x451c1b, 0xaf4823, 0xf3a14e], wheels: 0xffad31, trail: [0xffad31, 0x1ba4b7] },
  { id: 'apres', name: 'Après Ski', goal: { tally: 'grinds', target: 36, task: 'Land 36 rail grinds' }, dye: [0x79617d, 0xeccfc8, 0xfff8ee], eyes: 0x70cef4, wheels: 0x74edff, glitters: true, trail: [0x87f4ff, 0xf4679e] },
  { id: 'pilates', name: 'Sweat Equity', goal: { tally: 'streak', target: 6, task: 'Time 6 tricks in a row' }, dye: [0x0e0d17, 0x282132, 0x60404e], wheels: 0xcafb94, trail: [0xe4fca7, 0x81b580] },
  { id: 'lowbattery', name: 'Low Battery', goal: { tally: 'shields', target: 8, task: 'Use up 8 shields' }, dye: [0x624988, 0xbfa1f4, 0xf3eaff], eyes: 0x96e96d, wheels: 0xb5fa73, trail: [0xc1ff72, 0x976aff] },
  { id: 'redeye', name: 'Red Eye', goal: { tally: 'metres', target: 12_000, task: 'Skate 12 km in all' }, dye: [0x1e1016, 0x542630, 0x9d5532], wheels: 0xffb449, trail: [0xffca68, 0xc6223f] },
  { id: 'inkrush', name: 'Ink Rush', goal: { tally: 'rides', target: 28, task: 'Ride 28 walls' }, dye: [0x0d0d1b, 0x1e253a, 0x266070], wheels: 0x65efc3, trail: [0x61f0bf, 0xf64344] },
  { id: 'medusa', name: 'Medusa', goal: { tally: 'combo', target: 144, task: 'Reach a 144 combo' }, dye: [0x071b24, 0x136044, 0x56d178], eyes: 0x73ed92, wheels: 0x36e6a1, glitters: true, trail: [0xa1ff94, 0x04bd8d] },
  { id: 'ninetails', name: 'Nine Tails', goal: { tally: 'hops', target: 27, task: 'Hop to 27 rails' }, dye: [0x85536a, 0xf7dac3, 0xfffdf3], eyes: 0xf3a130, wheels: 0x7cdeff, trail: [0x83ebff, 0xed5638] },
  { id: 'primeval', name: 'Amazon Primeval', goal: { tally: 'best', target: 1_000, task: 'Skate 1,000 m in one run' }, dye: [0x26151a, 0x6b3522, 0xca7942], eyes: 0xbadc52, wheels: 0xb8f450, trail: [0xd5fa6b, 0x2f9d54] },
  { id: 'potion', name: 'Love Potion', goal: { tally: 'stars', target: 600, task: 'Collect 600 stars' }, dye: [0x5d163d, 0xdb447f, 0xff9fb8], eyes: 0x60e7df, wheels: 0x6ef7e5, hearts: true, trail: [0x90ffea, 0xff66bb] },
  { id: 'jackpot', name: 'Jackpot', goal: { tally: 'score', target: 7_777, task: 'Score 7,777 in one run' }, dye: [0x090914, 0x211926, 0x554356], wheels: 0xfa3054, trail: [0xffd375, 0xdc1b3b] },
  { id: 'solarflare', name: 'Solar Flare', goal: { tally: 'flips', target: 50, task: 'Land 50 flips' }, dye: [0x271427, 0x66302a, 0xc67435], wheels: 0xff8435, glitters: true, trail: [0xffdc32, 0xff5219] },
  { id: 'blackout', name: 'Blackout', goal: { tally: 'streak', target: 9, task: 'Time 9 tricks in a row' }, dye: [0x070711, 0x191824, 0x414152], split: [0x0d0813, 0x431323, 0xff143c], wheels: 0xff1238, trail: [0xff234b, 0x981326] },
  { id: 'sugarcircuit', name: 'Sugar Circuit', goal: { tally: 'bounces', target: 64, task: 'Bounce 64 times' }, dye: [0x1850a4, 0x25dce7, 0xd1ffff], split: [0x5636b0, 0xba86fa, 0xffd8ff], eyes: 0x37dbff, wheels: 0xff87ec, hearts: true, glitters: true, trail: [0x8affff, 0xff83f1] },
  { id: 'mirage', name: 'Desert Mirage', goal: { tally: 'metres', target: 25_000, task: 'Skate 25 km in all' }, dye: [0x210f18, 0x5a2b23, 0xae5933], eyes: 0x77ddd3, wheels: 0x68dfd4, trail: [0x97ffeb, 0xe99047] },
  { id: 'acidrain', name: 'Acid Rain Rave', goal: { tally: 'grinds', target: 60, task: 'Land 60 rail grinds' }, dye: [0x0c1537, 0x194c83, 0x35f4eb], eyes: 0x6aeaf1, wheels: 0xd3fe31, sheer: true, trail: [0xdfff31, 0x34edff] },
  { id: 'blackbox', name: 'Black Box', goal: { tally: 'rides', target: 45, task: 'Ride 45 walls' }, dye: [0x8b8f99, 0xd6d9e0, 0xffffff], wheels: 0xfff1d6, sheer: true, trail: [0xffffff, 0x8f8a9c] },
]

const NIGHT: readonly Original[] = [
  { id: 'disconight', name: 'Glitterball After Dark', goal: null, dye: [0x302341, 0x9b8bbd, 0xeaf9ff], wheels: 0x9dfbff, glitters: true, trail: [0xe6ffff, 0xad6bff] },
  { id: 'bloomnight', name: 'Bass Bloom After Dark', goal: { tally: 'combo', target: 128, task: 'Reach a 128 combo' }, dye: [0x941748, 0xf7425b, 0xff9867], eyes: 0x50c8ee, wheels: 0xcaff25, glitters: true, trail: [0xff8632, 0xff1679] },
  { id: 'midnight', name: 'Mainstage After Dark', goal: { tally: 'streak', target: 8, task: 'Time 8 tricks in a row' }, dye: [0x29113f, 0x923ac9, 0xf2b5ff], wheels: 0x48f4f8, glitters: true, trail: [0x48f4f8, 0xd160ff] },
  { id: 'cowgirlnight', name: 'High Noon After Dark', goal: { tally: 'smashes', target: 150, task: 'Smash 150 stacks' }, dye: [0x371425, 0xb4512b, 0xf9b263], wheels: 0x45ecce, glitters: true, trail: [0x61f5dc, 0xd96531] },
  { id: 'cybernight', name: 'Overclock After Dark', goal: { tally: 'rides', target: 125, task: 'Ride 125 walls' }, dye: [0x0b143b, 0x14629e, 0x49fff7], split: [0x230e41, 0xd21693, 0xff7ac9], eyes: 0x54ffff, wheels: 0x2cffff, trail: [0x35ffff, 0xff29ae] },
  { id: 'bridenight', name: 'Cold Feet After Dark', goal: { tally: 'best', target: 2_500, task: 'Skate 2,500 m in one run' }, dye: [0x160f26, 0x46385b, 0xada6c9], wheels: 0xf3e7ff, sheer: true, hearts: true },
  { id: 'kitsunenight', name: 'Fox Fire After Dark', goal: { tally: 'combo', target: 175, task: 'Reach a 175 combo' }, dye: [0x210c1e, 0x90172d, 0xff6c31], eyes: 0xfda637, wheels: 0xffcc41, snug: true, trail: [0xffca58, 0xf12017] },
  { id: 'idolnight', name: 'Encore After Dark', goal: { tally: 'perfects', target: 720, task: 'Hit 720 perfect tricks' }, dye: [0x291346, 0x7b35d7, 0xe3cdff], wheels: 0xd6a0ff, glitters: true, hearts: true, trail: [0xc371ff, 0x4ee6ff] },
  { id: 'gothnight', name: 'Dead Serious After Dark', goal: { tally: 'combo', target: 300, task: 'Reach a 300 combo' }, dye: [0x100815, 0x241530, 0x603048], split: [0x36081d, 0xb80c27, 0xff304d], eyes: 0xbc1742, wheels: 0xff3062, sheer: true, trail: [0xd41242, 0x641745] },
  { id: 'racenight', name: 'Pole Position After Dark', goal: { tally: 'metres', target: 30_000, task: 'Skate 30 km in all' }, dye: [0x20101d, 0xae192a, 0xfa4440], wheels: 0xff4148, trail: [0xff4545, 0xffd978] },
  { id: 'flamenconight', name: 'Heel Turn After Dark', goal: { tally: 'streak', target: 20, task: 'Time 20 tricks in a row' }, dye: [0x150818, 0x520d1c, 0xcd1337], wheels: 0xff342b, sheer: true, snug: true, trail: [0xffb336, 0xf10b31] },
  { id: 'angelnight', name: 'Halo Effect After Dark', goal: { tally: 'shields', target: 55, task: 'Use up 55 shields' }, dye: [0x302440, 0x9b7a5c, 0xffde92], eyes: 0xffc043, wheels: 0xffdd73, glitters: true, trail: [0xffda82, 0x7e58c0] },
  { id: 'balletnight', name: 'On Pointe After Dark', goal: { tally: 'perfects', target: 90, task: 'Hit 90 perfect tricks' }, dye: [0x100c28, 0x1c325c, 0x47aaad], eyes: 0x48afc5, wheels: 0x6aeeff, sheer: true, glitters: true },
  { id: 'dragonnight', name: 'Jade Dragon After Dark', goal: { tally: 'streak', target: 12, task: 'Time 12 tricks in a row' }, dye: [0x0b171f, 0x125044, 0x25ce8a], wheels: 0x51ffaf, trail: [0x2ae594, 0xeeba4b] },
  { id: 'piratenight', name: 'Black Flag After Dark', goal: { tally: 'rides', target: 240, task: 'Ride 240 walls' }, dye: [0x220e17, 0x802128, 0xe76231], wheels: 0xffaf63, snug: true, trail: [0xeb973d, 0xcd2148] },
  { id: 'witchnight', name: 'Hex Appeal After Dark', goal: { tally: 'hops', target: 55, task: 'Hop to 55 rails' }, dye: [0x220831, 0x702094, 0xc762ff], eyes: 0xdf8bff, wheels: 0xc478ff, sheer: true, trail: [0xa459ff, 0xffbf46] },
  { id: 'spynight', name: 'Deep Cover After Dark', goal: { tally: 'metres', target: 60_000, task: 'Skate 60 km in all' }, dye: [0x100d24, 0x2c3654, 0x336cb3], wheels: 0x57cbff, trail: [0x37beff, 0x254af9] },
  { id: 'galnight', name: 'Sugar Rush After Dark', goal: { tally: 'stars', target: 1_250, task: 'Collect 1,250 stars' }, dye: [0x673415, 0xe99356, 0xffe194], wheels: 0xff5299, hearts: true, glitters: true, trail: [0xff58af, 0xffcd45] },
  { id: 'campusnight', name: 'Honor Roll After Dark', goal: { tally: 'perfects', target: 180, task: 'Hit 180 perfect tricks' }, dye: [0x211325, 0x63223b, 0xd86457], wheels: 0xffb747, trail: [0xffdc82, 0xf64162] },
  { id: 'serafukunight', name: 'Serafuku After Dark', goal: { tally: 'hops', target: 90, task: 'Hop to 90 rails' }, dye: [0x110e36, 0x4238a2, 0x5de2fb], eyes: 0x71d1ff, wheels: 0x59eeff, glitters: true, trail: [0x83faff, 0x8768ff] },
  { id: 'velvetthorn', name: 'Velvet Thorn', goal: { tally: 'grinds', target: 84, task: 'Land 84 rail grinds' }, dye: [0x200e20, 0x65142e, 0xe22b51], eyes: 0x94b884, wheels: 0xff365c, hearts: true, trail: [0xffb76e, 0xc90646] },
  { id: 'pearldiver', name: 'Pearl Diver', goal: { tally: 'shields', target: 28, task: 'Use up 28 shields' }, dye: [0x734934, 0xe3ad6f, 0xfff2c3], eyes: 0x49c5bc, wheels: 0x70ffe0, glitters: true, trail: [0xeaffdb, 0x25c9be] },
  { id: 'deconoir', name: 'Deco Noir', goal: { tally: 'flips', target: 150, task: 'Land 150 flips' }, dye: [0x100e1e, 0x202139, 0x635076], eyes: 0xe3a647, wheels: 0xffc04d, glitters: true, trail: [0xffeb99, 0xe57a23] },
  { id: 'silkmoth', name: 'Silk Moth', goal: { tally: 'bounces', target: 200, task: 'Bounce 200 times' }, dye: [0x241454, 0x8149ce, 0xb2fff1], eyes: 0x73edcd, wheels: 0x94ffed, sheer: true, trail: [0xa5ffed, 0x9964ff] },
  { id: 'walkoff', name: 'Walk of Shame', goal: { tally: 'falls', target: 6, task: 'Fall in the water 6 times' }, dye: [0x1e1323, 0x592138, 0xd52651], eyes: 0x8eaf9c, wheels: 0xfa395a, hearts: true, trail: [0xffe4c4, 0xc51548] },
  { id: 'whaletail', name: 'Whale Tail', goal: { tally: 'flips', target: 48, task: 'Land 48 flips' }, dye: [0x6f3e32, 0xf6b170, 0xffeac1], split: [0x94235a, 0xff68b9, 0xffc9fa], eyes: 0x69c0ee, wheels: 0xff68b9, glitters: true, snug: true, trail: [0x99eaff, 0xff68b9] },
  { id: 'viponly', name: 'VIP Only', goal: { tally: 'stars', target: 600, task: 'Collect 600 stars' }, dye: [0x5d133f, 0xf23996, 0xffc6e3], eyes: 0xae80ff, wheels: 0xff65cb, glitters: true, trail: [0xffc5e9, 0xef1b9f] },
  { id: 'sincity', name: 'Sin City', goal: { tally: 'grinds', target: 60, task: 'Land 60 rail grinds' }, dye: [0x140f16, 0x3e101e, 0xa00c24], eyes: 0xef9c45, wheels: 0xe81941, trail: [0xffbd58, 0xde153c] },
  { id: 'wetwild', name: 'Wet & Wild', goal: { tally: 'shields', target: 24, task: 'Use up 24 shields' }, dye: [0x09204c, 0x008dba, 0x45fff2], eyes: 0x43efc6, wheels: 0xe6ff35, sheer: true, trail: [0xe6ff35, 0x12dcdb] },
  { id: 'baddecisions', name: 'Bad Decisions', goal: { tally: 'smashes', target: 72, task: 'Smash 72 stacks' }, dye: [0x19121d, 0x3b2221, 0x921f13], split: [0x820810, 0xfa3f28, 0xffb340], eyes: 0xe19043, wheels: 0xfd3439, trail: [0xffab47, 0xfd3439] },
  { id: 'privatedance', name: 'Private Dance', goal: { tally: 'perfects', target: 200, task: 'Hit 200 perfect tricks' }, dye: [0x220f24, 0x762744, 0xef9c45], eyes: 0xb555bc, wheels: 0xf7c953, glitters: true, trail: [0xffdf7c, 0xb02e9d] },
  { id: 'roomservice', name: 'Room Service', goal: { tally: 'hops', target: 45, task: 'Hop to 45 rails' }, dye: [0x291329, 0x992442, 0xff95a7], eyes: 0xb67470, wheels: 0xff95a7, hearts: true, trail: [0xffbbc1, 0xb11145] },
  { id: 'nostrings', name: 'No Strings', goal: { tally: 'rides', target: 65, task: 'Ride 65 walls' }, dye: [0x1e0c40, 0x7125b6, 0xfa46ca], eyes: 0xeac757, wheels: 0xf13bd9, sheer: true, detachable: true, trail: [0xf13bd9, 0x7717c8] },
  { id: 'beachclub', name: 'Beach Club', goal: { tally: 'bounces', target: 95, task: 'Bounce 95 times' }, dye: [0x7b4526, 0xdb9a53, 0xffefb7], eyes: 0x169d9f, wheels: 0xff8752, glitters: true, trail: [0xffe58c, 0x18d0c5] },
  { id: 'overtimenight', name: 'Overtime After Dark', goal: { tally: 'perfects', target: 240, task: 'Hit 240 perfect tricks' }, dye: [0x200f1f, 0x582438, 0xa23c50], wheels: 0xfe2449, trail: [0xffd590, 0xf73552] },
  { id: 'heatwavenight', name: 'Heat Advisory After Dark', goal: { tally: 'bounces', target: 180, task: 'Bounce 180 times' }, dye: [0x794127, 0xe99d4f, 0xffeba7], eyes: 0x38bfb7, wheels: 0x40ffe2, sheer: true, glitters: true, trail: [0x3affd9, 0xff6e48] },
  { id: 'greasenight', name: 'Grease Monkey After Dark', goal: { tally: 'smashes', target: 120, task: 'Smash 120 stacks' }, dye: [0x481f17, 0xc04420, 0xffae43], wheels: 0xff982a, trail: [0xffbf4a, 0xfe5c20] },
  { id: 'apresnight', name: 'Après Ski After Dark', goal: { tally: 'grinds', target: 160, task: 'Land 160 rail grinds' }, dye: [0x8d7f9d, 0xf7d8d4, 0xfff9ed], eyes: 0x7ee4ff, wheels: 0x80f9ff, glitters: true, trail: [0xb9f8ff, 0xff62ae] },
  { id: 'pilatesnight', name: 'Sweat Equity After Dark', goal: { tally: 'streak', target: 15, task: 'Time 15 tricks in a row' }, dye: [0x190e1c, 0x382439, 0x743d53], wheels: 0xc6f88e, trail: [0xcff997, 0x995883] },
  { id: 'lowbatterynight', name: 'Low Battery After Dark', goal: { tally: 'shields', target: 32, task: 'Use up 32 shields' }, dye: [0x513787, 0xab8ffb, 0xeee2ff], eyes: 0x96e96d, wheels: 0xc2ff76, trail: [0xdcff70, 0xff84cc] },
  { id: 'redeyenight', name: 'Red Eye After Dark', goal: { tally: 'metres', target: 65_000, task: 'Skate 65 km in all' }, dye: [0x29131c, 0x672528, 0xc05a39], wheels: 0xffbf46, sheer: true, glitters: true, trail: [0xffd474, 0xfe3835] },
  { id: 'inkrushnight', name: 'Ink Rush After Dark', goal: { tally: 'rides', target: 200, task: 'Ride 200 walls' }, dye: [0x0a0d20, 0x192b42, 0x1e9185], wheels: 0x56fbbb, trail: [0xff4052, 0x25d8af] },
  { id: 'medusanight', name: 'Medusa After Dark', goal: { tally: 'combo', target: 360, task: 'Reach a 360 combo' }, dye: [0x0b1e28, 0x087453, 0x5dec92], eyes: 0x73ed92, wheels: 0x48ffc1, glitters: true, sheer: true, trail: [0xffdf75, 0x2ddfa2] },
  { id: 'ninetailsnight', name: 'Nine Tails After Dark', goal: { tally: 'hops', target: 135, task: 'Hop to 135 rails' }, dye: [0x804969, 0xf7d4c7, 0xffffff], eyes: 0xffae30, wheels: 0x69eeff, glitters: true, snug: true, trail: [0xa7ffff, 0xff9744] },
  { id: 'primevalnight', name: 'Amazon Primeval After Dark', goal: { tally: 'best', target: 3_500, task: 'Skate 3,500 m in one run' }, dye: [0x28141e, 0x793821, 0xdd873a], eyes: 0xbadc52, wheels: 0xd4fc63, trail: [0xffc049, 0x8bf241] },
  { id: 'potionnight', name: 'Love Potion After Dark', goal: { tally: 'stars', target: 2_800, task: 'Collect 2,800 stars' }, dye: [0x6e1747, 0xea4184, 0xffb6d7], eyes: 0x67f5e1, wheels: 0x80ffe7, hearts: true, sheer: true, glitters: true, trail: [0xff99d2, 0x8cf3ef] },
  { id: 'jackpotnight', name: 'Jackpot After Dark', goal: { tally: 'score', target: 77_777, task: 'Score 77,777 in one run' }, dye: [0x0b0a19, 0x261624, 0x792138], wheels: 0xff254c, glitters: true, trail: [0xff384e, 0xf2ac28] },
  { id: 'solarflarenight', name: 'Solar Flare After Dark', goal: { tally: 'flips', target: 350, task: 'Land 350 flips' }, dye: [0x2b101d, 0x79331b, 0xd98837], wheels: 0xff832c, glitters: true, trail: [0xffdf46, 0x10dccc] },
  { id: 'blackoutnight', name: 'Blackout After Dark', goal: { tally: 'streak', target: 26, task: 'Time 26 tricks in a row' }, dye: [0x070710, 0x1a1421, 0x49374b], split: [0x130916, 0x6f0a21, 0xff1638], wheels: 0xff1748, trail: [0xff2b47, 0x821340] },
  { id: 'sugarcircuitnight', name: 'Sugar Circuit After Dark', goal: { tally: 'bounces', target: 320, task: 'Bounce 320 times' }, dye: [0x1458ae, 0x35e1ff, 0xd8fdff], split: [0x7526aa, 0xd776ff, 0xffd0f6], eyes: 0x7afaff, wheels: 0xff7ee2, hearts: true, sheer: true, glitters: true, trail: [0xff8aeb, 0x82ffff] },
  { id: 'miragenight', name: 'Desert Mirage After Dark', goal: { tally: 'metres', target: 120_000, task: 'Skate 120 km in all' }, dye: [0x2c111e, 0x7d3222, 0xdc7751], eyes: 0x7cf8dc, wheels: 0x7ef9df, sheer: true, glitters: true, trail: [0xffab57, 0x47ded3] },
  { id: 'acidrainnight', name: 'Acid Rain Rave After Dark', goal: { tally: 'grinds', target: 280, task: 'Land 280 rail grinds' }, dye: [0x171954, 0x0d609f, 0x2bfaff], eyes: 0x6aeaf1, wheels: 0xd8ff42, sheer: true, trail: [0x42f6ff, 0xc2ff3e] },
  { id: 'badhabit', name: 'Bad Habit', goal: { tally: 'perfects', target: 77, task: 'Hit 77 perfect tricks' }, dye: [0x424968, 0xbecde2, 0xf5fdff], eyes: 0x58bbed, wheels: 0x51d6ff, glitters: true, garters: true, trail: [0xeafaff, 0x51d6ff] },
  { id: 'splithare', name: 'Split Hare', goal: { tally: 'hops', target: 42, task: 'Hop to 42 rails' }, dye: [0x100d20, 0x2b2037, 0x493856], split: [0x47184e, 0x983cba, 0xf3a2fc], eyes: 0xe09cf1, wheels: 0xf0a8ff, garters: true, hearts: true, trail: [0xe89aff, 0x9325e4] },
  { id: 'hotpursuit', name: 'Hot Pursuit', goal: { tally: 'best', target: 1_250, task: 'Skate 1,250 m in one run' }, dye: [0x0a0911, 0x231a2c, 0x603953], wheels: 0x3387ff, trail: [0x3387ff, 0xed374f] },
  { id: 'foolaround', name: 'Fool Around', goal: { tally: 'flips', target: 64, task: 'Land 64 flips' }, dye: [0x190d29, 0x362446, 0x704971], split: [0x600c31, 0xc61644, 0xff5367], eyes: 0xf7c44e, wheels: 0xf12e4a, hearts: true, sheer: true, trail: [0xf12e4a, 0xffc947] },
  { id: 'fullmoon', name: 'Full Moon', goal: { tally: 'rides', target: 96, task: 'Ride 96 walls' }, dye: [0x161225, 0x3e415a, 0xbfcbe2], eyes: 0x75e9ec, wheels: 0x75e9ec, trail: [0xe9f5ff, 0x61b7f3] },
  { id: 'fallingleaves', name: 'Falling Leaves', goal: { tally: 'stars', target: 888, task: 'Collect 888 stars' }, dye: [0x130d18, 0x371326, 0xa31935], eyes: 0xe9af56, wheels: 0xff5332, sheer: true, detachable: true, trail: [0xfdb848, 0xcb1739] },
  { id: 'afterhours', name: 'After Hours', goal: { tally: 'smashes', target: 115, task: 'Smash 115 stacks' }, dye: [0x130f1d, 0x392332, 0x99465f], eyes: 0xa0bcce, wheels: 0xdd3157, trail: [0xfffbf3, 0xdd3157] },
  { id: 'portofcall', name: 'Port of Call', goal: { tally: 'falls', target: 14, task: 'Fall in the water 14 times' }, dye: [0x200f18, 0x562e34, 0x9f6f57], eyes: 0x79a5ee, wheels: 0xd52044, trail: [0xfff9ed, 0x3962b0] },
  { id: 'rabbithole', name: 'Rabbit Hole', goal: { tally: 'bounces', target: 175, task: 'Bounce 175 times' }, dye: [0x100e19, 0x271f37, 0x664776], eyes: 0xb67dec, wheels: 0xff669f, hearts: true, sheer: true, trail: [0xffeffc, 0xff669f] },
  { id: 'jadebloom', name: 'Jade Bloom', goal: { tally: 'grinds', target: 125, task: 'Land 125 rail grinds' }, dye: [0x110f18, 0x2c211f, 0x805034], eyes: 0x79dbbb, wheels: 0xffaf72, trail: [0x68e2ce, 0xf08d62] },
  { id: 'plumwine', name: 'Plum Wine', goal: { tally: 'shields', target: 39, task: 'Use up 39 shields' }, dye: [0x210f1d, 0x5b1b35, 0xa04358], eyes: 0xd78482, wheels: 0x60cdbf, trail: [0xe3bc72, 0xb73251] },
  { id: 'vespers', name: 'Vespers', goal: { tally: 'grinds', target: 166, task: 'Land 166 rail grinds' }, dye: [0x100e16, 0x292031, 0x674473], eyes: 0xb8a2f3, wheels: 0xffad56, sheer: true, trail: [0xfff9ee, 0xffad56] },
  { id: 'laneeight', name: 'Lane Eight', goal: { tally: 'best', target: 800, task: 'Skate 800 m in one run' }, dye: [0x1b1226, 0x3a253a, 0x744257], eyes: 0x83dbff, wheels: 0x57d9ff, trail: [0x57d9ff, 0xff81ac] },
  { id: 'doubletake', name: 'Double Take', goal: { tally: 'rides', target: 72, task: 'Ride 72 walls' }, dye: [0x251516, 0x86472f, 0xe18b55], eyes: 0x6494af, wheels: 0x9ac6db, trail: [0xfffbf8, 0x912643] },
  { id: 'clockworkrose', name: 'Clockwork Rose', goal: { tally: 'flips', target: 144, task: 'Land 144 flips' }, dye: [0x301323, 0x9e283f, 0xf67657], eyes: 0xf7b746, wheels: 0xeaba65, glitters: true, snug: true, trail: [0xeaba65, 0xc93650] },
]

for (const outfit of NIGHT) outfit.afterDark = true
const originals = [...BASES, ...NIGHT]

/** All models, in wardrobe order within each collection. */
export const ORIGINALS: readonly Outfit[] = originals

/** Builds the alternate colourway of an original. It wears the original's model, relief and mask files. */
function alternate(original: Original): Outfit {
  const colorway = COLORWAYS[original.id]
  return {
    id: `${original.id}-alt`, name: colorway.name, goal: colorway.goal, dye: colorway.dye, split: colorway.split, eyes: colorway.eyes,
    wheels: colorway.wheels, glitters: original.glitters, sheer: original.sheer, detachable: original.detachable, snug: original.snug,
    garters: original.garters, hearts: original.hearts, trail: colorway.trail, base: original.id, afterDark: original.afterDark,
  }
}

/** Every original, followed by its alternate colourway. For lookups, saving and unlocking. */
export const OUTFITS: readonly Outfit[] = originals.flatMap(original => [original, alternate(original)])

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
