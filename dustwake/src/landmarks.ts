// Procedural site art for Dustwake's twelve salvage landmarks. Each kind is
// built once per site by `makeLandmark` into a small, merged-geometry group
// (a handful of draw calls, vertex-colored, flat shaded) based at ground
// level; the caller positions and yaws it. `animateLandmark` drives the few
// permitted subtle motions (creaking cables, breathing gems, fluttering
// bunting, a restored beacon's sweeping signal).
import * as THREE from 'three';
import { buildFreighter, animateFreighter } from './landmark-freighter.ts';
import { buildObservatory, animateObservatory } from './landmark-observatory.ts';
import { buildTurbine, animateTurbine } from './landmark-turbine.ts';
import { buildAqueduct, animateAqueduct } from './landmark-aqueduct.ts';
import { buildMarket, animateMarket } from './landmark-market.ts';
import { buildBeacon, animateBeacon } from './landmark-beacon.ts';

export type LandmarkKind = 'freighter' | 'observatory' | 'turbine' | 'aqueduct' | 'market' | 'beacon';

/** Builds one landmark site. Deterministic for a given (kind, seed) pair;
 * vary the seed between same-kind sites so repeats don't look identical. */
export function makeLandmark(kind: LandmarkKind, seed: number): THREE.Group {
  switch (kind) {
    case 'freighter': return buildFreighter(seed);
    case 'observatory': return buildObservatory(seed);
    case 'turbine': return buildTurbine(seed);
    case 'aqueduct': return buildAqueduct(seed);
    case 'market': return buildMarket(seed);
    case 'beacon': return buildBeacon(seed);
  }
}

/** Drives each landmark's small idle/active animation. `active` means the
 * site has been salvaged, or for the beacon, restored. Cheap: a handful of
 * trig evaluations and matrix writes, safe to call every frame per site. */
export function animateLandmark(root: THREE.Group, seconds: number, active: boolean): void {
  switch (root.userData.kind as LandmarkKind | undefined) {
    case 'freighter': return animateFreighter(root, seconds, active);
    case 'observatory': return animateObservatory(root, seconds, active);
    case 'turbine': return animateTurbine(root, seconds, active);
    case 'aqueduct': return animateAqueduct(root, seconds, active);
    case 'market': return animateMarket(root, seconds, active);
    case 'beacon': return animateBeacon(root, seconds, active);
  }
}
