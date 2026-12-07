export type ProductKind = "bread" | "cheese" | "sandwich";
export type CrateKind = "bread-crate" | "cheese-crate" | "sandwich-crate";
export type ItemKind = "wheat" | "flour" | "milk" | ProductKind | CrateKind | "cash" | "gold";
export type SourceId = "field-1" | "field-2" | "pen";
export type StationId = "mill" | "oven" | "press" | "kitchen" | "packer";
export type CounterId = "bakery" | "deli" | "cafe";
/** Anything an unlock can open: a source, a station, a counter, or the truck dock. Closed sites are hidden and inert. */
export type SiteId = SourceId | StationId | CounterId | "dock";
export type PileId =
  | "mill-in"
  | "mill-out"
  | "oven-in"
  | "oven-out"
  | "press-in"
  | "press-out"
  | "kitchen-bread"
  | "kitchen-cheese"
  | "kitchen-out"
  | "bakery"
  | "deli"
  | "cafe"
  | "pack-bread"
  | "pack-cheese"
  | "pack-sandwich"
  | "packer-out"
  | "dock"
  | "bakery-cash"
  | "deli-cash"
  | "cafe-cash"
  | "dock-cash";
export type CashPileId = "bakery-cash" | "deli-cash" | "cafe-cash" | "dock-cash";
export type PadPileId = Exclude<PileId, CashPileId>;
export type WorkerId =
  | "farmhand"
  | "miller"
  | "baker-runner"
  | "milker"
  | "deli-runner"
  | "bread-courier"
  | "cheese-courier"
  | "chef-runner"
  | "loader";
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
  | "fast-legs"
  | "sandwich-shop"
  | "bread-courier"
  | "cheese-courier"
  | "chef-runner"
  | "packing-house"
  | "loader"
  | "milk-buckets";
export type UpgradeId =
  | "mill-speed"
  | "oven-speed"
  | "press-speed"
  | "kitchen-speed"
  | "bakery-price"
  | "deli-price"
  | "cafe-price"
  | "pen-speed";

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

export interface StationInput {
  readonly item: ItemKind;
  readonly pile: PadPileId;
  readonly count: number;
}

export interface Recipe {
  readonly inputs: readonly StationInput[];
  readonly output: ItemKind;
}

/**
 * A machine that makes one output item from `count` items of every input of a recipe. A station with
 * several recipes takes turns between the ones it can currently make.
 */
export interface StationSpec {
  readonly id: StationId;
  readonly recipes: readonly Recipe[];
  readonly body: Rect;
  readonly outputPile: PadPileId;
  readonly secondsPerItem: number;
}

export interface CounterSpec {
  readonly id: CounterId;
  readonly product: ProductKind;
  readonly body: Rect;
  readonly pile: PadPileId;
  readonly cashPile: CashPileId;
  readonly cashPad: Rect;
  readonly queue: readonly Readonly<Point>[];
  readonly entrance: Readonly<Point>;
  readonly exit: Readonly<Point>;
  readonly basePrice: number;
  readonly minWanted: number;
  readonly maxWanted: number;
}

export type PadSpec =
  | { readonly mode: "deposit"; readonly pile: PadPileId; readonly accepts: readonly ItemKind[]; readonly rect: Rect }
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
  | { readonly type: "helperBoost"; readonly capacity: number; readonly speed: number }
  | { readonly type: "yield"; readonly source: SourceId; readonly count: number };

export interface UnlockSpec {
  readonly id: UnlockId;
  readonly label: string;
  readonly cost: number;
  readonly pad: Rect;
  readonly requires: UnlockId | null;
  readonly effect: UnlockEffect;
}

export type UpgradeEffect =
  | { readonly type: "stationSpeed"; readonly station: StationId }
  | { readonly type: "counterSales"; readonly counter: CounterId }
  | { readonly type: "sourceSpeed"; readonly source: SourceId };

/**
 * A repeatable purchase: each level costs `baseCost * costGrowth^(level - 1)` and strengthens one site.
 * Its pad is offered while the site is open and the level is below the maximum.
 */
export interface UpgradeSpec {
  readonly id: UpgradeId;
  readonly label: string;
  readonly site: SiteId;
  readonly baseCost: number;
  readonly costGrowth: number;
  readonly pad: Rect;
  readonly effect: UpgradeEffect;
}

export const ITEM_KINDS: readonly ItemKind[] = [
  "wheat",
  "flour",
  "bread",
  "milk",
  "cheese",
  "sandwich",
  "bread-crate",
  "cheese-crate",
  "sandwich-crate",
  "cash",
  "gold",
];

/** Wallet value of one collected bill or bar. */
export const CASH_VALUES: Partial<Record<ItemKind, number>> = { cash: 1, gold: 10 };

export const CRATES: Record<ProductKind, CrateKind> = {
  bread: "bread-crate",
  cheese: "cheese-crate",
  sandwich: "sandwich-crate",
};
export const CRATE_SIZE = 6;
// The truck pays this multiple of shop prices, rounded up to whole gold bars, so packing beats selling singly.
export const CRATE_PREMIUM = 1.5;

export const TICK_SECONDS = 1 / 60;

export const PLAYER_SPEED = 6;
export const PLAYER_ACCELERATION = 40;
export const PLAYER_RADIUS = 0.45;
export const PLAYER_START: Readonly<Point> = { x: 0, z: 0 };

export const BASE_STACK_CAPACITY = 10;
// Items move one at a time so the player sees each pop, never a batch teleport.
export const ITEM_TRANSFER_SECONDS = 0.07;
export const CASH_TRANSFER_SECONDS = 0.025;
// Each transfer in an unbroken streak at one pad takes this fraction of the previous one's time, down to
// a floor. Twenty items in, a transfer is about 13 times faster than the first.
export const TRANSFER_SPEEDUP = 0.88;
export const MIN_TRANSFER_SECONDS = 0.008;
// Any purchase takes about this long to pay off, whatever its price.
export const PURCHASE_PAYMENT_SECONDS = 1.2;

export const PILE_CAPACITY = 16;
export const TRUCK_CAPACITY = 12;
// The truck leaves when full, or once this long has passed since the last crate went on.
export const TRUCK_IDLE_SECONDS = 6;
export const TRUCK_AWAY_SECONDS = 7;
// How long the truck takes to drive out of view or back into its bay.
export const TRUCK_DRIVE_SECONDS = 2;
// How far west the truck drives to leave the view.
export const TRUCK_DRIVE_DISTANCE = 22;
export const MACHINE_HEIGHT = 1.3;

export const MAX_UPGRADE_LEVEL = 5;
// At level n a station works 1 + (n - 1) * STATION_SPEED_PER_LEVEL times as fast, a source regrows that
// much faster too, and a counter charges 1 + (n - 1) * PRICE_PER_LEVEL times its price.
export const STATION_SPEED_PER_LEVEL = 0.5;
export const PRICE_PER_LEVEL = 0.25;
// Each sales level also brings customers 1 + (n - 1) * TRAFFIC_PER_LEVEL times as often, each wanting
// up to (n - 1) more items.
export const TRAFFIC_PER_LEVEL = 0.4;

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

export const WORLD_BOUNDS: Rect = { x: 0, z: 2.7, halfWidth: 22, halfDepth: 11.3 };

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

function singleRecipe(item: ItemKind, pile: PadPileId, output: ItemKind): readonly Recipe[] {
  return [{ inputs: [{ item, pile, count: 1 }], output }];
}

export const STATIONS: Record<StationId, StationSpec> = {
  mill: {
    id: "mill",
    recipes: singleRecipe("wheat", "mill-in", "flour"),
    body: { x: -1, z: -6, halfWidth: 1.1, halfDepth: 0.9 },
    outputPile: "mill-out",
    secondsPerItem: 0.9,
  },
  oven: {
    id: "oven",
    recipes: singleRecipe("flour", "oven-in", "bread"),
    body: { x: 6, z: -6, halfWidth: 1.1, halfDepth: 0.9 },
    outputPile: "oven-out",
    secondsPerItem: 1.1,
  },
  press: {
    id: "press",
    recipes: singleRecipe("milk", "press-in", "cheese"),
    body: { x: 17, z: 0.5, halfWidth: 1, halfDepth: 0.8 },
    outputPile: "press-out",
    secondsPerItem: 1.3,
  },
  kitchen: {
    id: "kitchen",
    recipes: [
      {
        inputs: [
          { item: "bread", pile: "kitchen-bread", count: 1 },
          { item: "cheese", pile: "kitchen-cheese", count: 1 },
        ],
        output: "sandwich",
      },
    ],
    body: { x: -2, z: 10.5, halfWidth: 1.1, halfDepth: 0.8 },
    outputPile: "kitchen-out",
    secondsPerItem: 1.6,
  },
  packer: {
    id: "packer",
    recipes: [
      { inputs: [{ item: "bread", pile: "pack-bread", count: CRATE_SIZE }], output: CRATES.bread },
      { inputs: [{ item: "cheese", pile: "pack-cheese", count: CRATE_SIZE }], output: CRATES.cheese },
      { inputs: [{ item: "sandwich", pile: "pack-sandwich", count: CRATE_SIZE }], output: CRATES.sandwich },
    ],
    body: { x: -15, z: -4, halfWidth: 2.2, halfDepth: 0.7 },
    outputPile: "packer-out",
    secondsPerItem: 1.5,
  },
};

/** The truck parks across this bay; it blocks the player only while parked. */
export const TRUCK_BAY: Rect = { x: -17.6, z: 3.5, halfWidth: 2.8, halfDepth: 0.9 };
export const DOCK_CASH_PAD: Rect = { x: -13.8, z: 6, halfWidth: 0.9, halfDepth: 0.9 };

export const COUNTERS: Record<CounterId, CounterSpec> = {
  bakery: {
    id: "bakery",
    product: "bread",
    body: { x: 6, z: 3, halfWidth: 1.65, halfDepth: 0.55 },
    pile: "bakery",
    cashPile: "bakery-cash",
    cashPad: { x: 9.3, z: 3, halfWidth: 0.9, halfDepth: 0.9 },
    queue: [
      { x: 6, z: 4.3 },
      { x: 6, z: 5.5 },
      { x: 6, z: 6.7 },
      { x: 6, z: 7.9 },
    ],
    // Bakery customers come and go along the west edge, clear of the kitchen and the field.
    entrance: { x: -26, z: 9 },
    exit: { x: -26, z: 9.5 },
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
    queue: [
      { x: 17, z: 7.3 },
      { x: 17, z: 8.5 },
      { x: 17, z: 9.7 },
      { x: 17, z: 10.9 },
    ],
    entrance: { x: 24, z: 12 },
    exit: { x: 24, z: 9 },
    basePrice: 7,
    minWanted: 1,
    maxWanted: 3,
  },
  cafe: {
    id: "cafe",
    product: "sandwich",
    body: { x: 8, z: 11.5, halfWidth: 1.65, halfDepth: 0.55 },
    pile: "cafe",
    cashPile: "cafe-cash",
    cashPad: { x: 4.7, z: 11.5, halfWidth: 0.9, halfDepth: 0.9 },
    // The cafe sits near the south edge, so its line runs sideways along the counter.
    queue: [
      { x: 8, z: 12.9 },
      { x: 9.3, z: 13.1 },
      { x: 10.6, z: 13.3 },
      { x: 11.9, z: 13.5 },
    ],
    entrance: { x: 24, z: 15 },
    exit: { x: 24, z: 15.5 },
    basePrice: 16,
    minWanted: 1,
    maxWanted: 2,
  },
};

const PAD_HALF_SIZE = 0.75;
const PURCHASE_PAD_HALF_SIZE = 0.9;

function padRect(x: number, z: number, halfSize = PAD_HALF_SIZE): Rect {
  return { x, z, halfWidth: halfSize, halfDepth: halfSize };
}

export const PADS: Record<PadPileId, PadSpec> = {
  "mill-in": { mode: "deposit", pile: "mill-in", accepts: ["wheat"], rect: padRect(-2.2, -3.6) },
  "mill-out": { mode: "collect", pile: "mill-out", rect: padRect(0.2, -3.6) },
  "oven-in": { mode: "deposit", pile: "oven-in", accepts: ["flour"], rect: padRect(4.8, -3.6) },
  "oven-out": { mode: "collect", pile: "oven-out", rect: padRect(7.2, -3.6) },
  "press-in": { mode: "deposit", pile: "press-in", accepts: ["milk"], rect: padRect(15.8, 2.6) },
  "press-out": { mode: "collect", pile: "press-out", rect: padRect(18.2, 2.6) },
  "kitchen-bread": { mode: "deposit", pile: "kitchen-bread", accepts: ["bread"], rect: padRect(-3.4, 12.6) },
  "kitchen-cheese": { mode: "deposit", pile: "kitchen-cheese", accepts: ["cheese"], rect: padRect(-1, 12.6) },
  "kitchen-out": { mode: "collect", pile: "kitchen-out", rect: padRect(1.4, 12.6) },
  bakery: { mode: "deposit", pile: "bakery", accepts: ["bread"], rect: padRect(6, 1.4) },
  deli: { mode: "deposit", pile: "deli", accepts: ["cheese"], rect: padRect(17, 4.4) },
  cafe: { mode: "deposit", pile: "cafe", accepts: ["sandwich"], rect: padRect(8, 9.9) },
  "pack-bread": { mode: "deposit", pile: "pack-bread", accepts: ["bread"], rect: padRect(-16.6, -1.3) },
  "pack-cheese": { mode: "deposit", pile: "pack-cheese", accepts: ["cheese"], rect: padRect(-15, -1.3) },
  "pack-sandwich": { mode: "deposit", pile: "pack-sandwich", accepts: ["sandwich"], rect: padRect(-13.4, -1.3) },
  "packer-out": { mode: "collect", pile: "packer-out", rect: padRect(-11.4, -1.3) },
  dock: {
    mode: "deposit",
    pile: "dock",
    accepts: [CRATES.bread, CRATES.cheese, CRATES.sandwich],
    rect: padRect(-13.8, 3.5),
  },
};

export const PILE_IDS: readonly PileId[] = [
  "mill-in",
  "mill-out",
  "oven-in",
  "oven-out",
  "press-in",
  "press-out",
  "kitchen-bread",
  "kitchen-cheese",
  "kitchen-out",
  "bakery",
  "deli",
  "cafe",
  "pack-bread",
  "pack-cheese",
  "pack-sandwich",
  "packer-out",
  "dock",
  "bakery-cash",
  "deli-cash",
  "cafe-cash",
  "dock-cash",
];

/** The site each pile belongs to. A pile's pad only works while its site is open. */
export const PILE_SITES: Record<PileId, SiteId> = {
  "mill-in": "mill",
  "mill-out": "mill",
  "oven-in": "oven",
  "oven-out": "oven",
  "press-in": "press",
  "press-out": "press",
  "kitchen-bread": "kitchen",
  "kitchen-cheese": "kitchen",
  "kitchen-out": "kitchen",
  bakery: "bakery",
  deli: "deli",
  cafe: "cafe",
  "pack-bread": "packer",
  "pack-cheese": "packer",
  "pack-sandwich": "packer",
  "packer-out": "packer",
  dock: "dock",
  "bakery-cash": "bakery",
  "deli-cash": "deli",
  "cafe-cash": "cafe",
  "dock-cash": "dock",
};

// Where each pile's items sit. Station piles flank the machine body; counter piles sit on the table top.
export const PILE_SPOTS: Record<PileId, Readonly<Point>> = {
  "mill-in": { x: -2.85, z: -5.5 },
  "mill-out": { x: 0.85, z: -5.5 },
  "oven-in": { x: 4.15, z: -5.5 },
  "oven-out": { x: 7.85, z: -5.5 },
  "press-in": { x: 15.35, z: 0.8 },
  "press-out": { x: 18.65, z: 0.8 },
  "kitchen-bread": { x: -3.85, z: 10.8 },
  "kitchen-cheese": { x: -0.15, z: 10.8 },
  "kitchen-out": { x: 1.4, z: 10.8 },
  bakery: { x: COUNTERS.bakery.body.x, z: COUNTERS.bakery.body.z },
  deli: { x: COUNTERS.deli.body.x, z: COUNTERS.deli.body.z },
  cafe: { x: COUNTERS.cafe.body.x, z: COUNTERS.cafe.body.z },
  "pack-bread": { x: -16.6, z: -2.75 },
  "pack-cheese": { x: -15, z: -2.75 },
  "pack-sandwich": { x: -13.4, z: -2.75 },
  "packer-out": { x: -11.9, z: -4 },
  // The truck bed, while the truck is parked.
  dock: { x: -16.9, z: TRUCK_BAY.z },
  "bakery-cash": { x: COUNTERS.bakery.cashPad.x, z: COUNTERS.bakery.cashPad.z },
  "deli-cash": { x: COUNTERS.deli.cashPad.x, z: COUNTERS.deli.cashPad.z },
  "cafe-cash": { x: COUNTERS.cafe.cashPad.x, z: COUNTERS.cafe.cashPad.z },
  "dock-cash": { x: DOCK_CASH_PAD.x, z: DOCK_CASH_PAD.z },
};

/** Where collected money waits: one pad and pile per counter, plus the dock where the truck pays. */
export const CASH_PADS: readonly { readonly site: SiteId; readonly pile: CashPileId; readonly rect: Rect }[] = [
  ...Object.values(COUNTERS).map((counter) => ({ site: counter.id, pile: counter.cashPile, rect: counter.cashPad })),
  { site: "dock", pile: "dock-cash", rect: DOCK_CASH_PAD },
];

export const STARTING_SITES: readonly SiteId[] = ["field-1", "mill", "oven", "bakery"];

export const WORKERS: Record<WorkerId, WorkerSpec> = {
  farmhand: { id: "farmhand", collect: { type: "harvest", item: "wheat" }, deliver: "mill-in" },
  miller: { id: "miller", collect: { type: "pile", pile: "mill-out" }, deliver: "oven-in" },
  "baker-runner": { id: "baker-runner", collect: { type: "pile", pile: "oven-out" }, deliver: "bakery" },
  milker: { id: "milker", collect: { type: "harvest", item: "milk" }, deliver: "press-in" },
  "deli-runner": { id: "deli-runner", collect: { type: "pile", pile: "press-out" }, deliver: "deli" },
  "bread-courier": { id: "bread-courier", collect: { type: "pile", pile: "oven-out" }, deliver: "kitchen-bread" },
  "cheese-courier": { id: "cheese-courier", collect: { type: "pile", pile: "press-out" }, deliver: "kitchen-cheese" },
  "chef-runner": { id: "chef-runner", collect: { type: "pile", pile: "kitchen-out" }, deliver: "cafe" },
  loader: { id: "loader", collect: { type: "pile", pile: "packer-out" }, deliver: "dock" },
};

// Each unlock becomes available once the one it requires is bought, so the track always offers a next step.
// Declaration order is also the order effects are replayed when a save loads.
export const UNLOCKS: Record<UnlockId, UnlockSpec> = {
  basket: {
    id: "basket",
    label: "BIG BASKET",
    cost: 30,
    pad: padRect(2.5, 1.5, PURCHASE_PAD_HALF_SIZE),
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
    pad: padRect(-7, -7.2, PURCHASE_PAD_HALF_SIZE),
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
    pad: padRect(2.5, -6.4, PURCHASE_PAD_HALF_SIZE),
    requires: "farmhand",
    effect: { type: "hire", worker: "miller" },
  },
  "baker-runner": {
    id: "baker-runner",
    label: "HIRE RUNNER",
    cost: 100,
    pad: padRect(9.6, -1.2, PURCHASE_PAD_HALF_SIZE),
    requires: "farmhand",
    effect: { type: "hire", worker: "baker-runner" },
  },
  "bread-price": {
    id: "bread-price",
    label: "FANCY BREAD",
    cost: 150,
    pad: padRect(3.2, 4.6, PURCHASE_PAD_HALF_SIZE),
    requires: "fast-machines",
    effect: { type: "price", product: "bread", price: 6 },
  },
  "basket-2": {
    id: "basket-2",
    label: "HUGE BASKET",
    cost: 200,
    pad: padRect(2.5, 1.5, PURCHASE_PAD_HALF_SIZE),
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
    pad: padRect(12.5, -5, PURCHASE_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "hire", worker: "milker" },
  },
  "deli-runner": {
    id: "deli-runner",
    label: "HIRE CHEESE RUNNER",
    cost: 150,
    pad: padRect(21, 2.6, PURCHASE_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "hire", worker: "deli-runner" },
  },
  "cheese-price": {
    id: "cheese-price",
    label: "AGED CHEESE",
    cost: 250,
    pad: padRect(13.2, 5.5, PURCHASE_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "price", product: "cheese", price: 10 },
  },
  "strong-helpers": {
    id: "strong-helpers",
    label: "STRONG HELPERS",
    cost: 250,
    pad: padRect(12.6, 1.2, PURCHASE_PAD_HALF_SIZE),
    requires: "baker-runner",
    effect: { type: "helperBoost", capacity: 12, speed: 4.8 },
  },
  "fast-legs": {
    id: "fast-legs",
    label: "RUNNING SHOES",
    cost: 150,
    pad: padRect(0, 6.5, PURCHASE_PAD_HALF_SIZE),
    requires: "basket-2",
    effect: { type: "playerSpeed", speed: 7.5 },
  },
  "sandwich-shop": {
    id: "sandwich-shop",
    label: "SANDWICH SHOP",
    cost: 400,
    pad: padRect(-2, 10.5, 1.2),
    requires: "cheese-press",
    effect: { type: "open", sites: ["kitchen", "cafe"] },
  },
  "bread-courier": {
    id: "bread-courier",
    label: "HIRE BREAD COURIER",
    cost: 300,
    pad: padRect(-5.5, 12.8, PURCHASE_PAD_HALF_SIZE),
    requires: "sandwich-shop",
    effect: { type: "hire", worker: "bread-courier" },
  },
  "cheese-courier": {
    id: "cheese-courier",
    label: "HIRE CHEESE COURIER",
    cost: 300,
    pad: padRect(14, 10.5, PURCHASE_PAD_HALF_SIZE),
    requires: "sandwich-shop",
    effect: { type: "hire", worker: "cheese-courier" },
  },
  "chef-runner": {
    id: "chef-runner",
    label: "HIRE CAFE RUNNER",
    cost: 300,
    pad: padRect(3.6, 13.4, PURCHASE_PAD_HALF_SIZE),
    requires: "sandwich-shop",
    effect: { type: "hire", worker: "chef-runner" },
  },
  "milk-buckets": {
    id: "milk-buckets",
    label: "BIG BUCKETS",
    cost: 300,
    pad: padRect(21, -2, PURCHASE_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "yield", source: "pen", count: 2 },
  },
  "packing-house": {
    id: "packing-house",
    label: "PACKING HOUSE",
    cost: 500,
    pad: padRect(-15, -4, 1.2),
    requires: "cheese-press",
    effect: { type: "open", sites: ["packer", "dock"] },
  },
  loader: {
    id: "loader",
    label: "HIRE LOADER",
    cost: 400,
    pad: padRect(-18.8, -1.3, PURCHASE_PAD_HALF_SIZE),
    requires: "packing-house",
    effect: { type: "hire", worker: "loader" },
  },
};

export const UPGRADES: Record<UpgradeId, UpgradeSpec> = {
  "mill-speed": {
    id: "mill-speed",
    label: "MILL",
    site: "mill",
    baseCost: 80,
    costGrowth: 1.8,
    pad: padRect(-4.4, -7.2),
    effect: { type: "stationSpeed", station: "mill" },
  },
  "oven-speed": {
    id: "oven-speed",
    label: "OVEN",
    site: "oven",
    baseCost: 100,
    costGrowth: 1.8,
    pad: padRect(9.8, -6),
    effect: { type: "stationSpeed", station: "oven" },
  },
  "press-speed": {
    id: "press-speed",
    label: "PRESS",
    site: "press",
    baseCost: 150,
    costGrowth: 1.8,
    pad: padRect(20.6, 0.5),
    effect: { type: "stationSpeed", station: "press" },
  },
  "kitchen-speed": {
    id: "kitchen-speed",
    label: "KITCHEN",
    site: "kitchen",
    baseCost: 250,
    costGrowth: 1.8,
    pad: padRect(-5.2, 10.5),
    effect: { type: "stationSpeed", station: "kitchen" },
  },
  "bakery-price": {
    id: "bakery-price",
    label: "BAKERY SALES",
    site: "bakery",
    baseCost: 120,
    costGrowth: 2,
    pad: padRect(9.3, 5.2),
    effect: { type: "counterSales", counter: "bakery" },
  },
  "deli-price": {
    id: "deli-price",
    label: "DELI SALES",
    site: "deli",
    baseCost: 200,
    costGrowth: 2,
    pad: padRect(20.3, 8.2),
    effect: { type: "counterSales", counter: "deli" },
  },
  "cafe-price": {
    id: "cafe-price",
    label: "CAFE SALES",
    site: "cafe",
    baseCost: 350,
    costGrowth: 2,
    pad: padRect(4.7, 9.6),
    effect: { type: "counterSales", counter: "cafe" },
  },
  "pen-speed": {
    id: "pen-speed",
    label: "COW FEED",
    site: "pen",
    baseCost: 150,
    costGrowth: 1.8,
    pad: padRect(13.2, -2.4),
    effect: { type: "sourceSpeed", source: "pen" },
  },
};
