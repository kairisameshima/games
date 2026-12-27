// A monumental ruin from the same vanished civilization as the observatory:
// a curved run of stone arches carrying a water channel, one bay collapsed
// into rubble that doubles as an approach into the footprint.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeRng, range, pick,
  paintFlat, paintSolid, bakeShade, place,
  boxGeo, cylGeo, ringGeo, rockGeo, SUN,
} from './landmark-utils.ts';

const STONE = '#b49a74';
const STONE_DARK = '#6e5a46';
const GOLD = '#d8b65a';
const GEM = '#8ff3e6';

function basisMatrix(f: THREE.Vector3, u: THREE.Vector3, r: THREE.Vector3): THREE.Matrix4 {
  return new THREE.Matrix4().makeBasis(f, u, r);
}

export function buildAqueduct(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();

  const bays = 4;
  const piers = bays + 1;
  const Rp = 10.5 + rng() * 2;
  const arcSpan = (200 + rng() * 50) * (Math.PI / 180);
  const baseAngle = range(rng, 0, Math.PI * 2);
  const springY = 6.6 + rng() * 1.3;
  const pierW = 1.3, pierD = 1.15;
  const collapsedBay = 1 + Math.floor(rng() * (bays - 2 + 1));

  const pierPos: THREE.Vector3[] = [];
  const pierDamaged: boolean[] = [];
  for (let i = 0; i < piers; i++) {
    const a = baseAngle + (i / bays) * arcSpan;
    pierPos.push(new THREE.Vector3(Math.cos(a) * Rp, 0, Math.sin(a) * Rp));
    pierDamaged.push((i === collapsedBay || i === collapsedBay + 1) && rng() < 0.6);
  }

  // Piers: tapered stone pillars with a capital and a carved glyph band.
  for (let i = 0; i < piers; i++) {
    const p = pierPos[i]!;
    const outward = p.clone().normalize();
    const h = pierDamaged[i] ? springY * (0.4 + rng() * 0.3) : springY;
    const shaft = boxGeo(pierW, h, pierD);
    place(shaft, { pos: [p.x, h / 2, p.z], rot: [0, -Math.atan2(outward.z, outward.x), 0] });
    add(buckets, 'hull', paintFlat(shaft, rng, STONE, { grime: 0.2 + rng() * 0.15, gradient: { color: STONE_DARK, from: 0, to: h * 0.35, axis: 'y' } }));
    const band = boxGeo(pierW * 1.04, 0.3, pierD * 1.04);
    place(band, { pos: [p.x, h * 0.62, p.z] });
    add(buckets, 'hull', paintFlat(band, rng, GOLD, { ligJitter: 0.08 }));
    if (!pierDamaged[i]) {
      const cap = boxGeo(pierW * 1.3, 0.45, pierD * 1.3);
      place(cap, { pos: [p.x, h + 0.22, p.z] });
      add(buckets, 'hull', paintFlat(cap, rng, STONE, { grime: 0.2 }));
      const medallion = cylGeo(0.32, 0.32, 0.08, 12);
      const medallionQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), outward);
      medallion.applyQuaternion(medallionQuat);
      medallion.translate(p.x + outward.x * pierD * 0.56, h * 0.62, p.z + outward.z * pierD * 0.56);
      add(buckets, 'hull', paintFlat(medallion, rng, GOLD, { ligJitter: 0.1, hueJitter: 0.01 }));
    }
  }

  // Arches and the water channel above each intact bay.
  const UP = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < bays; i++) {
    if (i === collapsedBay) continue;
    const a = pierPos[i]!, b = pierPos[i + 1]!;
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y = springY;
    const f = b.clone().sub(a).normalize();
    const r = new THREE.Vector3().crossVectors(f, UP).normalize();
    const span = a.distanceTo(b);
    const archR = span / 2;
    const arch = ringGeo(archR, 0.38, 7, 26, Math.PI);
    arch.applyMatrix4(basisMatrix(f, UP, r));
    arch.translate(mid.x, mid.y, mid.z);
    add(buckets, 'hull', paintFlat(arch, rng, STONE, { grime: 0.25, satJitter: 0.07 }));

    // Deck + trough riding across the bay.
    const deckY = springY + 0.3;
    const deck = boxGeo(span * 0.98, 0.5, pierD * 1.2);
    deck.applyMatrix4(basisMatrix(f, UP, r));
    deck.translate(mid.x, deckY, mid.z);
    add(buckets, 'hull', paintFlat(deck, rng, STONE, { grime: 0.2 }));
    const trough = boxGeo(span * 0.9, 0.3, pierD * 0.55);
    trough.applyMatrix4(basisMatrix(f, UP, r));
    trough.translate(mid.x, deckY + 0.35, mid.z);
    add(buckets, 'hull', paintFlat(trough, rng, STONE_DARK, { grime: 0.15 }));
  }

  // Collapsed bay: tumbled voussoir blocks and rubble bridging the gap.
  {
    const a = pierPos[collapsedBay]!, b = pierPos[collapsedBay + 1]!;
    const blockCount = 9;
    for (let i = 0; i < blockCount; i++) {
      const t = range(rng, 0.08, 0.92);
      const p = a.clone().lerp(b, t);
      const jitter = (rng() - 0.5) * 2.4;
      const perp = new THREE.Vector3(-(b.z - a.z), 0, b.x - a.x).normalize().multiplyScalar(jitter);
      const block = boxGeo(0.9 + rng() * 0.6, 0.6 + rng() * 0.5, 0.8 + rng() * 0.5);
      place(block, { pos: [p.x + perp.x, 0.3 + rng() * 0.4, p.z + perp.z], rot: [rng() * 0.5, rng() * Math.PI, rng() * 0.5] });
      add(buckets, 'hull', paintFlat(block, rng, pick(rng, [STONE, STONE_DARK]), { grime: 0.3 }));
    }
  }

  // General weathering rubble and boulders along the outside of the curve.
  const rubbleCount = 8;
  for (let i = 0; i < rubbleCount; i++) {
    const t = i / rubbleCount;
    const a = baseAngle - arcSpan * 0.08 + arcSpan * 1.16 * t;
    const d = Rp + 2.2 + rng() * 2.4;
    const r = rockGeo(rng, 0.4 + rng() * 0.7, 0, 0.35);
    place(r, { pos: [Math.cos(a) * d, 0.25, Math.sin(a) * d], rot: [rng() * Math.PI, rng() * Math.PI, 0] });
    add(buckets, 'hull', paintFlat(r, rng, pick(rng, [STONE, STONE_DARK]), { grime: 0.3 }));
  }

  // A small rune gem set into an intact pier's glyph band, a last glimmer
  // of whatever ancient technology once ran through this channel.
  const gemPierIdx = pierDamaged.findIndex((d) => !d);
  const gemPier = pierPos[gemPierIdx >= 0 ? gemPierIdx : 0]!;
  const gemOut = gemPier.clone().normalize().multiplyScalar(pierD * 0.53);
  const gem = paintSolid(new THREE.IcosahedronGeometry(0.22, 0), GEM);
  place(gem, { pos: [gemPier.x + gemOut.x, springY * 0.62, gemPier.z + gemOut.z] });
  add(buckets, 'glow', gem);

  // A squat weathered obelisk marker at one open end of the span.
  const endA = pierPos[0]!;
  const endOut = endA.clone().normalize();
  const markerPos = endA.clone().addScaledVector(endOut, 2.6);
  const marker = cylGeo(0.05, 0.45, 2.4, 6);
  place(marker, { pos: [markerPos.x, 1.2, markerPos.z] });
  add(buckets, 'hull', paintFlat(marker, rng, STONE, { grime: 0.3 }));

  for (const g of buckets.hull) bakeShade(g, SUN, 0.2);

  const parts = assemble(group, buckets, materials);
  if (parts.glow) group.userData.glowMaterial = materials.glow;
  group.userData.glowPhase = rng() * Math.PI * 2;
  group.userData.kind = 'aqueduct';
  return group;
}

/** Subtle idle motion: the rune gem set into the stonework breathes with a
 * faint light, brightening once the site has been salvaged. */
export function animateAqueduct(root: THREE.Group, seconds: number, active: boolean): void {
  const mat = root.userData.glowMaterial as THREE.MeshStandardMaterial | undefined;
  if (!mat) return;
  const phase = (root.userData.glowPhase as number) ?? 0;
  const base = active ? 1.1 : 0.35;
  const wobble = active ? 0.2 : 0.15;
  mat.emissiveIntensity = base + Math.sin(seconds * 0.7 + phase) * wobble;
}
