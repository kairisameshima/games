export type ProductKind = "bread" | "cheese" | "sandwich" | "juice" | "pie" | "cake";
export type CrateKind = "bread-crate" | "cheese-crate" | "sandwich-crate" | "juice-crate" | "pie-crate" | "cake-crate";
export type ItemKind = "wheat" | "flour" | "milk" | "apple" | "egg" | ProductKind | CrateKind | "cash" | "gold";
export type SourceId = "field-1" | "field-2" | "pen" | "pen-2" | "orchard" | "coop";
export type PenId = "pen" | "pen-2";
export type StationId = "mill" | "oven" | "press" | "kitchen" | "packer" | "juicer" | "pie-oven" | "cake-oven";
export type CounterId = "bakery" | "deli" | "cafe" | "stall";
/** Anything an unlock can open. Closed sites are hidden and inert. */
export type SiteId = SourceId | StationId | CounterId | "dock" | "board";
export type CashPileId = "bakery-cash" | "deli-cash" | "cafe-cash" | "stall-cash" | "dock-cash" | "board-cash";
export type PadPileId =
  | "mill-in"
  | "mill-out"
  | "oven-in"
  | "oven-out"
  | "press-in"
  | "press-out"
  | "kitchen-bread"
  | "kitchen-cheese"
  | "kitchen-out"
  | "juicer-in"
  | "juicer-out"
  | "pie-apple"
  | "pie-flour"
  | "pie-out"
  | "cake-egg"
  | "cake-flour"
  | "cake-milk"
  | "cake-out"
  | "bakery"
  | "bakery-pie"
  | "deli"
  | "cafe"
  | "cafe-cake"
  | "stall"
  | "pack-bread"
  | "pack-cheese"
  | "pack-sandwich"
  | "pack-juice"
  | "pack-pie"
  | "pack-cake"
  | "packer-out"
  | "dock";
export type PileId = PadPileId | CashPileId;
export type WorkerId =
  | "farmhand"
  | "miller"
  | "baker-runner"
  | "milker"
  | "deli-runner"
  | "bread-courier"
  | "cheese-courier"
  | "chef-runner"
  | "loader"
  | "picker"
  | "juice-runner"
  | "pie-runner"
  | "stock-runner"
  | "egg-collector"
  | "cake-runner"
  | "pie-picker"
  | "pie-flour-courier"
  | "cake-flour-courier"
  | "cake-milker";
/** Every helper is hired by the unlock that shares its id. */
export type UnlockId =
  | WorkerId
  | "basket"
  | "field-2"
  | "fast-machines"
  | "bread-price"
  | "basket-2"
  | "cow-pen"
  | "cheese-press"
  | "cheese-price"
  | "strong-helpers"
  | "fast-legs"
  | "sandwich-shop"
  | "packing-house"
  | "milk-buckets"
  | "order-board"
  | "orchard"
  | "pie-oven"
  | "chicken-coop"
  | "scooter"
  | "cow-pen-2";
export type CrewUpgradeId = `${WorkerId}-crew`;
export type MarketingUpgradeId = `${CounterId}-marketing`;
export type UpgradeId =
  | "mill-speed"
  | "oven-speed"
  | "press-speed"
  | "kitchen-speed"
  | "juicer-speed"
  | "pie-speed"
  | "bakery-price"
  | "deli-price"
  | "cafe-price"
  | "stall-price"
  | "pen-speed"
  | "orchard-speed"
  | "cake-speed"
  | "coop-speed"
  | CrewUpgradeId
  | MarketingUpgradeId;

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
  readonly kind: "field" | "pen" | "orchard" | "coop";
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

/** One product a counter sells, from its own pile, once `site` is open. */
export interface CounterProduct {
  readonly product: ProductKind;
  readonly pile: PadPileId;
  readonly site: SiteId;
}

export interface CounterSpec {
  readonly id: CounterId;
  readonly products: readonly CounterProduct[];
  readonly body: Rect;
  readonly cashPile: CashPileId;
  readonly cashPad: Rect;
  readonly queue: readonly Readonly<Point>[];
  readonly entrance: Readonly<Point>;
  readonly exit: Readonly<Point>;
  readonly minWanted: number;
  readonly maxWanted: number;
}

export type PadSpec =
  | { readonly mode: "deposit"; readonly pile: PadPileId; readonly accepts: readonly ItemKind[]; readonly rect: Rect }
  | { readonly mode: "collect"; readonly pile: PadPileId; readonly rect: Rect };

export type WorkerCollect =
  | { readonly type: "harvest"; readonly item: ItemKind }
  | { readonly type: "pile"; readonly pile: PadPileId }
  /** Stock on the stand tables beyond STOCK_RESERVE, one table per trip. */
  | { readonly type: "surplus" };

export type WorkerDeliver =
  | { readonly type: "pile"; readonly pile: PadPileId }
  /** Each carried item goes to the packer intake for its kind. */
  | { readonly type: "packer" };

/** A helper's route: fill up at `collect`, empty out at `deliver`, repeat. */
export interface WorkerSpec {
  readonly id: WorkerId;
  readonly name: string;
  readonly collect: WorkerCollect;
  readonly deliver: WorkerDeliver;
}

export type UnlockEffect =
  | { readonly type: "open"; readonly sites: readonly SiteId[] }
  | { readonly type: "stackCapacity"; readonly capacity: number }
  | { readonly type: "machineSpeed"; readonly factor: number }
  | { readonly type: "price"; readonly product: ProductKind; readonly price: number }
  | { readonly type: "hire"; readonly worker: WorkerId }
  | { readonly type: "playerSpeed"; readonly speed: number }
  | { readonly type: "helperBoost"; readonly capacity: number; readonly speed: number }
  /** Every source that produces `item` yields `count` per harvest. */
  | { readonly type: "yield"; readonly item: ItemKind; readonly count: number }
  | { readonly type: "scooter"; readonly speed: number; readonly capacity: number };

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
  | { readonly type: "counterPrice"; readonly counter: CounterId }
  | { readonly type: "counterMarketing"; readonly counter: CounterId }
  /** Speeds up regrowth at every source that produces `item`, so one feed upgrade covers all pastures. */
  | { readonly type: "sourceSpeed"; readonly item: ItemKind }
  | { readonly type: "crew"; readonly worker: WorkerId };

export type UpgradeRequirement = { readonly type: "site"; readonly site: SiteId } | { readonly type: "unlock"; readonly unlock: UnlockId };

/**
 * A repeatable purchase: each level costs `baseCost * costGrowth^(level - 1)` and strengthens one thing.
 * Its pad is offered once the requirement is met and while the level is below the maximum.
 */
export interface UpgradeSpec {
  readonly id: UpgradeId;
  readonly label: string;
  readonly requires: UpgradeRequirement;
  readonly baseCost: number;
  readonly costGrowth: number;
  readonly pad: Rect;
  readonly effect: UpgradeEffect;
}

export const ITEM_KINDS: readonly ItemKind[] = [
  "wheat",
  "flour",
  "milk",
  "apple",
  "egg",
  "bread",
  "cheese",
  "sandwich",
  "juice",
  "pie",
  "cake",
  "bread-crate",
  "cheese-crate",
  "sandwich-crate",
  "juice-crate",
  "pie-crate",
  "cake-crate",
  "cash",
  "gold",
];

/** Wallet value of one collected bill or bar. */
export const CASH_VALUES: Partial<Record<ItemKind, number>> = { cash: 1, gold: 10 };
export const GOLD_VALUE = 10;

export const PRODUCT_PRICES: Record<ProductKind, number> = { bread: 4, cheese: 7, sandwich: 16, juice: 9, pie: 14, cake: 24 };

export const CRATES: Record<ProductKind, CrateKind> = {
  bread: "bread-crate",
  cheese: "cheese-crate",
  sandwich: "sandwich-crate",
  juice: "juice-crate",
  pie: "pie-crate",
  cake: "cake-crate",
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
// The stock runner leaves this many of each product on a stand table so customers are never turned away.
export const STOCK_RESERVE = 8;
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
// much faster too, and a counter's price level charges 1 + (n - 1) * PRICE_PER_LEVEL times its price.
export const STATION_SPEED_PER_LEVEL = 0.5;
export const PRICE_PER_LEVEL = 0.25;
// Each marketing level brings customers 1 + (n - 1) * TRAFFIC_PER_LEVEL times as often, each wanting
// up to (n - 1) more items.
export const TRAFFIC_PER_LEVEL = 0.4;
// Buying a marketing level sends this many shoppers at once, so the new signs visibly pull a crowd.
export const MARKETING_RUSH_CUSTOMERS = 3;
// Each crew level adds this much carrying capacity to every helper on the route, and every second level
// adds another helper, so level 5 runs three helpers.
export const CREW_CAPACITY_PER_LEVEL = 2;
export const CREW_LEVELS_PER_HELPER = 2;

export const WORKER_SPEED = 3.6;
export const WORKER_CAPACITY = 6;
export const WORKER_ACTION_SECONDS = 0.15;
// Workers stop this far from a plant, cow or tree to harvest it instead of standing on it.
export const WORKER_REACH = 0.7;

export const CUSTOMER_SPEED = 3;
export const CUSTOMER_SPAWN_SECONDS = 2.5;
export const CUSTOMER_TAKE_SECONDS = 0.18;
export const CUSTOMER_PAY_SECONDS = 0.05;
export const MAX_QUEUE = 4;
// Customers in a queue look at their counter, which is toward -z.
export const COUNTER_FACING = Math.PI;

// Orders ask for a pile of one product against the clock and pay this multiple of its shop price in gold.
export const ORDER_BONUS = 2.5;
export const MIN_ORDER_SIZE = 8;
export const MAX_ORDER_SIZE = 16;
export const ORDER_SECONDS_BASE = 45;
export const ORDER_SECONDS_PER_ITEM = 4;
export const ORDER_GAP_SECONDS = 8;

// A VIP shopper orders this multiple of a normal order and pays this multiple of the price, but only waits
// so long; out of patience, a VIP pays the plain price for whatever is already in hand and leaves.
export const VIP_CHANCE = 0.1;
export const VIP_ORDER_MULTIPLIER = 2;
export const VIP_PRICE_MULTIPLIER = 3;
export const VIP_PATIENCE_SECONDS = 40;

// While the game is closed, helpers earn this share of the recent income rate, for up to OFFLINE_CAP_SECONDS.
// The rate is an average over roughly INCOME_WINDOW_SECONDS of play. Short absences pay nothing.
export const OFFLINE_EFFICIENCY = 0.5;
export const OFFLINE_CAP_SECONDS = 2 * 60 * 60;
export const OFFLINE_MIN_SECONDS = 60;
export const INCOME_WINDOW_SECONDS = 120;

// Selling the farm pays floor(sqrt(cash earned this run / STAR_CASH_UNIT)) stars. Every star raises all
// prices by STAR_PRICE_BONUS and machine, helper and walking speed by STAR_SPEED_BONUS, for good.
export const STAR_CASH_UNIT = 5000;
export const STAR_PRICE_BONUS = 0.1;
export const STAR_SPEED_BONUS = 0.05;
// The player stands on the sell pad this long before the sale is offered, so it cannot happen by accident.
export const SELL_HOLD_SECONDS = 1.5;
export const SELL_FARM_PAD: Rect = { x: -3.4, z: -1.6, halfWidth: 0.9, halfDepth: 0.9 };

export const WORLD_BOUNDS: Rect = { x: 6, z: 2.7, halfWidth: 28, halfDepth: 11.3 };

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
  "pen-2": {
    id: "pen-2",
    kind: "pen",
    produce: "milk",
    center: { x: 11.6, z: -7.4 },
    columns: 2,
    rows: 1,
    spacing: 2.2,
    regrowSeconds: 6,
    harvestRadius: 1.5,
    yieldHeight: 1,
  },
  orchard: {
    id: "orchard",
    kind: "orchard",
    produce: "apple",
    center: { x: 28, z: -5 },
    columns: 3,
    rows: 2,
    spacing: 2.6,
    regrowSeconds: 7,
    harvestRadius: 1.6,
    yieldHeight: 1.6,
  },
  coop: {
    id: "coop",
    kind: "coop",
    produce: "egg",
    center: { x: -17.3, z: 11 },
    columns: 3,
    rows: 2,
    spacing: 1.4,
    regrowSeconds: 6,
    harvestRadius: 1.1,
    yieldHeight: 0.4,
  },
};

// Hens peck around an open patch with their house along its south edge, which blocks the player like a wall.
export const COOP_AREA: Rect = { x: -17.3, z: 11.6, halfWidth: 2.6, halfDepth: 2 };
export const COOP_HOUSE: Rect = { x: -17.3, z: 13, halfWidth: 1.1, halfDepth: 0.55 };

export const PEN_AREAS: Record<PenId, Rect> = {
  pen: { x: 17, z: -5, halfWidth: 2.6, halfDepth: 2.1 },
  "pen-2": { x: 11.6, z: -7.4, halfWidth: 2.2, halfDepth: 1.2 },
};
const FENCE_THICKNESS = 0.08;

// Pens are fenced on three sides and open to the south, toward the press.
function southOpenFences(area: Rect): readonly Rect[] {
  return [
    { x: area.x, z: area.z - area.halfDepth, halfWidth: area.halfWidth, halfDepth: FENCE_THICKNESS },
    { x: area.x - area.halfWidth, z: area.z, halfWidth: FENCE_THICKNESS, halfDepth: area.halfDepth },
    { x: area.x + area.halfWidth, z: area.z, halfWidth: FENCE_THICKNESS, halfDepth: area.halfDepth },
  ];
}

export const PEN_FENCES: Record<PenId, readonly Rect[]> = {
  pen: southOpenFences(PEN_AREAS.pen),
  "pen-2": southOpenFences(PEN_AREAS["pen-2"]),
};

function singleRecipe(item: ItemKind, pile: PadPileId, output: ItemKind): readonly Recipe[] {
  return [{ inputs: [{ item, pile, count: 1 }], output }];
}

function crateRecipe(product: ProductKind, pile: PadPileId): Recipe {
  return { inputs: [{ item: product, pile, count: CRATE_SIZE }], output: CRATES[product] };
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
      crateRecipe("bread", "pack-bread"),
      crateRecipe("cheese", "pack-cheese"),
      crateRecipe("sandwich", "pack-sandwich"),
      crateRecipe("juice", "pack-juice"),
      crateRecipe("pie", "pack-pie"),
      crateRecipe("cake", "pack-cake"),
    ],
    body: { x: -15, z: -4, halfWidth: 2.2, halfDepth: 0.7 },
    outputPile: "packer-out",
    secondsPerItem: 1.5,
  },
  juicer: {
    id: "juicer",
    recipes: singleRecipe("apple", "juicer-in", "juice"),
    body: { x: 25.5, z: 1.2, halfWidth: 0.9, halfDepth: 0.8 },
    outputPile: "juicer-out",
    secondsPerItem: 1.2,
  },
  "pie-oven": {
    id: "pie-oven",
    recipes: [
      {
        inputs: [
          { item: "apple", pile: "pie-apple", count: 1 },
          { item: "flour", pile: "pie-flour", count: 1 },
        ],
        output: "pie",
      },
    ],
    body: { x: 31, z: 1.2, halfWidth: 1.1, halfDepth: 0.9 },
    outputPile: "pie-out",
    secondsPerItem: 2,
  },
  "cake-oven": {
    id: "cake-oven",
    recipes: [
      {
        inputs: [
          { item: "egg", pile: "cake-egg", count: 1 },
          { item: "flour", pile: "cake-flour", count: 1 },
          { item: "milk", pile: "cake-milk", count: 1 },
        ],
        output: "cake",
      },
    ],
    body: { x: -10.5, z: 9.7, halfWidth: 1.1, halfDepth: 0.9 },
    outputPile: "cake-out",
    secondsPerItem: 2.2,
  },
};

/** The truck parks across this bay; it blocks the player only while parked. */
export const TRUCK_BAY: Rect = { x: -17.6, z: 3.5, halfWidth: 2.8, halfDepth: 0.9 };
export const DOCK_CASH_PAD: Rect = { x: -13.8, z: 6, halfWidth: 0.9, halfDepth: 0.9 };

/** Where the player hands in orders; the reward lands on the cash pad beside it. */
export const ORDER_PAD: Rect = { x: -1.8, z: 3.2, halfWidth: 0.9, halfDepth: 0.9 };
export const ORDER_SIGN: Readonly<Point> = { x: -1.8, z: 1.95 };
export const BOARD_CASH_PAD: Rect = { x: -3.2, z: 5.2, halfWidth: 0.9, halfDepth: 0.9 };

/** Standing here empties the stack into the bin beside it, top item first. */
export const TRASH_PAD: Rect = { x: 1.7, z: -1.5, halfWidth: 0.8, halfDepth: 0.8 };
export const TRASH_BIN: Readonly<Point> = { x: 3.1, z: -1.5 };
// The player stands on the pad this long before it starts emptying, so walking across it throws nothing away.
export const TRASH_HOLD_SECONDS = 0.5;

function queueDown(x: number, firstZ: number): readonly Readonly<Point>[] {
  return Array.from({ length: MAX_QUEUE }, (_, index) => ({ x, z: firstZ + index * 1.2 }));
}

export const COUNTERS: Record<CounterId, CounterSpec> = {
  bakery: {
    id: "bakery",
    products: [
      { product: "bread", pile: "bakery", site: "bakery" },
      { product: "pie", pile: "bakery-pie", site: "pie-oven" },
    ],
    body: { x: 6, z: 3, halfWidth: 1.65, halfDepth: 0.55 },
    cashPile: "bakery-cash",
    cashPad: { x: 9.3, z: 3, halfWidth: 0.9, halfDepth: 0.9 },
    queue: queueDown(6, 4.3),
    // Bakery customers come and go along the west edge, clear of the kitchen and the field.
    entrance: { x: -26, z: 9 },
    exit: { x: -26, z: 9.5 },
    minWanted: 2,
    maxWanted: 4,
  },
  deli: {
    id: "deli",
    products: [{ product: "cheese", pile: "deli", site: "deli" }],
    body: { x: 17, z: 6, halfWidth: 1.65, halfDepth: 0.55 },
    cashPile: "deli-cash",
    cashPad: { x: 20.3, z: 6, halfWidth: 0.9, halfDepth: 0.9 },
    queue: queueDown(17, 7.3),
    entrance: { x: 18.5, z: 17 },
    exit: { x: 15.5, z: 17 },
    minWanted: 1,
    maxWanted: 3,
  },
  cafe: {
    id: "cafe",
    products: [
      { product: "sandwich", pile: "cafe", site: "cafe" },
      { product: "cake", pile: "cafe-cake", site: "cake-oven" },
    ],
    body: { x: 8, z: 11.5, halfWidth: 1.65, halfDepth: 0.55 },
    cashPile: "cafe-cash",
    cashPad: { x: 4.7, z: 11.5, halfWidth: 0.9, halfDepth: 0.9 },
    // The cafe sits near the south edge, so its line runs sideways along the counter.
    queue: [
      { x: 8, z: 12.9 },
      { x: 9.3, z: 13.1 },
      { x: 10.6, z: 13.3 },
      { x: 11.9, z: 13.5 },
    ],
    entrance: { x: 13, z: 17 },
    exit: { x: 11, z: 17 },
    minWanted: 1,
    maxWanted: 2,
  },
  stall: {
    id: "stall",
    products: [{ product: "juice", pile: "stall", site: "stall" }],
    body: { x: 26, z: 8, halfWidth: 1.65, halfDepth: 0.55 },
    cashPile: "stall-cash",
    cashPad: { x: 22.8, z: 8, halfWidth: 0.9, halfDepth: 0.9 },
    queue: queueDown(26, 9.3),
    entrance: { x: 28, z: 17 },
    exit: { x: 24.5, z: 17 },
    minWanted: 1,
    maxWanted: 3,
  },
};

/** The counter that sells each product. */
export const PRODUCT_COUNTERS: Record<ProductKind, CounterId> = {
  bread: "bakery",
  pie: "bakery",
  cheese: "deli",
  sandwich: "cafe",
  juice: "stall",
  cake: "cafe",
};

const PAD_HALF_SIZE = 0.75;
const PURCHASE_PAD_HALF_SIZE = 0.9;

function padRect(x: number, z: number, halfSize = PAD_HALF_SIZE): Rect {
  return { x, z, halfWidth: halfSize, halfDepth: halfSize };
}

function dropPad(pile: PadPileId, accepts: readonly ItemKind[], x: number, z: number): PadSpec {
  return { mode: "deposit", pile, accepts, rect: padRect(x, z) };
}

function takePad(pile: PadPileId, x: number, z: number): PadSpec {
  return { mode: "collect", pile, rect: padRect(x, z) };
}

export const PADS: Record<PadPileId, PadSpec> = {
  "mill-in": dropPad("mill-in", ["wheat"], -2.2, -3.6),
  "mill-out": takePad("mill-out", 0.2, -3.6),
  "oven-in": dropPad("oven-in", ["flour"], 4.8, -3.6),
  "oven-out": takePad("oven-out", 7.2, -3.6),
  "press-in": dropPad("press-in", ["milk"], 15.8, 2.6),
  "press-out": takePad("press-out", 18.2, 2.6),
  "kitchen-bread": dropPad("kitchen-bread", ["bread"], -3.4, 12.6),
  "kitchen-cheese": dropPad("kitchen-cheese", ["cheese"], -1, 12.6),
  "kitchen-out": takePad("kitchen-out", 1.4, 12.6),
  "juicer-in": dropPad("juicer-in", ["apple"], 24.3, 3.3),
  "juicer-out": takePad("juicer-out", 26.7, 3.3),
  "pie-apple": dropPad("pie-apple", ["apple"], 28.4, 3.3),
  "pie-flour": dropPad("pie-flour", ["flour"], 30.2, 3.3),
  "pie-out": takePad("pie-out", 32.2, 3.3),
  "cake-egg": dropPad("cake-egg", ["egg"], -13, 12.8),
  "cake-flour": dropPad("cake-flour", ["flour"], -11.3, 12.8),
  "cake-milk": dropPad("cake-milk", ["milk"], -9.6, 12.8),
  "cake-out": takePad("cake-out", -7.9, 12.8),
  bakery: dropPad("bakery", ["bread"], 6, 1.4),
  "bakery-pie": dropPad("bakery-pie", ["pie"], 4.3, 1.4),
  deli: dropPad("deli", ["cheese"], 17, 4.4),
  cafe: dropPad("cafe", ["sandwich"], 7.3, 9.9),
  "cafe-cake": dropPad("cafe-cake", ["cake"], 9.1, 9.9),
  stall: dropPad("stall", ["juice"], 26, 6.4),
  "pack-bread": dropPad("pack-bread", ["bread"], -16.6, -1.3),
  "pack-cheese": dropPad("pack-cheese", ["cheese"], -15, -1.3),
  "pack-sandwich": dropPad("pack-sandwich", ["sandwich"], -13.4, -1.3),
  "pack-juice": dropPad("pack-juice", ["juice"], -16.6, -6.8),
  "pack-pie": dropPad("pack-pie", ["pie"], -13.4, -6.8),
  "pack-cake": dropPad("pack-cake", ["cake"], -19.8, -6.8),
  "packer-out": takePad("packer-out", -11.4, -1.3),
  dock: dropPad("dock", Object.values(CRATES), -13.8, 3.5),
};

export const PILE_IDS: readonly PileId[] = [
  ...(Object.keys(PADS) as PadPileId[]),
  "bakery-cash",
  "deli-cash",
  "cafe-cash",
  "stall-cash",
  "dock-cash",
  "board-cash",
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
  "juicer-in": "juicer",
  "juicer-out": "juicer",
  "pie-apple": "pie-oven",
  "pie-flour": "pie-oven",
  "pie-out": "pie-oven",
  "cake-egg": "cake-oven",
  "cake-flour": "cake-oven",
  "cake-milk": "cake-oven",
  "cake-out": "cake-oven",
  bakery: "bakery",
  "bakery-pie": "pie-oven",
  deli: "deli",
  cafe: "cafe",
  "cafe-cake": "cake-oven",
  stall: "stall",
  "pack-bread": "packer",
  "pack-cheese": "packer",
  "pack-sandwich": "packer",
  "pack-juice": "packer",
  "pack-pie": "packer",
  "pack-cake": "packer",
  "packer-out": "packer",
  dock: "dock",
  "bakery-cash": "bakery",
  "deli-cash": "deli",
  "cafe-cash": "cafe",
  "stall-cash": "stall",
  "dock-cash": "dock",
  "board-cash": "board",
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
  "juicer-in": { x: 23.75, z: 1.4 },
  "juicer-out": { x: 27.25, z: 1.4 },
  "pie-apple": { x: 28.95, z: 0.6 },
  "pie-flour": { x: 29, z: 1.9 },
  "pie-out": { x: 32.95, z: 1.2 },
  "cake-egg": { x: -13, z: 11.4 },
  "cake-flour": { x: -11.3, z: 11.4 },
  "cake-milk": { x: -9.6, z: 11.4 },
  "cake-out": { x: -7.9, z: 11.4 },
  bakery: { x: 6.8, z: COUNTERS.bakery.body.z },
  "bakery-pie": { x: 5.1, z: COUNTERS.bakery.body.z },
  deli: { x: COUNTERS.deli.body.x, z: COUNTERS.deli.body.z },
  cafe: { x: 7.2, z: COUNTERS.cafe.body.z },
  "cafe-cake": { x: 9.05, z: COUNTERS.cafe.body.z },
  stall: { x: COUNTERS.stall.body.x, z: COUNTERS.stall.body.z },
  "pack-bread": { x: -16.6, z: -2.75 },
  "pack-cheese": { x: -15, z: -2.75 },
  "pack-sandwich": { x: -13.4, z: -2.75 },
  "pack-juice": { x: -16.6, z: -5.3 },
  "pack-pie": { x: -13.4, z: -5.3 },
  "pack-cake": { x: -19.8, z: -5.3 },
  "packer-out": { x: -11.9, z: -4 },
  // The truck bed, while the truck is parked.
  dock: { x: -16.9, z: TRUCK_BAY.z },
  "bakery-cash": { x: COUNTERS.bakery.cashPad.x, z: COUNTERS.bakery.cashPad.z },
  "deli-cash": { x: COUNTERS.deli.cashPad.x, z: COUNTERS.deli.cashPad.z },
  "cafe-cash": { x: COUNTERS.cafe.cashPad.x, z: COUNTERS.cafe.cashPad.z },
  "stall-cash": { x: COUNTERS.stall.cashPad.x, z: COUNTERS.stall.cashPad.z },
  "dock-cash": { x: DOCK_CASH_PAD.x, z: DOCK_CASH_PAD.z },
  "board-cash": { x: BOARD_CASH_PAD.x, z: BOARD_CASH_PAD.z },
};

/** Where collected money waits: one pad and pile per counter, plus the truck dock and the order board. */
export const CASH_PADS: readonly { readonly site: SiteId; readonly pile: CashPileId; readonly rect: Rect }[] = [
  ...Object.values(COUNTERS).map((counter) => ({ site: counter.id, pile: counter.cashPile, rect: counter.cashPad })),
  { site: "dock", pile: "dock-cash", rect: DOCK_CASH_PAD },
  { site: "board", pile: "board-cash", rect: BOARD_CASH_PAD },
];

export const STARTING_SITES: readonly SiteId[] = ["field-1", "mill", "oven", "bakery"];

export const WORKERS: Record<WorkerId, WorkerSpec> = {
  farmhand: {
    id: "farmhand",
    name: "FARMHAND",
    collect: { type: "harvest", item: "wheat" },
    deliver: { type: "pile", pile: "mill-in" },
  },
  miller: {
    id: "miller",
    name: "MILLER",
    collect: { type: "pile", pile: "mill-out" },
    deliver: { type: "pile", pile: "oven-in" },
  },
  "baker-runner": {
    id: "baker-runner",
    name: "RUNNER",
    collect: { type: "pile", pile: "oven-out" },
    deliver: { type: "pile", pile: "bakery" },
  },
  milker: {
    id: "milker",
    name: "MILKER",
    collect: { type: "harvest", item: "milk" },
    deliver: { type: "pile", pile: "press-in" },
  },
  "deli-runner": {
    id: "deli-runner",
    name: "CHEESE RUNNER",
    collect: { type: "pile", pile: "press-out" },
    deliver: { type: "pile", pile: "deli" },
  },
  "bread-courier": {
    id: "bread-courier",
    name: "BREAD COURIER",
    collect: { type: "pile", pile: "oven-out" },
    deliver: { type: "pile", pile: "kitchen-bread" },
  },
  "cheese-courier": {
    id: "cheese-courier",
    name: "CHEESE COURIER",
    collect: { type: "pile", pile: "press-out" },
    deliver: { type: "pile", pile: "kitchen-cheese" },
  },
  "chef-runner": {
    id: "chef-runner",
    name: "CAFE RUNNER",
    collect: { type: "pile", pile: "kitchen-out" },
    deliver: { type: "pile", pile: "cafe" },
  },
  loader: {
    id: "loader",
    name: "LOADER",
    collect: { type: "pile", pile: "packer-out" },
    deliver: { type: "pile", pile: "dock" },
  },
  picker: {
    id: "picker",
    name: "PICKER",
    collect: { type: "harvest", item: "apple" },
    deliver: { type: "pile", pile: "juicer-in" },
  },
  "juice-runner": {
    id: "juice-runner",
    name: "JUICE RUNNER",
    collect: { type: "pile", pile: "juicer-out" },
    deliver: { type: "pile", pile: "stall" },
  },
  "pie-runner": {
    id: "pie-runner",
    name: "PIE RUNNER",
    collect: { type: "pile", pile: "pie-out" },
    deliver: { type: "pile", pile: "bakery-pie" },
  },
  "stock-runner": {
    id: "stock-runner",
    name: "STOCK RUNNER",
    collect: { type: "surplus" },
    deliver: { type: "packer" },
  },
  "egg-collector": {
    id: "egg-collector",
    name: "EGG COLLECTOR",
    collect: { type: "harvest", item: "egg" },
    deliver: { type: "pile", pile: "cake-egg" },
  },
  "cake-runner": {
    id: "cake-runner",
    name: "CAKE RUNNER",
    collect: { type: "pile", pile: "cake-out" },
    deliver: { type: "pile", pile: "cafe-cake" },
  },
  "pie-picker": {
    id: "pie-picker",
    name: "PIE PICKER",
    collect: { type: "harvest", item: "apple" },
    deliver: { type: "pile", pile: "pie-apple" },
  },
  "pie-flour-courier": {
    id: "pie-flour-courier",
    name: "PIE FLOUR COURIER",
    collect: { type: "pile", pile: "mill-out" },
    deliver: { type: "pile", pile: "pie-flour" },
  },
  "cake-flour-courier": {
    id: "cake-flour-courier",
    name: "CAKE FLOUR COURIER",
    collect: { type: "pile", pile: "mill-out" },
    deliver: { type: "pile", pile: "cake-flour" },
  },
  "cake-milker": {
    id: "cake-milker",
    name: "CAKE MILKER",
    collect: { type: "harvest", item: "milk" },
    deliver: { type: "pile", pile: "cake-milk" },
  },
};

/** Where each helper is hired. Once hired, the same spot sells that route's crew levels. */
const HIRE_PADS: Record<WorkerId, Rect> = {
  farmhand: padRect(-7, -7.2, PURCHASE_PAD_HALF_SIZE),
  miller: padRect(2.5, -6.4, PURCHASE_PAD_HALF_SIZE),
  "baker-runner": padRect(9.6, -1.2, PURCHASE_PAD_HALF_SIZE),
  milker: padRect(12.5, -5, PURCHASE_PAD_HALF_SIZE),
  "deli-runner": padRect(21, 2.6, PURCHASE_PAD_HALF_SIZE),
  "bread-courier": padRect(-5.5, 12.8, PURCHASE_PAD_HALF_SIZE),
  "cheese-courier": padRect(14, 10.5, PURCHASE_PAD_HALF_SIZE),
  "chef-runner": padRect(3.6, 13.4, PURCHASE_PAD_HALF_SIZE),
  loader: padRect(-18.8, -1.3, PURCHASE_PAD_HALF_SIZE),
  picker: padRect(33, -5, PURCHASE_PAD_HALF_SIZE),
  "juice-runner": padRect(29.5, 5.5, PURCHASE_PAD_HALF_SIZE),
  "pie-runner": padRect(33, 5.5, PURCHASE_PAD_HALF_SIZE),
  "stock-runner": padRect(-11.1, -6.8, PURCHASE_PAD_HALF_SIZE),
  "egg-collector": padRect(-21, 11.2, PURCHASE_PAD_HALF_SIZE),
  "cake-runner": padRect(-6.6, 8.6, PURCHASE_PAD_HALF_SIZE),
  "pie-picker": padRect(24.6, -3.2, PURCHASE_PAD_HALF_SIZE),
  "pie-flour-courier": padRect(31.4, 7.2, PURCHASE_PAD_HALF_SIZE),
  "cake-flour-courier": padRect(-12.2, 6.9, PURCHASE_PAD_HALF_SIZE),
  "cake-milker": padRect(-8.6, 7.6, PURCHASE_PAD_HALF_SIZE),
};

function hire(worker: WorkerId, cost: number, requires: UnlockId): UnlockSpec {
  return {
    id: worker,
    label: `HIRE ${WORKERS[worker].name}`,
    cost,
    pad: HIRE_PADS[worker],
    requires,
    effect: { type: "hire", worker },
  };
}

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
  farmhand: hire("farmhand", 80, "basket"),
  "fast-machines": {
    id: "fast-machines",
    label: "FAST MACHINES",
    cost: 120,
    pad: padRect(2.5, -3.6),
    requires: "field-2",
    effect: { type: "machineSpeed", factor: 0.5 },
  },
  miller: hire("miller", 100, "farmhand"),
  "baker-runner": hire("baker-runner", 100, "farmhand"),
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
  milker: hire("milker", 150, "cheese-press"),
  "deli-runner": hire("deli-runner", 150, "cheese-press"),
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
  scooter: {
    id: "scooter",
    label: "SCOOTER",
    cost: 500,
    pad: padRect(3.6, 7.6, PURCHASE_PAD_HALF_SIZE),
    requires: "fast-legs",
    effect: { type: "scooter", speed: 9.5, capacity: 60 },
  },
  "sandwich-shop": {
    id: "sandwich-shop",
    label: "SANDWICH SHOP",
    cost: 400,
    pad: padRect(-2, 10.5, 1.2),
    requires: "cheese-press",
    effect: { type: "open", sites: ["kitchen", "cafe"] },
  },
  "bread-courier": hire("bread-courier", 300, "sandwich-shop"),
  "cheese-courier": hire("cheese-courier", 300, "sandwich-shop"),
  "chef-runner": hire("chef-runner", 300, "sandwich-shop"),
  "milk-buckets": {
    id: "milk-buckets",
    label: "BIG BUCKETS",
    cost: 300,
    pad: padRect(21, -2, PURCHASE_PAD_HALF_SIZE),
    requires: "cheese-press",
    effect: { type: "yield", item: "milk", count: 2 },
  },
  "cow-pen-2": {
    id: "cow-pen-2",
    label: "NEW PASTURE",
    cost: 500,
    pad: padRect(PEN_AREAS["pen-2"].x, PEN_AREAS["pen-2"].z, 1.2),
    requires: "milk-buckets",
    effect: { type: "open", sites: ["pen-2"] },
  },
  "packing-house": {
    id: "packing-house",
    label: "PACKING HOUSE",
    cost: 500,
    pad: padRect(-15, -4, 1.2),
    requires: "cheese-press",
    effect: { type: "open", sites: ["packer", "dock"] },
  },
  loader: hire("loader", 400, "packing-house"),
  "stock-runner": hire("stock-runner", 450, "loader"),
  "order-board": {
    id: "order-board",
    label: "ORDER BOARD",
    cost: 250,
    pad: ORDER_PAD,
    requires: "cheese-press",
    effect: { type: "open", sites: ["board"] },
  },
  orchard: {
    id: "orchard",
    label: "APPLE ORCHARD",
    cost: 700,
    pad: padRect(28, -5, 1.2),
    requires: "packing-house",
    effect: { type: "open", sites: ["orchard", "juicer", "stall"] },
  },
  picker: hire("picker", 400, "orchard"),
  "juice-runner": hire("juice-runner", 400, "orchard"),
  "pie-oven": {
    id: "pie-oven",
    label: "PIE OVEN",
    cost: 600,
    pad: padRect(31, 1.2, 1.2),
    requires: "orchard",
    effect: { type: "open", sites: ["pie-oven"] },
  },
  "pie-runner": hire("pie-runner", 400, "pie-oven"),
  "chicken-coop": {
    id: "chicken-coop",
    label: "CHICKEN COOP",
    cost: 900,
    pad: padRect(COOP_AREA.x, SOURCES.coop.center.z, 1.2),
    requires: "sandwich-shop",
    effect: { type: "open", sites: ["coop", "cake-oven"] },
  },
  "egg-collector": hire("egg-collector", 450, "chicken-coop"),
  "cake-runner": hire("cake-runner", 450, "chicken-coop"),
  "pie-picker": hire("pie-picker", 400, "pie-oven"),
  "pie-flour-courier": hire("pie-flour-courier", 400, "pie-oven"),
  "cake-flour-courier": hire("cake-flour-courier", 450, "chicken-coop"),
  "cake-milker": hire("cake-milker", 450, "chicken-coop"),
};

function stationUpgrade(id: UpgradeId, label: string, station: StationId, baseCost: number, pad: Rect): UpgradeSpec {
  return { id, label, requires: { type: "site", site: station }, baseCost, costGrowth: 1.8, pad, effect: { type: "stationSpeed", station } };
}

function priceUpgrade(id: UpgradeId, label: string, counter: CounterId, baseCost: number, pad: Rect): UpgradeSpec {
  return { id, label, requires: { type: "site", site: counter }, baseCost, costGrowth: 2, pad, effect: { type: "counterPrice", counter } };
}

function marketingUpgrade(counter: CounterId, label: string, baseCost: number, pad: Rect): UpgradeSpec {
  return {
    id: `${counter}-marketing`,
    label,
    requires: { type: "site", site: counter },
    baseCost,
    costGrowth: 2,
    pad,
    effect: { type: "counterMarketing", counter },
  };
}

function feedUpgrade(id: UpgradeId, label: string, source: SourceId, baseCost: number, pad: Rect): UpgradeSpec {
  const effect: UpgradeEffect = { type: "sourceSpeed", item: SOURCES[source].produce };
  return { id, label, requires: { type: "site", site: source }, baseCost, costGrowth: 1.8, pad, effect };
}

const CREW_BASE_COST = 200;

/** Sold on the helper's hire pad once the helper is hired. */
function crewUpgrade(worker: WorkerId): UpgradeSpec {
  return {
    id: `${worker}-crew`,
    label: `${WORKERS[worker].name} CREW`,
    requires: { type: "unlock", unlock: worker },
    baseCost: CREW_BASE_COST,
    costGrowth: 1.8,
    pad: HIRE_PADS[worker],
    effect: { type: "crew", worker },
  };
}

export const UPGRADES: Record<UpgradeId, UpgradeSpec> = {
  "mill-speed": stationUpgrade("mill-speed", "MILL", "mill", 80, padRect(-4.4, -7.2)),
  "oven-speed": stationUpgrade("oven-speed", "OVEN", "oven", 100, padRect(9.8, -3.6)),
  "press-speed": stationUpgrade("press-speed", "PRESS", "press", 150, padRect(20.6, 0.5)),
  "kitchen-speed": stationUpgrade("kitchen-speed", "KITCHEN", "kitchen", 250, padRect(-5.2, 10.5)),
  "cake-speed": stationUpgrade("cake-speed", "CAKE OVEN", "cake-oven", 400, padRect(-14, 8.4)),
  "coop-speed": feedUpgrade("coop-speed", "CHICKEN FEED", "coop", 350, padRect(-21, 9)),
  "juicer-speed": stationUpgrade("juicer-speed", "JUICER", "juicer", 300, padRect(23.4, -1)),
  "pie-speed": stationUpgrade("pie-speed", "PIE OVEN", "pie-oven", 350, padRect(33.2, -1)),
  "bakery-price": priceUpgrade("bakery-price", "BAKERY PRICES", "bakery", 120, padRect(9.3, 5.2)),
  "deli-price": priceUpgrade("deli-price", "DELI PRICES", "deli", 200, padRect(20.3, 8.2)),
  "cafe-price": priceUpgrade("cafe-price", "CAFE PRICES", "cafe", 350, padRect(4.7, 9.6)),
  "stall-price": priceUpgrade("stall-price", "JUICE PRICES", "stall", 300, padRect(29.6, 8.3)),
  "bakery-marketing": marketingUpgrade("bakery", "BAKERY MARKETING", 100, padRect(9.3, 7.2)),
  "deli-marketing": marketingUpgrade("deli", "DELI MARKETING", 180, padRect(20.3, 10.2)),
  "cafe-marketing": marketingUpgrade("cafe", "CAFE MARKETING", 300, padRect(11.2, 9.8)),
  "stall-marketing": marketingUpgrade("stall", "JUICE MARKETING", 260, padRect(29.6, 10.3)),
  "pen-speed": feedUpgrade("pen-speed", "COW FEED", "pen", 150, padRect(13.2, -2.4)),
  "orchard-speed": feedUpgrade("orchard-speed", "FERTILIZER", "orchard", 300, padRect(23.2, -5)),
  "farmhand-crew": crewUpgrade("farmhand"),
  "miller-crew": crewUpgrade("miller"),
  "baker-runner-crew": crewUpgrade("baker-runner"),
  "milker-crew": crewUpgrade("milker"),
  "deli-runner-crew": crewUpgrade("deli-runner"),
  "bread-courier-crew": crewUpgrade("bread-courier"),
  "cheese-courier-crew": crewUpgrade("cheese-courier"),
  "chef-runner-crew": crewUpgrade("chef-runner"),
  "loader-crew": crewUpgrade("loader"),
  "picker-crew": crewUpgrade("picker"),
  "juice-runner-crew": crewUpgrade("juice-runner"),
  "pie-runner-crew": crewUpgrade("pie-runner"),
  "stock-runner-crew": crewUpgrade("stock-runner"),
  "egg-collector-crew": crewUpgrade("egg-collector"),
  "cake-runner-crew": crewUpgrade("cake-runner"),
  "pie-picker-crew": crewUpgrade("pie-picker"),
  "pie-flour-courier-crew": crewUpgrade("pie-flour-courier"),
  "cake-flour-courier-crew": crewUpgrade("cake-flour-courier"),
  "cake-milker-crew": crewUpgrade("cake-milker"),
};
