import {
  BASE_STACK_CAPACITY,
  CASH_TRANSFER_SECONDS,
  COUNTERS,
  COUNTER_FACING,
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
  STATIONS,
  UNLOCKS,
  UNLOCK_PAYMENT_SECONDS,
  WORKERS,
  WORKER_ACTION_SECONDS,
  WORKER_CAPACITY,
  WORKER_REACH,
  WORKER_SPEED,
  WORLD_BOUNDS,
  type CounterId,
  type CounterSpec,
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
  type UnlockSpec,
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
  | { readonly type: "pay"; readonly unlock: UnlockId }
  | { readonly type: "unlock"; readonly unlock: UnlockId }
  | { readonly type: "sale" };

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
  readonly events: WorldEvent[];
  readonly random: () => number;
  wallet: number;
  stackCapacity: number;
  playerSpeed: number;
  workerCapacity: number;
  workerSpeed: number;
  machineFactor: number;
  actionCooldown: number;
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
      bakery: [],
      deli: [],
      "bakery-cash": [],
      "deli-cash": [],
    },
    producers,
    stations: Object.values(STATIONS).map((spec) => ({ spec, progress: 0, working: false })),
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
    },
    openSites: new Set(STARTING_SITES),
    prices: { bread: COUNTERS.bakery.basePrice, cheese: COUNTERS.deli.basePrice },
    customerSpawnCooldown: { bakery: 0, deli: 0 },
    events: [],
    random: createRandom(seed),
    wallet: 0,
    stackCapacity: BASE_STACK_CAPACITY,
    playerSpeed: PLAYER_SPEED,
    workerCapacity: WORKER_CAPACITY,
    workerSpeed: WORKER_SPEED,
    machineFactor: 1,
    actionCooldown: 0,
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
  }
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
    producer.growth = Math.min(1, producer.growth + dt / SOURCES[producer.source].regrowSeconds);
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

function harvestInto(world: World, producer: Producer, carried: number[]): void {
  const source = SOURCES[producer.source];
  producer.growth = 0;
  const itemId = createItem(world, source.produce);
  carried.push(itemId);
  world.events.push({
    type: "spawn",
    itemId,
    from: { x: producer.position.x, y: source.yieldHeight, z: producer.position.z },
  });
}

function runStations(world: World, dt: number): void {
  for (const station of world.stations) {
    const input = world.piles[station.spec.inputPile];
    const output = world.piles[station.spec.outputPile];
    station.working = world.openSites.has(station.spec.id) && input.length > 0 && output.length < PILE_CAPACITY;
    if (!station.working) continue;
    station.progress += dt / (station.spec.secondsPerItem * world.machineFactor);
    if (station.progress < 1) continue;
    station.progress -= 1;
    const consumedId = input.pop();
    if (consumedId === undefined) continue;
    const machine = { x: station.spec.body.x, y: MACHINE_HEIGHT, z: station.spec.body.z };
    world.items.delete(consumedId);
    world.events.push({ type: "remove", itemId: consumedId, toward: machine });
    const producedId = createItem(world, station.spec.output);
    output.push(producedId);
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
      world.customerSpawnCooldown[counter.id] = CUSTOMER_SPAWN_SECONDS;
    }
  }
  waiting.forEach((customer, slot) => {
    const target = counter.queue[Math.min(slot, counter.queue.length - 1)];
    if (!walkToward(customer, target, CUSTOMER_SPEED, dt)) return;
    customer.facing = COUNTER_FACING;
    if (slot === 0) serveCustomer(world, counter, customer, dt);
  });
}

function spawnCustomer(world: World, counter: CounterSpec): void {
  const range = counter.maxWanted - counter.minWanted + 1;
  world.customers.push({
    id: world.nextId++,
    counter: counter.id,
    position: { ...counter.entrance },
    wants: counter.minWanted + Math.floor(world.random() * range),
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
      customer.cashOwed = customer.wants * world.prices[counter.product];
      world.events.push({ type: "sale" });
    }
    return;
  }
  const cashId = createItem(world, "cash");
  world.piles[counter.cashPile].push(cashId);
  world.events.push({
    type: "spawn",
    itemId: cashId,
    from: { x: customer.position.x, y: CUSTOMER_HAND_HEIGHT, z: customer.position.z },
  });
  customer.cashOwed -= 1;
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
  harvestInto(world, target, worker.carried);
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
  if (worker.cooldown > 0 || pile.length >= PILE_CAPACITY) return;
  pile.push(...worker.carried.splice(-1, 1));
  worker.cooldown = WORKER_ACTION_SECONDS;
  if (worker.carried.length === 0) worker.mode = "collecting";
}

function runPlayerAction(world: World, dt: number): void {
  world.actionCooldown = Math.max(0, world.actionCooldown - dt);
  if (world.actionCooldown > 0) return;
  const cooldown = collectCash(world) ?? payForUnlock(world) ?? transferAtPad(world) ?? harvestForPlayer(world);
  if (cooldown !== null) world.actionCooldown = cooldown;
}

// Each player action below returns the cooldown before the next action, or null when it did nothing.

function collectCash(world: World): number | null {
  const counter = Object.values(COUNTERS).find(
    (candidate) => world.openSites.has(candidate.id) && rectContains(candidate.cashPad, world.player.position),
  );
  if (!counter) return null;
  const cashId = world.piles[counter.cashPile].pop();
  if (cashId === undefined) return null;
  world.items.delete(cashId);
  world.wallet += 1;
  world.events.push({ type: "remove", itemId: cashId, toward: "player" }, { type: "cash" });
  return CASH_TRANSFER_SECONDS;
}

function payForUnlock(world: World): number | null {
  if (world.wallet === 0) return null;
  const spec = Object.values(UNLOCKS).find(
    (candidate) => isUnlockOffered(world, candidate) && rectContains(candidate.pad, world.player.position),
  );
  if (!spec) return null;
  const installment = Math.max(1, Math.ceil((spec.cost * CASH_TRANSFER_SECONDS) / UNLOCK_PAYMENT_SECONDS));
  const payment = Math.min(world.wallet, spec.cost - world.unlockPaid[spec.id], installment);
  world.wallet -= payment;
  world.unlockPaid[spec.id] += payment;
  world.events.push({ type: "pay", unlock: spec.id });
  if (isUnlocked(world, spec.id)) {
    applyUnlock(world, spec);
    world.events.push({ type: "unlock", unlock: spec.id });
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
    if (pile.length >= PILE_CAPACITY) return null;
    const index = lastIndexOfKind(world, pad.accepts);
    if (index === -1) return null;
    pile.push(...world.stack.splice(index, 1));
    world.events.push({ type: "drop" });
    return ITEM_TRANSFER_SECONDS;
  }
  if (world.stack.length >= world.stackCapacity) return null;
  const itemId = pile.pop();
  if (itemId === undefined) return null;
  world.stack.push(itemId);
  world.events.push({ type: "pickup", stackSize: world.stack.length });
  return ITEM_TRANSFER_SECONDS;
}

function lastIndexOfKind(world: World, kind: ItemKind): number {
  for (let index = world.stack.length - 1; index >= 0; index -= 1) {
    if (world.items.get(world.stack[index])?.kind === kind) return index;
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
  harvestInto(world, nearest, world.stack);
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
