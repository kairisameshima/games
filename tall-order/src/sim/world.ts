import {
  BASE_STACK_CAPACITY,
  CASH_PADS,
  CASH_TRANSFER_SECONDS,
  CASH_VALUES,
  COUNTERS,
  COUNTER_FACING,
  CRATES,
  CRATE_PREMIUM,
  CRATE_SIZE,
  CUSTOMER_PAY_SECONDS,
  CUSTOMER_SPAWN_SECONDS,
  CUSTOMER_SPEED,
  CUSTOMER_TAKE_SECONDS,
  ITEM_TRANSFER_SECONDS,
  MACHINE_HEIGHT,
  MAX_QUEUE,
  PADS,
  PEN_FENCES,
  PILE_CAPACITY,
  PILE_SITES,
  PLAYER_ACCELERATION,
  PLAYER_RADIUS,
  PLAYER_SPEED,
  PLAYER_START,
  SOURCES,
  STARTING_SITES,
  TRAFFIC_PER_LEVEL,
  TRUCK_AWAY_SECONDS,
  TRUCK_BAY,
  TRUCK_CAPACITY,
  TRUCK_DRIVE_DISTANCE,
  TRUCK_DRIVE_SECONDS,
  TRUCK_IDLE_SECONDS,
  STATIONS,
  UNLOCKS,
  UPGRADES,
  PURCHASE_PAYMENT_SECONDS,
  MAX_UPGRADE_LEVEL,
  PRICE_PER_LEVEL,
  STATION_SPEED_PER_LEVEL,
  MIN_TRANSFER_SECONDS,
  TRANSFER_SPEEDUP,
  WORKERS,
  WORKER_ACTION_SECONDS,
  WORKER_CAPACITY,
  WORKER_REACH,
  WORKER_SPEED,
  WORLD_BOUNDS,
  type CounterId,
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
  type StationSpec,
  type UnlockId,
  type StationId,
  type UnlockSpec,
  type UpgradeId,
  type UpgradeSpec,
  type WorkerSpec,
} from "./layout.ts";

export interface Item {
  readonly id: number;
  readonly kind: ItemKind;
}

/** A wheat plant or a cow: something that yields one item, then needs time before it yields again. */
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

export type CustomerState = "queueing" | "paying" | "leaving";

interface Mover {
  readonly position: Point;
  facing: number;
}

export interface Customer extends Mover {
  readonly id: number;
  readonly counter: CounterId;
  readonly wants: number;
  readonly carried: number[];
  state: CustomerState;
  cashOwed: number;
  cooldown: number;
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
  | { readonly type: "unlock" }
  | { readonly type: "sale" }
  | { readonly type: "truck" };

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
  nextId: number;
}

const CUSTOMER_HAND_HEIGHT = 1.1;
const CUSTOMER_EXIT_HEIGHT = 0.8;
const FACING_MIN_SPEED = 0.2;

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
  return {
    player: { position: { ...PLAYER_START }, velocity: { x: 0, z: 0 }, facing: 0 },
    items: new Map(),
    stack: [],
    piles: {
      "mill-in": [],
      "mill-out": [],
      "oven-in": [],
      "oven-out": [],
      "press-in": [],
      "press-out": [],
      "kitchen-bread": [],
      "kitchen-cheese": [],
      "kitchen-out": [],
      bakery: [],
      deli: [],
      cafe: [],
      "bakery-cash": [],
      "deli-cash": [],
      "cafe-cash": [],
      "pack-bread": [],
      "pack-cheese": [],
      "pack-sandwich": [],
      "packer-out": [],
      dock: [],
      "dock-cash": [],
    },
    producers,
    stations: Object.values(STATIONS).map((spec) => ({ spec, progress: 0, working: false, nextRecipe: 0 })),
    customers: [],
    workers: [],
    unlockPaid: {
      basket: 0,
      "field-2": 0,
      farmhand: 0,
      "fast-machines": 0,
      miller: 0,
      "baker-runner": 0,
      "bread-price": 0,
      "basket-2": 0,
      "cow-pen": 0,
      "cheese-press": 0,
      milker: 0,
      "deli-runner": 0,
      "cheese-price": 0,
      "strong-helpers": 0,
      "fast-legs": 0,
      "sandwich-shop": 0,
      "bread-courier": 0,
      "cheese-courier": 0,
      "chef-runner": 0,
      "packing-house": 0,
      loader: 0,
      "milk-buckets": 0,
    },
    openSites: new Set(STARTING_SITES),
    prices: { bread: COUNTERS.bakery.basePrice, cheese: COUNTERS.deli.basePrice, sandwich: COUNTERS.cafe.basePrice },
    customerSpawnCooldown: { bakery: 0, deli: 0, cafe: 0 },
    yields: { "field-1": 1, "field-2": 1, pen: 1 },
    truck: { awaySeconds: 0, idleSeconds: 0, loadedCount: 0 },
    upgradeLevels: {
      "mill-speed": 1,
      "oven-speed": 1,
      "press-speed": 1,
      "kitchen-speed": 1,
      "bakery-price": 1,
      "deli-price": 1,
      "cafe-price": 1,
      "pen-speed": 1,
    },
    upgradePaid: {
      "mill-speed": 0,
      "oven-speed": 0,
      "press-speed": 0,
      "kitchen-speed": 0,
      "bakery-price": 0,
      "deli-price": 0,
      "cafe-price": 0,
      "pen-speed": 0,
    },
    events: [],
    random: createRandom(seed),
    wallet: 0,
    stackCapacity: BASE_STACK_CAPACITY,
    playerSpeed: PLAYER_SPEED,
    workerCapacity: WORKER_CAPACITY,
    workerSpeed: WORKER_SPEED,
    machineFactor: 1,
    actionCooldown: 0,
    transferStreak: 0,
    upgradeHold: null,
    nextId: 1,
  };
}

export function stepWorld(world: World, dt: number, move: Readonly<Point>): void {
  movePlayer(world, dt, move);
  growProducers(world, dt);
  runStations(world, dt);
  for (const counter of Object.values(COUNTERS)) runCounter(world, counter, dt);
  runLeavingCustomers(world, dt);
  for (const worker of world.workers) runWorker(world, worker, dt);
  runTruck(world, dt);
  runPlayerAction(world, dt);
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
      world.workers.push({
        id: world.nextId++,
        spec: WORKERS[effect.worker],
        position: { x: spec.pad.x, z: spec.pad.z },
        facing: 0,
        carried: [],
        mode: "collecting",
        cooldown: 0,
      });
      return;
    case "playerSpeed":
      world.playerSpeed = effect.speed;
      return;
    case "helperBoost":
      world.workerCapacity = effect.capacity;
      world.workerSpeed = effect.speed;
      return;
    case "yield":
      world.yields[effect.source] = effect.count;
  }
}

export function upgradeCostAt(spec: UpgradeSpec, level: number): number {
  return Math.round(spec.baseCost * spec.costGrowth ** (level - 1));
}

export function isUpgradeOffered(world: World, spec: UpgradeSpec): boolean {
  return world.openSites.has(spec.site) && world.upgradeLevels[spec.id] < MAX_UPGRADE_LEVEL;
}

function upgradeLevelFor(world: World, matches: (spec: UpgradeSpec) => boolean): number {
  const spec = Object.values(UPGRADES).find(matches);
  return spec ? world.upgradeLevels[spec.id] : 1;
}

/** Rate multiplier from the station's speed upgrade level. */
function stationSpeed(world: World, station: StationId): number {
  const level = upgradeLevelFor(world, (spec) => spec.effect.type === "stationSpeed" && spec.effect.station === station);
  return 1 + (level - 1) * STATION_SPEED_PER_LEVEL;
}

/** Regrowth multiplier from the source's feed upgrade level. */
function sourceSpeed(world: World, source: SourceId): number {
  const level = upgradeLevelFor(world, (spec) => spec.effect.type === "sourceSpeed" && spec.effect.source === source);
  return 1 + (level - 1) * STATION_SPEED_PER_LEVEL;
}

function salesLevel(world: World, counter: CounterId): number {
  return upgradeLevelFor(world, (spec) => spec.effect.type === "counterSales" && spec.effect.counter === counter);
}

/** What one unit of a counter's product sells for, after its price unlock and sales upgrade level. */
export function counterPrice(world: World, counter: CounterSpec): number {
  return Math.round(world.prices[counter.product] * (1 + (salesLevel(world, counter.id) - 1) * PRICE_PER_LEVEL));
}

/** Gold bars the truck pays for one crate: a full crate at shop price plus the wholesale premium. */
export function crateGold(world: World, crate: CrateKind): number {
  const counter = Object.values(COUNTERS).find((candidate) => CRATES[candidate.product] === crate);
  if (!counter) throw new Error(`No counter sells the contents of ${crate}`);
  const value = CRATE_SIZE * counterPrice(world, counter) * CRATE_PREMIUM;
  return Math.ceil(value / (CASH_VALUES.gold ?? 1));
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
  const moveScale = moveLength > 1 ? world.playerSpeed / moveLength : world.playerSpeed;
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
  if (world.openSites.has("pen")) {
    for (const fence of PEN_FENCES) pushOutOfRect(player.position, fence, PLAYER_RADIUS);
  }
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

function runCounter(world: World, counter: CounterSpec, dt: number): void {
  if (!world.openSites.has(counter.id)) return;
  const waiting = world.customers.filter((customer) => customer.counter === counter.id && customer.state !== "leaving");
  if (waiting.length < MAX_QUEUE) {
    world.customerSpawnCooldown[counter.id] -= dt;
    if (world.customerSpawnCooldown[counter.id] <= 0) {
      spawnCustomer(world, counter);
      world.customerSpawnCooldown[counter.id] =
        CUSTOMER_SPAWN_SECONDS / (1 + (salesLevel(world, counter.id) - 1) * TRAFFIC_PER_LEVEL);
    }
  }
  waiting.forEach((customer, slot) => {
    const target = counter.queue[Math.min(slot, counter.queue.length - 1)];
    if (!walkToward(customer, target, CUSTOMER_SPEED, dt)) return;
    customer.facing = COUNTER_FACING;
    if (slot === 0) serveCustomer(world, counter, customer, dt);
  });
}

/** Higher sales levels raise the most a customer orders by one per level, and the least by one per two. */
function spawnCustomer(world: World, counter: CounterSpec): void {
  const bonus = salesLevel(world, counter.id) - 1;
  const minWanted = counter.minWanted + Math.floor(bonus / 2);
  const maxWanted = counter.maxWanted + bonus;
  world.customers.push({
    id: world.nextId++,
    counter: counter.id,
    position: { ...counter.entrance },
    wants: minWanted + Math.floor(world.random() * (maxWanted - minWanted + 1)),
    carried: [],
    facing: 0,
    state: "queueing",
    cashOwed: 0,
    cooldown: 0,
  });
}

function serveCustomer(world: World, counter: CounterSpec, customer: Customer, dt: number): void {
  customer.cooldown -= dt;
  if (customer.cooldown > 0) return;
  if (customer.state === "queueing") {
    const productId = world.piles[counter.pile].pop();
    if (productId === undefined) return;
    customer.carried.push(productId);
    customer.cooldown = CUSTOMER_TAKE_SECONDS;
    if (customer.carried.length === customer.wants) {
      customer.state = "paying";
      customer.cashOwed = customer.wants * counterPrice(world, counter);
      world.events.push({ type: "sale" });
    }
    return;
  }
  // Big bills pay in gold bars first, so large orders do not bury the counter in singles.
  const goldValue = CASH_VALUES.gold ?? 1;
  const kind = customer.cashOwed >= goldValue ? "gold" : "cash";
  const cashId = createItem(world, kind);
  world.piles[counter.cashPile].push(cashId);
  world.events.push({
    type: "spawn",
    itemId: cashId,
    from: { x: customer.position.x, y: CUSTOMER_HAND_HEIGHT, z: customer.position.z },
  });
  customer.cashOwed -= kind === "gold" ? goldValue : 1;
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
  if (worker.carried.length >= world.workerCapacity) {
    worker.mode = "delivering";
    return;
  }
  const { collect } = worker.spec;
  if (collect.type === "harvest") harvestForWorker(world, worker, collect.item, dt);
  else collectPileForWorker(world, worker, collect.pile, dt);
}

function harvestForWorker(world: World, worker: Worker, item: ItemKind, dt: number): void {
  const target = nearestProducer(world, worker.position, (producer) => SOURCES[producer.source].produce === item);
  if (!target) {
    // Nothing ripe: deliver what is already carried rather than wait with it.
    if (worker.carried.length > 0) worker.mode = "delivering";
    return;
  }
  if (!walkToward(worker, target.position, world.workerSpeed, dt, WORKER_REACH) || worker.cooldown > 0) return;
  harvestInto(world, target, worker.carried, world.workerCapacity - worker.carried.length);
  worker.cooldown = WORKER_ACTION_SECONDS;
}

function collectPileForWorker(world: World, worker: Worker, pileId: PadPileId, dt: number): void {
  if (!walkToward(worker, PADS[pileId].rect, world.workerSpeed, dt)) return;
  const pile = world.piles[pileId];
  if (pile.length === 0) {
    if (worker.carried.length > 0) worker.mode = "delivering";
    return;
  }
  if (worker.cooldown > 0) return;
  worker.carried.push(...pile.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
}

function deliverFromWorker(world: World, worker: Worker, dt: number): void {
  const pileId = worker.spec.deliver;
  if (!walkToward(worker, PADS[pileId].rect, world.workerSpeed, dt)) return;
  const pile = world.piles[pileId];
  if (worker.cooldown > 0 || pileRoom(world, pileId) <= 0) return;
  pile.push(...worker.carried.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
  if (worker.carried.length === 0) worker.mode = "collecting";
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
      for (const crateId of load.splice(0)) {
        world.items.delete(crateId);
        // The truck is out of view by now, so its crates vanish further down the road.
        const farAway = { x: TRUCK_BAY.x - TRUCK_DRIVE_DISTANCE * 2, y: 1, z: TRUCK_BAY.z };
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
    if (kind === "bread-crate" || kind === "cheese-crate" || kind === "sandwich-crate") bars += crateGold(world, kind);
  }
  for (let index = 0; index < bars; index += 1) {
    const barId = createItem(world, "gold");
    world.piles["dock-cash"].push(barId);
    world.events.push({ type: "spawn", itemId: barId, from: { x: PADS.dock.rect.x, y: 1, z: PADS.dock.rect.z } });
  }
  truck.awaySeconds = TRUCK_AWAY_SECONDS;
  truck.idleSeconds = 0;
  world.events.push({ type: "truck" });
}

function runPlayerAction(world: World, dt: number): void {
  world.actionCooldown -= dt;
  // A fast streak can owe several transfers within one tick; take them all.
  while (world.actionCooldown <= 0) {
    const cooldown =
      collectCash(world) ?? payForUnlock(world) ?? payForUpgrade(world) ?? transferAtPad(world) ?? harvestForPlayer(world);
    if (cooldown === null) {
      world.actionCooldown = 0;
      world.transferStreak = 0;
      return;
    }
    world.actionCooldown += cooldown;
  }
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
    world.events.push({ type: "unlock" });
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
    world.events.push({ type: "unlock" });
    world.upgradeHold = spec.id;
  }
  return CASH_TRANSFER_SECONDS;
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
