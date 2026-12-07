export type ItemKind = "wheat" | "flour" | "bread" | "milk" | "cheese" | "cash";
export type ProductKind = "bread" | "cheese";
export type SourceId = "field-1" | "field-2" | "pen";
export type StationId = "mill" | "oven" | "press";
export type CounterId = "bakery" | "deli";
/** Anything an unlock can open: a source, a station, or a counter. Closed sites are hidden and inert. */
export type SiteId = SourceId | StationId | CounterId;
export type PileId =
  | "mill-in"
  | "mill-out"
  | "oven-in"
  | "oven-out"
  | "press-in"
  | "press-out"
  | "bakery"
  | "deli"
  | "bakery-cash"
  | "deli-cash";
export type PadPileId = Exclude<PileId, "bakery-cash" | "deli-cash">;
export type WorkerId = "farmhand" | "miller" | "baker-runner" | "milker" | "deli-runner";
export type UnlockId =
  | "basket"
  | "field-2"
  | "farmhand"
  | "fast-machines"
  | "miller"
  | "baker-runner"
  | "bread-price"
  | "basket-2"
  | "cow-pen"
  | "cheese-press"
  | "milker"
  | "deli-runner"
  | "cheese-price"
  | "strong-helpers"
  | "fast-legs";

export interface Point {
  x: number;
  z: number;
}

export interface Point3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface Rect {
  readonly x: number;
  readonly z: number;
  readonly halfWidth: number;
  readonly halfDepth: number;
}

export interface SourceSpec {
  readonly id: SourceId;
  readonly kind: "field" | "pen";
  readonly produce: ItemKind;
  readonly center: Readonly<Point>;
  readonly columns: number;
  readonly rows: number;
  readonly spacing: number;
  readonly regrowSeconds: number;
  readonly harvestRadius: number;
  /** Height the harvested item pops out at. */
  readonly yieldHeight: number;
}

export interface StationSpec {
  readonly id: StationId;
  readonly input: ItemKind;
  readonly output: ItemKind;
  readonly body: Rect;
  readonly inputPile: PadPileId;
  readonly outputPile: PadPileId;
  readonly secondsPerItem: number;
}

export interface CounterSpec {
  readonly id: CounterId;
  readonly product: ProductKind;
  readonly body: Rect;
  readonly pile: PadPileId;
  readonly cashPile: PileId;
  readonly cashPad: Rect;
  readonly queue: readonly Readonly<Point>[];
  readonly entrance: Readonly<Point>;
  readonly exit: Readonly<Point>;
  readonly basePrice: number;
  readonly minWanted: number;
  readonly maxWanted: number;
}

export type PadSpec =
  | { readonly mode: "deposit"; readonly pile: PadPileId; readonly accepts: ItemKind; readonly rect: Rect }
  | { readonly mode: "collect"; readonly pile: PadPileId; readonly rect: Rect };

export type WorkerCollect =
  | { readonly type: "harvest"; readonly item: ItemKind }
  | { readonly type: "pile"; readonly pile: PadPileId };

/** A helper's route: fill up at `collect`, empty out at the `deliver` pad, repeat. */
export interface WorkerSpec {
  readonly id: WorkerId;
  readonly collect: WorkerCollect;
  readonly deliver: PadPileId;
}

export type UnlockEffect =
  | { readonly type: "open"; readonly sites: readonly SiteId[] }
  | { readonly type: "stackCapacity"; readonly capacity: number }
  | { readonly type: "machineSpeed"; readonly factor: number }
  | { readonly type: "price"; readonly product: ProductKind; readonly price: number }
  | { readonly type: "hire"; readonly worker: WorkerId }
  | { readonly type: "playerSpeed"; readonly speed: number }
  | { readonly type: "helperBoost"; readonly capacity: number; readonly speed: number };

export interface UnlockSpec {
  readonly id: UnlockId;
  readonly label: string;
  readonly cost: number;
  readonly pad: Rect;
  readonly requires: UnlockId | null;
  readonly effect: UnlockEffect;
}

export const ITEM_KINDS: readonly ItemKind[] = ["wheat", "flour", "bread", "milk", "cheese", "cash"];

export const TICK_SECONDS = 1 / 60;

export const PLAYER_SPEED = 6;
export const PLAYER_ACCELERATION = 40;
export const PLAYER_RADIUS = 0.45;
export const PLAYER_START: Readonly<Point> = { x: 0, z: 0 };

export const BASE_STACK_CAPACITY = 10;
// Items move one at a time so the player sees each pop, never a batch teleport.
export const ITEM_TRANSFER_SECONDS = 0.07;
export const CASH_TRANSFER_SECONDS = 0.025;
// Any unlock takes about this long to pay off, whatever its price.
export const UNLOCK_PAYMENT_SECONDS = 1.2;

export const PILE_CAPACITY = 16;
export const MACHINE_HEIGHT = 1.3;

export const WORKER_SPEED = 3.6;
export const WORKER_CAPACITY = 6;
export const WORKER_ACTION_SECONDS = 0.15;
// Workers stop this far from a plant or cow to harvest it instead of standing on it.
export const WORKER_REACH = 0.7;

export const CUSTOMER_SPEED = 3;
export const CUSTOMER_SPAWN_SECONDS = 2.5;
export const CUSTOMER_TAKE_SECONDS = 0.18;
export const CUSTOMER_PAY_SECONDS = 0.05;
export const MAX_QUEUE = 4;
// Customers in a queue look at their counter, which is toward -z.
export const COUNTER_FACING = Math.PI;

export const WORLD_BOUNDS: Rect = { x: 5, z: 0, halfWidth: 17, halfDepth: 8.6 };

export const SOURCES: Record<SourceId, SourceSpec> = {
  "field-1": {
    id: "field-1",
    kind: "field",
    produce: "wheat",
    center: { x: -7, z: -3 },
    columns: 4,
    rows: 4,
    spacing: 1.3,
    regrowSeconds: 5,
    harvestRadius: 1.2,
    yieldHeight: 0.5,
  },
  "field-2": {
    id: "field-2",
    kind: "field",
    produce: "wheat",
    center: { x: -7, z: 4 },
    columns: 4,
    rows: 4,
    spacing: 1.3,
    regrowSeconds: 5,
    harvestRadius: 1.2,
    yieldHeight: 0.5,
  },
  pen: {
    id: "pen",
    kind: "pen",
    produce: "milk",
    center: { x: 17, z: -5 },
    columns: 2,
    rows: 2,
    spacing: 2.2,
    regrowSeconds: 6,
    harvestRadius: 1.5,
    yieldHeight: 1,
  },
};

export const PEN_AREA: Rect = { x: 17, z: -5, halfWidth: 2.6, halfDepth: 2.1 };
const FENCE_THICKNESS = 0.08;
// The pen is fenced on three sides and open to the south, toward the press.
export const PEN_FENCES: readonly Rect[] = [
  { x: PEN_AREA.x, z: PEN_AREA.z - PEN_AREA.halfDepth, halfWidth: PEN_AREA.halfWidth, halfDepth: FENCE_THICKNESS },
  { x: PEN_AREA.x - PEN_AREA.halfWidth, z: PEN_AREA.z, halfWidth: FENCE_THICKNESS, halfDepth: PEN_AREA.halfDepth },
  { x: PEN_AREA.x + PEN_AREA.halfWidth, z: PEN_AREA.z, halfWidth: FENCE_THICKNESS, halfDepth: PEN_AREA.halfDepth },
];

export const STATIONS: Record<StationId, StationSpec> = {
  mill: {
    id: "mill",
    input: "wheat",
    output: "flour",
    body: { x: -1, z: -6, halfWidth: 1.1, halfDepth: 0.9 },
    inputPile: "mill-in",
    outputPile: "mill-out",
    secondsPerItem: 0.9,
  },
  oven: {
    id: "oven",
    input: "flour",
    output: "bread",
    body: { x: 6, z: -6, halfWidth: 1.1, halfDepth: 0.9 },
    inputPile: "oven-in",
    outputPile: "oven-out",
    secondsPerItem: 1.1,
  },
  press: {
    id: "press",
    input: "milk",
    output: "cheese",
    body: { x: 17, z: 0.5, halfWidth: 1, halfDepth: 0.8 },
    inputPile: "press-in",
    outputPile: "press-out",
    secondsPerItem: 1.3,
  },
};

function queueAlong(x: number, firstZ: number): readonly Readonly<Point>[] {
  return Array.from({ length: MAX_QUEUE }, (_, index) => ({ x, z: firstZ + index * 1.2 }));
}

export const COUNTERS: Record<CounterId, CounterSpec> = {
  bakery: {
    id: "bakery",
    product: "bread",
    body: { x: 6, z: 3, halfWidth: 1.65, halfDepth: 0.55 },
    pile: "bakery",
    cashPile: "bakery-cash",
    cashPad: { x: 9.3, z: 3, halfWidth: 0.9, halfDepth: 0.9 },
    queue: queueAlong(6, 4.3),
    entrance: { x: 12, z: 11 },
    exit: { x: 1, z: 12 },
    basePrice: 4,
    minWanted: 2,
    maxWanted: 4,
  },
  deli: {
    id: "deli",
    product: "cheese",
    body: { x: 17, z: 6, halfWidth: 1.65, halfDepth: 0.55 },
    pile: "deli",
    cashPile: "deli-cash",
    cashPad: { x: 20.3, z: 6, halfWidth: 0.9, halfDepth: 0.9 },
    queue: queueAlong(17, 7.3),
    entrance: { x: 24, z: 12 },
    exit: { x: 12, z: 13 },
    basePrice: 7,
    minWanted: 1,
    maxWanted: 3,
  },
};

const PAD_HALF_SIZE = 0.75;
const UNLOCK_PAD_HALF_SIZE = 0.9;

function padRect(x: number, z: number, halfSize = PAD_HALF_SIZE): Rect {
  return { x, z, halfWidth: halfSize, halfDepth: halfSize };
}

export const PADS: Record<PadPileId, PadSpec> = {
  "mill-in": { mode: "deposit", pile: "mill-in", accepts: "wheat", rect: padRect(-2.2, -3.6) },
  "mill-out": { mode: "collect", pile: "mill-out", rect: padRect(0.2, -3.6) },
  "oven-in": { mode: "deposit", pile: "oven-in", accepts: "flour", rect: padRect(4.8, -3.6) },
  "oven-out": { mode: "collect", pile: "oven-out", rect: padRect(7.2, -3.6) },
  "press-in": { mode: "deposit", pile: "press-in", accepts: "milk", rect: padRect(15.8, 2.6) },
  "press-out": { mode: "collect", pile: "press-out", rect: padRect(18.2, 2.6) },
  bakery: { mode: "deposit", pile: "bakery", accepts: "bread", rect: padRect(6, 1.4) },
  deli: { mode: "deposit", pile: "deli", accepts: "cheese", rect: padRect(17, 4.4) },
};

export const PILE_IDS: readonly PileId[] = [
  "mill-in",
  "mill-out",
  "oven-in",
  "oven-out",
  "press-in",
  "press-out",
  "bakery",
  "deli",
  "bakery-cash",
  "deli-cash",
];

/** The site each pile belongs to. A pile's pad only works while its site is open. */
export const PILE_SITES: Record<PileId, SiteId> = {
  "mill-in": "mill",
  "mill-out": "mill",
  "oven-in": "oven",
  "oven-out": "oven",
  "press-in": "press",
  "press-out": "press",
  bakery: "bakery",
  deli: "deli",
  "bakery-cash": "bakery",
  "deli-cash": "deli",
};

// Where each pile's items sit. Station piles flank the machine body; counter piles sit on the table top.
export const PILE_SPOTS: Record<PileId, Readonly<Point>> = {
  "mill-in": { x: -2.85, z: -5.5 },
  "mill-out": { x: 0.85, z: -5.5 },
  "oven-in": { x: 4.15, z: -5.5 },
  "oven-out": { x: 7.85, z: -5.5 },
  "press-in": { x: 15.35, z: 0.8 },
  "press-out": { x: 18.65, z: 0.8 },
  bakery: { x: COUNTERS.bakery.body.x, z: COUNTERS.bakery.body.z },
  deli: { x: COUNTERS.deli.body.x, z: COUNTERS.deli.body.z },
  "bakery-cash": { x: COUNTERS.bakery.cashPad.x, z: COUNTERS.bakery.cashPad.z },
  "deli-cash": { x: COUNTERS.deli.cashPad.x, z: COUNTERS.deli.cashPad.z },
};

export const STARTING_SITES: readonly SiteId[] = ["field-1", "mill", "oven", "bakery"];

export const WORKERS: Record<WorkerId, WorkerSpec> = {
  farmhand: { id: "farmhand", collect: { type: "harvest", item: "wheat" }, deliver: "mill-in" },
  miller: { id: "miller", collect: { type: "pile", pile: "mill-out" }, deliver: "oven-in" },
  "baker-runner": { id: "baker-runner", collect: { type: "pile", pile: "oven-out" }, deliver: "bakery" },
  milker: { id: "milker", collect: { type: "harvest", item: "milk" }, deliver: "press-in" },
  "deli-runner": { id: "deli-runner", collect: { type: "pile", pile: "press-out" }, deliver: "deli" },
};

// Each unlock becomes available once the one it requires is bought, so the track always offers a next step.
// Declaration order is also the order effects are replayed when a save loads.
export const UNLOCKS: Record<UnlockId, UnlockSpec> = {
  basket: {
    id: "basket",
    label: "BIG BASKET",
    cost: 30,
    pad: padRect(2.5, 1.5, UNLOCK_PAD_HALF_SIZE),
    requires: null,
    effect: { type: "stackCapacity", capacity: 24 },
  },
  "field-2": {
    id: "field-2",
    label: "NEW FIELD",
    cost: 60,
    pad: padRect(-7, 4, 1.2),
    requires: "basket",
    effect: { type: "open", sites: ["field-2"] },
  },
  farmhand: {
    id: "farmhand",
    label: "HIRE FARMHAND",
    cost: 80,
    pad: padRect(-7, -7.2, UNLOCK_PAD_HALF_SIZE),
    requires: "basket",
    effect: { type: "hire", worker: "farmhand" },
  },
  "fast-machines": {
    id: "fast-machines",
    label: "FAST MACHINES",
    cost: 120,
    pad: padRect(2.5, -3.6),
    requires: "field-2",
    effect: { type: "machineSpeed", factor: 0.5 },
  },
  miller: {
    id: "miller",
    label: "HIRE MILLER",
    cost: 100,
    pad: padRect(2.5, -6.4, UNLOCK_PAD_HALF_SIZE),
    requires: "farmhand",
    effect: { type: "hire", worker: "miller" },
  },
  "baker-runner": {
    id: "baker-runner",
    label: "HIRE RUNNER",
    cost: 100,
    pad: padRect(9.6, -1.2, UNLOCK_PAD_HALF_SIZE),
    requires: "farmhand",
    effect: { type: "hire", worker: "baker-runner" },
  },
  "bread-price": {
    id: "bread-price",
    label: "FANCY BREAD",
    cost: 150,
    pad: padRect(3.2, 4.6, UNLOCK_PAD_HALF_SIZE),
    requires: "fast-machines",
    effect: { type: "price", product: "bread", price: 6 },
  },
  "basket-2": {
    id: "basket-2",
    label: "HUGE BASKET",
    cost: 200,
    pad: padRect(2.5, 1.5, UNLOCK_PAD_HALF_SIZE),
    requires: "fast-machines",
    effect: { type: "stackCapacity", capacity: 40 },
  },
  "cow-pen": {
    id: "cow-pen",
    label: "COW PEN",
    cost: 150,
    pad: padRect(17, -5, 1.2),
    requires: "field-2",
    effect: { type: "open", sites: ["pen"] },
  },
  "cheese-press": {
    id: "cheese-press",
    label: "CHEESE SHOP",
    cost: 200,
    pad: padRect(17, 0.5, 1.2),
    requires: "cow-pen",
    effect: { type: "open", sites: ["press", "deli"] },
  },
  milker: {
    id: "milker",
    label: "HIRE MILKER",
    cost: 150,
    pad: padRect(12.5, -5, UNLOCK_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "hire", worker: "milker" },
  },
  "deli-runner": {
    id: "deli-runner",
    label: "HIRE CHEESE RUNNER",
    cost: 150,
    pad: padRect(21, 2.6, UNLOCK_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "hire", worker: "deli-runner" },
  },
  "cheese-price": {
    id: "cheese-price",
    label: "AGED CHEESE",
    cost: 250,
    pad: padRect(13.2, 5.5, UNLOCK_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "price", product: "cheese", price: 10 },
  },
  "strong-helpers": {
    id: "strong-helpers",
    label: "STRONG HELPERS",
    cost: 250,
    pad: padRect(12.6, 1.2, UNLOCK_PAD_HALF_SIZE),
    requires: "baker-runner",
    effect: { type: "helperBoost", capacity: 12, speed: 4.8 },
  },
  "fast-legs": {
    id: "fast-legs",
    label: "RUNNING SHOES",
    cost: 150,
    pad: padRect(0, 6.5, UNLOCK_PAD_HALF_SIZE),
    requires: "basket-2",
    effect: { type: "playerSpeed", speed: 7.5 },
  },
};
