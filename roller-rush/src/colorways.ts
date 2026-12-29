import type { BaseId, Dye, Goal } from './outfits.ts'

export type Colorway = {
  name: string
  goal: Goal
  dye: Dye
  split?: Dye
  eyes?: number
  wheels: number
  trail?: readonly [near: number, far: number]
}

/** The second colours of every outfit. The goal counts the same as that of the original, only further. */
export const COLORWAYS: Record<BaseId, Colorway> = {
  classic: { name: 'Blue Hour', goal: { tally: 'best', target: 500, task: 'Skate 500 m in one run' }, dye: [0x3A2410, 0x8A5A28, 0xE8C070], wheels: 0xFFCFA0 },
  sea: { name: 'Red Tide', goal: { tally: 'falls', target: 15, task: 'Fall in the sea 15 times' }, dye: [0x2A1C12, 0x8A6A30, 0xE8C878], wheels: 0xFF6B6B },
  disco: { name: 'Emerald City', goal: { tally: 'stars', target: 1_000, task: 'Collect 1,000 stars' }, dye: [0x2A2A30, 0x9AA0AC, 0xF0F2F6], wheels: 0x4AFFA0 },
  egirl: { name: 'New Game Plus', goal: { tally: 'shields', target: 20, task: 'Use up 20 shields' }, dye: [0x2A0F1E, 0x9C1C58, 0xFF5FA8], split: [0x0A2A22, 0x1C7A5C, 0x6FE8C4], wheels: 0x5AFFC4 },
  punk: { name: 'Red Alert', goal: { tally: 'grinds', target: 50, task: 'Land 50 rail grinds' }, dye: [0x1A1A1C, 0xB8B8C0, 0xF2F2F6], wheels: 0xFF4A4A },
  stunt: { name: 'Night Rider', goal: { tally: 'flips', target: 100, task: 'Land 100 flips' }, dye: [0x2A0A06, 0x8A2A12, 0xE85A2A], wheels: 0xE8B64A },
  neon: { name: 'Ultraviolet', goal: { tally: 'best', target: 2_000, task: 'Skate 2,000 m in one run' }, dye: [0x3A4A66, 0xA8C8E8, 0xF2FBFF], wheels: 0xB85CFF, trail: [0xB85CFF, 0x9CF520] },
  matsuri: { name: 'Moon Festival', goal: { tally: 'smashes', target: 60, task: 'Smash 60 stacks' }, dye: [0x1A0A0C, 0x6A1820, 0xD1342A], wheels: 0xB7BCC2 },
  parade: { name: 'Winter Guard', goal: { tally: 'bounces', target: 80, task: 'Bounce 80 times' }, dye: [0x2A150C, 0x6A3A1E, 0xC08A4A], wheels: 0xBFE9FF },
  jelly: { name: 'Fire Jelly', goal: { tally: 'hops', target: 50, task: 'Hop to 50 rails' }, dye: [0x2A1A4A, 0x7A5AD0, 0xD8C8FF], wheels: 0xFFB15A },
  shark: { name: 'Tiger Shark', goal: { tally: 'rides', target: 50, task: 'Ride 50 walls' }, dye: [0x18222C, 0x3A5068, 0x8FB8D0], wheels: 0xE8C27A },
  kitsune: { name: 'Night Fox', goal: { tally: 'combo', target: 350, task: 'Reach a 350 combo' }, dye: [0x6A6A78, 0xD8D8E8, 0xFFFFFF], eyes: 0x9A5CFF, wheels: 0x9A5CFF, trail: [0x9A5CFF, 0x4A1DFF] },
  diver: { name: 'Copper Reef', goal: { tally: 'metres', target: 35_000, task: 'Skate 35 km in all' }, dye: [0x2A1C12, 0x7A5A30, 0xD8B878], wheels: 0xD67D3E },
  tide: { name: 'Black Pearl', goal: { tally: 'falls', target: 35, task: 'Fall in the water 35 times' }, dye: [0x1C2228, 0x5A6E7A, 0xC8DCE8], wheels: 0xD0D7DC },
  bunny: { name: 'White Rabbit', goal: { tally: 'perfects', target: 150, task: 'Hit 150 perfect tricks' }, dye: [0x0A0A0C, 0x241C20, 0x4A3842], wheels: 0xF4ECFF },
  dragon: { name: 'Crimson Dragon', goal: { tally: 'streak', target: 18, task: 'Time 18 tricks in a row' }, dye: [0x08140E, 0x0E4A34, 0x3FD89A], wheels: 0xE2B93C },
  devil: { name: 'Cold Fire', goal: { tally: 'score', target: 99_900, task: 'Score 99,900 in one run' }, dye: [0x2A2A32, 0x9CA0AC, 0xEAF4FF], eyes: 0x3AD0FF, wheels: 0x3AD0FF, trail: [0x14C4FF, 0x48D1FF] },
  maid: { name: 'Rose Service', goal: { tally: 'smashes', target: 200, task: 'Smash 200 stacks' }, dye: [0x241A1C, 0x5A4248, 0xB89098], wheels: 0xF4ECFF },
  nurse: { name: 'Night Nurse', goal: { tally: 'shields', target: 70, task: 'Use up 70 shields' }, dye: [0x2A2A2E, 0x9AA0A0, 0xEAF4EE], wheels: 0xD5EDE7 },
  race: { name: 'Blue Flag', goal: { tally: 'metres', target: 75_000, task: 'Skate 75 km in all' }, dye: [0x1A0A0C, 0x6A1420, 0xE0283C], wheels: 0x5A9CFF, trail: [0x5A9CFF, 0xFFFFFF] },
  gym: { name: 'Hot Streak', goal: { tally: 'bounces', target: 250, task: 'Bounce 250 times' }, dye: [0x0A1A16, 0x1A5A48, 0x4AD8A8], wheels: 0xFF6A5A },
  cat: { name: 'Black Cat', goal: { tally: 'flips', target: 300, task: 'Land 300 flips' }, dye: [0x1C1008, 0x8A3A10, 0xE8822C], eyes: 0x7CCF3A, wheels: 0xE8DCC4 },
  witch: { name: 'Sea Witch', goal: { tally: 'hops', target: 175, task: 'Hop to 175 rails' }, dye: [0x2A1608, 0x8A5214, 0xE8A23C], eyes: 0x2AD8C4, wheels: 0x1CC3BD, trail: [0x2AD8C4, 0xFF6E4C] },
  gal: { name: 'Blue Raspberry', goal: { tally: 'stars', target: 3_500, task: 'Collect 3,500 stars' }, dye: [0x3A2A14, 0x9A7830, 0xF0D078], wheels: 0x4FE2FF },
  vampire: { name: 'Blue Blood', goal: { tally: 'grinds', target: 175, task: 'Land 175 rail grinds' }, dye: [0x1A0608, 0x6A0E1A, 0xC01828], eyes: 0x3A8AD0, wheels: 0x6BA8FF },
  darkelf: { name: 'Sunblade', goal: { tally: 'rides', target: 175, task: 'Ride 175 walls' }, dye: [0x1A0E2A, 0x4A2470, 0x9A62DC], eyes: 0xF0C040, wheels: 0xFFE8A2, trail: [0xFFE8A2, 0xDDE2E3] },
  succubus: { name: 'Cold Heart', goal: { tally: 'perfects', target: 500, task: 'Hit 500 perfect tricks' }, dye: [0x2A0A1E, 0x9C1C70, 0xFF6AD0], eyes: 0x30E0A0, wheels: 0x28D07C, trail: [0x28D07C, 0x7A2CFF] },
  angel: { name: 'Fallen Angel', goal: { tally: 'shields', target: 160, task: 'Use up 160 shields' }, dye: [0x2A2630, 0x9A94A8, 0xF2EEFA], wheels: 0xF0B27A, trail: [0xF0B27A, 0x1A1A1A] },
  ninja: { name: 'Snow Ninja', goal: { tally: 'hops', target: 400, task: 'Hop to 400 rails' }, dye: [0x0A0812, 0x1E1838, 0x4A3A78], wheels: 0xFF4A4A },
  cowgirl: { name: 'Midnight Rodeo', goal: { tally: 'smashes', target: 400, task: 'Smash 400 stacks' }, dye: [0x2A1A0C, 0x8A5A24, 0xE0B060], wheels: 0x4FE0D8 },
  showgirl: { name: 'Blue Velvet', goal: { tally: 'perfects', target: 1_000, task: 'Hit 1,000 perfect tricks' }, dye: [0x1A060C, 0x6A1030, 0xC0143C], wheels: 0x6A8AFF },
  spy: { name: 'White Out', goal: { tally: 'metres', target: 150_000, task: 'Skate 150 km in all' }, dye: [0x05050A, 0x151520, 0x2A2A3A], wheels: 0xFF8A3A },
  bond: { name: 'Gold Finish', goal: { tally: 'falls', target: 80, task: 'Fall in the water 80 times' }, dye: [0x2A2A2E, 0x7A7A82, 0xD0D0D8], wheels: 0xE8B850 },
  belly: { name: 'Desert Rose', goal: { tally: 'bounces', target: 650, task: 'Bounce 650 times' }, dye: [0x1A0A0E, 0x5A1828, 0xA83850], wheels: 0xF0C050 },
  pinup: { name: 'Cherry Pie', goal: { tally: 'stars', target: 8_000, task: 'Collect 8,000 stars' }, dye: [0x1A1008, 0x4A2C14, 0x8A6030], wheels: 0xFF5A5A },
  cyber: { name: 'Acid Rain', goal: { tally: 'rides', target: 400, task: 'Ride 400 walls' }, dye: [0x0A1C2A, 0x1878A0, 0x5AFFEA], split: [0x3A3008, 0x9A8A1C, 0xE8FF5C], eyes: 0xE0FF30, wheels: 0xE8FF3A, trail: [0x5AFFEA, 0xE8FF3A] },
  magic: { name: 'Midnight Spell', goal: { tally: 'flips', target: 800, task: 'Land 800 flips' }, dye: [0x2A1020, 0x8A3A78, 0xFFA8D8], wheels: 0x6A4AD0 },
  santa: { name: 'Evergreen', goal: { tally: 'smashes', target: 750, task: 'Smash 750 stacks' }, dye: [0x2A2420, 0x8A807A, 0xF8F4EE], wheels: 0x4AC87A, trail: [0x4AC87A, 0xECC056] },
  idol: { name: 'Center Stage', goal: { tally: 'perfects', target: 2_000, task: 'Hit 2,000 perfect tricks' }, dye: [0x140A2A, 0x4A2A8A, 0x8A6AD0], wheels: 0xFF4A4A, trail: [0xFF4A4A, 0xFFFFFF] },
  cow: { name: 'Strawberry Milk', goal: { tally: 'bounces', target: 1_200, task: 'Bounce 1,200 times' }, dye: [0x1A1008, 0x4A2C14, 0x8A5A2E], wheels: 0xFFB0C8 },
  valkyrie: { name: 'Ragnarok', goal: { tally: 'grinds', target: 500, task: 'Land 500 rail grinds' }, dye: [0x3A3228, 0x9A8A6A, 0xE8D8A0], eyes: 0xFF6A2A, wheels: 0xE6BC58, trail: [0xFF6A2A, 0x1D1B1B] },
  pirate: { name: 'Ghost Ship', goal: { tally: 'rides', target: 750, task: 'Ride 750 walls' }, dye: [0x1C2420, 0x4A5A50, 0x8FAE9E], wheels: 0xBBD6C8 },
  flamenco: { name: 'Emerald Night', goal: { tally: 'streak', target: 35, task: 'Time 35 tricks in a row' }, dye: [0x1a0c08, 0x4a2014, 0x9a4a28], wheels: 0x3ae0a0 },
  bride: { name: 'Till Death', goal: { tally: 'best', target: 5_000, task: 'Skate 5,000 m in one run' }, dye: [0x0a080c, 0x1c1420, 0x6a0c20], eyes: 0xb01830, wheels: 0xff3a4a },
  goth: { name: 'Soft Grave', goal: { tally: 'combo', target: 666, task: 'Reach a 666 combo' }, dye: [0x8a6ab8, 0xc0a0e8, 0xe8d8ff], split: [0x58b8a0, 0x98e8d0, 0xd8fff0], eyes: 0xa880e8, wheels: 0xb8ffe4, trail: [0xb8ffe4, 0xc8a0ff] },
  strawberry: { name: 'Blueberry Muffin', goal: { tally: 'stars', target: 1_500, task: 'Collect 1,500 stars' }, dye: [0x1c2468, 0x4a62d0, 0xb0c4ff], wheels: 0x7a94ff },
  diner: { name: 'Cherry Cola', goal: { tally: 'smashes', target: 130, task: 'Smash 130 stacks' }, dye: [0x140c0c, 0x2e1a1a, 0x5a3230], wheels: 0x8affe0 },
  ice: { name: 'Northern Lights', goal: { tally: 'rides', target: 90, task: 'Ride 90 walls' }, dye: [0x0c2a3a, 0x1c8a7a, 0x9affc8], eyes: 0x3ae0a0, wheels: 0x7affc0, trail: [0x7affc0, 0x9a5aff] },
  jazz: { name: 'Absinthe Hour', goal: { tally: 'streak', target: 22, task: 'Time 22 tricks in a row' }, dye: [0x4a1408, 0xa83a18, 0xe87a40], wheels: 0x7affb0 },
  tennis: { name: 'Night Match', goal: { tally: 'perfects', target: 220, task: 'Hit 220 perfect tricks' }, dye: [0x140e0c, 0x2e201a, 0x6a4a34], wheels: 0xd8ff3a },
  player: { name: 'Glitch Mode', goal: { tally: 'shields', target: 35, task: 'Use up 35 shields' }, dye: [0x0a0c0e, 0x161a1e, 0x303a40], split: [0x0a6a4a, 0x2aff9a, 0xb8ffd8], wheels: 0x4affaa },
  panda: { name: 'Trash Bandit', goal: { tally: 'grinds', target: 65, task: 'Land 65 rail grinds' }, dye: [0x1a1a1c, 0x5a5a60, 0xd8d8dc], wheels: 0xc8ccd4 },
  ballet: { name: 'Black Swan', goal: { tally: 'perfects', target: 340, task: 'Hit 340 perfect tricks' }, dye: [0x0a080c, 0x1c1420, 0x3a2a30], wheels: 0x8a1824 },
  boba: { name: 'Matcha Latte', goal: { tally: 'stars', target: 2_600, task: 'Collect 2,600 stars' }, dye: [0x1a2a14, 0x3a5a28, 0x8ac468], wheels: 0x9ad478 },
  rocka: { name: 'Blue Suede', goal: { tally: 'flips', target: 200, task: 'Land 200 flips' }, dye: [0x5a2a10, 0xb8541c, 0xf09a4a], wheels: 0x7ab8ff, trail: [0x9ad8ff, 0x2a5aff] },
  poodle: { name: 'Hound Dog', goal: { tally: 'bounces', target: 160, task: 'Bounce 160 times' }, dye: [0x140c0c, 0x2e1a1a, 0x6a3a34], wheels: 0xff6aa8 },
  harajuku: { name: 'Neon Alley', goal: { tally: 'streak', target: 16, task: 'Time 16 tricks in a row' }, dye: [0x0c0a12, 0x1a1624, 0x6affd0], split: [0x3a0a4a, 0xb02ad0, 0xff6af0], wheels: 0x6affd0, trail: [0x6affd0, 0xff4ad8] },
  army: { name: 'Snow Patrol', goal: { tally: 'metres', target: 50_000, task: 'Skate 50 km in all' }, dye: [0x8a7448, 0xd8c088, 0xf8ecc8], wheels: 0xa8d8ff },
  fire: { name: 'Backdraft', goal: { tally: 'smashes', target: 100, task: 'Smash 100 stacks' }, dye: [0x120c0a, 0x2c1c14, 0x6a4428], wheels: 0xffe04a, trail: [0xfff080, 0xff8a20] },
  aerobics: { name: 'High Impact', goal: { tally: 'hops', target: 110, task: 'Hop to 110 rails' }, dye: [0x140a0c, 0x3a1410, 0x8a2e20], wheels: 0x3ae0ea, trail: [0x3a6aff, 0xff5aa8] },
  sailor: { name: 'Dress Whites', goal: { tally: 'rides', target: 120, task: 'Ride 120 walls' }, dye: [0x1a0806, 0x5a1a10, 0xb84a24], wheels: 0xff4a4a, trail: [0xffffff, 0xff4a4a] },
  alice: { name: 'Mad Tea', goal: { tally: 'stars', target: 2_200, task: 'Collect 2,200 stars' }, dye: [0x0c0810, 0x2a1830, 0x6a3a78], wheels: 0xc08aff },
  wonder: { name: 'Queen of Hearts', goal: { tally: 'perfects', target: 420, task: 'Hit 420 perfect tricks' }, dye: [0x2a0606, 0x8a1414, 0xe83a2a], wheels: 0xff3a4a },
  dirndl: { name: 'Alpine Rose', goal: { tally: 'grinds', target: 140, task: 'Land 140 rail grinds' }, dye: [0x1c0e06, 0x4a2810, 0x9a6030], wheels: 0xff8ab0 },
}
