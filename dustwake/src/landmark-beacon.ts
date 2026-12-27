// A distinctive, very tall ancient lighthouse of the same vanished
// civilization as the observatory and aqueduct, later patched with visibly
// newer braces and a ladder by whoever keeps coming back to restore it.
// Dark and inert until restored, then its lens blazes and its beam sweeps.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeRng, range,
  paintFlat, paintSolid, bakeShade, place,
  cylGeo, coneGeo, ringGeo, rockGeo, flutedColumnGeo, SUN,
} from './landmark-utils.ts';

const STONE = '#b49a74';
const STONE_DARK = '#6e5a46';
const GOLD = '#d8b65a';
const PATCH_IVORY = '#e7e2d3';
const PATCH_TEAL = '#3f8f8a';
const GLASS_TINT = '#bfe9e4';
const LENS = '#fff3c4';

export function buildBeacon(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();

  // Rough foundation plinth, set among a few footing boulders.
  const plinthH = 1.5 + rng() * 0.3;
  const plinthR = 2.7 + rng() * 0.3;
  const plinth = cylGeo(plinthR * 0.92, plinthR, plinthH, 16);
  place(plinth, { pos: [0, plinthH / 2, 0] });
  add(buckets, 'hull', paintFlat(plinth, rng, STONE_DARK, { grime: 0.3 }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rng() * 0.3;
    const d = plinthR + 0.6 + rng() * 1.2;
    const rock = rockGeo(rng, 0.4 + rng() * 0.6, 0, 0.35);
    place(rock, { pos: [Math.cos(a) * d, 0.25, Math.sin(a) * d], rot: [rng() * Math.PI, rng() * Math.PI, 0] });
    add(buckets, 'hull', paintFlat(rock, rng, STONE, { grime: 0.3 }));
  }

  // Tall fluted shaft, tapering, with carved glyph bands.
  const shaftH = 15.2 + rng() * 1.3;
  const baseR = 2.1 + rng() * 0.2;
  const topR = 1.2 + rng() * 0.15;
  const segs = 14;
  const profile: [number, number][] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    profile.push([baseR + (topR - baseR) * t, plinthH + t * shaftH]);
  }
  const shaft = flutedColumnGeo(profile, 22, 20, 0.045);
  add(buckets, 'hull', paintFlat(shaft, rng, STONE, { grime: 0.18, gradient: { color: STONE_DARK, from: plinthH, to: plinthH + shaftH * 0.35, axis: 'y' } }));
  const bandCount = 4;
  for (let i = 1; i <= bandCount; i++) {
    const t = i / (bandCount + 1);
    const y = plinthH + t * shaftH;
    const r = baseR + (topR - baseR) * t;
    const band = ringGeo(r * 1.01, 0.09, 5, 32);
    place(band, { rot: [Math.PI / 2, 0, 0], pos: [0, y, 0] });
    add(buckets, 'hull', paintFlat(band, rng, GOLD, { ligJitter: 0.08 }));
  }

  // Restoration patches: newer ivory/teal braces bolted over old stone,
  // plus a ladder climbing partway up, proof someone keeps coming back.
  const patchT = 0.3 + rng() * 0.15;
  const patchY = plinthH + patchT * shaftH;
  const patchR = (baseR + (topR - baseR) * patchT) * 1.03;
  const patch = ringGeo(patchR, 0.14, 6, 28, Math.PI * 1.1);
  place(patch, { rot: [Math.PI / 2, 0, rng() * Math.PI * 2], pos: [0, patchY, 0] });
  add(buckets, 'hull', paintFlat(patch, rng, PATCH_TEAL, { ligJitter: 0.06, hueJitter: 0.01 }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bolt = cylGeo(0.07, 0.07, 0.18, 6);
    place(bolt, { rot: [Math.PI / 2, 0, a], pos: [Math.cos(a) * patchR, patchY, Math.sin(a) * patchR] });
    add(buckets, 'hull', paintFlat(bolt, rng, PATCH_IVORY, { ligJitter: 0.1 }));
  }
  const ladderA = range(rng, 0, Math.PI * 2);
  const ladderR = baseR + 0.12;
  const ladderTopT = 0.45 + rng() * 0.1;
  const rungCount = 10;
  for (let i = 0; i <= rungCount; i++) {
    const t = (i / rungCount) * ladderTopT;
    const y = plinthH + t * shaftH;
    const r = baseR + (topR - baseR) * t + 0.12;
    const rung = cylGeo(0.035, 0.035, 0.5, 5);
    place(rung, { rot: [0, ladderA, Math.PI / 2], pos: [Math.cos(ladderA) * r, y, Math.sin(ladderA) * r] });
    add(buckets, 'hull', paintFlat(rung, rng, PATCH_IVORY, { ligJitter: 0.08 }));
  }
  for (const side of [-0.22, 0.22]) {
    const rail = cylGeo(0.035, 0.045, ladderTopT * shaftH, 5);
    place(rail, { pos: [Math.cos(ladderA + side) * ladderR, plinthH + (ladderTopT * shaftH) / 2, Math.sin(ladderA + side) * ladderR] });
    add(buckets, 'hull', paintFlat(rail, rng, PATCH_IVORY, { ligJitter: 0.08 }));
  }

  // Lantern room: drum with mullioned glass panels around the great lens.
  const lanternY = plinthH + shaftH;
  const lanternR = topR * 1.35;
  const lanternH = 2.3;
  const drum = cylGeo(lanternR, topR * 1.05, lanternH, 16);
  place(drum, { pos: [0, lanternY + lanternH / 2, 0] });
  add(buckets, 'hull', paintFlat(drum, rng, STONE, { grime: 0.15 }));
  const glass = cylGeo(lanternR * 0.86, lanternR * 0.86, lanternH * 0.72, 16, 1, true);
  place(glass, { pos: [0, lanternY + lanternH * 0.52, 0] });
  add(buckets, 'glass', paintFlat(glass, rng, GLASS_TINT, { ligJitter: 0.05, hueJitter: 0 }));
  const mullionCount = 10;
  for (let i = 0; i < mullionCount; i++) {
    const a = (i / mullionCount) * Math.PI * 2;
    const mullion = new THREE.BoxGeometry(0.12, lanternH * 0.78, 0.12);
    place(mullion, { pos: [Math.cos(a) * lanternR * 0.9, lanternY + lanternH * 0.52, Math.sin(a) * lanternR * 0.9] });
    add(buckets, 'hull', paintFlat(mullion, rng, STONE_DARK, { ligJitter: 0.06 }));
  }
  const gallery = ringGeo(lanternR * 1.12, 0.1, 5, 24);
  place(gallery, { rot: [Math.PI / 2, 0, 0], pos: [0, lanternY + 0.05, 0] });
  add(buckets, 'hull', paintFlat(gallery, rng, PATCH_TEAL, { ligJitter: 0.06 }));

  // Roof cone and finial spike.
  const roof = coneGeo(lanternR * 1.08, 2.5, 14);
  place(roof, { pos: [0, lanternY + lanternH + 1.25, 0] });
  add(buckets, 'hull', paintFlat(roof, rng, PATCH_TEAL, { ligJitter: 0.08, satJitter: 0.1 }));
  const finial = cylGeo(0.02, 0.14, 1.6, 6);
  place(finial, { pos: [0, lanternY + lanternH + 2.5 + 0.8, 0] });
  add(buckets, 'hull', paintFlat(finial, rng, GOLD, { ligJitter: 0.1 }));

  // The great lens, dark until restored.
  const lensY = lanternY + lanternH * 0.52;
  const lens = paintSolid(new THREE.IcosahedronGeometry(lanternR * 0.52, 1), LENS);
  place(lens, { pos: [0, lensY, 0] });
  add(buckets, 'glow', lens);

  for (const g of buckets.hull) bakeShade(g, SUN, 0.22);

  const parts = assemble(group, buckets, materials);
  if (parts.glow) {
    materials.glow.emissiveIntensity = 0.1;
    group.userData.glowMaterial = materials.glow;
  }

  // Rotating signal beam: two opposed beams, hidden/dark until restored.
  const beamMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, emissive: new THREE.Color(LENS), emissiveIntensity: 0,
    transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false,
  });
  const beamLen = 13;
  const beamGeo = new THREE.BufferGeometry();
  const bw = 2.2;
  beamGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, -bw * 0.5, 0, beamLen, 0, 0, 0, bw * 0.5, 0,
    0, -bw * 0.5, 0, -beamLen, 0, 0, 0, bw * 0.5, 0,
  ], 3));
  beamGeo.computeVertexNormals();
  const beamMesh = new THREE.Mesh(beamGeo, beamMat);
  beamMesh.position.set(0, lensY, 0);
  beamMesh.visible = false;
  group.add(beamMesh);
  group.userData.beamMesh = beamMesh;
  group.userData.beamMaterial = beamMat;
  group.userData.glowPhase = rng() * Math.PI * 2;
  group.userData.kind = 'beacon';
  return group;
}

/** The lens breathes faintly even when dead. Once restored, it blazes and
 * a rotating signal beam sweeps the horizon. */
export function animateBeacon(root: THREE.Group, seconds: number, active: boolean): void {
  const glowMat = root.userData.glowMaterial as THREE.MeshStandardMaterial | undefined;
  const beamMesh = root.userData.beamMesh as THREE.Mesh | undefined;
  const beamMat = root.userData.beamMaterial as THREE.MeshStandardMaterial | undefined;
  const phase = (root.userData.glowPhase as number) ?? 0;
  if (glowMat) {
    glowMat.emissiveIntensity = active ? 2.2 + Math.sin(seconds * 1.6 + phase) * 0.4 : 0.08 + Math.sin(seconds * 0.5 + phase) * 0.04;
  }
  if (beamMesh) {
    beamMesh.visible = active;
    beamMesh.rotation.y = seconds * 0.6 + phase;
  }
  if (beamMat) {
    beamMat.emissiveIntensity = active ? 1.4 : 0;
  }
}
