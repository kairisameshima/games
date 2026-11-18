import { deckContainsPoint, yardPosition } from "./layout";
import { DECK_HEIGHTS, MAST_X, type CrewDuty, type CrewRole, type CrewTask, type Vec3 } from "./types";

// Crew ids are allotted to roles in blocks; the quarter bill reads a man's place within his block.
const TOPMAN_FIRST = 296;
const MARINE_FIRST = 429;
const CARPENTER_FIRST = 465;
const OFFICER_FIRST = 489;
const SAILOR_FIRST = 501;
const HELMSMAN = OFFICER_FIRST;
const SURGEON_PARTY = 4;
const MARINES_ON_DECK = 30;
const MARINES_ON_POOP = 10;
// Each mast's top party works from its lowest yard: the course yards forward, the crossjack's
// neighbour above it on the mizzen, which carries no course.
const TOP_PARTY_YARDS = [{ mast: 0, level: 0 }, { mast: 1, level: 0 }, { mast: 2, level: 1 }] as const;
// Lieutenants each command a division along one deck: two on each gun deck and two on the weather deck.
const DIVISION_DECKS = [1, 1, 2, 2, 3, 3] as const;
const DIVISION_SPAN = { minX: -20, maxX: 20 } as const;
// Aloft marines stand this far out along a course yard, beyond the top party, and this far apart.
const MARINE_YARD_REACH = 6;
const MARINE_YARD_SPACING = .6;

export interface QuarterPost {
  duty: CrewDuty;
  task: CrewTask;
  position: Vec3;
}

export function crewRole(id: number): CrewRole {
  if (id < TOPMAN_FIRST) return "gunner";
  if (id < 392) return "topman";
  if (id < MARINE_FIRST) return "powder runner";
  if (id < CARPENTER_FIRST) return "marine";
  if (id < OFFICER_FIRST) return "carpenter";
  if (id < SAILOR_FIRST) return "officer";
  return "sailor";
}

// Weather deck (index 3) is open to the sky only outside the quarterdeck/forecastle breaks and along the
// side gangways; anywhere else in the waist, fall back to the always-present upper gun deck floor below it.
export function weatherPosition(x: number, z: number): Vec3 {
  return deckContainsPoint(3, x, z) ? { x, y: DECK_HEIGHTS[3], z } : { x, y: DECK_HEIGHTS[2], z };
}

export function homePosition(id: number, role: CrewRole): Vec3 {
  const x = -24 + (id % 26) * 1.85;
  const z = ((Math.floor(id / 26) % 8) - 3.5) * 1.1;
  if (role === "officer") return { x: -24 + (id % 4) * 1.4, y: 10.4, z: ((id % 3) - 1) * 2 };
  if (role === "marine") return { x: -20 + (id % 20) * 2, y: 8.2, z: (id % 2 ? -1 : 1) * 4.8 };
  if (role === "topman") return weatherPosition(x, z);
  return { x, y: id % 3 === 0 ? 1 : id % 3 === 1 ? 3.4 : 5.8, z };
}

export function bracePosition(id: number): Vec3 {
  const index = id - TOPMAN_FIRST;
  const mast = index % 3;
  const x = MAST_X[mast] + (Math.floor(index / 3) % 8 - 3.5) * .8;
  const z = (id % 2 ? -1 : 1) * (1.8 + (Math.floor(index / 24) % 4) * .65);
  return weatherPosition(x, z);
}

// The mast a brace trimmer hauls for, matching his brace position.
export function braceMast(id: number): number {
  return (id - TOPMAN_FIRST) % 3;
}

// Berths where the wounded wait for the surgeon, forward on the orlop beside the sick-bay cots.
export function cockpitBerth(index: number): Vec3 {
  return { x: 24 - (index % 4) * .8, y: DECK_HEIGHTS[0], z: -1.8 + (Math.floor(index / 4) % 5) * .9 };
}

export function pumpPost(index: number): Vec3 {
  return { x: -5 + (index % 4) * .7, y: DECK_HEIGHTS[0], z: -1.2 + Math.floor(index / 4) * .7 };
}

// The deck a division officer walks, or null for every other man.
export function divisionDeck(id: number): number | null {
  const lieutenant = id - (HELMSMAN + 3);
  return lieutenant >= 0 && lieutenant < DIVISION_DECKS.length ? DIVISION_DECKS[lieutenant] : null;
}

// The next place a division officer walks to along his deck.
export function divisionWalk(id: number, leg: number): Vec3 {
  const deck = divisionDeck(id) ?? 1;
  const x = leg % 2 ? DIVISION_SPAN.minX + (id % 3) * 2 : DIVISION_SPAN.maxX - (id % 3) * 2;
  return deck === 3 ? weatherPosition(x, (id % 2 ? -1 : 1) * 5) : { x, y: DECK_HEIGHTS[deck], z: (id % 2 ? -1 : 1) * .6 };
}

// Every man's post at quarters other than the gun crews and powder runners, whose posts follow their guns.
export function quarterPost(id: number, role: CrewRole, trim: number): QuarterPost {
  switch (role) {
    case "topman": return topmanPost(id, trim);
    case "marine": return marinePost(id, trim);
    case "carpenter": {
      const index = id - CARPENTER_FIRST;
      return { duty: "carpenter", task: "stand by", position: { x: -22 + (index % 12) * 4, y: DECK_HEIGHTS[0], z: index < 12 ? -3.4 : 3.4 } };
    }
    case "officer": return officerPost(id);
    case "sailor": {
      const index = id - SAILOR_FIRST;
      if (index < SURGEON_PARTY)
        return { duty: "surgeon", task: "tend wounded", position: { x: 26.3 - Math.floor(index / 2) * .8, y: DECK_HEIGHTS[0], z: index % 2 ? -.9 : .9 } };
      return { duty: "ready party", task: "stand by", position: readyPartyPost(index - SURGEON_PARTY) };
    }
    default:
      throw new Error(`The quarter bill has no post for a ${role}; gun crews and powder runners follow their guns`);
  }
}

// Spare hands wait amidships on the upper gun deck, close to the guns, the pumps' ladder and the fire parties.
export function readyPartyPost(place: number): Vec3 {
  return { x: -1 + (place % 7) * 1.4, y: DECK_HEIGHTS[2], z: -1.6 + (Math.floor(place / 7) % 5) * .8 };
}

// Top-party berth on the yard its mast works from at quarters.
function topPartyYard(id: number): { mast: number; level: number; lateral: number } {
  const place = (id - TOPMAN_FIRST) >> 1;
  const { mast, level } = TOP_PARTY_YARDS[place % TOP_PARTY_YARDS.length];
  const rank = Math.floor(place / TOP_PARTY_YARDS.length);
  return { mast, level, lateral: (rank % 2 ? -1 : 1) * (1.4 + Math.floor(rank / 2) * .55) };
}

function topmanPost(id: number, trim: number): QuarterPost {
  if ((id - TOPMAN_FIRST) % 2 === 0) return { duty: "brace trimmer", task: "stand by", position: bracePosition(id) };
  const { mast, level, lateral } = topPartyYard(id);
  return { duty: "top party", task: "stand by", position: yardPosition(mast, level, lateral, trim) };
}

function marinePost(id: number, trim: number): QuarterPost {
  const index = id - MARINE_FIRST;
  if (index >= MARINES_ON_DECK) {
    // Marines aloft fire from the outer fore and main course yards; the mizzen yard holds only its top party.
    const aloft = index - MARINES_ON_DECK;
    const { mast, level } = TOP_PARTY_YARDS[aloft % 2];
    const lateral = (Math.floor(aloft / 2) % 2 ? -1 : 1) * (MARINE_YARD_REACH + Math.floor(aloft / 4) * MARINE_YARD_SPACING);
    return { duty: "marine", task: "stand by", position: yardPosition(mast, level, lateral, trim) };
  }
  const side = index % 2 ? -1 : 1;
  if (index < MARINES_ON_POOP)
    return { duty: "marine", task: "stand by", position: { x: -27.4 + Math.floor(index / 2) * 1.8, y: 10.4, z: side * 3.4 } };
  const gangway = index - MARINES_ON_POOP;
  return { duty: "marine", task: "stand by", position: weatherPosition(-18 + Math.floor(gangway / 2) * 3.4, side * 4.95) };
}

function officerPost(id: number): QuarterPost {
  if (id === HELMSMAN) return { duty: "helm", task: "steer", position: homePosition(id, "officer") };
  if (divisionDeck(id) !== null) return { duty: "officer", task: "patrol", position: divisionWalk(id, 0) };
  // Captain, master and midshipmen keep the quarterdeck, where orders are given and carried.
  const place = id - HELMSMAN - 1;
  return { duty: "officer", task: "stand by", position: { x: -12 - (place % 3) * 1.5, y: DECK_HEIGHTS[3], z: place < 3 ? 1 : -1 } };
}
