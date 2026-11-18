import {
  CREW_COUNT,
  DECK_HEIGHTS,
  MAST_X,
  type Ammo,
  type BattleEvent,
  type Command,
  type CrewDebug,
  type CrewMember,
  type CrewTask,
  type DamageKind,
  type DamageSite,
  type Gun,
  type ShipState,
  type Side,
  type Simulation,
  type SimulationState,
  type Vec3,
} from "./types";
import {
  DESIGN_WATERLINE,
  GUN_DIMENSIONS,
  GUN_MOUNT_FORWARD,
  GUN_STATIONS,
  SQUARE_SAIL_YARDS,
  FORECASTLE_START,
  QUARTERDECK_END,
  hullHalfWidth,
  sailTrim,
  yardPosition,
} from "./layout";
import {
  braceMast,
  bracePosition,
  cockpitBerth,
  crewRole,
  divisionDeck,
  divisionWalk,
  homePosition,
  pumpPost,
  quarterPost,
  readyPartyPost,
  weatherPosition,
} from "./crew-duties";
import { CrewNavigation } from "./navigation";

const DEG = Math.PI / 180;
// A debug dump includes everyone within this reach of the sailor on the same deck.
const NEARBY_DISTANCE = 1.5;
const NEARBY_DECK_TOLERANCE = .3;
// Casualties: below this health a man leaves his post for the surgeon; at the second he returns to duty.
// Lighter wounds are bound up where he stands.
const WOUNDED_HEALTH = 35;
const RECOVERED_HEALTH = 70;
// Health restored per second by each surgeon at work, shared among the wounded in the cockpit.
const SURGEON_HEAL_RATE = 1.5;
// Wounds still mend slowly with nobody to tend them.
const UNTENDED_HEAL_RATE = .02;
// What a hit on the ship leaves behind besides the damage to her integrity.
const HOLE_CHANCE = .35;
const FIRE_CHANCE = .12;
const RIGGING_CHANCE = .15;
// Rigging cut by one hit, in rigging points; enough to need a man aloft but no more than the old wear per hit.
const RIGGING_SITE_DAMAGE = 1;
const FIRE_START = .5;
// A new fire this close to a burning one feeds it instead of starting another.
const FIRE_MERGE_DISTANCE = 2;
// Work and spread rates, per second.
const PLUG_RATE = .08;
const FIRE_FIGHT_RATE = .05;
const FIRE_SPREAD_RATE = .004;
const RIGGING_REPAIR_RATE = .06;
const HULL_REPAIR_RATE = .012;
const PUMP_RATE = .045;
const FLOOD_RATE = .02;
const BREACHED_HULL_FLOOD_RATE = .025;
const BREACHED_HULL = 40;
// Hands sent to each damage site and to the pumps; ordering damage control doubles them.
const SITE_CREW = 1;
const PUMP_CREW = 4;
const DAMAGE_CONTROL_FACTOR = 2;
const FLOODING_TO_PUMP = .05;
// Hits fall on the orlop, lower gun deck, upper gun deck and weather deck in these proportions.
const HIT_DECK_SHARE = [.15, .35, .3, .2] as const;
// Damage sites sit this far inboard of the hull side, where a man can stand to work.
const HULL_WORK_CLEARANCE = 1.3;
const HIT_SPAN_X = 20;
const COCKPIT_BERTHS = 20;
// Marine musketry is visual only: the enemy's crew is never touched by it.
const MUSKET_RANGE = 400;
const MUSKET_RELOAD = 20;
const MUSKET_RELOAD_SPREAD = 10;
const MUSKET_HEIGHT = 1.45;
const MUSKET_REACH = .9;
// Brace trimmers swing the yards as she turns; short-handed, she comes round at this fraction of her rate.
const TRIMMERS_NEEDED = 24;
const UNBRACED_TURN = .5;
const TURNING_THRESHOLD = 2;
const ALOFT_HEIGHT = 15;
const GUN_CREW = 4;
// Choosing the nearest free hand, a deck between counts as this many metres of walking.
const DECK_CHANGE_DISTANCE = 6;
// Where the surgeon's party faces: the berths of the wounded.
const COCKPIT_CENTER = { x: 22.8, z: 0 } as const;
const SAIL_AREA = { full: 1, battle: 0.62, reef: 0.28, furl: 0 };
const PHASE_SECONDS = {
  "run out": 3,
  sponge: 4,
  load: 4,
  ram: 4,
  aim: 5,
  recoil: 2,
  ready: 0,
  unmanned: 0,
};
const FIRST_NAMES = [
  "Thomas",
  "William",
  "John",
  "James",
  "George",
  "Henry",
  "Edward",
  "Samuel",
  "Charles",
  "Robert",
  "Joseph",
  "Peter",
  "Isaac",
  "Francis",
  "Arthur",
  "Daniel",
  "Benjamin",
  "Walter",
  "Nicholas",
  "Matthew",
  "David",
  "Richard",
  "Philip",
  "Andrew",
  "Oliver",
  "Hugh",
  "Patrick",
  "Elias",
  "Nathaniel",
  "Simon",
];
const SURNAMES = [
  "Barlow",
  "Collins",
  "Drake",
  "Evans",
  "Fletcher",
  "Graves",
  "Hawkins",
  "Irving",
  "Jenkins",
  "Kemp",
  "Lawson",
  "Morgan",
  "Nash",
  "Oakes",
  "Parker",
  "Quinn",
  "Reed",
  "Sutton",
];
interface PendingShot {
  arrival: number;
  target: Vec3;
  // Where an enemy shot strikes, in our ship's own coordinates; null for our shots at the enemy.
  local: Vec3 | null;
  enemy: boolean;
  ammo: Ammo;
  aim: "hull" | "rigging" | "crew";
  hit: boolean;
}

function shipState(): ShipState {
  return {
    position: { x: 0, y: 0, z: 0 },
    heading: 90,
    targetHeading: 90,
    speed: 3.2,
    hull: 100,
    rigging: 100,
    fire: 0,
    flooding: 0,
    crewHealth: 100,
    sail: 0.62,
    targetSail: 0.62,
    sailOrder: "battle",
    sunk: false,
  };
}
function wrappedAngle(angle: number): number {
  return ((angle + 540) % 360) - 180;
}
function worldPosition(ship: ShipState, point: Vec3): Vec3 {
  const cosine = Math.cos(ship.heading * DEG);
  const sine = Math.sin(ship.heading * DEG);
  return {
    x: ship.position.x + point.x * cosine - point.z * sine,
    y: point.y - DESIGN_WATERLINE,
    z: ship.position.z + point.x * sine + point.z * cosine,
  };
}
// The side of the ship (+1 starboard, -1 larboard) a world position lies on.
function sideOf(ship: ShipState, world: Vec3): number {
  const sine = Math.sin(ship.heading * DEG), cosine = Math.cos(ship.heading * DEG);
  return -(world.x - ship.position.x) * sine + (world.z - ship.position.z) * cosine < 0 ? -1 : 1;
}

function magazinePosition(id: number): Vec3 {
  const runner = id - 392;
  return { x: -12 + (runner % 8) * .7, y: 1, z: -1.75 + Math.floor(runner / 8) * .7 };
}

function nearestMast(x: number): number {
  let best = 0;
  for (let mast = 1; mast < MAST_X.length; mast++) if (Math.abs(MAST_X[mast] - x) < Math.abs(MAST_X[best] - x)) best = mast;
  return best;
}

function atWorkstation(member: CrewMember): boolean {
  return member.health > 0 && !member.moving && Math.hypot(
    member.position.x-member.destination.x,
    member.position.y-member.destination.y,
    member.position.z-member.destination.z,
  ) < .4;
}

class NavalSimulation implements Simulation {
  readonly state: SimulationState;
  private randomSeed = 1805;
  private eventId = 0;
  private readonly pendingShots: PendingShot[] = [];
  private readonly delivery: number[] = [];
  private readonly reservedCharges: boolean[] = [];
  private readonly loadedCharge: boolean[] = [];
  private readonly navigation: CrewNavigation;
  private readonly requestedPositions: Vec3[] = [];
  private readonly patrolAt = new Float64Array(CREW_COUNT);
  private readonly patrolLeg = new Uint16Array(CREW_COUNT);
  private readonly runnerPoll = new Float64Array(CREW_COUNT);
  private watchInterval = 240;
  private siteCounter = 0;
  // The damage site or pump each man of a working party is sent to; a new order clears it.
  private readonly memberSite = new Map<number, DamageSite>();
  private readonly pumpCrew = new Set<number>();
  private readonly musketReady = new Float64Array(CREW_COUNT);
  private lastHullWarning = 100;

  constructor() {
    const guns: Gun[] = GUN_STATIONS.map((station, id) => ({
      id,
      side: station.side,
      deck: station.deck,
      calibre: station.calibre,
      battery: station.battery,
      position: { ...station.position },
      phase: "unmanned",
      progress: 0,
      crew: [id * 4, id * 4 + 1, id * 4 + 2, id * 4 + 3],
      loaded: "round",
      fireRequested: false,
      recoil: 0,
    }));
    for (let index = 0; index < guns.length; index++) {
      this.delivery.push(0);
      this.reservedCharges.push(false);
      this.loadedCharge.push(false);
    }
    this.navigation = new CrewNavigation(guns);
    const crew: CrewMember[] = [];
    for (let id = 0; id < CREW_COUNT; id++) {
      const role = crewRole(id);
      const member: CrewMember = {
        id,
        name: `${FIRST_NAMES[id % FIRST_NAMES.length]} ${SURNAMES[Math.floor(id / FIRST_NAMES.length)]}`,
        role,
        task: "off watch",
        duty: "watch",
        position: homePosition(id, role),
        destination: homePosition(id, role),
        route: [],
        routeIndex: 0,
        velocity: { x: 0, y: 0, z: 0 },
        heading: (id % 8) * Math.PI / 4,
        speed: 0,
        gait: 0,
        locomotion: "idle",
        carrying: false,
        station:
          role === "gunner"
            ? Math.floor(id / 4)
            : role === "powder runner"
              ? id - 392
              : -1,
        health: 100,
        fatigue: 7 + (id % 13),
        progress: 0,
        moving: false,
      };
      this.requestedPositions.push({ ...member.destination });
      this.navigation.place(member);
      crew.push(member);
    }
    this.state = {
      time: 0,
      crew,
      guns,
      ship: shipState(),
      enemy: {
        ...shipState(),
        name: "L’Indomptable",
        active: false,
        surrendered: false,
        reload: 36,
        position: { x: -210, y: 0, z: 0 },
      },
      stations: false,
      fireAtWill: false,
      repairing: false,
      ammo: "round",
      aim: "hull",
      powder: 1480,
      shot: 1480,
      wind: { direction: 315, speed: 16 },
      events: [],
      log: [],
      shotsFired: 0,
      hits: 0,
      damage: [],
    };
    this.assignWatch();
    this.event("order", "The morning watch has the deck. Steady on 090°.");
  }
  private random(): number {
    this.randomSeed = (Math.imul(this.randomSeed, 1664525) + 1013904223) >>> 0;
    return this.randomSeed / 4294967296;
  }
  private event(
    kind: BattleEvent["kind"],
    text: string,
    position: Vec3 = this.state.ship.position,
    extra: Partial<BattleEvent> = {},
  ): void {
    const event: BattleEvent = {
      id: ++this.eventId,
      kind,
      time: this.state.time,
      text,
      position: { ...position },
      ...extra,
    };
    this.state.events.push(event);
    if (kind !== "shot" && kind !== "splash" && kind !== "musket") this.state.log.push(event);
    if (this.state.events.length > 200)
      this.state.events.splice(0, this.state.events.length - 200);
    if (this.state.log.length > 100)
      this.state.log.splice(0, this.state.log.length - 100);
  }
  private assign(member: CrewMember, task: CrewTask, destination: Vec3): void {
    if (member.health <= 0) return;
    // A wounded man answers only to the surgeon; returnToDuty clears the wound before he is given work.
    if (member.task === "wounded" && task !== "wounded") return;
    const previous = this.requestedPositions[member.id];
    if (member.task === task && Math.hypot(previous.x-destination.x,previous.y-destination.y,previous.z-destination.z) < .03) return;
    // A new order replaces whatever damage-control job he had.
    this.leaveWork(member);
    member.task = task;
    member.progress = 0;
    this.patrolAt[member.id] = 0;
    previous.x = destination.x; previous.y = destination.y; previous.z = destination.z;
    this.navigation.planRoute(member, destination, this.trim());
  }
  private trim(): number {
    return sailTrim(this.state.ship.heading, this.state.wind.direction);
  }
  private settingSail(): boolean {
    return Math.abs(this.state.ship.sail - this.state.ship.targetSail) > 0.005;
  }
  private busy(member: CrewMember): boolean {
    return this.memberSite.has(member.id) || this.pumpCrew.has(member.id);
  }
  private leaveWork(member: CrewMember): void {
    const site = this.memberSite.get(member.id);
    if (site) site.workers = site.workers.filter(id => id !== member.id);
    this.memberSite.delete(member.id);
    this.pumpCrew.delete(member.id);
  }
  private assignWatch(): void {
    for (const member of this.state.crew) this.assignWatchPost(member);
  }
  private assignWatchPost(member: CrewMember): void {
    if (member.health <= 0 || member.task === "wounded" || this.busy(member)) return;
    member.duty = "watch";
    if (member.role === "powder runner" && member.carrying) {
      member.station = -1;
      this.assign(member,"fetch powder",magazinePosition(member.id));
      return;
    }
    if (member.role === "officer") {
      this.assign(member, member.id === 489 ? "steer" : "patrol", homePosition(member.id, member.role));
      return;
    }
    if (member.role === "topman" && this.settingSail()) {
      this.assignTopman(member);
      return;
    }
    const onWatch = member.id % 2 === Math.floor(this.state.time / 240) % 2;
    const task: CrewTask = onWatch ? member.role === "topman" ? "haul braces" : "patrol" : "off watch";
    const onWatchX = -22 + (member.id % 25) * 1.8;
    const onWatchZ = ((member.id % 7) - 3) * 1.25;
    const destination = onWatch && member.role === "topman"
      ? bracePosition(member.id)
      : onWatch
        ? member.role === "gunner"
          ? { x: onWatchX, y: 3.4 + (member.id % 2) * 2.4, z: onWatchZ }
          : weatherPosition(onWatchX, onWatchZ)
        : {
            x: -23 + (member.id % 26) * 1.8,
            y: 1,
            z: ((Math.floor(member.id / 26) % 8) - 3.5) * 1.05,
          };
    this.assign(member, task, destination);
  }
  private assignTopman(member: CrewMember): void {
    const index = member.id - 296;
    const yard = index % SQUARE_SAIL_YARDS.length;
    const { mast, level } = SQUARE_SAIL_YARDS[yard];
    const rank = Math.floor(index / SQUARE_SAIL_YARDS.length);
    const count = Math.floor((95 - yard) / SQUARE_SAIL_YARDS.length) + 1;
    const lateral = (rank - (count - 1) / 2) * .56;
    this.assign(member, "aloft", yardPosition(mast, level, lateral, this.trim()));
  }
  // Beat to quarters: every man to his post in the quarter bill, gun crews made up from the ready party.
  private assignQuarters(): void {
    for (const member of this.state.crew) {
      if (member.health <= 0 || member.task === "wounded" || member.role === "gunner") continue;
      this.assignQuarterPost(member);
    }
    for (const gun of this.state.guns) {
      gun.phase = "run out";
      gun.progress = 0;
      gun.crew = gun.crew.filter(id => this.fitForGun(this.state.crew[id], gun));
      gun.crew.forEach((id, slot) => this.musterAtGun(gun, this.state.crew[id], slot));
      this.refillGun(gun);
    }
    for (const member of this.state.crew)
      if (member.role === "gunner" && member.health > 0 && member.task !== "wounded" && member.duty !== "gun")
        this.assignQuarterPost(member);
  }
  private assignQuarterPost(member: CrewMember): void {
    if (member.health <= 0 || member.task === "wounded" || this.busy(member)) return;
    if (member.role === "powder runner") {
      member.duty = "powder";
      this.sendRunner(member);
      return;
    }
    if (member.role === "gunner") {
      const gun = member.station >= 0 ? this.state.guns[member.station] : undefined;
      if (gun && gun.crew.includes(member.id)) {
        this.musterAtGun(gun, member, this.freeGunSlot(gun, member.id));
        return;
      }
      // A gunner whose gun is fully manned without him joins the ready party.
      member.station = -1;
      member.duty = "ready party";
      this.assign(member, "stand by", readyPartyPost(member.id));
      return;
    }
    const post = quarterPost(member.id, member.role, this.trim());
    member.duty = post.duty;
    if (member.role === "topman" && this.settingSail()) this.assignTopman(member);
    else this.assign(member, post.task, post.position);
  }
  private fitForGun(member: CrewMember, gun: Gun): boolean {
    return member.health > 0 && member.task !== "wounded" && member.station === gun.id;
  }
  private gunSlot(gun: Gun, slot: number): Vec3 {
    return {
      x: gun.position.x + ((slot % 2) - .5) * 1.5,
      y: gun.position.y,
      z: gun.position.z - (gun.side === "port" ? -1 : 1) * (slot < 2 ? 1.25 : 1.95),
    };
  }
  // The first of the gun's four places no other man of its crew has been sent to.
  private freeGunSlot(gun: Gun, id: number): number {
    for (let slot = 0; slot < GUN_CREW; slot++) {
      const place = this.gunSlot(gun, slot);
      const taken = gun.crew.some(other => {
        if (other === id) return false;
        const requested = this.requestedPositions[other];
        return Math.hypot(requested.x - place.x, requested.y - place.y, requested.z - place.z) < .1;
      });
      if (!taken) return slot;
    }
    return GUN_CREW - 1;
  }
  private musterAtGun(gun: Gun, member: CrewMember, slot: number): void {
    member.station = gun.id;
    member.duty = "gun";
    this.assign(member, "muster", this.gunSlot(gun, slot));
  }
  // Makes a gun's crew up to strength from the nearest free hands of the ready party. Once those are gone,
  // a gun on the engaged side takes men from the guns of the side that cannot bear, as crews were shifted.
  private refillGun(gun: Gun): void {
    gun.crew = gun.crew.filter(id => this.fitForGun(this.state.crew[id], gun));
    while (gun.crew.length < GUN_CREW) {
      const spare = this.nearestFree(gun.position, member => member.duty === "ready party")
        ?? (this.engagedSide() === gun.side ? this.nearestFree(gun.position, member => this.offSideGunner(member)) : null);
      if (!spare) return;
      if (spare.duty === "gun") {
        const previous = this.state.guns[spare.station];
        previous.crew = previous.crew.filter(id => id !== spare.id);
      }
      spare.station = gun.id;
      gun.crew.push(spare.id);
      this.musterAtGun(gun, spare, this.freeGunSlot(gun, spare.id));
    }
  }
  // The side the enemy lies on, whose guns can bear, or null with no enemy in the action.
  private engagedSide(): Side | null {
    const enemy = this.state.enemy;
    if (!enemy.active || enemy.sunk || enemy.surrendered) return null;
    return sideOf(this.state.ship, enemy.position) > 0 ? "starboard" : "port";
  }
  private offSideGunner(member: CrewMember): boolean {
    const engaged = this.engagedSide();
    return engaged !== null && member.duty === "gun" && member.station >= 0 && this.state.guns[member.station].side !== engaged;
  }
  // The nearest man able to take on new work; a deck between counts as several metres of walking, and
  // going from one mast to another means climbing down to the deck and up again.
  private nearestFree(position: Vec3, eligible: (member: CrewMember) => boolean): CrewMember | null {
    let best: CrewMember | null = null, bestDistance = Infinity;
    for (const member of this.state.crew) {
      if (member.health <= 0 || member.task === "wounded" || this.busy(member) || !eligible(member)) continue;
      const otherMast = member.position.y > ALOFT_HEIGHT && position.y > ALOFT_HEIGHT
        && nearestMast(member.position.x) !== nearestMast(position.x);
      const climb = otherMast
        ? member.position.y + position.y - 2 * DECK_HEIGHTS[3]
        : Math.abs(member.position.y - position.y);
      const distance = Math.hypot(member.position.x - position.x, member.position.z - position.z) + climb * DECK_CHANGE_DISTANCE;
      if (distance < bestDistance) { bestDistance = distance; best = member; }
    }
    return best;
  }
  private sendRunner(member: CrewMember): void {
    const first = member.id - 392;
    const guns = [this.state.guns[first], this.state.guns[first + 37]];
    const needed = [...guns, ...this.state.guns].find(
      (gun) =>
        gun &&
        gun.phase === "load" &&
        this.delivery[gun.id] === 0 &&
        !this.reservedCharges[gun.id],
    );
    if (!needed) {
      member.station = -1;
      this.assign(member, "fetch powder", member.carrying ? magazinePosition(member.id) : {
        x: -12 + (first % 10) * 2.3, y: 1, z: (first % 2 ? -1 : 1) * 2,
      });
      return;
    }
    member.station = needed.id;
    this.reservedCharges[needed.id] = true;
    if (member.carrying) this.assign(member,"load",{x:needed.position.x+(needed.deck===3 ? .5 : 1.05),y:needed.position.y,z:needed.position.z-(needed.side==="port"?-1:1)*2.55});
    else this.assign(member, "fetch powder", magazinePosition(member.id));
  }
  command(command: Command): void {
    const state = this.state;
    if (state.ship.sunk && command.type !== "engage") {
      this.event(
        "order",
        "The ship is lost. No further orders can be carried out.",
      );
      return;
    }
    switch (command.type) {
      case "stations":
        if (state.stations === command.active) break;
        state.stations = command.active;
        state.fireAtWill = false;
        for (const gun of state.guns) {
          gun.fireRequested = false;
          if (!command.active) {
            gun.phase = "unmanned";
            gun.progress = 0;
          }
        }
        // Ladder orders first, so every new route already respects the one-way ladders.
        this.navigation.setLadderOrders(command.active, this.trim());
        if (command.active) this.assignQuarters();
        else {
          this.reservedCharges.fill(false);
          this.assignWatch();
        }
        this.event(
          "order",
          command.active
            ? "Beat to quarters. Gun crews muster, powder runners to the magazine."
            : "Stand down. Secure the guns and resume the watch.",
        );
        break;
      case "sails":
        if (state.ship.sailOrder === command.order) break;
        state.ship.sailOrder = command.order;
        state.ship.targetSail = SAIL_AREA[command.order];
        for (const member of state.crew)
          if (member.role === "topman") this.assignTopman(member);
        this.event(
          "order",
          `${command.order === "full" ? "Make all plain sail" : command.order === "battle" ? "Set battle sail" : command.order === "reef" ? "Reef the topsails" : "Furl all sail"}. Topmen aloft.`,
        );
        break;
      case "heading":
        if (!Number.isFinite(command.degrees)) return;
        state.ship.targetHeading = ((command.degrees % 360) + 360) % 360;
        this.event(
          "order",
          `Helm, steer ${Math.round(state.ship.targetHeading).toString().padStart(3, "0")}°. Keep her steady.`,
        );
        break;
      case "fire":
        if (!state.stations) {
          this.event(
            "order",
            "The guns are not manned. Beat to quarters first.",
          );
          break;
        }
        if (
          !state.enemy.active ||
          state.enemy.surrendered ||
          state.enemy.sunk
        ) {
          this.event("order", "No hostile target. Hold your fire.");
          break;
        }
        for (const side of ["port", "starboard"] as const)
          if (command.side === side || command.side === "both") {
            if (!this.inArc(side)) {
              this.event(
                "order",
                `${side === "port" ? "Port" : "Starboard"} battery cannot bear. Bring the enemy onto the beam, within 600 metres.`,
              );
              continue;
            }
            const battery = state.guns.filter(
              (gun) => gun.side === side && gun.phase === "ready",
            );
            for (const gun of battery) gun.fireRequested = true;
            this.event(
              "order",
              battery.length
                ? `${side === "port" ? "Port" : "Starboard"} broadside. Fire ${battery.length} guns!`
                : "The battery is still loading. Wait for ready guns.",
            );
          }
        break;
      case "fireAtWill":
        state.fireAtWill = command.active && state.stations;
        if (!command.active)
          for (const gun of state.guns) gun.fireRequested = false;
        this.event(
          "order",
          state.fireAtWill
            ? "Fire as your guns bear. Continue the action."
            : "Cease fire. Hold for my command.",
        );
        break;
      case "ammo":
        state.ammo = command.ammo;
        this.event(
          "order",
          `Load ${command.ammo === "round" ? "round shot" : command.ammo === "chain" ? "chain shot" : "grapeshot"} on the next cycle.`,
        );
        break;
      case "aim":
        state.aim = command.aim;
        this.event("order", `Lay the guns on the enemy’s ${command.aim}.`);
        break;
      case "repair":
        if (state.repairing === command.active) break;
        state.repairing = command.active;
        if (!command.active) this.secureDamageControl();
        this.event(
          "order",
          command.active
            ? "Damage control. All hands to the damage, the pumps and the fire buckets."
            : "Secure damage control. Return to your duties.",
        );
        break;
      case "engage":
        state.enemy.active = command.active;
        if (command.active) {
          Object.assign(state.enemy, shipState(), {
            active: true,
            surrendered: false,
            reload: 45,
          });
          state.enemy.position = worldPosition(state.ship, {
            x: 0,
            y: 0,
            z: 210,
          });
          state.enemy.heading = state.ship.heading;
          state.enemy.targetHeading = state.ship.heading;
          state.enemy.speed = state.ship.speed;
          this.pendingShots.length = 0;
          this.event(
            "order",
            "Sail on the starboard beam! L’Indomptable, 74 guns. Clear for action.",
          );
        } else {
          state.fireAtWill = false;
          this.pendingShots.length = 0;
          this.event("order", "Break off the action.");
        }
        break;
    }
  }
  private inArc(side: Side): boolean {
    const state = this.state;
    const dx = state.enemy.position.x - state.ship.position.x;
    const dz = state.enemy.position.z - state.ship.position.z;
    return (
      Math.hypot(dx, dz) <= 600 &&
      Math.abs(
        wrappedAngle(
          Math.atan2(dz, dx) / DEG -
            state.ship.heading -
            (side === "starboard" ? 90 : -90),
        ),
      ) <= 25
    );
  }
  private moveCrew(seconds: number): void {
    const state = this.state;
    this.navigation.step(state.crew, seconds, state.time, this.trim());
    for (const member of state.crew) {
      if (member.health <= 0) continue;
      const resting = member.task === "off watch" && atWorkstation(member);
      member.fatigue = Math.max(0, Math.min(100, member.fatigue + seconds * (resting ? -.075 : member.moving ? .014 : .006)));
      if (!atWorkstation(member)) continue;
      member.progress = Math.min(1,member.progress + seconds / 12);
      this.faceWorkstation(member, seconds);
      if (member.task !== "patrol") continue;
      // At quarters only the division officers keep walking, each along his own deck.
      if (state.stations && divisionDeck(member.id) === null) continue;
      if (!this.patrolAt[member.id]) this.patrolAt[member.id] = state.time + 6 + member.id % 11;
      if (state.time < this.patrolAt[member.id]) continue;
      const leg = ++this.patrolLeg[member.id];
      if (state.stations) {
        this.assign(member, "patrol", divisionWalk(member.id, leg));
        continue;
      }
      const officer = member.role === "officer";
      const patrolX = officer ? -27 + (member.id + leg * 3) % 7 * 1.25 : -22 + (member.id * 7 + leg * 11) % 46;
      const patrolZ = officer ? (leg % 2 ? -1 : 1) * 2.9 : ((member.id + leg * 3) % 7 - 3) * .85;
      const patrolY = officer ? 10.4 : Math.abs(member.position.y - 8.2) < .1 ? weatherPosition(patrolX, patrolZ).y : member.position.y;
      this.assign(member, "patrol", { x: patrolX, y: patrolY, z: patrolZ });
    }
  }

  private faceWorkstation(member: CrewMember, seconds: number): void {
    let heading = member.heading;
    const site = this.memberSite.get(member.id);
    if (member.task === "aloft" || member.task === "repair rigging" || (member.task === "stand by" && member.position.y > ALOFT_HEIGHT))
      heading = Math.PI / 2 + this.trim();
    else if (site) heading = Math.atan2(site.position.x - member.position.x, site.position.z - member.position.z);
    else if (member.station >= 0 && (member.role === "gunner" || member.role === "sailor" || member.task === "load")) {
      const gun = this.state.guns[member.station];
      heading = Math.atan2(gun.position.x-member.position.x,gun.position.z-member.position.z);
    } else if (member.task === "steer") heading = Math.atan2(-24-member.position.x,.8-member.position.z);
    else if (member.task === "haul braces" || member.duty === "brace trimmer") {
      const mast = MAST_X[braceMast(member.id)];
      heading = Math.atan2(mast-member.position.x,-member.position.z);
    } else if (member.task === "fire musket") heading = sideOf(this.state.ship, this.state.enemy.position) > 0 ? 0 : Math.PI;
    else if (member.task === "tend wounded") heading = Math.atan2(COCKPIT_CENTER.x - member.position.x, COCKPIT_CENTER.z - member.position.z);
    else if (member.task === "repair hull") heading = member.position.z < 0 ? Math.PI : 0;
    else if (member.task === "off watch" || member.task === "wounded") heading = member.position.z < 0 ? 0 : Math.PI;
    else if (member.duty === "officer" && member.task === "stand by") heading = Math.PI / 2;
    const difference = Math.atan2(Math.sin(heading-member.heading),Math.cos(heading-member.heading));
    member.heading += Math.max(-seconds*3,Math.min(seconds*3,difference));
  }
  private updateRunners(): void {
    for (const member of this.state.crew) {
      if (member.role !== "powder runner" || !atWorkstation(member)) continue;
      if (member.carrying && member.station < 0 && member.task === "fetch powder") {
        if (member.progress >= .25) {
          this.state.powder++; this.state.shot++; member.carrying = false;
          if (!this.state.stations) this.assign(member,"off watch",homePosition(member.id,member.role));
        }
        continue;
      }
      if (!this.state.stations) continue;
      if (member.station < 0) {
        if (this.state.time >= this.runnerPoll[member.id]) {
          this.runnerPoll[member.id] = this.state.time + .8;
          this.sendRunner(member);
        }
        continue;
      }
      const gun = this.state.guns[member.station];
      if (member.task === "fetch powder") {
        if (member.progress < 0.5) continue;
        if (this.state.powder <= 0 || this.state.shot <= 0) {
          this.reservedCharges[gun.id] = false;
          member.station = -1;
          continue;
        }
        this.state.powder--;
        this.state.shot--;
        member.carrying = true;
        this.assign(member, "load", {
          x: gun.position.x + (gun.deck === 3 ? .5 : 1.05),
          y: gun.position.y,
          z: gun.position.z - (gun.side === "port" ? -1 : 1) * 2.55,
        });
      } else if (member.task === "load") {
        if (member.progress < .1) continue;
        member.carrying = false;
        this.delivery[gun.id]++;
        this.reservedCharges[gun.id] = false;
        this.sendRunner(member);
      }
    }
  }
  private updateGuns(seconds: number): void {
    const state = this.state;
    for (const gun of state.guns) {
      gun.recoil = Math.max(0, gun.recoil - seconds * 0.65);
      if (!state.stations || state.ship.sunk) continue;
      const team = gun.crew
        .map((id) => state.crew[id])
        .filter((member) => atWorkstation(member) && Math.hypot(member.position.x-gun.position.x,member.position.z-gun.position.z) < 3.5);
      if (team.length < 2) continue;
      if (gun.phase === "ready") {
        for (const member of team) member.task = "ready";
        if (
          (gun.fireRequested || state.fireAtWill) &&
          state.enemy.active &&
          !state.enemy.surrendered &&
          !state.enemy.sunk &&
          this.inArc(gun.side)
        )
          this.fireGun(gun);
        continue;
      }
      if (gun.phase === "load" && this.delivery[gun.id] === 0) {
        for (const member of team) { member.task = "load"; member.progress = 0; }
        continue;
      }
      const duration = PHASE_SECONDS[gun.phase];
      gun.progress += (seconds / Math.max(1, duration)) * (team.length / 4);
      const task =
        gun.phase === "recoil"
          ? "run out"
          : gun.phase === "unmanned"
            ? "muster"
            : gun.phase;
      for (const member of team) {
        member.task = task;
        member.progress = gun.progress;
      }
      if (gun.progress < 1) continue;
      gun.progress = 0;
      switch (gun.phase) {
        case "recoil":
          gun.phase = "sponge";
          break;
        case "sponge":
          gun.phase = "load";
          break;
        case "load":
          this.delivery[gun.id]--;
          this.loadedCharge[gun.id] = true;
          gun.loaded = state.ammo;
          gun.phase = "ram";
          break;
        case "ram":
          gun.phase = "run out";
          break;
        case "run out":
          gun.phase = this.loadedCharge[gun.id] ? "aim" : "sponge";
          break;
        case "aim":
          gun.phase = "ready";
          break;
        default:
          gun.phase = "sponge";
      }
    }
  }
  private fireGun(gun: Gun): void {
    const state = this.state;
    const dims = GUN_DIMENSIONS[gun.calibre];
    const muzzle = GUN_MOUNT_FORWARD + 1.35 * dims.lengthScale;
    const sgn = gun.side === "starboard" ? 1 : -1;
    const from = worldPosition(state.ship, {
      x: gun.position.x,
      y: gun.position.y + dims.axisHeight,
      z: gun.position.z + sgn * muzzle,
    });
    const target = {
      ...state.enemy.position,
      y: (gun.loaded === "chain" || state.aim === "rigging" ? 18 : 5) - DESIGN_WATERLINE,
    };
    const range = Math.hypot(target.x - from.x, target.z - from.z);
    const accuracy =
      Math.max(0.08, 0.88 - range / 950) *
      (gun.loaded === "grape" && range > 180 ? 0.13 : 1);
    this.pendingShots.push({
      arrival: state.time + range / 105,
      target,
      enemy: false,
      ammo: gun.loaded,
      aim: state.aim,
      hit: this.random() < accuracy,
      local: null,
    });
    this.event("shot", "Broadside", from, { target, side: gun.side });
    state.shotsFired++;
    gun.recoil = 1;
    gun.phase = "recoil";
    gun.progress = 0;
    gun.fireRequested = false;
    this.delivery[gun.id] = 0;
    this.loadedCharge[gun.id] = false;
  }
  // ---- damage control ----
  // A hit leaves damage where it struck: a hole to plug (flooding if below the waterline), perhaps a fire,
  // perhaps rigging cut aloft.
  private recordDamage(local: Vec3): void {
    const side = sideOf(this.state.ship, this.state.enemy.position);
    const x = Math.max(-HIT_SPAN_X, Math.min(HIT_SPAN_X, local.x));
    const deck = this.hitDeck();
    if (deck === 0 || this.random() < HOLE_CHANCE) this.addSite("hole", this.inboardOfHull(x, deck, side), deck === 0, 1);
    if (this.random() < FIRE_CHANCE) this.addFire(this.inboardOfHull(x, deck, side));
    if (this.random() < RIGGING_CHANCE) {
      const { mast, level } = SQUARE_SAIL_YARDS[Math.floor(this.random() * SQUARE_SAIL_YARDS.length)];
      const lateral = side * (1.5 + this.random() * 3);
      this.state.ship.rigging = Math.max(0, this.state.ship.rigging - RIGGING_SITE_DAMAGE);
      this.addSite("rigging", yardPosition(mast, level, lateral, this.trim()), false, RIGGING_SITE_DAMAGE, mast, level);
    }
  }
  private hitDeck(): number {
    let roll = this.random();
    for (let deck = 0; deck < HIT_DECK_SHARE.length; deck++) {
      roll -= HIT_DECK_SHARE[deck];
      if (roll < 0) return deck;
    }
    return HIT_DECK_SHARE.length - 1;
  }
  // A place to stand and work just inboard of where the shot came through. A shot through the waist's
  // bulwark carries on into the upper gun deck below the gangway.
  private inboardOfHull(x: number, deck: number, side: number): Vec3 {
    const struck = deck === 3 && x > QUARTERDECK_END && x < FORECASTLE_START ? 2 : deck;
    const y = DECK_HEIGHTS[struck];
    const z = side * Math.max(0, hullHalfWidth(x, y) - HULL_WORK_CLEARANCE);
    return struck === 3 ? weatherPosition(x, z) : { x, y, z };
  }
  private addFire(position: Vec3): void {
    const burning = this.state.damage.find(site => site.kind === "fire" && Math.abs(site.position.y - position.y) < .3
      && Math.hypot(site.position.x - position.x, site.position.z - position.z) < FIRE_MERGE_DISTANCE);
    if (burning) burning.severity += FIRE_START;
    else this.addSite("fire", position, false, FIRE_START);
  }
  private addSite(kind: DamageKind, position: Vec3, belowWaterline: boolean, severity: number, mast = -1, level = -1): void {
    this.state.damage.push({ id: ++this.siteCounter, kind, position, severity, belowWaterline, mast, level, workers: [] });
  }
  // At quarters, or once damage control is ordered, the nearest free hands of the right party go to every
  // damage site and to the pumps. Ordering damage control doubles the hands sent.
  private dispatchDamageControl(): void {
    const state = this.state;
    if (!(state.stations || state.repairing) || state.ship.sunk) return;
    const factor = state.repairing ? DAMAGE_CONTROL_FACTOR : 1;
    for (const site of state.damage) {
      while (site.workers.length < SITE_CREW * factor) {
        const responder = this.responder(site.position, site.kind);
        if (!responder) break;
        this.sendTo(responder, site);
      }
    }
    const pumpHands = state.ship.flooding > FLOODING_TO_PUMP ? PUMP_CREW * factor : 0;
    for (const id of [...this.pumpCrew].slice(pumpHands)) this.returnToPost(state.crew[id]);
    while (this.pumpCrew.size < pumpHands) {
      const hand = this.responder(pumpPost(0), "pump");
      if (!hand) break;
      this.assign(hand, "pump", pumpPost(this.pumpCrew.size));
      this.pumpCrew.add(hand.id);
    }
    if (!state.repairing) return;
    // Carpenters with no hole to plug make good the hull at their posts while damage control is ordered.
    for (const member of state.crew)
      if (member.role === "carpenter" && member.health > 0 && member.task !== "wounded" && !this.busy(member))
        this.assign(member, "repair hull", quarterPost(member.id, "carpenter", 0).position);
  }
  // Who answers each kind of damage: carpenters plug holes, top parties mend rigging, and the ready party
  // fights fires and mans the pumps. Off quarters the same trades answer from their watch.
  private answers(member: CrewMember, kind: DamageKind | "pump"): boolean {
    const free = member.duty === "watch" || member.duty === "carpenter" || member.duty === "ready party" || member.duty === "top party";
    if (!free) return false;
    switch (kind) {
      case "hole": return member.role === "carpenter";
      case "rigging": return member.role === "topman" && !this.settingSail();
      default: return member.duty === "ready party" || (member.duty === "watch" && member.role === "sailor");
    }
  }
  // Who is called on when the proper party has no one free: the crews of guns that cannot bear fight
  // fires and pump, and once damage control is ordered they and the ready party help plug holes too.
  private answersInNeed(member: CrewMember, kind: DamageKind | "pump"): boolean {
    if (kind === "rigging") return false;
    if (kind === "hole") return this.state.repairing && (member.duty === "ready party" || this.offSideGunner(member));
    return this.offSideGunner(member);
  }
  private responder(position: Vec3, kind: DamageKind | "pump"): CrewMember | null {
    return this.nearestFree(position, member => this.answers(member, kind))
      ?? this.nearestFree(position, member => this.answersInNeed(member, kind));
  }
  private sendTo(member: CrewMember, site: DamageSite): void {
    this.assign(member, site.kind === "hole" ? "repair hull" : site.kind === "fire" ? "fight fire" : "repair rigging", site.position);
    this.memberSite.set(member.id, site);
    site.workers.push(member.id);
  }
  private returnToPost(member: CrewMember): void {
    this.leaveWork(member);
    if (this.state.stations) this.assignQuarterPost(member);
    else this.assignWatchPost(member);
  }
  private secureDamageControl(): void {
    for (const member of this.state.crew) {
      if (member.health <= 0 || member.task === "wounded") continue;
      if (this.busy(member) || (member.role === "carpenter" && member.task === "repair hull")) this.returnToPost(member);
    }
  }
  private workingAt(member: CrewMember, site: DamageSite): boolean {
    return this.memberSite.get(member.id) === site && atWorkstation(member);
  }
  private resolveSite(site: DamageSite): void {
    this.state.damage = this.state.damage.filter(other => other !== site);
    for (const id of [...site.workers]) this.returnToPost(this.state.crew[id]);
  }
  private woundCrewMember(member: CrewMember, injury: number): void {
    if (member.health <= 0) return;
    member.health = Math.max(0, member.health - injury);
    if (member.health === 0) {
      this.leaveStation(member);
      member.speed = 0;
      member.locomotion = "idle";
      member.moving = false;
      member.route.length = 0;
      return;
    }
    if (member.health < WOUNDED_HEALTH && member.task !== "wounded") this.sendToCockpit(member);
  }
  // Takes a casualty out of his work; a gun that loses a man at quarters is made up again at once.
  private leaveStation(member: CrewMember): void {
    this.leaveWork(member);
    if (member.role === "powder runner" && member.station >= 0) this.reservedCharges[member.station] = false;
    member.carrying = false;
    const gun = member.duty === "gun" && member.station >= 0 ? this.state.guns[member.station] : undefined;
    member.station = -1;
    if (!gun) return;
    gun.crew = gun.crew.filter(id => id !== member.id);
    if (this.state.stations) this.refillGun(gun);
  }
  private sendToCockpit(member: CrewMember): void {
    this.leaveStation(member);
    const berth = this.state.crew.filter(other => other.task === "wounded").length % COCKPIT_BERTHS;
    this.assign(member, "wounded", cockpitBerth(berth));
  }
  // The surgeon's party shares its care among the wounded in the cockpit; a man well enough goes back to duty.
  private updateWounded(seconds: number): void {
    const crew = this.state.crew;
    const patients = crew.filter(member => member.task === "wounded" && atWorkstation(member));
    if (!patients.length) return;
    const surgeons = crew.filter(member => member.duty === "surgeon" && member.task === "tend wounded" && atWorkstation(member)).length;
    const care = UNTENDED_HEAL_RATE + surgeons * SURGEON_HEAL_RATE / patients.length;
    for (const patient of patients) {
      patient.health = Math.min(100, patient.health + care * seconds);
      if (patient.health >= RECOVERED_HEALTH) this.returnToDuty(patient);
    }
  }
  private returnToDuty(member: CrewMember): void {
    // The surgeon discharges him, so assign may give him work again.
    member.task = "stand by";
    if (!this.state.stations) {
      this.assignWatchPost(member);
      return;
    }
    const gun = member.role === "gunner" ? this.state.guns[Math.floor(member.id / GUN_CREW)] : undefined;
    if (gun && gun.crew.length < GUN_CREW) {
      gun.crew.push(member.id);
      this.musterAtGun(gun, member, this.freeGunSlot(gun, member.id));
      return;
    }
    this.assignQuarterPost(member);
  }
  // Visual only: marines on the engaged side and in the tops shoulder their muskets and fire on the enemy.
  private updateMarines(): void {
    const state = this.state, enemy = state.enemy;
    const range = Math.hypot(enemy.position.x - state.ship.position.x, enemy.position.z - state.ship.position.z);
    const engaged = state.stations && enemy.active && !enemy.sunk && !enemy.surrendered && !state.ship.sunk && range < MUSKET_RANGE;
    const side = sideOf(state.ship, enemy.position);
    for (const member of state.crew) {
      if (member.duty !== "marine" || member.task === "wounded" || !atWorkstation(member)) continue;
      const firing = engaged && (member.position.y > ALOFT_HEIGHT || Math.sign(member.position.z) === side);
      if (!firing) {
        if (member.task === "fire musket") member.task = "stand by";
        continue;
      }
      if (member.task !== "fire musket") {
        member.task = "fire musket";
        this.musketReady[member.id] = state.time + this.random() * MUSKET_RELOAD;
      }
      if (state.time < this.musketReady[member.id]) continue;
      this.musketReady[member.id] = state.time + MUSKET_RELOAD + this.random() * MUSKET_RELOAD_SPREAD;
      member.progress = 0;
      this.event("musket", "Musket fire", worldPosition(state.ship, {
        x: member.position.x, y: member.position.y + MUSKET_HEIGHT, z: member.position.z + side * MUSKET_REACH,
      }));
    }
  }
  private updateDamage(seconds: number): void {
    const ship = this.state.ship;
    let inflow = 0, hullWork = 0;
    for (const site of this.state.damage) {
      const working = site.workers.filter(id => this.workingAt(this.state.crew[id], site)).length;
      if (site.kind === "hole") {
        site.severity -= working * PLUG_RATE * seconds;
        hullWork += working;
        if (site.belowWaterline) inflow += FLOOD_RATE * Math.max(0, site.severity);
      } else if (site.kind === "fire") {
        site.severity += (site.severity * FIRE_SPREAD_RATE - working * FIRE_FIGHT_RATE) * seconds;
      } else {
        const mended = Math.min(site.severity, working * RIGGING_REPAIR_RATE * seconds);
        site.severity -= mended;
        ship.rigging = Math.min(100, ship.rigging + mended);
      }
    }
    for (const site of this.state.damage.filter(site => site.severity <= 0)) this.resolveSite(site);
    let pumping = 0;
    for (const id of this.pumpCrew) if (this.state.crew[id].task === "pump" && atWorkstation(this.state.crew[id])) pumping++;
    for (const member of this.state.crew)
      if (member.task === "repair hull" && !this.memberSite.has(member.id) && atWorkstation(member)) hullWork++;
    ship.fire = this.state.damage.reduce((total, site) => total + (site.kind === "fire" ? site.severity : 0), 0);
    ship.flooding = Math.max(0, ship.flooding
      + seconds * ((ship.hull < BREACHED_HULL ? BREACHED_HULL_FLOOD_RATE : 0) + inflow - pumping * PUMP_RATE));
    ship.hull = Math.max(0, Math.min(100,
      ship.hull + seconds * (hullWork * HULL_REPAIR_RATE - ship.fire * 0.006 - ship.flooding * 0.004)));
    if (ship.hull < this.lastHullWarning - 20) {
      this.lastHullWarning = ship.hull;
      this.event(
        "damage",
        `Hull integrity ${Math.round(ship.hull)}%. ${ship.fire > 1 ? "Fire below decks! " : ""}Damage control required.`,
      );
    }
    if (ship.hull <= 0 && !ship.sunk) {
      ship.sunk = true;
      this.state.fireAtWill = false;
      this.event("damage", "The ship is sinking. Abandon ship.");
    }
    if (this.state.enemy.hull <= 0 && !this.state.enemy.sunk) {
      this.state.enemy.sunk = true;
      this.event("damage", "L’Indomptable is sinking. Cease fire.");
    } else if (
      (this.state.enemy.hull < 15 || this.state.enemy.crewHealth < 20) &&
      !this.state.enemy.surrendered
    ) {
      this.state.enemy.surrendered = true;
      this.event(
        "order",
        "L’Indomptable has struck her colours. The action is won.",
      );
    }
  }
  private updateEnemy(seconds: number): void {
    const state = this.state,
      enemy = state.enemy;
    if (!enemy.active || enemy.sunk || enemy.surrendered) return;
    const heading = state.ship.heading * DEG;
    const desired = {
      x: state.ship.position.x - Math.sin(heading) * 220,
      z: state.ship.position.z + Math.cos(heading) * 220,
    };
    // The opponent sails an offset parallel course rather than teleporting to a firing position.
    const desiredBearing =
      Math.atan2(desired.z - enemy.position.z, desired.x - enemy.position.x) /
      DEG;
    const errorDistance = Math.hypot(
      desired.x - enemy.position.x,
      desired.z - enemy.position.z,
    );
    const targetHeading =
      errorDistance > 85 ? desiredBearing : state.ship.heading;
    enemy.heading =
      (enemy.heading +
        Math.max(
          -seconds,
          Math.min(seconds, wrappedAngle(targetHeading - enemy.heading)),
        ) +
        360) %
      360;
    enemy.speed +=
      (Math.min(7, state.ship.speed + (errorDistance > 85 ? 2 : 0)) *
        (0.35 + (0.65 * enemy.rigging) / 100) -
        enemy.speed) *
      seconds *
      0.03;
    enemy.position.x +=
      Math.cos(enemy.heading * DEG) * enemy.speed * 0.5144 * seconds;
    enemy.position.z +=
      Math.sin(enemy.heading * DEG) * enemy.speed * 0.5144 * seconds;
    enemy.reload -= seconds;
    const range = Math.hypot(
      enemy.position.x - state.ship.position.x,
      enemy.position.z - state.ship.position.z,
    );
    if (enemy.reload > 0 || range > 600) return;
    const bearing =
      Math.atan2(
        state.ship.position.z - enemy.position.z,
        state.ship.position.x - enemy.position.x,
      ) / DEG;
    if (Math.abs(Math.abs(wrappedAngle(bearing - enemy.heading)) - 90) > 30)
      return;
    enemy.reload = 38 + this.random() * 12;
    this.event("damage", "Enemy broadside! Round shot incoming.");
    for (let index = 0; index < 20; index++) {
      const from = worldPosition(enemy, {
        x: -20 + index * 2,
        y: 3.4 + (index % 2) * 2.4,
        z: 0,
      });
      const local = { x: -20 + this.random() * 40, y: 3.4, z: (this.random() - 0.5) * 9 };
      const target = worldPosition(state.ship, local);
      this.event("shot", "Enemy gunfire", from, { target, enemy: true });
      this.pendingShots.push({
        arrival: state.time + range / 105 + index * 0.035,
        target,
        local,
        enemy: true,
        ammo: "round",
        aim: "hull",
        hit: this.random() < 0.53,
      });
    }
  }
  private resolveShots(): void {
    const state = this.state;
    for (let index = this.pendingShots.length - 1; index >= 0; index--) {
      const shot = this.pendingShots[index];
      if (shot.arrival > state.time) continue;
      this.pendingShots.splice(index, 1);
      if (!shot.hit) {
        this.event("splash", "Shot falls short", { ...shot.target, y: 0 });
        continue;
      }
      const target = shot.enemy ? state.ship : state.enemy;
      const rigging = shot.ammo === "chain" || shot.aim === "rigging";
      const crew = shot.ammo === "grape" || shot.aim === "crew";
      target.hull = Math.max(
        0,
        target.hull - (rigging ? 0.13 : crew ? 0.15 : 0.72),
      );
      // Rigging cut on our own ship is recorded as damage aloft, where the top parties can mend it.
      if (!shot.enemy) target.rigging = Math.max(0, target.rigging - (rigging ? 1.65 : 0.13));
      target.crewHealth = Math.max(0, target.crewHealth - (crew ? 2.1 : 0.25));
      if (!shot.enemy) state.hits++;
      if (shot.local) {
        this.recordDamage(shot.local);
        const casualties = 1 + Math.floor(this.random() * 3);
        for (let casualty = 0; casualty < casualties; casualty++)
          this.woundCrewMember(state.crew[Math.floor(this.random() * state.crew.length)], 30 + this.random() * 55);
      }
      this.event(
        "hit",
        shot.enemy
          ? "Round shot strikes Resolute."
          : "Shot strikes L’Indomptable.",
        shot.target,
        { enemy: shot.enemy },
      );
    }
  }
  update(seconds: number): void {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const state = this.state;
    state.time += seconds;
    this.moveCrew(seconds);
    if (Math.abs(state.ship.sail - state.ship.targetSail) > 0.003) {
      const workers = state.crew.filter(
        (member) =>
          member.role === "topman" && atWorkstation(member) && member.position.y > 18 && member.task === "aloft",
      ).length;
      state.ship.sail +=
        Math.sign(state.ship.targetSail - state.ship.sail) *
        Math.min(
          Math.abs(state.ship.targetSail - state.ship.sail),
          (workers / 96) * seconds * 0.018,
        );
      if (Math.abs(state.ship.sail - state.ship.targetSail) < 0.003) {
        state.ship.sail = state.ship.targetSail;
        this.event(
          "order",
          `Sail order complete. ${Math.round(state.ship.sail * 100)}% canvas set.`,
        );
        for (const member of state.crew) {
          if (member.role !== "topman") continue;
          if (state.stations) this.assignQuarterPost(member);
          else this.assignWatchPost(member);
        }
      }
    }
    const ship = state.ship;
    const windAngle = Math.abs(
      wrappedAngle(ship.heading - state.wind.direction),
    );
    const windDrive =
      windAngle < 35
        ? 0
        : Math.sin(((windAngle - 35) / 145) * Math.PI * 0.8) * 0.9 + 0.1;
    const desiredSpeed = ship.sunk
      ? 0
      : state.wind.speed *
        0.67 *
        ship.sail *
        windDrive *
        (0.35 + (0.65 * ship.rigging) / 100) *
        (1 - ship.flooding * 0.015);
    ship.speed +=
      (Math.max(0, desiredSpeed) - ship.speed) * Math.min(1, seconds * 0.035);
    const helm = state.crew.some(
      (member) =>
        member.role === "officer" &&
        member.task === "steer" &&
        atWorkstation(member),
    );
    const braced = this.braceTheYards();
    const turn = helm ? Math.min(1.1, ship.speed * 0.23) * seconds * braced : 0;
    ship.heading =
      (ship.heading +
        Math.max(
          -turn,
          Math.min(turn, wrappedAngle(ship.targetHeading - ship.heading)),
        ) +
        360) %
      360;
    ship.position.x +=
      Math.cos(ship.heading * DEG) * ship.speed * 0.5144 * seconds;
    ship.position.z +=
      Math.sin(ship.heading * DEG) * ship.speed * 0.5144 * seconds;
    this.updateRunners();
    this.dispatchDamageControl();
    this.updateMarines();
    this.updateGuns(seconds);
    this.updateEnemy(seconds);
    this.resolveShots();
    this.updateDamage(seconds);
    this.updateWounded(seconds);
    if (state.time > this.watchInterval) {
      this.watchInterval = state.time + 240;
      if (!state.stations) this.assignWatch();
    }
    while (state.events.length && state.events[0].time < state.time - 12)
      state.events.shift();
  }

  // Brace trimmers haul while she comes round and stand by otherwise; short of hands, she turns slower.
  // Returns the fraction of her full rate of turn.
  private braceTheYards(): number {
    const ship = this.state.ship;
    const turning = Math.abs(wrappedAngle(ship.targetHeading - ship.heading)) > TURNING_THRESHOLD;
    let trimmers = 0;
    for (const member of this.state.crew) {
      if (member.role !== "topman" || !atWorkstation(member)) continue;
      if (member.duty === "brace trimmer") member.task = turning ? "haul braces" : "stand by";
      if (member.task === "haul braces") trimmers++;
    }
    return UNBRACED_TURN + (1 - UNBRACED_TURN) * Math.min(1, trimmers / TRIMMERS_NEEDED);
  }

  debugCrew(id: number): CrewDebug {
    const member = this.state.crew[id];
    const nearby = this.state.crew
      .filter(other => other.id !== id && Math.abs(other.position.y - member.position.y) < NEARBY_DECK_TOLERANCE)
      .map(other => ({ other, distance: Math.hypot(other.position.x - member.position.x, other.position.z - member.position.z) }))
      .filter(({ distance }) => distance < NEARBY_DISTANCE)
      .sort((a, b) => a.distance - b.distance)
      .map(({ other, distance }) => ({ ...this.crewSnapshot(other), distance }));
    return { ...this.crewSnapshot(member), nearby };
  }

  private crewSnapshot(member: CrewMember): Omit<CrewDebug, "nearby"> {
    const gun = member.station >= 0 ? this.state.guns[member.station] : undefined;
    return {
      time: this.state.time,
      id: member.id, name: member.name, role: member.role, task: member.task, duty: member.duty,
      damageSite: this.memberSite.get(member.id) ?? null,
      locomotion: member.locomotion, moving: member.moving, carrying: member.carrying,
      station: member.station, gunPhase: gun?.phase ?? null,
      position: { ...member.position }, destination: { ...member.destination },
      speed: member.speed, heading: member.heading, health: member.health, fatigue: member.fatigue, progress: member.progress,
      navigation: this.navigation.debugReport(member),
    };
  }
}
export function createSimulation(): Simulation {
  return new NavalSimulation();
}
