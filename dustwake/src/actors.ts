import * as THREE from 'three'
import { makeSalvager, animateSalvager } from './actor-crew.ts'
import { makeRaider, animateRaider } from './actor-raider.ts'
import { makePatrol, animatePatrol } from './actor-patrol.ts'

export type ActorKind = 'salvager' | 'raider' | 'patrol'

/**
 * Builds one fully-rigged actor, animated locally only.
 *
 * The caller owns the returned group's position/rotation/visible and all world-space movement;
 * everything below this root is driven purely by animateActor(). Local -Z is forward, and the
 * actor's ground contact (feet, or the skiff's skis) sits at local y = 0.
 *
 *  - 'salvager': three lovable scrap engineers, ~1.8-2.1m, index 0/1/2 = teal/gold/coral, each
 *    with a distinct build and signature tool (wrench / scanner / magnet grabber).
 *  - 'raider':   a red Kite raider riding a ~5m wind-powered winged sand skiff that skims the
 *    ground, armed with a harpoon-rifle.
 *  - 'patrol':   a ~2.45m Cobalt patrol trooper in a cobalt/turquoise armored exosuit with a
 *    large right-shoulder cannon.
 *
 * `index` both differentiates crew personalities (0/1/2) and seeds small cosmetic variance
 * (trim/lens color, build, scale) so repeated raiders/patrols don't read as identical clones.
 */
export function makeActor(kind: ActorKind, index: number): THREE.Group {
  switch (kind) {
    case 'salvager': return makeSalvager(index)
    case 'raider': return makeRaider(index)
    case 'patrol': return makePatrol(index)
  }
}

/**
 * Drives local animation only; never touches root position/rotation/visible.
 *
 * For 'idle' | 'walk' | 'work' | 'carry' | 'flee', `seconds` is a continuous game clock (keep
 * passing the same running clock every frame). For 'attack', the caller resets `seconds` to 0
 * on every shot fired and lets it advance for ~0.6s afterwards: the pose plays a windup, a
 * recoil/muzzle-flash snap, then settles into a held aim-ready stance until the next reset.
 */
export function animateActor(
  root: THREE.Group,
  seconds: number,
  action: 'idle' | 'walk' | 'work' | 'carry' | 'attack' | 'flee',
): void {
  switch (root.userData.kind as ActorKind) {
    case 'salvager': animateSalvager(root, seconds, action); break
    case 'raider': animateRaider(root, seconds, action); break
    case 'patrol': animatePatrol(root, seconds, action); break
  }
}

/**
 * World-space muzzle position for a 'raider' or 'patrol' actor's current pose (tracks aim and
 * recoil). Call after the scene graph's matrices are up to date for this frame — i.e. after
 * animateActor() and either a render or an explicit root.updateMatrixWorld(true). Returns a
 * generic chest-height point for 'salvager' (which never fires).
 *
 * Shot origins, in each actor's local space:
 *  - 'patrol': tip of the right-shoulder cannon barrel, local ~(0.37, 1.4-1.9, -0.9) depending
 *    on recoil, scaled by the trooper's build (≈2.45m tall).
 *  - 'raider': tip of the rider's harpoon-rifle, local ~(0.2, 0.7, -1.1) on the ~5m skiff deck,
 *    moving with aim/recoil and the skiff's own bank/bob.
 */
export function getShotOrigin(root: THREE.Group, target: THREE.Vector3 = new THREE.Vector3()): THREE.Vector3 {
  const rig = root.userData.rig as { muzzle?: THREE.Object3D } | undefined
  if (rig?.muzzle) {
    rig.muzzle.getWorldPosition(target)
  } else {
    root.getWorldPosition(target)
    target.y += 1.4
  }
  return target
}
