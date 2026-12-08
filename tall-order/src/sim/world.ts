import {
  BASE_STACK_CAPACITY,
  CASH_PADS,
  CASH_TRANSFER_SECONDS,
  CASH_VALUES,
  COOP_HOUSE,
  COUNTERS,
  COUNTER_FACING,
  CRATES,
  CRATE_PREMIUM,
  CRATE_SIZE,
  CREW_CAPACITY_PER_LEVEL,
  CREW_LEVELS_PER_HELPER,
  CUSTOMER_PAY_SECONDS,
  CUSTOMER_SPAWN_SECONDS,
  CUSTOMER_SPEED,
  CUSTOMER_TAKE_SECONDS,
  GOLD_VALUE,
  INCOME_WINDOW_SECONDS,
  ITEM_TRANSFER_SECONDS,
  MACHINE_HEIGHT,
  MAX_ORDER_SIZE,
  MARKETING_RUSH_CUSTOMERS,
  MAX_QUEUE,
  MAX_UPGRADE_LEVEL,
  MIN_ORDER_SIZE,
  MIN_TRANSFER_SECONDS,
  ORDER_BONUS,
  ORDER_GAP_SECONDS,
  ORDER_PAD,
  ORDER_SECONDS_BASE,
  ORDER_SECONDS_PER_ITEM,
  ORDER_SIGN,
  PADS,
  PEN_FENCES,
  PILE_CAPACITY,
  PILE_IDS,
  PILE_SITES,
  PLAYER_ACCELERATION,
  PLAYER_RADIUS,
  PLAYER_SPEED,
  PLAYER_START,
  PRICE_PER_LEVEL,
  PRODUCT_COUNTERS,
  PRODUCT_PRICES,
  PURCHASE_PAYMENT_SECONDS,
  SELL_FARM_PAD,
  SELL_HOLD_SECONDS,
  SOURCES,
  STAR_CASH_UNIT,
  STAR_PRICE_BONUS,
  STAR_SPEED_BONUS,
  STARTING_SITES,
  STATIONS,
  STATION_SPEED_PER_LEVEL,
  STOCK_RESERVE,
  TRAFFIC_PER_LEVEL,
  TRANSFER_SPEEDUP,
  TRUCK_AWAY_SECONDS,
  TRUCK_BAY,
  TRUCK_CAPACITY,
  TRUCK_DRIVE_DISTANCE,
  TRUCK_DRIVE_SECONDS,
  TRUCK_IDLE_SECONDS,
  UNLOCKS,
  TRASH_BIN,
  TRASH_HOLD_SECONDS,
  TRASH_PAD,
  UPGRADES,
  VIP_CHANCE,
  VIP_ORDER_MULTIPLIER,
  VIP_PATIENCE_SECONDS,
  VIP_PRICE_MULTIPLIER,
  WORKERS,
  WORKER_ACTION_SECONDS,
  WORKER_CAPACITY,
  WORKER_REACH,
  WORKER_SPEED,
  WORLD_BOUNDS,
  type CounterId,
  type CounterProduct,
  type CounterSpec,
  type CrateKind,
  type ItemKind,
  type PadPileId,
  type PileId,
  type Point,
  type Point3,
  type ProductKind,
  type Rect,
  type SiteId,
  type SourceId,
  type StationId,
  type StationSpec,
  type UnlockId,
  type UnlockSpec,
  type UpgradeId,
  type UpgradeSpec,
  type WorkerId,
  type WorkerSpec,
} from "./layout.ts";

export interface Item {
  readonly id: number;
  readonly kind: ItemKind;
}

/** A wheat plant, a cow or an apple tree: it yields, then needs time before it yields again. */
export interface Producer {
  readonly source: SourceId;
  readonly position: Readonly<Point>;
  growth: number;
}

export interface Station {
  readonly spec: StationSpec;
  progress: number;
  working: boolean;
  /** Index of the recipe to try first next time, so a multi-recipe station takes turns. */
  nextRecipe: number;
}

/**
 * Seconds until the truck is back in its bay (0 while parked), seconds since a crate last went on, and how
 * many crates were on the bed last tick, which is how a new crate is noticed.
 */
export interface Truck {
  awaySeconds: number;
  idleSeconds: number;
  loadedCount: number;
}

/** A timed request at the order board for a pile of one product, paid in gold when filled. */
export interface Order {
  readonly product: ProductKind;
  readonly quantity: number;
  readonly rewardBars: number;
  delivered: number;
  secondsLeft: number;
}

export type CustomerState = "queueing" | "paying" | "leaving";

interface Mover {
  readonly position: Point;
  facing: number;
}

export interface Customer extends Mover {
  readonly id: number;
  readonly counter: CounterId;
  readonly product: ProductKind;
  readonly wants: number;
  readonly carried: number[];
  state: CustomerState;
  cashOwed: number;
  cooldown: number;
  /** A VIP orders big, pays VIP_PRICE_MULTIPLIER times the price and gives up after `patience` seconds in line. */
  readonly vip: boolean;
  patience: number;
}

export type WorkerMode = "collecting" | "delivering";

export interface Worker extends Mover {
  readonly id: number;
  readonly spec: WorkerSpec;
  readonly carried: number[];
  mode: WorkerMode;
  cooldown: number;
}

export interface Player extends Mover {
  readonly velocity: Point;
}

export type WorldEvent =
  | { readonly type: "spawn"; readonly itemId: number; readonly from: Point3 }
  | { readonly type: "remove"; readonly itemId: number; readonly toward: Point3 | "player" }
  | { readonly type: "pickup"; readonly stackSize: number }
  | { readonly type: "drop" }
  | { readonly type: "cash" }
  | { readonly type: "pay"; readonly at: Readonly<Point> }
  | { readonly type: "unlock"; readonly at: Readonly<Point> }
  | { readonly type: "sale" }
  | { readonly type: "truck" }
  | { readonly type: "order"; readonly outcome: "filled" | "missed" }
  | { readonly type: "vip"; readonly outcome: "arrived" | "left" }
  /** The player has held the sell pad long enough; the page asks before selling the farm for `stars`. */
  | { readonly type: "sell-farm"; readonly stars: number };

/**
 * Every item lives in exactly one container: the player's stack, a pile, or a customer's or worker's arms.
 * `events` collects what happened since the renderer last drained it, so it can animate spawns and removals.
 */
export interface World {
  readonly player: Player;
  readonly items: Map<number, Item>;
  readonly stack: number[];
  readonly piles: Record<PileId, number[]>;
  readonly producers: readonly Producer[];
  readonly stations: readonly Station[];
  readonly customers: Customer[];
  readonly workers: Worker[];
  readonly unlockPaid: Record<UnlockId, number>;
  readonly openSites: Set<SiteId>;
  readonly prices: Record<ProductKind, number>;
  readonly customerSpawnCooldown: Record<CounterId, number>;
  /** Items each harvest of a source yields. */
  readonly yields: Record<SourceId, number>;
  readonly truck: Truck;
  /** Current level of each repeatable upgrade, starting at 1. */
  readonly upgradeLevels: Record<UpgradeId, number>;
  /** Cash paid so far toward each upgrade's next level. */
  readonly upgradePaid: Record<UpgradeId, number>;
  readonly events: WorldEvent[];
  readonly random: () => number;
  order: Order | null;
  /** Seconds until the board posts its next order. */
  orderCooldown: number;
  wallet: number;
  stackCapacity: number;
  playerSpeed: number;
  workerCapacity: number;
  workerSpeed: number;
  machineFactor: number;
  actionCooldown: number;
  /** Consecutive pile transfers without a pause; each one makes the next faster. */
  transferStreak: number;
  /** The upgrade whose level was just bought; its pad takes no more cash until the player steps off it. */
  upgradeHold: UpgradeId | null;
  /** Seconds the player has stood on the trash pad; reset on stepping off. */
  trashHold: number;
  /** Seconds the player has stood on the sell-farm pad; reset on stepping off. */
  sellHold: number;
  /** Prestige stars kept from every farm sold so far. */
  stars: number;
  /** Cash value paid into cash piles this run, the basis for stars when the farm is sold. */
  runEarnings: number;
  /** Recent cash earned per second, averaged over about INCOME_WINDOW_SECONDS; drives offline earnings. */
  incomePerSecond: number;
  nextId: number;
}

const CUSTOMER_HAND_HEIGHT = 1.1;
const CUSTOMER_EXIT_HEIGHT = 0.8;
const ORDER_SIGN_HEIGHT = 1.5;
const TRASH_BIN_HEIGHT = 0.9;
// Shoppers sent by a marketing rush arrive this far apart, so the crowd reads as several people.
const RUSH_SPACING = 1.1;
const FACING_MIN_SPEED = 0.2;

/** The keys of a static lookup table, typed as its key union. */
export function idsOf<K extends string>(record: Readonly<Record<K, unknown>>): K[] {
  return Object.keys(record) as K[];
}

function recordOf<K extends string>(keys: readonly K[], value: number): Record<K, number> {
  const record = {} as Record<K, number>;
  for (const key of keys) record[key] = value;
  return record;
}

export function createWorld(seed: number): World {
  const producers: Producer[] = [];
  for (const source of Object.values(SOURCES)) {
    for (let row = 0; row < source.rows; row += 1) {
      for (let column = 0; column < source.columns; column += 1) {
        producers.push({
          source: source.id,
          position: {
            x: source.center.x + (column - (source.columns - 1) / 2) * source.spacing,
            z: source.center.z + (row - (source.rows - 1) / 2) * source.spacing,
          },
          growth: 1,
        });
      }
    }
  }
  const piles = {} as Record<PileId, number[]>;
  for (const pileId of PILE_IDS) piles[pileId] = [];
  return {
    player: { position: { ...PLAYER_START }, velocity: { x: 0, z: 0 }, facing: 0 },
    items: new Map(),
    stack: [],
    piles,
    producers,
    stations: Object.values(STATIONS).map((spec) => ({ spec, progress: 0, working: false, nextRecipe: 0 })),
    customers: [],
    workers: [],
    unlockPaid: recordOf(idsOf(UNLOCKS), 0),
    openSites: new Set(STARTING_SITES),
    prices: { ...PRODUCT_PRICES },
    customerSpawnCooldown: recordOf(idsOf(COUNTERS), 0),
    yields: recordOf(idsOf(SOURCES), 1),
    truck: { awaySeconds: 0, idleSeconds: 0, loadedCount: 0 },
    upgradeLevels: recordOf(idsOf(UPGRADES), 1),
    upgradePaid: recordOf(idsOf(UPGRADES), 0),
    events: [],
    random: createRandom(seed),
    order: null,
    orderCooldown: 0,
    wallet: 0,
    stackCapacity: BASE_STACK_CAPACITY,
    playerSpeed: PLAYER_SPEED,
    workerCapacity: WORKER_CAPACITY,
    workerSpeed: WORKER_SPEED,
    machineFactor: 1,
    actionCooldown: 0,
    transferStreak: 0,
    upgradeHold: null,
    trashHold: 0,
    sellHold: 0,
    stars: 0,
    runEarnings: 0,
    incomePerSecond: 0,
    nextId: 1,
  };
}

export function stepWorld(world: World, dt: number, move: Readonly<Point>): void {
  const earnedBefore = world.runEarnings;
  movePlayer(world, dt, move);
  growProducers(world, dt);
  runStations(world, dt);
  for (const counter of Object.values(COUNTERS)) runCounter(world, counter, dt);
  runLeavingCustomers(world, dt);
  for (const worker of world.workers) runWorker(world, worker, dt);
  runTruck(world, dt);
  runOrders(world, dt);
  runPlayerAction(world, dt);
  // An exponential moving average smooths the lumpy payments into a steady rate.
  const earnedPerSecond = (world.runEarnings - earnedBefore) / dt;
  world.incomePerSecond += (earnedPerSecond - world.incomePerSecond) * Math.min(1, dt / INCOME_WINDOW_SECONDS);
}

export function isUnlocked(world: World, id: UnlockId): boolean {
  return world.unlockPaid[id] >= UNLOCKS[id].cost;
}

export function isUnlockOffered(world: World, spec: UnlockSpec): boolean {
  return !isUnlocked(world, spec.id) && (spec.requires === null || isUnlocked(world, spec.requires));
}

export function applyUnlock(world: World, spec: UnlockSpec): void {
  const { effect } = spec;
  switch (effect.type) {
    case "open":
      for (const site of effect.sites) world.openSites.add(site);
      return;
    case "stackCapacity":
      world.stackCapacity = effect.capacity;
      return;
    case "machineSpeed":
      world.machineFactor = effect.factor;
      return;
    case "price":
      world.prices[effect.product] = effect.price;
      return;
    case "hire":
      syncCrew(world, effect.worker);
      return;
    case "playerSpeed":
      world.playerSpeed = effect.speed;
      return;
    case "helperBoost":
      world.workerCapacity = effect.capacity;
      world.workerSpeed = effect.speed;
      return;
    case "yield":
      for (const source of Object.values(SOURCES)) {
        if (source.produce === effect.item) world.yields[source.id] = effect.count;
      }
      return;
    case "scooter":
      world.playerSpeed = effect.speed;
      world.stackCapacity = effect.capacity;
  }
}

/** Speed multiplier every prestige star adds to machines, helpers and the player. */
function starSpeed(world: World): number {
  return 1 + world.stars * STAR_SPEED_BONUS;
}

/** Stars selling the farm right now would add. */
export function starsForSale(world: World): number {
  return Math.floor(Math.sqrt(world.runEarnings / STAR_CASH_UNIT));
}

export function upgradeCostAt(spec: UpgradeSpec, level: number): number {
  return Math.round(spec.baseCost * spec.costGrowth ** (level - 1));
}

export function isUpgradeOffered(world: World, spec: UpgradeSpec): boolean {
  if (world.upgradeLevels[spec.id] >= MAX_UPGRADE_LEVEL) return false;
  const { requires } = spec;
  return requires.type === "site" ? world.openSites.has(requires.site) : isUnlocked(world, requires.unlock);
}

function upgradeLevelFor(world: World, matches: (spec: UpgradeSpec) => boolean): number {
  const spec = Object.values(UPGRADES).find(matches);
  return spec ? world.upgradeLevels[spec.id] : 1;
}

/** Rate multiplier from the station's speed upgrade level. */
function stationSpeed(world: World, station: StationId): number {
  const level = upgradeLevelFor(world, (spec) => spec.effect.type === "stationSpeed" && spec.effect.station === station);
  return (1 + (level - 1) * STATION_SPEED_PER_LEVEL) * starSpeed(world);
}

/** Regrowth multiplier from the feed upgrade level for what the source produces. */
function sourceSpeed(world: World, source: SourceId): number {
  const { produce } = SOURCES[source];
  const level = upgradeLevelFor(world, (spec) => spec.effect.type === "sourceSpeed" && spec.effect.item === produce);
  return 1 + (level - 1) * STATION_SPEED_PER_LEVEL;
}

function priceLevel(world: World, counter: CounterId): number {
  return upgradeLevelFor(world, (spec) => spec.effect.type === "counterPrice" && spec.effect.counter === counter);
}

/** How far a counter's signs and advertising have been upgraded; 1 means none. */
export function marketingLevel(world: World, counter: CounterId): number {
  return upgradeLevelFor(world, (spec) => spec.effect.type === "counterMarketing" && spec.effect.counter === counter);
}

/** What one unit of a product sells for, after its price unlock, its counter's price level and prestige stars. */
export function productPrice(world: World, product: ProductKind): number {
  const level = priceLevel(world, PRODUCT_COUNTERS[product]);
  const starBonus = 1 + world.stars * STAR_PRICE_BONUS;
  return Math.round(world.prices[product] * (1 + (level - 1) * PRICE_PER_LEVEL) * starBonus);
}

/** Gold bars the truck pays for one crate: a full crate at shop price plus the wholesale premium. */
export function crateGold(world: World, crate: CrateKind): number {
  const product = idsOf(CRATES).find((candidate) => CRATES[candidate] === crate);
  if (!product) throw new Error(`No product packs into ${crate}`);
  return Math.ceil((CRATE_SIZE * productPrice(world, product) * CRATE_PREMIUM) / GOLD_VALUE);
}

function crewLevel(world: World, worker: WorkerId): number {
  return world.upgradeLevels[`${worker}-crew`];
}

/** Carrying capacity of one helper: the shared base plus its route's crew bonus. */
export function workerCapacity(world: World, worker: Worker): number {
  return world.workerCapacity + (crewLevel(world, worker.spec.id) - 1) * CREW_CAPACITY_PER_LEVEL;
}

/** Hires helpers on a route until it has as many as its crew level calls for. */
function syncCrew(world: World, worker: WorkerId): void {
  if (!isUnlocked(world, worker)) return;
  const wanted = 1 + Math.floor((crewLevel(world, worker) - 1) / CREW_LEVELS_PER_HELPER);
  const pad = UNLOCKS[worker].pad;
  let hired = world.workers.filter((candidate) => candidate.spec.id === worker).length;
  for (; hired < wanted; hired += 1) {
    world.workers.push({
      id: world.nextId++,
      spec: WORKERS[worker],
      position: { x: pad.x, z: pad.z },
      facing: 0,
      carried: [],
      mode: "collecting",
      cooldown: 0,
    });
  }
}

/** Brings every route's helper count in line with its crew level, as after loading a save. */
export function syncCrews(world: World): void {
  for (const worker of idsOf(WORKERS)) syncCrew(world, worker);
}

export function createItem(world: World, kind: ItemKind): number {
  const id = world.nextId++;
  world.items.set(id, { id, kind });
  return id;
}

/**
 * Where the guide arrow points. Until the first unlock it walks the player through the harvest-to-sale loop;
 * after that it only points at an unlock the player can afford.
 */
export function guideTarget(world: World): Readonly<Point> | null {
  const affordable = Object.values(UNLOCKS).find(
    (spec) => isUnlockOffered(world, spec) && world.wallet >= spec.cost - world.unlockPaid[spec.id],
  );
  if (isUnlocked(world, "basket")) return affordable?.pad ?? null;
  const hasRoom = world.stack.length < world.stackCapacity;
  if (isCarrying(world, "bread")) return PADS.bakery.rect;
  if (hasRoom && world.piles["oven-out"].length > 0) return PADS["oven-out"].rect;
  if (isCarrying(world, "flour")) return PADS["oven-in"].rect;
  if (hasRoom && world.piles["mill-out"].length > 0) return PADS["mill-out"].rect;
  const canHarvest = hasRoom && world.producers.some((producer) => isHarvestable(world, producer));
  if (isCarrying(world, "wheat") && !canHarvest) return PADS["mill-in"].rect;
  if (world.piles["bakery-cash"].length > 0) return COUNTERS.bakery.cashPad;
  if (affordable) return affordable.pad;
  if (canHarvest) return SOURCES["field-1"].center;
  return null;
}

function isCarrying(world: World, kind: ItemKind): boolean {
  return world.stack.some((id) => world.items.get(id)?.kind === kind);
}

function isHarvestable(world: World, producer: Producer): boolean {
  return producer.growth >= 1 && world.openSites.has(producer.source);
}

function movePlayer(world: World, dt: number, move: Readonly<Point>): void {
  const { player } = world;
  const moveLength = Math.hypot(move.x, move.z);
  const speed = world.playerSpeed * starSpeed(world);
  const moveScale = moveLength > 1 ? speed / moveLength : speed;
  const deltaX = move.x * moveScale - player.velocity.x;
  const deltaZ = move.z * moveScale - player.velocity.z;
  const deltaLength = Math.hypot(deltaX, deltaZ);
  const maxChange = PLAYER_ACCELERATION * dt;
  const changeScale = deltaLength > maxChange ? maxChange / deltaLength : 1;
  player.velocity.x += deltaX * changeScale;
  player.velocity.z += deltaZ * changeScale;
  player.position.x += player.velocity.x * dt;
  player.position.z += player.velocity.z * dt;
  if (Math.hypot(player.velocity.x, player.velocity.z) > FACING_MIN_SPEED) {
    player.facing = Math.atan2(player.velocity.x, player.velocity.z);
  }
  for (const station of world.stations) {
    if (world.openSites.has(station.spec.id)) pushOutOfRect(player.position, station.spec.body, PLAYER_RADIUS);
  }
  for (const counter of Object.values(COUNTERS)) {
    if (world.openSites.has(counter.id)) pushOutOfRect(player.position, counter.body, PLAYER_RADIUS);
  }
  for (const pen of idsOf(PEN_FENCES)) {
    if (!world.openSites.has(pen)) continue;
    for (const fence of PEN_FENCES[pen]) pushOutOfRect(player.position, fence, PLAYER_RADIUS);
  }
  if (world.openSites.has("coop")) pushOutOfRect(player.position, COOP_HOUSE, PLAYER_RADIUS);
  if (world.openSites.has("dock") && world.truck.awaySeconds === 0) {
    pushOutOfRect(player.position, TRUCK_BAY, PLAYER_RADIUS);
  }
  player.position.x = clamp(player.position.x, WORLD_BOUNDS.x - WORLD_BOUNDS.halfWidth, WORLD_BOUNDS.x + WORLD_BOUNDS.halfWidth);
  player.position.z = clamp(player.position.z, WORLD_BOUNDS.z - WORLD_BOUNDS.halfDepth, WORLD_BOUNDS.z + WORLD_BOUNDS.halfDepth);
}

function pushOutOfRect(position: Point, rect: Rect, radius: number): void {
  const nearestX = clamp(position.x, rect.x - rect.halfWidth, rect.x + rect.halfWidth);
  const nearestZ = clamp(position.z, rect.z - rect.halfDepth, rect.z + rect.halfDepth);
  const offsetX = position.x - nearestX;
  const offsetZ = position.z - nearestZ;
  const distance = Math.hypot(offsetX, offsetZ);
  if (distance >= radius) return;
  if (distance > 0) {
    position.x = nearestX + (offsetX / distance) * radius;
    position.z = nearestZ + (offsetZ / distance) * radius;
    return;
  }
  // The center is inside the rect: leave along the shallower axis.
  const overlapX = rect.halfWidth + radius - Math.abs(position.x - rect.x);
  const overlapZ = rect.halfDepth + radius - Math.abs(position.z - rect.z);
  if (overlapX < overlapZ) {
    position.x = rect.x + Math.sign(position.x - rect.x || 1) * (rect.halfWidth + radius);
  } else {
    position.z = rect.z + Math.sign(position.z - rect.z || 1) * (rect.halfDepth + radius);
  }
}

/** Moves `mover` toward `target` and reports whether it is within `stopDistance` of it. */
function walkToward(mover: Mover, target: Readonly<Point>, speed: number, dt: number, stopDistance = 0): boolean {
  const offsetX = target.x - mover.position.x;
  const offsetZ = target.z - mover.position.z;
  const distance = Math.hypot(offsetX, offsetZ);
  if (distance <= stopDistance) return true;
  mover.facing = Math.atan2(offsetX, offsetZ);
  const step = speed * dt;
  if (distance - stopDistance <= step) {
    mover.position.x += (offsetX / distance) * (distance - stopDistance);
    mover.position.z += (offsetZ / distance) * (distance - stopDistance);
    return true;
  }
  mover.position.x += (offsetX / distance) * step;
  mover.position.z += (offsetZ / distance) * step;
  return false;
}

function growProducers(world: World, dt: number): void {
  for (const producer of world.producers) {
    if (!world.openSites.has(producer.source)) continue;
    const rate = sourceSpeed(world, producer.source) / SOURCES[producer.source].regrowSeconds;
    producer.growth = Math.min(1, producer.growth + dt * rate);
  }
}

function nearestProducer(
  world: World,
  from: Readonly<Point>,
  accepts: (producer: Producer, distance: number) => boolean,
): Producer | null {
  let nearest: Producer | null = null;
  let nearestDistance = Infinity;
  for (const producer of world.producers) {
    if (!isHarvestable(world, producer)) continue;
    const distance = Math.hypot(producer.position.x - from.x, producer.position.z - from.z);
    if (distance >= nearestDistance || !accepts(producer, distance)) continue;
    nearest = producer;
    nearestDistance = distance;
  }
  return nearest;
}

/** Harvests a producer's full yield, or as much of it as `room` allows. */
function harvestInto(world: World, producer: Producer, carried: number[], room: number): void {
  const source = SOURCES[producer.source];
  producer.growth = 0;
  const count = Math.min(world.yields[producer.source], room);
  for (let index = 0; index < count; index += 1) {
    const itemId = createItem(world, source.produce);
    carried.push(itemId);
    world.events.push({
      type: "spawn",
      itemId,
      from: { x: producer.position.x, y: source.yieldHeight, z: producer.position.z },
    });
  }
}

/** How many more items a pile takes right now. The dock takes none while the truck is away. */
function pileRoom(world: World, pileId: PileId): number {
  if (pileId !== "dock") return PILE_CAPACITY - world.piles[pileId].length;
  return world.truck.awaySeconds > 0 ? 0 : TRUCK_CAPACITY - world.piles.dock.length;
}

/** Index of the first recipe, starting from the station's turn, whose inputs are all stocked; -1 if none. */
function readyRecipeIndex(world: World, station: Station): number {
  const { recipes } = station.spec;
  for (let offset = 0; offset < recipes.length; offset += 1) {
    const index = (station.nextRecipe + offset) % recipes.length;
    if (recipes[index].inputs.every((input) => world.piles[input.pile].length >= input.count)) return index;
  }
  return -1;
}

function runStations(world: World, dt: number): void {
  for (const station of world.stations) {
    const { spec } = station;
    const recipeIndex = readyRecipeIndex(world, station);
    station.working = world.openSites.has(spec.id) && recipeIndex !== -1 && pileRoom(world, spec.outputPile) > 0;
    if (!station.working) continue;
    station.progress += (dt * stationSpeed(world, spec.id)) / (spec.secondsPerItem * world.machineFactor);
    if (station.progress < 1) continue;
    station.progress -= 1;
    const recipe = spec.recipes[recipeIndex];
    station.nextRecipe = recipeIndex + 1;
    const machine = { x: spec.body.x, y: MACHINE_HEIGHT, z: spec.body.z };
    for (const input of recipe.inputs) {
      for (const consumedId of world.piles[input.pile].splice(-input.count, input.count)) {
        world.items.delete(consumedId);
        world.events.push({ type: "remove", itemId: consumedId, toward: machine });
      }
    }
    const producedId = createItem(world, recipe.output);
    world.piles[spec.outputPile].push(producedId);
    world.events.push({ type: "spawn", itemId: producedId, from: machine });
  }
}

function sellableProducts(world: World, counter: CounterSpec): readonly CounterProduct[] {
  return counter.products.filter((offer) => world.openSites.has(offer.site));
}

function runCounter(world: World, counter: CounterSpec, dt: number): void {
  if (!world.openSites.has(counter.id)) return;
  const waiting = world.customers.filter((customer) => customer.counter === counter.id && customer.state !== "leaving");
  if (waiting.length < MAX_QUEUE) {
    world.customerSpawnCooldown[counter.id] -= dt;
    if (world.customerSpawnCooldown[counter.id] <= 0) {
      spawnCustomer(world, counter);
      world.customerSpawnCooldown[counter.id] =
        CUSTOMER_SPAWN_SECONDS / (1 + (marketingLevel(world, counter.id) - 1) * TRAFFIC_PER_LEVEL);
    }
  }
  for (const customer of waiting) {
    if (customer.vip && customer.state === "queueing") runOutOfPatience(world, customer, dt);
  }
  waiting.forEach((customer, slot) => {
    const target = counter.queue[Math.min(slot, counter.queue.length - 1)];
    if (!walkToward(customer, target, CUSTOMER_SPEED, dt)) return;
    customer.facing = COUNTER_FACING;
    if (slot === 0) serveCustomer(world, counter, customer, dt);
  });
}

/** A VIP kept waiting too long pays the plain price for what is already in hand, or walks off with nothing. */
function runOutOfPatience(world: World, customer: Customer, dt: number): void {
  customer.patience -= dt;
  if (customer.patience > 0) return;
  world.events.push({ type: "vip", outcome: "left" });
  if (customer.carried.length === 0) {
    customer.state = "leaving";
    return;
  }
  customer.state = "paying";
  customer.cashOwed = customer.carried.length * productPrice(world, customer.product);
}

/**
 * A customer wants one of the counter's products on sale. Higher marketing levels raise the most they
 * order by one per level, and the least by one per two. Now and then the customer is a VIP with a bigger order.
 */
function spawnCustomer(world: World, counter: CounterSpec, start: Readonly<Point> = counter.entrance): void {
  const offers = sellableProducts(world, counter);
  const offer = offers[Math.floor(world.random() * offers.length)];
  if (!offer) return;
  const bonus = marketingLevel(world, counter.id) - 1;
  const minWanted = counter.minWanted + Math.floor(bonus / 2);
  const maxWanted = counter.maxWanted + bonus;
  const wants = minWanted + Math.floor(world.random() * (maxWanted - minWanted + 1));
  const vip = world.random() < VIP_CHANCE;
  if (vip) world.events.push({ type: "vip", outcome: "arrived" });
  world.customers.push({
    id: world.nextId++,
    counter: counter.id,
    product: offer.product,
    position: { ...start },
    wants: vip ? maxWanted * VIP_ORDER_MULTIPLIER : wants,
    carried: [],
    facing: 0,
    state: "queueing",
    cashOwed: 0,
    cooldown: 0,
    vip,
    patience: VIP_PATIENCE_SECONDS,
  });
}

/** A new marketing level sends a crowd at once, lined up behind the entrance, as far as the queue has room. */
function marketingRush(world: World, counter: CounterSpec): void {
  const waiting = world.customers.filter((customer) => customer.counter === counter.id && customer.state !== "leaving").length;
  const arrivals = Math.min(MARKETING_RUSH_CUSTOMERS, MAX_QUEUE - waiting);
  const [front] = counter.queue;
  const away = Math.hypot(counter.entrance.x - front.x, counter.entrance.z - front.z);
  for (let index = 0; index < arrivals; index += 1) {
    const behind = (index * RUSH_SPACING) / away;
    spawnCustomer(world, counter, {
      x: counter.entrance.x + (counter.entrance.x - front.x) * behind,
      z: counter.entrance.z + (counter.entrance.z - front.z) * behind,
    });
  }
}

function serveCustomer(world: World, counter: CounterSpec, customer: Customer, dt: number): void {
  customer.cooldown -= dt;
  if (customer.cooldown > 0) return;
  if (customer.state === "queueing") {
    const offer = counter.products.find((candidate) => candidate.product === customer.product);
    const productId = offer ? world.piles[offer.pile].pop() : undefined;
    if (productId === undefined) return;
    customer.carried.push(productId);
    customer.cooldown = CUSTOMER_TAKE_SECONDS;
    if (customer.carried.length === customer.wants) {
      customer.state = "paying";
      const priceMultiplier = customer.vip ? VIP_PRICE_MULTIPLIER : 1;
      customer.cashOwed = customer.wants * productPrice(world, customer.product) * priceMultiplier;
      world.events.push({ type: "sale" });
    }
    return;
  }
  // Big bills pay in gold bars first, so large orders do not bury the counter in singles.
  const kind = customer.cashOwed >= GOLD_VALUE ? "gold" : "cash";
  const cashId = createItem(world, kind);
  world.piles[counter.cashPile].push(cashId);
  world.events.push({
    type: "spawn",
    itemId: cashId,
    from: { x: customer.position.x, y: CUSTOMER_HAND_HEIGHT, z: customer.position.z },
  });
  const value = kind === "gold" ? GOLD_VALUE : 1;
  customer.cashOwed -= value;
  world.runEarnings += value;
  customer.cooldown = CUSTOMER_PAY_SECONDS;
  if (customer.cashOwed === 0) customer.state = "leaving";
}

function runLeavingCustomers(world: World, dt: number): void {
  for (const customer of world.customers.filter((candidate) => candidate.state === "leaving")) {
    const exit = COUNTERS[customer.counter].exit;
    if (!walkToward(customer, exit, CUSTOMER_SPEED, dt)) continue;
    for (const itemId of customer.carried) {
      world.items.delete(itemId);
      world.events.push({ type: "remove", itemId, toward: { x: exit.x, y: CUSTOMER_EXIT_HEIGHT, z: exit.z } });
    }
    world.customers.splice(world.customers.indexOf(customer), 1);
  }
}

function runWorker(world: World, worker: Worker, dt: number): void {
  worker.cooldown = Math.max(0, worker.cooldown - dt);
  if (worker.mode === "delivering") {
    deliverFromWorker(world, worker, dt);
    return;
  }
  if (worker.carried.length >= workerCapacity(world, worker)) {
    worker.mode = "delivering";
    return;
  }
  const { collect } = worker.spec;
  if (collect.type === "harvest") harvestForWorker(world, worker, collect.item, dt);
  else if (collect.type === "pile") collectPileForWorker(world, worker, collect.pile, dt);
  else collectSurplusForWorker(world, worker, dt);
}

function harvestForWorker(world: World, worker: Worker, item: ItemKind, dt: number): void {
  const target = nearestProducer(world, worker.position, (producer) => SOURCES[producer.source].produce === item);
  if (!target) {
    // Nothing ripe: deliver what is already carried rather than wait with it.
    if (worker.carried.length > 0) worker.mode = "delivering";
    return;
  }
  if (!walkToward(worker, target.position, helperSpeed(world), dt, WORKER_REACH) || worker.cooldown > 0) return;
  harvestInto(world, target, worker.carried, workerCapacity(world, worker) - worker.carried.length);
  worker.cooldown = WORKER_ACTION_SECONDS;
}

function collectPileForWorker(world: World, worker: Worker, pileId: PadPileId, dt: number): void {
  if (!walkToward(worker, PADS[pileId].rect, helperSpeed(world), dt)) return;
  const pile = world.piles[pileId];
  if (pile.length === 0) {
    if (worker.carried.length > 0) worker.mode = "delivering";
    return;
  }
  if (worker.cooldown > 0) return;
  worker.carried.push(...pile.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
}

/** The stand table a product is sold from, or null for items no stand sells. */
function standPileFor(kind: ItemKind): PadPileId | null {
  for (const counter of Object.values(COUNTERS)) {
    const offer = counter.products.find((candidate) => candidate.product === kind);
    if (offer) return offer.pile;
  }
  return null;
}

/** The packer intake for a kind of item, or null when the packer does not crate it. */
function packerPileFor(kind: ItemKind): PadPileId | null {
  const input = STATIONS.packer.recipes.flatMap((recipe) => recipe.inputs).find((candidate) => candidate.item === kind);
  return input?.pile ?? null;
}

/** The open stand table holding the most stock beyond the reserve that the open packer can crate. */
function fullestSurplusPile(world: World): PadPileId | null {
  let fullest: PadPileId | null = null;
  let fullestSurplus = 0;
  for (const counter of Object.values(COUNTERS)) {
    for (const offer of counter.products) {
      const packerPile = packerPileFor(offer.product);
      if (!packerPile || !world.openSites.has(PILE_SITES[packerPile]) || !world.openSites.has(PILE_SITES[offer.pile])) continue;
      const surplus = world.piles[offer.pile].length - STOCK_RESERVE;
      if (surplus <= fullestSurplus) continue;
      fullest = offer.pile;
      fullestSurplus = surplus;
    }
  }
  return fullest;
}

/**
 * Takes unsold stock beyond the reserve from one stand table per trip: the fullest one when empty-handed,
 * otherwise the table the carried stock came from, so a load never mixes products.
 */
function collectSurplusForWorker(world: World, worker: Worker, dt: number): void {
  const carriedId = worker.carried.at(-1);
  const carriedKind = carriedId === undefined ? undefined : world.items.get(carriedId)?.kind;
  const pileId = carriedKind ? standPileFor(carriedKind) : fullestSurplusPile(world);
  if (!pileId) return;
  if (!walkToward(worker, PADS[pileId].rect, helperSpeed(world), dt)) return;
  const pile = world.piles[pileId];
  if (pile.length <= STOCK_RESERVE) {
    if (worker.carried.length > 0) worker.mode = "delivering";
    return;
  }
  if (worker.cooldown > 0) return;
  worker.carried.push(...pile.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
}

function deliveryPileFor(world: World, worker: Worker): PadPileId {
  const { deliver } = worker.spec;
  if (deliver.type === "pile") return deliver.pile;
  const carriedId = worker.carried.at(-1);
  const kind = carriedId === undefined ? undefined : world.items.get(carriedId)?.kind;
  const pileId = kind ? packerPileFor(kind) : null;
  if (!pileId) throw new Error(`${worker.spec.id} carries ${kind ?? "nothing"}, which the packer does not crate`);
  return pileId;
}

function deliverFromWorker(world: World, worker: Worker, dt: number): void {
  const pileId = deliveryPileFor(world, worker);
  if (!walkToward(worker, PADS[pileId].rect, helperSpeed(world), dt)) return;
  if (worker.cooldown > 0 || pileRoom(world, pileId) <= 0) return;
  world.piles[pileId].push(...worker.carried.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
  if (worker.carried.length === 0) worker.mode = "collecting";
}

function helperSpeed(world: World): number {
  return world.workerSpeed * starSpeed(world);
}

/**
 * The truck waits in its bay while crates are loaded, leaves when full or after a pause in loading, pays
 * gold for its load at the dock, and comes back empty. The load stays on the bed until it is out of view.
 */
function runTruck(world: World, dt: number): void {
  if (!world.openSites.has("dock")) return;
  const { truck } = world;
  const load = world.piles.dock;
  if (truck.awaySeconds > 0) {
    const before = truck.awaySeconds;
    truck.awaySeconds = Math.max(0, truck.awaySeconds - dt);
    const outOfView = TRUCK_AWAY_SECONDS - TRUCK_DRIVE_SECONDS;
    if (before > outOfView && truck.awaySeconds <= outOfView) {
      // The truck is out of view by now, so its crates vanish further down the road.
      const farAway = { x: TRUCK_BAY.x - TRUCK_DRIVE_DISTANCE * 2, y: 1, z: TRUCK_BAY.z };
      for (const crateId of load.splice(0)) {
        world.items.delete(crateId);
        world.events.push({ type: "remove", itemId: crateId, toward: farAway });
      }
    }
    truck.loadedCount = load.length;
    return;
  }
  if (load.length > truck.loadedCount) truck.idleSeconds = 0;
  truck.loadedCount = load.length;
  if (load.length === 0) return;
  truck.idleSeconds += dt;
  if (load.length < TRUCK_CAPACITY && truck.idleSeconds < TRUCK_IDLE_SECONDS) return;

  let bars = 0;
  for (const crateId of load) {
    const kind = world.items.get(crateId)?.kind;
    const crate = Object.values(CRATES).find((candidate) => candidate === kind);
    if (crate) bars += crateGold(world, crate);
  }
  spawnGold(world, "dock-cash", bars, { x: PADS.dock.rect.x, y: 1, z: PADS.dock.rect.z });
  truck.awaySeconds = TRUCK_AWAY_SECONDS;
  truck.idleSeconds = 0;
  world.events.push({ type: "truck" });
}

function spawnGold(world: World, pileId: PileId, bars: number, from: Point3): void {
  for (let index = 0; index < bars; index += 1) {
    const barId = createItem(world, "gold");
    world.piles[pileId].push(barId);
    world.events.push({ type: "spawn", itemId: barId, from });
  }
  world.runEarnings += bars * GOLD_VALUE;
}

/** Posts a new order after a gap, and drops the current one when its clock runs out. */
function runOrders(world: World, dt: number): void {
  if (!world.openSites.has("board")) return;
  if (world.order) {
    world.order.secondsLeft -= dt;
    if (world.order.secondsLeft > 0) return;
    world.order = null;
    world.orderCooldown = ORDER_GAP_SECONDS;
    world.events.push({ type: "order", outcome: "missed" });
    return;
  }
  world.orderCooldown -= dt;
  if (world.orderCooldown > 0) return;
  const products = Object.values(COUNTERS)
    .filter((counter) => world.openSites.has(counter.id))
    .flatMap((counter) => sellableProducts(world, counter).map((offer) => offer.product));
  const product = products[Math.floor(world.random() * products.length)];
  if (!product) return;
  const quantity = MIN_ORDER_SIZE + Math.floor(world.random() * (MAX_ORDER_SIZE - MIN_ORDER_SIZE + 1));
  world.order = {
    product,
    quantity,
    rewardBars: Math.ceil((quantity * productPrice(world, product) * ORDER_BONUS) / GOLD_VALUE),
    delivered: 0,
    secondsLeft: ORDER_SECONDS_BASE + quantity * ORDER_SECONDS_PER_ITEM,
  };
}

function runPlayerAction(world: World, dt: number): void {
  world.actionCooldown -= dt;
  world.trashHold = rectContains(TRASH_PAD, world.player.position) ? world.trashHold + dt : 0;
  offerFarmSale(world, dt);
  // A fast streak can owe several transfers within one tick; take them all.
  while (world.actionCooldown <= 0) {
    const cooldown =
      collectCash(world) ??
      payForUnlock(world) ??
      payForUpgrade(world) ??
      deliverOrder(world) ??
      dumpStack(world) ??
      transferAtPad(world) ??
      harvestForPlayer(world);
    if (cooldown === null) {
      world.actionCooldown = 0;
      world.transferStreak = 0;
      return;
    }
    world.actionCooldown += cooldown;
  }
}

/** Asks once per visit, when the player has stood on the sell pad long enough and a sale would earn a star. */
function offerFarmSale(world: World, dt: number): void {
  const before = world.sellHold;
  world.sellHold = rectContains(SELL_FARM_PAD, world.player.position) ? world.sellHold + dt : 0;
  const stars = starsForSale(world);
  if (stars < 1 || before >= SELL_HOLD_SECONDS || world.sellHold < SELL_HOLD_SECONDS) return;
  world.events.push({ type: "sell-farm", stars });
}

/** Pile transfers speed up exponentially over a streak, so emptying a big pile takes little longer than a small one. */
function streakSeconds(world: World, baseSeconds: number): number {
  const seconds = Math.max(MIN_TRANSFER_SECONDS, baseSeconds * TRANSFER_SPEEDUP ** world.transferStreak);
  world.transferStreak += 1;
  return seconds;
}

// Each player action below returns the cooldown before the next action, or null when it did nothing.

function collectCash(world: World): number | null {
  const pad = CASH_PADS.find(
    (candidate) => world.openSites.has(candidate.site) && rectContains(candidate.rect, world.player.position),
  );
  if (!pad) return null;
  const cashId = world.piles[pad.pile].pop();
  if (cashId === undefined) return null;
  const kind = world.items.get(cashId)?.kind;
  world.items.delete(cashId);
  world.wallet += kind ? (CASH_VALUES[kind] ?? 0) : 0;
  world.events.push({ type: "remove", itemId: cashId, toward: "player" }, { type: "cash" });
  return streakSeconds(world, CASH_TRANSFER_SECONDS);
}

/** Moves one installment of cash from the wallet toward a purchase; any price takes about the same time. */
function payInstallment(world: World, cost: number, paid: number): number {
  const installment = Math.max(1, Math.ceil((cost * CASH_TRANSFER_SECONDS) / PURCHASE_PAYMENT_SECONDS));
  const payment = Math.min(world.wallet, cost - paid, installment);
  world.wallet -= payment;
  return payment;
}

function payForUnlock(world: World): number | null {
  if (world.wallet === 0) return null;
  const spec = Object.values(UNLOCKS).find(
    (candidate) => isUnlockOffered(world, candidate) && rectContains(candidate.pad, world.player.position),
  );
  if (!spec) return null;
  world.unlockPaid[spec.id] += payInstallment(world, spec.cost, world.unlockPaid[spec.id]);
  world.events.push({ type: "pay", at: spec.pad });
  if (isUnlocked(world, spec.id)) {
    applyUnlock(world, spec);
    world.events.push({ type: "unlock", at: spec.pad });
  }
  return CASH_TRANSFER_SECONDS;
}

function payForUpgrade(world: World): number | null {
  const spec = Object.values(UPGRADES).find(
    (candidate) => isUpgradeOffered(world, candidate) && rectContains(candidate.pad, world.player.position),
  );
  if (spec?.id !== world.upgradeHold) world.upgradeHold = null;
  if (!spec || world.upgradeHold !== null || world.wallet === 0) return null;
  const cost = upgradeCostAt(spec, world.upgradeLevels[spec.id]);
  world.upgradePaid[spec.id] += payInstallment(world, cost, world.upgradePaid[spec.id]);
  world.events.push({ type: "pay", at: spec.pad });
  if (world.upgradePaid[spec.id] >= cost) {
    world.upgradeLevels[spec.id] += 1;
    world.upgradePaid[spec.id] = 0;
    if (spec.effect.type === "crew") syncCrew(world, spec.effect.worker);
    if (spec.effect.type === "counterMarketing") marketingRush(world, COUNTERS[spec.effect.counter]);
    world.events.push({ type: "unlock", at: spec.pad });
    world.upgradeHold = spec.id;
  }
  return CASH_TRANSFER_SECONDS;
}

/** Hands one item of the ordered product to the board; the last one pays the reward. */
function deliverOrder(world: World): number | null {
  const { order } = world;
  if (!order || !world.openSites.has("board") || !rectContains(ORDER_PAD, world.player.position)) return null;
  const index = lastIndexOfKinds(world, [order.product]);
  if (index === -1) return null;
  const sign = { x: ORDER_SIGN.x, y: ORDER_SIGN_HEIGHT, z: ORDER_SIGN.z };
  for (const itemId of world.stack.splice(index, 1)) {
    world.items.delete(itemId);
    world.events.push({ type: "remove", itemId, toward: sign });
  }
  order.delivered += 1;
  world.events.push({ type: "drop" });
  if (order.delivered >= order.quantity) {
    spawnGold(world, "board-cash", order.rewardBars, sign);
    world.order = null;
    world.orderCooldown = ORDER_GAP_SECONDS;
    world.events.push({ type: "unlock", at: ORDER_PAD }, { type: "order", outcome: "filled" });
  }
  return streakSeconds(world, ITEM_TRANSFER_SECONDS);
}

/** Throws the top item of the stack into the bin once the player has stood on the trash pad long enough. */
function dumpStack(world: World): number | null {
  if (world.trashHold < TRASH_HOLD_SECONDS) return null;
  const itemId = world.stack.pop();
  if (itemId === undefined) return null;
  world.items.delete(itemId);
  world.events.push(
    { type: "remove", itemId, toward: { x: TRASH_BIN.x, y: TRASH_BIN_HEIGHT, z: TRASH_BIN.z } },
    { type: "drop" },
  );
  return streakSeconds(world, ITEM_TRANSFER_SECONDS);
}

function transferAtPad(world: World): number | null {
  const pad = Object.values(PADS).find(
    (candidate) => world.openSites.has(PILE_SITES[candidate.pile]) && rectContains(candidate.rect, world.player.position),
  );
  if (!pad) return null;
  const pile = world.piles[pad.pile];
  if (pad.mode === "deposit") {
    if (pileRoom(world, pad.pile) <= 0) return null;
    const index = lastIndexOfKinds(world, pad.accepts);
    if (index === -1) return null;
    pile.push(...world.stack.splice(index, 1));
    world.events.push({ type: "drop" });
    return streakSeconds(world, ITEM_TRANSFER_SECONDS);
  }
  if (world.stack.length >= world.stackCapacity) return null;
  const itemId = pile.pop();
  if (itemId === undefined) return null;
  world.stack.push(itemId);
  world.events.push({ type: "pickup", stackSize: world.stack.length });
  return streakSeconds(world, ITEM_TRANSFER_SECONDS);
}

function lastIndexOfKinds(world: World, kinds: readonly ItemKind[]): number {
  for (let index = world.stack.length - 1; index >= 0; index -= 1) {
    const kind = world.items.get(world.stack[index])?.kind;
    if (kind !== undefined && kinds.includes(kind)) return index;
  }
  return -1;
}

function harvestForPlayer(world: World): number | null {
  if (world.stack.length >= world.stackCapacity) return null;
  const nearest = nearestProducer(
    world,
    world.player.position,
    (producer, distance) => distance <= SOURCES[producer.source].harvestRadius,
  );
  if (!nearest) return null;
  harvestInto(world, nearest, world.stack, world.stackCapacity - world.stack.length);
  world.events.push({ type: "pickup", stackSize: world.stack.length });
  return ITEM_TRANSFER_SECONDS;
}

function rectContains(rect: Rect, point: Readonly<Point>): boolean {
  return Math.abs(point.x - rect.x) <= rect.halfWidth && Math.abs(point.z - rect.z) <= rect.halfDepth;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** mulberry32: a small seeded generator so a given seed always produces the same customers. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}
