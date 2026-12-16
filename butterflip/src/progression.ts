export const shelves = {
  sill: 'Sill', stove: 'Stove', pan: 'Pan', flavor: 'Batter'
}
export type Shelf = keyof typeof shelves
export const catalog = {
  sill: { plain: ['Clear sill', 0], duck: ['Sunny duck', 10], mushrooms: ['Toadstool garden', 35], lighthouse: ['Lighthouse', 75] },
  stove: { mint: ['Mint classic', 0], rose: ['Retro rose', 40], midnight: ['Midnight brass', 80] },
  pan: { iron: ['Cast iron', 0], copper: ['Copper', 25], sky: ['Sky enamel', 55] },
  flavor: { classic: ['Buttermilk', 0], chocolate: ['Chocolate', 10], blueberry: ['Blueberry', 25], pumpkin: ['Pumpkin spice', 45] }
} as const
export type Loadout = { [S in Shelf]: keyof typeof catalog[S] }
export type Profile = { coins: number, owned: string[], equipped: Loadout }
export const defaults: Loadout = { sill: 'plain', stove: 'mint', pan: 'iron', flavor: 'classic' }
export const flipCoins = 2
export const serveCoins = 8
export const maxMultiplier = 5

export function readProfile(saved: string | null): Profile {
  const profile: Profile = { coins: 0, owned: [], equipped: { ...defaults } }
  if (!saved) return profile
  let stored: Partial<Profile> | null
  try {
    stored = JSON.parse(saved)
  } catch (error) {
    if (error instanceof SyntaxError) return profile
    throw error
  }
  if (!stored || typeof stored.coins !== 'number' || !Number.isSafeInteger(stored.coins) || stored.coins < 0) return profile
  profile.coins = stored.coins
  if (Array.isArray(stored.owned)) profile.owned = stored.owned.filter(id => typeof id === 'string')
  for (const shelf of Object.keys(shelves) as Shelf[]) {
    const id = stored.equipped?.[shelf]
    if (id && Object.hasOwn(catalog[shelf], id) && profile.owned.includes(id)) {
      profile.equipped = { ...profile.equipped, [shelf]: id }
    }
  }
  return profile
}

export function choose(profile: Profile, shelf: Shelf, id: string): Profile {
  const items: Record<string, readonly [string, number]> = catalog[shelf]
  if (!Object.hasOwn(items, id) || profile.equipped[shelf] === id) return profile
  const price = profile.owned.includes(id) ? 0 : items[id][1]
  if (price > profile.coins) return profile
  return {
    coins: profile.coins - price,
    owned: price ? [...profile.owned, id] : profile.owned,
    equipped: { ...profile.equipped, [shelf]: id }
  }
}

export function reward(streak: number, flipped: boolean): number {
  return (flipped ? flipCoins : 0) + serveCoins * Math.min(maxMultiplier, streak)
}
