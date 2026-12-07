import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { CrateKind, ItemKind, Rect } from "../sim/layout.ts";
import { pixelMaterial } from "./textures.ts";

export interface ItemShape {
  readonly width: number;
  readonly height: number;
  readonly depth: number;
}

export const ITEM_SHAPES: Record<ItemKind, ItemShape> = {
  wheat: { width: 0.5, height: 0.26, depth: 0.26 },
  flour: { width: 0.46, height: 0.24, depth: 0.34 },
  bread: { width: 0.46, height: 0.2, depth: 0.28 },
  cash: { width: 0.42, height: 0.09, depth: 0.22 },
  gold: { width: 0.42, height: 0.09, depth: 0.22 },
  "bread-crate": { width: 0.5, height: 0.34, depth: 0.4 },
  "cheese-crate": { width: 0.5, height: 0.34, depth: 0.4 },
  "sandwich-crate": { width: 0.5, height: 0.34, depth: 0.4 },
  milk: { width: 0.22, height: 0.36, depth: 0.22 },
  cheese: { width: 0.4, height: 0.15, depth: 0.4 },
  apple: { width: 0.3, height: 0.3, depth: 0.3 },
  juice: { width: 0.22, height: 0.36, depth: 0.22 },
  pie: { width: 0.42, height: 0.14, depth: 0.42 },
  "juice-crate": { width: 0.5, height: 0.34, depth: 0.4 },
  "pie-crate": { width: 0.5, height: 0.34, depth: 0.4 },
  sandwich: { width: 0.46, height: 0.24, depth: 0.32 },
  egg: { width: 0.22, height: 0.28, depth: 0.22 },
  cake: { width: 0.44, height: 0.24, depth: 0.44 },
  "cake-crate": { width: 0.5, height: 0.34, depth: 0.4 },
};

const COLORS = {
  wheat: 0xf2c94c,
  twine: 0x9a6b3a,
  sack: 0xf4efe1,
  sackBand: 0x6aa7d8,
  crust: 0xd98b3a,
  crumb: 0xf6d08a,
  bill: 0x4caf50,
  billBand: 0xf1f3e0,
  skin: 0xf5c9a0,
  pants: 0x3f5a8a,
  eye: 0x2b2118,
  straw: 0xe8c872,
  hatBand: 0xc0503a,
  basket: 0xa0703f,
  stone: 0xd8c8ab,
  roof: 0xb5523b,
  sail: 0xfaf3e3,
  darkWood: 0x6b4426,
  wood: 0xb07a45,
  lightWood: 0xc99560,
  brick: 0xa5583a,
  clay: 0xd27a4f,
  ovenMouth: 0x2b1a12,
  stripeRed: 0xe0504a,
  stripeWhite: 0xfbf4e6,
  stalk: 0x86b84a,
  earGrowing: 0xa9d16a,
  trunk: 0x7a5333,
  leaves: 0x4f9e4a,
  leavesLight: 0x66b85a,
  soil: 0x8a5a3b,
  milk: 0xfdfdf8,
  milkCap: 0x4f8fd8,
  cheese: 0xf5c542,
  cheeseHole: 0xd9a520,
  cowWhite: 0xf7f4ee,
  cowSpot: 0x2d2a26,
  cowNose: 0xf0a5a5,
  horn: 0xe9dcc0,
  fence: 0xd2a46e,
  pressWood: 0x9c6a3c,
  vat: 0xc99560,
  lettuce: 0x7cc35a,
  cafeGreen: 0x5aa469,
  crate: 0xc79a5e,
  crateSlat: 0x9c7442,
  cardboard: 0xc9a06a,
  belt: 0x3b3f45,
  truckRed: 0xd8483b,
  glass: 0x2b3a4a,
  tire: 0x2b2b2b,
  hubcap: 0xd0d4d8,
  apple: 0xd63a2f,
  appleLeaf: 0x4e9a3e,
  juice: 0xf6a531,
  pieCrust: 0xe0a050,
  pieLattice: 0xb9773a,
  ovenStone: 0x9fa6ad,
  stoneDome: 0xb7bcc2,
  stallOrange: 0xf08a24,
  signBoard: 0x8a5a33,
  egg: 0xf7ecd9,
  sponge: 0xf3d6a0,
  icing: 0xf4a6c0,
  cherry: 0xd6223a,
  hen: 0xfbfaf5,
  beak: 0xf2a33a,
  comb: 0xe0443a,
  barnRed: 0xb5473a,
  henRoof: 0x6e4a35,
  cream: 0xf2e3c9,
  scooter: 0xe0504a,
  board: 0xe2c08f,
  metal: 0x8c949c,
} as const;

const materials = new Map<number, THREE.MeshStandardMaterial>();

export function paint(color: number): THREE.MeshStandardMaterial {
  let material = materials.get(color);
  if (!material) {
    material = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
    materials.set(color, material);
  }
  return material;
}

export function solid(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

const WHEAT_BUNDLE = new THREE.CylinderGeometry(0.13, 0.13, 0.5, 12).rotateZ(Math.PI / 2);
const WHEAT_TIE = new THREE.CylinderGeometry(0.138, 0.138, 0.08, 12).rotateZ(Math.PI / 2);
const FLOUR_SACK = new RoundedBoxGeometry(0.46, 0.24, 0.34, 2, 0.08);
const FLOUR_BAND = new THREE.BoxGeometry(0.465, 0.07, 0.345);
const BREAD_LOAF = new RoundedBoxGeometry(0.46, 0.2, 0.28, 3, 0.09);
const BREAD_SCORE = new THREE.BoxGeometry(0.04, 0.02, 0.2);
const BREAD_SCORE_OFFSETS = [-0.12, 0, 0.12];
const BREAD_SCORE_ANGLE = 0.5;
const CASH_BUNDLE = new THREE.BoxGeometry(0.42, 0.09, 0.22);
const CASH_BAND = new THREE.BoxGeometry(0.08, 0.095, 0.225);
const MILK_BOTTLE = new THREE.CylinderGeometry(0.1, 0.11, 0.3, 12).translate(0, -0.03, 0);
const MILK_CAP = new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12).translate(0, 0.15, 0);
const CHEESE_WHEEL = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 18);
const CHEESE_HOLE = new THREE.SphereGeometry(0.035, 8, 6);
const SANDWICH_BUN = new RoundedBoxGeometry(0.44, 0.08, 0.3, 2, 0.035);
const SANDWICH_TOP = new RoundedBoxGeometry(0.44, 0.09, 0.3, 2, 0.04);
const SANDWICH_LETTUCE = new THREE.BoxGeometry(0.46, 0.025, 0.32);
const SANDWICH_CHEESE = new THREE.BoxGeometry(0.45, 0.035, 0.31);
const CRATE_BODY = new THREE.BoxGeometry(0.5, 0.34, 0.4);
const CRATE_SLAT = new THREE.BoxGeometry(0.51, 0.05, 0.41);
const CRATE_SLAT_HEIGHTS = [-0.1, 0.06];
// Each crate shows its contents through the open top.
const CRATE_CONTENTS = new THREE.BoxGeometry(0.44, 0.03, 0.34);
const CRATE_TOPS: Record<CrateKind, number> = {
  "bread-crate": 0xd98b3a,
  "cheese-crate": 0xf5c542,
  "sandwich-crate": 0x7cc35a,
  "juice-crate": 0xf6a531,
  "pie-crate": 0xe0a050,
  "cake-crate": 0xf4a6c0,
};
const GOLD_BAR = new RoundedBoxGeometry(0.42, 0.09, 0.22, 2, 0.025);
const GOLD = new THREE.MeshStandardMaterial({ color: 0xf2c230, metalness: 0.6, roughness: 0.35, emissive: 0x3a2a00 });
const APPLE = new THREE.SphereGeometry(0.14, 12, 9);
const APPLE_STEM = new THREE.CylinderGeometry(0.015, 0.015, 0.08, 5).translate(0, 0.16, 0);
const APPLE_LEAF = new THREE.BoxGeometry(0.09, 0.015, 0.05).translate(0.05, 0.17, 0);
const JUICE_BOTTLE = new THREE.CylinderGeometry(0.1, 0.11, 0.3, 12).translate(0, -0.03, 0);
const JUICE_CAP = new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12).translate(0, 0.15, 0);
const PIE_DISH = new THREE.CylinderGeometry(0.21, 0.18, 0.14, 18);
const PIE_LATTICE = new THREE.BoxGeometry(0.36, 0.02, 0.05);
const PIE_LATTICE_OFFSETS = [-0.1, 0, 0.1];
const EGG = new THREE.SphereGeometry(0.1, 12, 9).scale(1, 1.3, 1);
const CAKE_SPONGE = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 18).translate(0, -0.03, 0);
const CAKE_ICING = new THREE.CylinderGeometry(0.21, 0.21, 0.05, 18).translate(0, 0.07, 0);
const CAKE_CHERRY = new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.12, 0);
const CHEESE_HOLE_SPOTS: readonly (readonly [number, number])[] = [
  [0.08, 0.05],
  [-0.09, 0.07],
  [0.02, -0.1],
];

export function createItemObject(kind: ItemKind): THREE.Group {
  const group = new THREE.Group();
  switch (kind) {
    case "wheat":
      group.add(solid(WHEAT_BUNDLE, paint(COLORS.wheat)), solid(WHEAT_TIE, paint(COLORS.twine)));
      break;
    case "flour":
      group.add(solid(FLOUR_SACK, paint(COLORS.sack)), solid(FLOUR_BAND, paint(COLORS.sackBand)));
      break;
    case "bread":
      group.add(solid(BREAD_LOAF, paint(COLORS.crust)));
      for (const offset of BREAD_SCORE_OFFSETS) {
        const score = solid(BREAD_SCORE, paint(COLORS.crumb), offset, ITEM_SHAPES.bread.height / 2, 0);
        score.rotation.y = BREAD_SCORE_ANGLE;
        group.add(score);
      }
      break;
    case "cash":
      group.add(solid(CASH_BUNDLE, paint(COLORS.bill)), solid(CASH_BAND, paint(COLORS.billBand)));
      break;
    case "milk":
      group.add(solid(MILK_BOTTLE, paint(COLORS.milk)), solid(MILK_CAP, paint(COLORS.milkCap)));
      break;
    case "cheese":
      group.add(solid(CHEESE_WHEEL, paint(COLORS.cheese)));
      for (const [x, z] of CHEESE_HOLE_SPOTS) {
        group.add(solid(CHEESE_HOLE, paint(COLORS.cheeseHole), x, ITEM_SHAPES.cheese.height / 2, z));
      }
      break;
    case "sandwich":
      group.add(
        solid(SANDWICH_BUN, paint(COLORS.crust), 0, -0.08, 0),
        solid(SANDWICH_LETTUCE, paint(COLORS.lettuce), 0, -0.03, 0),
        solid(SANDWICH_CHEESE, paint(COLORS.cheese), 0, 0, 0),
        solid(SANDWICH_TOP, paint(COLORS.crust), 0, 0.065, 0),
      );
      break;
    case "apple":
      group.add(solid(APPLE, paint(COLORS.apple)), solid(APPLE_STEM, paint(COLORS.darkWood)), solid(APPLE_LEAF, paint(COLORS.appleLeaf)));
      break;
    case "juice":
      group.add(solid(JUICE_BOTTLE, paint(COLORS.juice)), solid(JUICE_CAP, paint(COLORS.appleLeaf)));
      break;
    case "pie":
      group.add(solid(PIE_DISH, paint(COLORS.pieCrust)));
      for (const offset of PIE_LATTICE_OFFSETS) {
        group.add(solid(PIE_LATTICE, paint(COLORS.pieLattice), 0, 0.075, offset));
        const crossing = solid(PIE_LATTICE, paint(COLORS.pieLattice), offset, 0.08, 0);
        crossing.rotation.y = Math.PI / 2;
        group.add(crossing);
      }
      break;
    case "egg":
      group.add(solid(EGG, paint(COLORS.egg)));
      break;
    case "cake":
      group.add(solid(CAKE_SPONGE, paint(COLORS.sponge)), solid(CAKE_ICING, paint(COLORS.icing)), solid(CAKE_CHERRY, paint(COLORS.cherry)));
      break;
    case "gold":
      group.add(solid(GOLD_BAR, GOLD));
      break;
    case "bread-crate":
    case "cheese-crate":
    case "sandwich-crate":
    case "juice-crate":
    case "pie-crate":
    case "cake-crate":
      group.add(
        solid(CRATE_BODY, paint(COLORS.crate)),
        solid(CRATE_CONTENTS, paint(CRATE_TOPS[kind]), 0, 0.16, 0),
        ...CRATE_SLAT_HEIGHTS.map((y) => solid(CRATE_SLAT, paint(COLORS.crateSlat), 0, y, 0)),
      );
      break;
  }
  return group;
}

export interface CharacterRig {
  readonly root: THREE.Group;
  readonly body: THREE.Group;
  readonly leftLeg: THREE.Group;
  readonly rightLeg: THREE.Group;
  readonly leftArm: THREE.Group;
  readonly rightArm: THREE.Group;
}

export interface CharacterGear {
  readonly hat: boolean;
  readonly basket: boolean;
}

const LEG = new THREE.CapsuleGeometry(0.09, 0.22, 4, 8).translate(0, -0.2, 0);
const ARM = new THREE.CapsuleGeometry(0.07, 0.26, 4, 8).translate(0, -0.18, 0);
const TORSO = new THREE.CapsuleGeometry(0.28, 0.32, 6, 12);
const HEAD = new THREE.SphereGeometry(0.25, 16, 12);
const EYE = new THREE.SphereGeometry(0.035, 8, 6);
const HAT_BRIM = new THREE.CylinderGeometry(0.4, 0.4, 0.04, 20);
const HAT_CROWN = new THREE.CylinderGeometry(0.18, 0.22, 0.2, 16);
const HAT_BAND = new THREE.CylinderGeometry(0.225, 0.225, 0.05, 16);
const BASKET_TRAY = new RoundedBoxGeometry(0.58, 0.08, 0.44, 2, 0.03);
const BASKET_STRAP = new THREE.BoxGeometry(0.06, 0.5, 0.04);

// The top of the basket tray, in the character's frame (it faces +z, so its back is -z).
export const STACK_BASE_LOCAL = new THREE.Vector3(0, 0.6, -0.52);
// Where customers hold their bread, in front of the chest.
export const CARRY_BASE_LOCAL = new THREE.Vector3(0, 0.72, 0.42);

function limb(geometry: THREE.BufferGeometry, color: number, x: number, y: number): THREE.Group {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  pivot.add(solid(geometry, paint(color)));
  return pivot;
}

export function createCharacter(shirt: number, gear: CharacterGear): CharacterRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const leftLeg = limb(LEG, COLORS.pants, -0.13, 0.42);
  const rightLeg = limb(LEG, COLORS.pants, 0.13, 0.42);
  const leftArm = limb(ARM, shirt, -0.34, 1.02);
  const rightArm = limb(ARM, shirt, 0.34, 1.02);
  body.add(
    solid(TORSO, paint(shirt), 0, 0.82, 0),
    solid(HEAD, paint(COLORS.skin), 0, 1.36, 0),
    solid(EYE, paint(COLORS.eye), -0.09, 1.4, 0.22),
    solid(EYE, paint(COLORS.eye), 0.09, 1.4, 0.22),
    leftArm,
    rightArm,
  );
  if (gear.hat) {
    body.add(
      solid(HAT_BRIM, paint(COLORS.straw), 0, 1.56, 0),
      solid(HAT_CROWN, paint(COLORS.straw), 0, 1.68, 0),
      solid(HAT_BAND, paint(COLORS.hatBand), 0, 1.62, 0),
    );
  }
  if (gear.basket) {
    body.add(
      solid(BASKET_TRAY, paint(COLORS.basket), 0, STACK_BASE_LOCAL.y - 0.04, STACK_BASE_LOCAL.z),
      solid(BASKET_STRAP, paint(COLORS.basket), -0.17, 0.85, -0.27),
      solid(BASKET_STRAP, paint(COLORS.basket), 0.17, 0.85, -0.27),
    );
  }
  root.add(body, leftLeg, rightLeg);
  return { root, body, leftLeg, rightLeg, leftArm, rightArm };
}

export interface StationRig {
  readonly root: THREE.Group;
  animate(working: boolean, dt: number, elapsed: number): void;
}

const MILL_WALLS = new RoundedBoxGeometry(2.0, 1.5, 1.6, 2, 0.08);
const MILL_ROOF = new THREE.ConeGeometry(1.55, 1.0, 4).rotateY(Math.PI / 4);
const MILL_DOOR = new THREE.BoxGeometry(0.5, 0.75, 0.04);
const MILL_HUB = new THREE.CylinderGeometry(0.14, 0.14, 0.18, 12).rotateX(Math.PI / 2);
const MILL_BLADE = new THREE.BoxGeometry(0.26, 1.05, 0.04).translate(0, 0.62, 0);
const MILL_BLADE_COUNT = 4;
const MILL_SPIN_SPEED = 5;
const SPIN_RESPONSE = 3;

export function createMill(): StationRig {
  const root = new THREE.Group();
  const blades = new THREE.Group();
  blades.position.set(0, 1.75, 0.92);
  blades.add(solid(MILL_HUB, paint(COLORS.darkWood)));
  for (let index = 0; index < MILL_BLADE_COUNT; index += 1) {
    const blade = solid(MILL_BLADE, paint(COLORS.sail));
    blade.rotation.z = (index * Math.PI * 2) / MILL_BLADE_COUNT;
    blades.add(blade);
  }
  root.add(
    solid(MILL_WALLS, pixelMaterial("bricks", COLORS.stone, 2, 1.5), 0, 0.75, 0),
    solid(MILL_ROOF, pixelMaterial("shingles", COLORS.roof, 8.8, 1.5), 0, 2.0, 0),
    solid(MILL_DOOR, pixelMaterial("planks", COLORS.darkWood, 0.5, 0.75), 0, 0.375, 0.81),
    blades,
  );
  let spinSpeed = 0;
  return {
    root,
    animate(working, dt) {
      spinSpeed += ((working ? MILL_SPIN_SPEED : 0) - spinSpeed) * (1 - Math.exp(-SPIN_RESPONSE * dt));
      blades.rotation.z -= spinSpeed * dt;
    },
  };
}

const OVEN_BASE = new RoundedBoxGeometry(2.1, 0.6, 1.7, 2, 0.06);
const OVEN_DOME = new THREE.SphereGeometry(0.95, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
const OVEN_DOME_SCALE = new THREE.Vector3(1, 0.95, 0.85);
const OVEN_MOUTH = new THREE.BoxGeometry(0.7, 0.42, 0.12);
const OVEN_FIRE = new THREE.BoxGeometry(0.56, 0.3, 0.05);
const OVEN_CHIMNEY = new THREE.CylinderGeometry(0.16, 0.18, 0.7, 10);
const FIRE_IDLE_GLOW = 0.15;
const FIRE_WORKING_GLOW = 1.6;
const FIRE_FLICKER = 0.5;
const FIRE_RESPONSE = 6;
const DOME_PULSE = 0.03;

interface OvenPalette {
  readonly base: number;
  readonly dome: number;
}

export const BRICK_OVEN: OvenPalette = { base: COLORS.brick, dome: COLORS.clay };
export const STONE_OVEN: OvenPalette = { base: COLORS.ovenStone, dome: COLORS.stoneDome };
export const CAKE_OVEN: OvenPalette = { base: COLORS.cream, dome: COLORS.icing };

export function createOven(palette: OvenPalette): StationRig {
  const root = new THREE.Group();
  const fire = new THREE.MeshStandardMaterial({ color: 0x3a1a0a, emissive: 0xff7a1a, emissiveIntensity: FIRE_IDLE_GLOW });
  const dome = solid(OVEN_DOME, pixelMaterial("speckle", palette.dome, 6, 1.5), 0, 0.6, 0);
  dome.scale.copy(OVEN_DOME_SCALE);
  root.add(
    solid(OVEN_BASE, pixelMaterial("bricks", palette.base, 2.1, 0.6), 0, 0.3, 0),
    dome,
    solid(OVEN_MOUTH, paint(COLORS.ovenMouth), 0, 0.82, 0.76),
    new THREE.Mesh(OVEN_FIRE, fire).translateY(0.8).translateZ(0.83),
    solid(OVEN_CHIMNEY, pixelMaterial("bricks", palette.base, 1.07, 0.7), 0.5, 1.6, -0.3),
  );
  return {
    root,
    animate(working, dt, elapsed) {
      const glow = working ? FIRE_WORKING_GLOW + FIRE_FLICKER * Math.sin(elapsed * 9) : FIRE_IDLE_GLOW;
      fire.emissiveIntensity += (glow - fire.emissiveIntensity) * (1 - Math.exp(-FIRE_RESPONSE * dt));
      dome.scale.y = OVEN_DOME_SCALE.y * (1 + (working ? DOME_PULSE * Math.sin(elapsed * 10) : 0));
    },
  };
}

export const COUNTER_TOP_Y = 0.97;
const COUNTER_TOP = new RoundedBoxGeometry(3.3, 0.14, 1.1, 2, 0.05);
const COUNTER_BODY = new THREE.BoxGeometry(3.1, 0.84, 0.9);
const COUNTER_STRIPE_COUNT = 6;
const COUNTER_STRIPE = new THREE.BoxGeometry(3.1 / COUNTER_STRIPE_COUNT, 0.5, 0.02);

export const BAKERY_STRIPE = COLORS.stripeRed;
export const DELI_STRIPE = COLORS.milkCap;
export const CAFE_STRIPE = COLORS.cafeGreen;
export const STALL_STRIPE = COLORS.stallOrange;

export function createCounter(stripe: number): THREE.Group {
  const root = new THREE.Group();
  root.add(
    solid(COUNTER_BODY, pixelMaterial("planks", COLORS.lightWood, 3.1, 0.84), 0, 0.42, 0),
    solid(COUNTER_TOP, pixelMaterial("planks", COLORS.wood, 3.3, 1.1), 0, 0.9, 0),
  );
  for (let index = 0; index < COUNTER_STRIPE_COUNT; index += 1) {
    const color = index % 2 === 0 ? stripe : COLORS.stripeWhite;
    const x = (index - (COUNTER_STRIPE_COUNT - 1) / 2) * (3.1 / COUNTER_STRIPE_COUNT);
    root.add(solid(COUNTER_STRIPE, paint(color), x, 0.5, 0.46));
  }
  return root;
}

export interface PlantRig {
  readonly root: THREE.Group;
  readonly ears: readonly THREE.Mesh[];
}

const STALK = new THREE.CylinderGeometry(0.02, 0.03, 0.55, 5).translate(0, 0.275, 0);
const EAR = new THREE.CapsuleGeometry(0.05, 0.16, 3, 6).translate(0, 0.62, 0);
const STALK_OFFSETS: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.13, 0.07],
  [-0.11, 0.1],
  [0.07, -0.13],
  [-0.12, -0.08],
];
const STALK_LEAN = 0.9;
export const EAR_GROWING = paint(COLORS.earGrowing);
export const EAR_RIPE = paint(COLORS.wheat);

export function createPlant(): PlantRig {
  const root = new THREE.Group();
  const ears: THREE.Mesh[] = [];
  for (const [x, z] of STALK_OFFSETS) {
    const stalk = new THREE.Group();
    stalk.position.set(x, 0, z);
    stalk.rotation.set(z * STALK_LEAN, 0, -x * STALK_LEAN);
    const ear = solid(EAR, EAR_RIPE);
    stalk.add(solid(STALK, paint(COLORS.stalk)), ear);
    ears.push(ear);
    root.add(stalk);
  }
  return { root, ears };
}

const SOIL_MARGIN = 0.4;
const SOIL_HEIGHT = 0.08;

export function createSoil(width: number, depth: number): THREE.Mesh {
  const soil = solid(
    new RoundedBoxGeometry(width + SOIL_MARGIN, SOIL_HEIGHT, depth + SOIL_MARGIN, 2, 0.03),
    pixelMaterial("furrows", COLORS.soil, width + SOIL_MARGIN, depth + SOIL_MARGIN),
    0,
    SOIL_HEIGHT / 2,
    0,
  );
  soil.castShadow = false;
  return soil;
}

const TRUNK = new THREE.CylinderGeometry(0.15, 0.2, 0.8, 7).translate(0, 0.4, 0);
const CANOPY_LOW = new THREE.ConeGeometry(0.9, 1.6, 7).translate(0, 1.5, 0);
const CANOPY_HIGH = new THREE.ConeGeometry(0.65, 1.2, 7).translate(0, 2.2, 0);

export function createTree(): THREE.Group {
  const tree = new THREE.Group();
  tree.add(solid(TRUNK, paint(COLORS.trunk)), solid(CANOPY_LOW, paint(COLORS.leaves)), solid(CANOPY_HIGH, paint(COLORS.leavesLight)));
  return tree;
}

export interface CowRig {
  readonly root: THREE.Group;
  readonly head: THREE.Group;
  /** A floating milk bottle shown while the cow is ready to milk. */
  readonly milkMarker: THREE.Group;
}

const COW_BODY = new RoundedBoxGeometry(1.15, 0.62, 0.62, 2, 0.12);
const COW_SPOT = new THREE.BoxGeometry(0.3, 0.26, 0.02);
const COW_LEG = new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8).translate(0, -0.275, 0);
const COW_HEAD = new RoundedBoxGeometry(0.36, 0.36, 0.36, 2, 0.08);
const COW_SNOUT = new RoundedBoxGeometry(0.16, 0.2, 0.3, 2, 0.06);
const COW_HORN = new THREE.ConeGeometry(0.04, 0.14, 6);
const COW_TAIL = new THREE.CylinderGeometry(0.025, 0.025, 0.4, 5).translate(0, -0.2, 0);
const COW_SPOTS: readonly (readonly [number, number])[] = [
  [-0.2, 0.92],
  [0.25, 0.8],
];
const COW_LEGS: readonly (readonly [number, number])[] = [
  [0.4, 0.2],
  [0.4, -0.2],
  [-0.4, 0.2],
  [-0.4, -0.2],
];
export const COW_MARKER_SCALE = 1.6;
export const COW_MARKER_HEIGHT = 1.9;

/** A cow facing +x. */
export function createCow(): CowRig {
  const root = new THREE.Group();
  root.add(solid(COW_BODY, paint(COLORS.cowWhite), 0, 0.85, 0));
  for (const [x, y] of COW_SPOTS) {
    root.add(solid(COW_SPOT, paint(COLORS.cowSpot), x, y, 0.315), solid(COW_SPOT, paint(COLORS.cowSpot), -x, y, -0.315));
  }
  for (const [x, z] of COW_LEGS) root.add(solid(COW_LEG, paint(COLORS.cowWhite), x, 0.56, z));
  const tail = solid(COW_TAIL, paint(COLORS.cowSpot), -0.58, 1.0, 0);
  tail.rotation.z = -0.3;
  root.add(tail);

  const head = new THREE.Group();
  head.position.set(0.68, 1.02, 0);
  head.add(
    solid(COW_HEAD, paint(COLORS.cowWhite)),
    solid(COW_SNOUT, paint(COLORS.cowNose), 0.2, -0.08, 0),
    solid(COW_HORN, paint(COLORS.horn), -0.02, 0.24, 0.12),
    solid(COW_HORN, paint(COLORS.horn), -0.02, 0.24, -0.12),
    solid(EYE, paint(COLORS.eye), 0.16, 0.06, 0.12),
    solid(EYE, paint(COLORS.eye), 0.16, 0.06, -0.12),
  );
  root.add(head);

  const milkMarker = createItemObject("milk");
  milkMarker.position.y = COW_MARKER_HEIGHT;
  milkMarker.scale.setScalar(COW_MARKER_SCALE);
  root.add(milkMarker);
  return { root, head, milkMarker };
}

const FENCE_POST_HEIGHT = 0.9;
const FENCE_POST = new THREE.BoxGeometry(0.12, FENCE_POST_HEIGHT, 0.12).translate(0, FENCE_POST_HEIGHT / 2, 0);
const FENCE_POST_SPACING = 1;
const FENCE_RAIL_HEIGHTS = [0.35, 0.7];
const FENCE_RAIL_THICKNESS = 0.07;

/** Posts and two rails along each thin rect, in world coordinates. */
export function createFence(sides: readonly Rect[]): THREE.Group {
  const fence = new THREE.Group();
  for (const side of sides) {
    const alongX = side.halfWidth >= side.halfDepth;
    const halfLength = alongX ? side.halfWidth : side.halfDepth;
    const posts = Math.ceil((halfLength * 2) / FENCE_POST_SPACING);
    for (let index = 0; index <= posts; index += 1) {
      const offset = -halfLength + (index * halfLength * 2) / posts;
      const post = pixelMaterial("planks", COLORS.fence, 0.12, FENCE_POST_HEIGHT);
      fence.add(solid(FENCE_POST, post, side.x + (alongX ? offset : 0), 0, side.z + (alongX ? 0 : offset)));
    }
    const rail = alongX
      ? new THREE.BoxGeometry(halfLength * 2, FENCE_RAIL_THICKNESS, FENCE_RAIL_THICKNESS)
      : new THREE.BoxGeometry(FENCE_RAIL_THICKNESS, FENCE_RAIL_THICKNESS, halfLength * 2);
    const railMaterial = pixelMaterial("planks", COLORS.fence, halfLength * 2, FENCE_RAIL_THICKNESS);
    for (const height of FENCE_RAIL_HEIGHTS) fence.add(solid(rail, railMaterial, side.x, height, side.z));
  }
  return fence;
}

const PRESS_BASE = new RoundedBoxGeometry(1.9, 0.7, 1.5, 2, 0.06);
const PRESS_VAT = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 18);
const PRESS_POST = new THREE.BoxGeometry(0.14, 1.5, 0.14);
const PRESS_BEAM = new THREE.BoxGeometry(1.75, 0.16, 0.2);
const PRESS_SCREW = new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8);
const PRESS_PLATE = new THREE.CylinderGeometry(0.48, 0.48, 0.08, 18);
const PRESS_WHEEL = new THREE.TorusGeometry(0.3, 0.035, 6, 18).rotateX(Math.PI / 2);
const PRESS_SPIN_SPEED = 4;
const PRESS_STROKE = 0.08;
const PRESS_STROKE_RATE = 6;

export function createPress(): StationRig {
  const root = new THREE.Group();
  const ram = new THREE.Group();
  const wheel = solid(PRESS_WHEEL, paint(COLORS.metal), 0, 2.45, 0);
  ram.add(solid(PRESS_PLATE, paint(COLORS.pressWood), 0, 1.2, 0), solid(PRESS_SCREW, paint(COLORS.metal), 0, 1.7, 0), wheel);
  root.add(
    solid(PRESS_BASE, pixelMaterial("planks", COLORS.pressWood, 1.9, 0.7), 0, 0.35, 0),
    solid(PRESS_VAT, pixelMaterial("planks", COLORS.vat, 3.46, 0.4), 0, 0.9, 0),
    solid(PRESS_POST, pixelMaterial("planks", COLORS.pressWood, 0.14, 1.5), -0.8, 1.45, 0),
    solid(PRESS_POST, pixelMaterial("planks", COLORS.pressWood, 0.14, 1.5), 0.8, 1.45, 0),
    solid(PRESS_BEAM, pixelMaterial("planks", COLORS.pressWood, 1.75, 0.16), 0, 2.2, 0),
    ram,
  );
  let spinSpeed = 0;
  return {
    root,
    animate(working, dt, elapsed) {
      spinSpeed += ((working ? PRESS_SPIN_SPEED : 0) - spinSpeed) * (1 - Math.exp(-SPIN_RESPONSE * dt));
      wheel.rotation.y += spinSpeed * dt;
      ram.position.y = working ? PRESS_STROKE * (Math.sin(elapsed * PRESS_STROKE_RATE) - 1) : ram.position.y * Math.exp(-6 * dt);
    },
  };
}

const KITCHEN_TABLE = new RoundedBoxGeometry(2.2, 0.9, 1.6, 2, 0.05);
const KITCHEN_BOARD = new RoundedBoxGeometry(1.0, 0.06, 0.7, 2, 0.02);
const KITCHEN_POST = new THREE.BoxGeometry(0.1, 2.1, 0.1);
const KITCHEN_STRIPE_COUNT = 5;
const KITCHEN_STRIPE = new THREE.BoxGeometry(2.4 / KITCHEN_STRIPE_COUNT, 0.08, 0.9);
const KNIFE_BLADE = new THREE.BoxGeometry(0.06, 0.035, 0.42).translate(0, 0, 0.26);
const KNIFE_HANDLE = new THREE.BoxGeometry(0.07, 0.06, 0.14);
const CHOP_RATE = 12;
const CHOP_ANGLE = 0.9;
const CANOPY_TILT = 0.25;

/** A prep table under a striped awning, with a knife that chops while a sandwich is being made. */
export function createKitchen(): StationRig {
  const root = new THREE.Group();
  const knife = new THREE.Group();
  knife.position.set(0.25, 0.98, -0.1);
  knife.add(solid(KNIFE_BLADE, paint(COLORS.metal)), solid(KNIFE_HANDLE, paint(COLORS.darkWood)));
  const canopy = new THREE.Group();
  canopy.position.set(0, 2.1, -0.4);
  canopy.rotation.x = CANOPY_TILT;
  for (let index = 0; index < KITCHEN_STRIPE_COUNT; index += 1) {
    const color = index % 2 === 0 ? COLORS.cafeGreen : COLORS.stripeWhite;
    const x = (index - (KITCHEN_STRIPE_COUNT - 1) / 2) * (2.4 / KITCHEN_STRIPE_COUNT);
    canopy.add(solid(KITCHEN_STRIPE, paint(color), x, 0, 0));
  }
  root.add(
    solid(KITCHEN_TABLE, pixelMaterial("planks", COLORS.lightWood, 2.2, 0.9), 0, 0.45, 0),
    solid(KITCHEN_BOARD, pixelMaterial("planks", COLORS.board, 1, 0.7), 0, 0.93, 0),
    solid(KITCHEN_POST, pixelMaterial("planks", COLORS.wood, 0.1, 2.1), -1.05, 1.05, -0.75),
    solid(KITCHEN_POST, pixelMaterial("planks", COLORS.wood, 0.1, 2.1), 1.05, 1.05, -0.75),
    canopy,
    knife,
  );
  return {
    root,
    animate(working, _dt, elapsed) {
      knife.rotation.x = working ? -Math.abs(Math.sin(elapsed * CHOP_RATE)) * CHOP_ANGLE : 0;
    },
  };
}

const PACKER_TABLE = new RoundedBoxGeometry(4.4, 0.9, 1.4, 2, 0.05);
const PACKER_BELT = new THREE.BoxGeometry(4.0, 0.06, 0.7);
const PACKER_POST = new THREE.BoxGeometry(0.1, 0.8, 0.1);
const PACKER_BEAM = new THREE.BoxGeometry(0.1, 0.1, 0.9);
const PACKER_BOX = new THREE.BoxGeometry(0.5, 0.34, 0.4);
const PACKER_FLAT_BOX = new THREE.BoxGeometry(0.7, 0.04, 0.55);
const PACKER_FLAT_BOX_COUNT = 5;
const BELT_TRAVEL = 3.4;
const BELT_SPEED = 1.2;

/** A long table with a conveyor belt that carries a box through a taping arch while it packs. */
export function createPacker(): StationRig {
  const root = new THREE.Group();
  const box = solid(PACKER_BOX, paint(COLORS.cardboard), 0, 1.13, 0);
  box.visible = false;
  root.add(
    solid(PACKER_TABLE, pixelMaterial("planks", COLORS.lightWood, 4.4, 0.9), 0, 0.45, 0),
    solid(PACKER_BELT, paint(COLORS.belt), 0, 0.93, 0),
    solid(PACKER_POST, paint(COLORS.metal), 0, 1.3, -0.45),
    solid(PACKER_POST, paint(COLORS.metal), 0, 1.3, 0.45),
    solid(PACKER_BEAM, paint(COLORS.metal), 0, 1.7, 0),
    box,
  );
  for (let index = 0; index < PACKER_FLAT_BOX_COUNT; index += 1) {
    root.add(solid(PACKER_FLAT_BOX, paint(COLORS.cardboard), -1.7, 0.94 + index * 0.045, 0.1));
  }
  return {
    root,
    animate(working, _dt, elapsed) {
      box.visible = working;
      box.position.x = -BELT_TRAVEL / 2 + ((elapsed * BELT_SPEED) % 1) * BELT_TRAVEL;
    },
  };
}

export interface TruckRig {
  readonly root: THREE.Group;
  readonly wheels: readonly THREE.Mesh[];
}

// The bed's top surface; crates stack from here.
export const TRUCK_BED_HEIGHT = 1;
export const TRUCK_WHEEL_RADIUS = 0.38;
const TRUCK_BED = new RoundedBoxGeometry(3.4, 0.16, 1.7, 2, 0.04);
const TRUCK_BED_RAIL = new THREE.BoxGeometry(3.4, 0.18, 0.06);
const TRUCK_CHASSIS = new THREE.BoxGeometry(4.8, 0.3, 1.2);
const TRUCK_CAB = new RoundedBoxGeometry(1.3, 1.3, 1.7, 2, 0.12);
const TRUCK_WINDSHIELD = new THREE.BoxGeometry(0.06, 0.5, 1.4);
const TRUCK_SIDE_WINDOW = new THREE.BoxGeometry(0.6, 0.45, 0.02);
const TRUCK_WHEEL = new THREE.CylinderGeometry(TRUCK_WHEEL_RADIUS, TRUCK_WHEEL_RADIUS, 0.28, 14).rotateX(Math.PI / 2);
const TRUCK_HUBCAP = new THREE.CylinderGeometry(0.14, 0.14, 0.3, 10).rotateX(Math.PI / 2);
const TRUCK_WHEEL_XS = [-2.3, -0.2, 1.1];
const TRUCK_WHEEL_Z = 0.82;

/** A flatbed truck facing -x, with its bed centered on the origin. */
export function createTruck(): TruckRig {
  const root = new THREE.Group();
  const wheels: THREE.Mesh[] = [];
  root.add(
    solid(TRUCK_CHASSIS, paint(COLORS.tire), -0.6, 0.62, 0),
    solid(TRUCK_BED, pixelMaterial("planks", COLORS.wood, 3.4, 1.7), 0, TRUCK_BED_HEIGHT - 0.08, 0),
    solid(TRUCK_BED_RAIL, paint(COLORS.truckRed), 0, TRUCK_BED_HEIGHT + 0.09, 0.82),
    solid(TRUCK_BED_RAIL, paint(COLORS.truckRed), 0, TRUCK_BED_HEIGHT + 0.09, -0.82),
    solid(TRUCK_CAB, paint(COLORS.truckRed), -2.35, 1.35, 0),
    solid(TRUCK_WINDSHIELD, paint(COLORS.glass), -3.01, 1.62, 0),
    solid(TRUCK_SIDE_WINDOW, paint(COLORS.glass), -2.35, 1.62, 0.86),
    solid(TRUCK_SIDE_WINDOW, paint(COLORS.glass), -2.35, 1.62, -0.86),
  );
  for (const x of TRUCK_WHEEL_XS) {
    for (const z of [TRUCK_WHEEL_Z, -TRUCK_WHEEL_Z]) {
      const wheel = solid(TRUCK_WHEEL, paint(COLORS.tire), x, TRUCK_WHEEL_RADIUS, z);
      wheel.add(solid(TRUCK_HUBCAP, paint(COLORS.hubcap)));
      wheels.push(wheel);
      root.add(wheel);
    }
  }
  return { root, wheels };
}

export interface AppleTreeRig {
  readonly root: THREE.Group;
  readonly apples: THREE.Group;
}

const APPLE_TRUNK = new THREE.CylinderGeometry(0.16, 0.22, 1.2, 7).translate(0, 0.6, 0);
const APPLE_CANOPY = new THREE.IcosahedronGeometry(0.95, 1);
const CANOPY_HEIGHT = 1.75;
const TREE_APPLE_COUNT = 7;

/** A round fruit tree; `apples` is shown only while the tree is ready to pick. */
export function createAppleTree(): AppleTreeRig {
  const root = new THREE.Group();
  const apples = new THREE.Group();
  apples.position.y = CANOPY_HEIGHT;
  for (let index = 0; index < TREE_APPLE_COUNT; index += 1) {
    // Spread the apples evenly around the canopy, alternating high and low.
    const angle = (index / TREE_APPLE_COUNT) * Math.PI * 2;
    const lift = index % 2 === 0 ? 0.25 : -0.25;
    apples.add(solid(APPLE, paint(COLORS.apple), Math.cos(angle) * 0.88, lift, Math.sin(angle) * 0.88));
  }
  root.add(
    solid(APPLE_TRUNK, paint(COLORS.trunk)),
    solid(APPLE_CANOPY, paint(COLORS.leavesLight), 0, CANOPY_HEIGHT, 0),
    apples,
  );
  return { root, apples };
}

const JUICER_BASE = new RoundedBoxGeometry(1.8, 0.8, 1.6, 2, 0.06);
const JUICER_TANK = new THREE.CylinderGeometry(0.42, 0.42, 0.9, 16);
const JUICER_LID = new THREE.CylinderGeometry(0.46, 0.46, 0.1, 16);
const JUICER_BLADE = new THREE.BoxGeometry(0.7, 0.05, 0.08);
const JUICER_SPIN = 9;

/** A squeezer on a stand with a see-through tank of juice. */
export function createJuicer(): StationRig {
  const root = new THREE.Group();
  const tank = new THREE.MeshStandardMaterial({ color: COLORS.juice, transparent: true, opacity: 0.75, roughness: 0.2 });
  const rotor = new THREE.Group();
  rotor.position.y = 1.95;
  rotor.add(solid(JUICER_BLADE, paint(COLORS.metal)));
  root.add(
    solid(JUICER_BASE, pixelMaterial("planks", COLORS.lightWood, 1.8, 0.8), 0, 0.4, 0),
    new THREE.Mesh(JUICER_TANK, tank).translateY(1.25),
    solid(JUICER_LID, paint(COLORS.metal), 0, 1.75, 0),
    rotor,
  );
  let spinSpeed = 0;
  return {
    root,
    animate(working, dt) {
      spinSpeed += ((working ? JUICER_SPIN : 0) - spinSpeed) * (1 - Math.exp(-SPIN_RESPONSE * dt));
      rotor.rotation.y += spinSpeed * dt;
    },
  };
}

export const SIGN_FACE_WIDTH = 2;
export const SIGN_FACE_HEIGHT = 1.1;
export const SIGN_FACE_CENTER_Y = 1.75;
const SIGN_POST = new THREE.BoxGeometry(0.12, 2.3, 0.12).translate(0, 1.15, 0);
const SIGN_BACK = new THREE.BoxGeometry(SIGN_FACE_WIDTH + 0.2, SIGN_FACE_HEIGHT + 0.2, 0.08);

/** Two posts and a wooden backing for a notice board that faces +z. */
export function createSignFrame(): THREE.Group {
  const frame = new THREE.Group();
  frame.add(
    solid(SIGN_POST, paint(COLORS.darkWood), -SIGN_FACE_WIDTH / 2, 0, -0.06),
    solid(SIGN_POST, paint(COLORS.darkWood), SIGN_FACE_WIDTH / 2, 0, -0.06),
    solid(SIGN_BACK, pixelMaterial("planks", COLORS.signBoard, SIGN_FACE_WIDTH, SIGN_FACE_HEIGHT), 0, SIGN_FACE_CENTER_Y, -0.06),
  );
  return frame;
}

export interface TrashBinRig {
  readonly root: THREE.Group;
  /** Hinged at the back edge; rotate about x to open. */
  readonly lid: THREE.Group;
}

const BIN_BODY = new THREE.CylinderGeometry(0.42, 0.36, 0.9, 14).translate(0, 0.45, 0);
const BIN_BAND = new THREE.CylinderGeometry(0.44, 0.44, 0.06, 14);
const BIN_LID = new THREE.CylinderGeometry(0.46, 0.46, 0.08, 14).translate(0, 0, 0.46);
const BIN_HANDLE = new THREE.BoxGeometry(0.22, 0.06, 0.08).translate(0, 0.07, 0.46);
const BIN_GREEN = 0x4f7f52;
const BIN_LID_GREEN = 0x3d6640;

export function createTrashBin(): TrashBinRig {
  const root = new THREE.Group();
  const lid = new THREE.Group();
  lid.position.set(0, 0.94, -0.46);
  lid.add(solid(BIN_LID, paint(BIN_LID_GREEN)), solid(BIN_HANDLE, paint(COLORS.metal)));
  root.add(
    solid(BIN_BODY, pixelMaterial("planks", BIN_GREEN, 1, 0.9)),
    solid(BIN_BAND, paint(COLORS.metal), 0, 0.75, 0),
    lid,
  );
  return { root, lid };
}

export interface StandSignageRig {
  readonly root: THREE.Group;
  /** Sandwich board, banner, bunting, balloons: tier i shows from marketing level i + 2. */
  readonly tiers: readonly THREE.Group[];
  /** Each balloon hangs from its group's origin, so rotating the group sways it on its string. */
  readonly balloons: readonly THREE.Group[];
}

const BOARD_PANEL = new THREE.BoxGeometry(0.62, 0.82, 0.04);
const BOARD_HEADER = new THREE.BoxGeometry(0.62, 0.18, 0.05);
const BOARD_LEAN = 0.24;
const BANNER_POLE = new THREE.CylinderGeometry(0.05, 0.05, 2.7, 8).translate(0, 1.35, 0);
const BANNER_CLOTH = new THREE.BoxGeometry(3.3, 0.42, 0.03);
const BANNER_TRIM = new THREE.BoxGeometry(3.3, 0.05, 0.04);
const BANNER_POLE_X = 1.75;
const BANNER_Z = 0.62;
const BANNER_HEIGHT = 2.25;
const BUNTING_LINE = new THREE.CylinderGeometry(0.012, 0.012, 3.5, 4).rotateZ(Math.PI / 2);
const BUNTING_FLAG = new THREE.ConeGeometry(0.11, 0.24, 3).rotateX(Math.PI).scale(1, 1, 0.25);
const BUNTING_COUNT = 11;
const BUNTING_HEIGHT = 2.68;
const BUNTING_SAG = 0.14;
const POLE_FLAG = new THREE.BoxGeometry(0.36, 0.22, 0.02).translate(0.18, 0, 0);
const BALLOON = new THREE.SphereGeometry(0.2, 12, 10).scale(1, 1.2, 1).translate(0, 0.7, 0);
const BALLOON_STRING = new THREE.CylinderGeometry(0.008, 0.008, 0.5, 4).translate(0, 0.25, 0);
const BALLOON_COLORS = [0xe45d7a, 0xf2c94c, 0x5b8def];
const BALLOON_ANCHORS: readonly (readonly [number, number, number])[] = [
  [-BANNER_POLE_X, 2.7, BANNER_Z],
  [BANNER_POLE_X, 2.7, BANNER_Z],
  [2.25, 0.82, 0.7],
];
const SIGNAGE_CREAM = 0xfff4dc;

/** Marketing dressing for a counter, in counter space: +z is the customers' side. */
export function createStandSignage(stripe: number): StandSignageRig {
  const board = new THREE.Group();
  board.position.set(2.25, 0, 0.7);
  for (const side of [-1, 1]) {
    const panel = new THREE.Group();
    panel.position.z = side * 0.1;
    // Lean each panel's top in toward the other so the pair forms an A.
    panel.rotation.x = -side * BOARD_LEAN;
    panel.add(
      solid(BOARD_PANEL, pixelMaterial("planks", COLORS.board, 0.62, 0.82), 0, 0.41, 0),
      solid(BOARD_HEADER, paint(stripe), 0, 0.68, side * 0.01),
    );
    board.add(panel);
  }

  const banner = new THREE.Group();
  banner.add(
    solid(BANNER_POLE, paint(COLORS.darkWood), -BANNER_POLE_X, 0, BANNER_Z),
    solid(BANNER_POLE, paint(COLORS.darkWood), BANNER_POLE_X, 0, BANNER_Z),
    solid(BANNER_CLOTH, paint(stripe), 0, BANNER_HEIGHT, BANNER_Z),
    solid(BANNER_TRIM, paint(SIGNAGE_CREAM), 0, BANNER_HEIGHT + 0.2, BANNER_Z + 0.01),
    solid(BANNER_TRIM, paint(SIGNAGE_CREAM), 0, BANNER_HEIGHT - 0.2, BANNER_Z + 0.01),
  );

  const bunting = new THREE.Group();
  bunting.add(solid(BUNTING_LINE, paint(COLORS.darkWood), 0, BUNTING_HEIGHT, BANNER_Z));
  for (let index = 0; index < BUNTING_COUNT; index += 1) {
    // Flags hang along a slight sag between the pole tops.
    const along = index / (BUNTING_COUNT - 1);
    const x = -BANNER_POLE_X + along * BANNER_POLE_X * 2;
    const sag = Math.sin(along * Math.PI) * BUNTING_SAG;
    const color = index % 2 === 0 ? stripe : SIGNAGE_CREAM;
    bunting.add(solid(BUNTING_FLAG, paint(color), x, BUNTING_HEIGHT - 0.12 - sag, BANNER_Z));
  }
  bunting.add(
    solid(POLE_FLAG, paint(stripe), -BANNER_POLE_X, BUNTING_HEIGHT + 0.12, BANNER_Z),
    solid(POLE_FLAG, paint(stripe), BANNER_POLE_X, BUNTING_HEIGHT + 0.12, BANNER_Z),
  );

  const balloonTier = new THREE.Group();
  const balloons = BALLOON_ANCHORS.map(([x, y, z], index) => {
    const balloon = new THREE.Group();
    balloon.position.set(x, y, z);
    balloon.add(solid(BALLOON_STRING, paint(SIGNAGE_CREAM)), solid(BALLOON, paint(BALLOON_COLORS[index % BALLOON_COLORS.length])));
    balloonTier.add(balloon);
    return balloon;
  });

  const root = new THREE.Group();
  const tiers = [board, banner, bunting, balloonTier];
  root.add(...tiers);
  return { root, tiers, balloons };
}

export interface HenRig {
  readonly root: THREE.Group;
  /** Pivots at the neck so the head can peck. */
  readonly head: THREE.Group;
  /** An egg beside the hen, shown while it is ready to collect. */
  readonly egg: THREE.Mesh;
}

const HEN_BODY = new THREE.SphereGeometry(0.22, 12, 9).scale(1.25, 1, 1);
const HEN_TAIL = new THREE.BoxGeometry(0.12, 0.18, 0.2);
const HEN_HEAD = new THREE.SphereGeometry(0.11, 10, 8).translate(0.06, 0.1, 0);
const HEN_BEAK = new THREE.ConeGeometry(0.04, 0.1, 6).rotateZ(-Math.PI / 2).translate(0.2, 0.08, 0);
const HEN_COMB = new THREE.BoxGeometry(0.1, 0.07, 0.03).translate(0.05, 0.22, 0);
const HEN_LEG = new THREE.CylinderGeometry(0.018, 0.018, 0.16, 5).translate(0, 0.08, 0);
export const HEN_EGG_SCALE = 1.2;

/** A white hen facing +x. */
export function createHen(): HenRig {
  const root = new THREE.Group();
  const head = new THREE.Group();
  head.position.set(0.24, 0.42, 0);
  head.add(solid(HEN_HEAD, paint(COLORS.hen)), solid(HEN_BEAK, paint(COLORS.beak)), solid(HEN_COMB, paint(COLORS.comb)));
  const egg = solid(EGG, paint(COLORS.egg), -0.05, 0.13, 0.34);
  egg.scale.setScalar(HEN_EGG_SCALE);
  root.add(
    solid(HEN_BODY, paint(COLORS.hen), 0, 0.34, 0),
    solid(HEN_TAIL, paint(COLORS.hen), -0.27, 0.44, 0),
    solid(HEN_LEG, paint(COLORS.beak), 0, 0, 0.08),
    solid(HEN_LEG, paint(COLORS.beak), 0, 0, -0.08),
    head,
    egg,
  );
  return { root, head, egg };
}

const HEN_HOUSE_BODY = new THREE.BoxGeometry(2.2, 1, 1.1);
const HEN_HOUSE_ROOF = new THREE.BoxGeometry(2.4, 0.08, 0.8);
const HEN_HOUSE_DOOR = new THREE.BoxGeometry(0.4, 0.45, 0.04);
const HEN_HOUSE_RAMP = new THREE.BoxGeometry(0.36, 0.04, 0.6);
const ROOF_PITCH = 0.55;

/** A red hen house with a pitched roof; its door and ramp face -z, into the coop. */
export function createHenHouse(): THREE.Group {
  const house = new THREE.Group();
  const frontRoof = solid(HEN_HOUSE_ROOF, paint(COLORS.henRoof), 0, 1.15, -0.3);
  frontRoof.rotation.x = -ROOF_PITCH;
  const backRoof = solid(HEN_HOUSE_ROOF, paint(COLORS.henRoof), 0, 1.15, 0.3);
  backRoof.rotation.x = ROOF_PITCH;
  const ramp = solid(HEN_HOUSE_RAMP, pixelMaterial("planks", COLORS.lightWood, 0.36, 0.6), 0, 0.12, -0.8);
  ramp.rotation.x = -0.35;
  house.add(
    solid(HEN_HOUSE_BODY, pixelMaterial("planks", COLORS.barnRed, 2.2, 1), 0, 0.5, 0),
    frontRoof,
    backRoof,
    solid(HEN_HOUSE_DOOR, paint(COLORS.ovenMouth), 0, 0.32, -0.56),
    ramp,
  );
  return house;
}

export interface ScooterRig {
  readonly root: THREE.Group;
  readonly wheels: readonly THREE.Mesh[];
}

export const SCOOTER_DECK_HEIGHT = 0.2;
export const SCOOTER_WHEEL_RADIUS = 0.12;
const SCOOTER_DECK = new RoundedBoxGeometry(0.34, 0.06, 1.05, 2, 0.02);
const SCOOTER_WHEEL = new THREE.CylinderGeometry(SCOOTER_WHEEL_RADIUS, SCOOTER_WHEEL_RADIUS, 0.07, 12).rotateZ(Math.PI / 2);
const SCOOTER_STEM = new THREE.CylinderGeometry(0.025, 0.025, 1.05, 6).translate(0, 0.52, 0);
const SCOOTER_BAR = new THREE.CylinderGeometry(0.025, 0.025, 0.5, 6).rotateZ(Math.PI / 2);
const SCOOTER_WHEEL_Z = 0.44;

/** A kick scooter pointing +z whose deck top sits at SCOOTER_DECK_HEIGHT. */
export function createScooter(): ScooterRig {
  const root = new THREE.Group();
  const wheels = [SCOOTER_WHEEL_Z, -SCOOTER_WHEEL_Z].map((z) => solid(SCOOTER_WHEEL, paint(COLORS.tire), 0, SCOOTER_WHEEL_RADIUS, z));
  const stem = solid(SCOOTER_STEM, paint(COLORS.metal), 0, SCOOTER_DECK_HEIGHT, 0.48);
  stem.rotation.x = -0.18;
  root.add(
    solid(SCOOTER_DECK, paint(COLORS.scooter), 0, SCOOTER_DECK_HEIGHT - 0.03, 0),
    stem,
    solid(SCOOTER_BAR, paint(COLORS.tire), 0, SCOOTER_DECK_HEIGHT + 1.02, 0.29),
    ...wheels,
  );
  return { root, wheels };
}
