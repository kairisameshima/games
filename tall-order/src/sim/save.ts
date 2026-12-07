import {
  COUNTERS,
  ITEM_KINDS,
  MAX_UPGRADE_LEVEL,
  PILE_CAPACITY,
  PILE_IDS,
  UNLOCKS,
  UPGRADES,
  type ItemKind,
  type PileId,
  type UnlockId,
  type UpgradeId,
} from "./layout.ts";
import { applyUnlock, createItem, isUnlocked, upgradeCostAt, type World } from "./world.ts";

const SAVE_VERSION = 1;

/**
 * What survives a reload: cash, unlock and upgrade progress, and the items in the player's stack and in piles.
 * Customers and items in workers' arms are transient and start fresh. Saves from before upgrades existed
 * simply load every upgrade at level 1.
 */
export interface SaveData {
  readonly version: typeof SAVE_VERSION;
  readonly wallet: number;
  readonly unlockPaid: Partial<Record<UnlockId, number>>;
  readonly upgradeLevels: Partial<Record<UpgradeId, number>>;
  readonly upgradePaid: Partial<Record<UpgradeId, number>>;
  readonly stack: readonly ItemKind[];
  readonly piles: Partial<Record<PileId, readonly ItemKind[]>>;
}

const CASH_PILES: ReadonlySet<PileId> = new Set(Object.values(COUNTERS).map((counter) => counter.cashPile));

function kindsOf(world: World, ids: readonly number[]): ItemKind[] {
  return ids.flatMap((id) => world.items.get(id)?.kind ?? []);
}

export function snapshotWorld(world: World): SaveData {
  const piles: Partial<Record<PileId, ItemKind[]>> = {};
  for (const pileId of PILE_IDS) piles[pileId] = kindsOf(world, world.piles[pileId]);
  return {
    version: SAVE_VERSION,
    wallet: world.wallet,
    unlockPaid: { ...world.unlockPaid },
    upgradeLevels: { ...world.upgradeLevels },
    upgradePaid: { ...world.upgradePaid },
    stack: kindsOf(world, world.stack),
    piles,
  };
}

function readCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function readKinds(value: unknown): ItemKind[] {
  if (!Array.isArray(value)) return [];
  return value.filter((kind): kind is ItemKind => ITEM_KINDS.includes(kind));
}

function readEntries(value: unknown): Map<string, unknown> {
  return new Map(typeof value === "object" && value !== null ? Object.entries(value) : []);
}

/** Reads untrusted stored JSON into a save, dropping unknown or malformed fields. Null when it is not a save. */
export function parseSave(raw: unknown): SaveData | null {
  if (typeof raw !== "object" || raw === null || !("version" in raw) || raw.version !== SAVE_VERSION) return null;
  const paidById = readEntries("unlockPaid" in raw ? raw.unlockPaid : null);
  const levelById = readEntries("upgradeLevels" in raw ? raw.upgradeLevels : null);
  const upgradePaidById = readEntries("upgradePaid" in raw ? raw.upgradePaid : null);
  const kindsByPile = readEntries("piles" in raw ? raw.piles : null);
  const unlockPaid: Partial<Record<UnlockId, number>> = {};
  for (const spec of Object.values(UNLOCKS)) unlockPaid[spec.id] = Math.min(spec.cost, readCount(paidById.get(spec.id)));
  const upgradeLevels: Partial<Record<UpgradeId, number>> = {};
  const upgradePaid: Partial<Record<UpgradeId, number>> = {};
  for (const spec of Object.values(UPGRADES)) {
    const level = Math.min(MAX_UPGRADE_LEVEL, Math.max(1, readCount(levelById.get(spec.id))));
    upgradeLevels[spec.id] = level;
    // Partial payment never completes a level on load; a full level would have been bought already.
    const maxPaid = level < MAX_UPGRADE_LEVEL ? upgradeCostAt(spec, level) - 1 : 0;
    upgradePaid[spec.id] = Math.min(maxPaid, readCount(upgradePaidById.get(spec.id)));
  }
  const piles: Partial<Record<PileId, ItemKind[]>> = {};
  for (const pileId of PILE_IDS) piles[pileId] = readKinds(kindsByPile.get(pileId));
  return {
    version: SAVE_VERSION,
    wallet: readCount("wallet" in raw ? raw.wallet : 0),
    unlockPaid,
    upgradeLevels,
    upgradePaid,
    stack: readKinds("stack" in raw ? raw.stack : null),
    piles,
  };
}

/** Applies saved progress to a freshly created world. Unlock effects replay in declaration order, which respects prerequisites. */
export function restoreWorld(world: World, save: SaveData): void {
  world.wallet = save.wallet;
  for (const spec of Object.values(UNLOCKS)) {
    world.unlockPaid[spec.id] = save.unlockPaid[spec.id] ?? 0;
    if (isUnlocked(world, spec.id)) applyUnlock(world, spec);
  }
  for (const spec of Object.values(UPGRADES)) {
    world.upgradeLevels[spec.id] = save.upgradeLevels[spec.id] ?? 1;
    world.upgradePaid[spec.id] = save.upgradePaid[spec.id] ?? 0;
  }
  for (const kind of save.stack.slice(0, world.stackCapacity)) world.stack.push(createItem(world, kind));
  for (const pileId of PILE_IDS) {
    const kinds = save.piles[pileId] ?? [];
    for (const kind of CASH_PILES.has(pileId) ? kinds : kinds.slice(0, PILE_CAPACITY)) {
      world.piles[pileId].push(createItem(world, kind));
    }
  }
}
