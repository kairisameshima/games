import * as THREE from "three";

export interface Effects {
  /** A burst of paper confetti, for unlocks, level-ups and filled orders. */
  confetti(at: THREE.Vector3): void;
  /** A couple of gold glints, for each collected bill or bar. */
  sparkle(at: THREE.Vector3): void;
  /** A small puff of dust at someone's feet. */
  dust(at: THREE.Vector3): void;
  update(dt: number): void;
}

interface Particle {
  readonly mesh: THREE.Mesh;
  readonly velocity: THREE.Vector3;
  readonly spin: THREE.Vector3;
  gravity: number;
  age: number;
  life: number;
  /** Full size; dust grows toward it, confetti and sparkles shrink from it at the end of their lives. */
  size: number;
  grows: boolean;
}

// Old particles are recycled once this many are alive, so a burst can never grow the scene without bound.
const MAX_PARTICLES = 360;
const CONFETTI_COUNT = 46;
const CONFETTI_COLORS = [0xf2c94c, 0xe45d7a, 0x5b8def, 0x7bc96f, 0xf08a3c, 0xffffff];
const CONFETTI_GRAVITY = 11;
const CONFETTI_LIFE = 1.7;
const SPARKLE_COUNT = 2;
const SPARKLE_LIFE = 0.45;
const DUST_LIFE = 0.55;
const SHRINK_START = 0.65;

const CONFETTI_GEOMETRY = new THREE.PlaneGeometry(0.16, 0.1);
const SPARKLE_GEOMETRY = new THREE.OctahedronGeometry(0.09);
const DUST_GEOMETRY = new THREE.IcosahedronGeometry(0.16, 0);
const CONFETTI_MATERIALS = CONFETTI_COLORS.map(
  (color) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
);
const SPARKLE_MATERIAL = new THREE.MeshBasicMaterial({ color: 0xfff2a8 });
const DUST_MATERIAL = new THREE.MeshLambertMaterial({ color: 0xe8dcc0 });

function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function createEffects(scene: THREE.Scene): Effects {
  const particles: Particle[] = [];

  function emit(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    at: THREE.Vector3,
    velocity: THREE.Vector3,
    settings: { readonly gravity: number; readonly life: number; readonly size: number; readonly grows: boolean },
  ): void {
    if (particles.length >= MAX_PARTICLES) {
      const oldest = particles.shift();
      if (oldest) scene.remove(oldest.mesh);
    }
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(at);
    mesh.rotation.set(between(0, Math.PI), between(0, Math.PI), 0);
    scene.add(mesh);
    particles.push({
      mesh,
      velocity,
      spin: new THREE.Vector3(between(-8, 8), between(-8, 8), between(-8, 8)),
      age: 0,
      ...settings,
    });
  }

  return {
    confetti(at) {
      for (let index = 0; index < CONFETTI_COUNT; index += 1) {
        const angle = between(0, Math.PI * 2);
        const outward = between(1.2, 3.4);
        const velocity = new THREE.Vector3(Math.cos(angle) * outward, between(5, 8.5), Math.sin(angle) * outward);
        const material = CONFETTI_MATERIALS[index % CONFETTI_MATERIALS.length];
        emit(CONFETTI_GEOMETRY, material, at, velocity, {
          gravity: CONFETTI_GRAVITY,
          life: between(CONFETTI_LIFE * 0.7, CONFETTI_LIFE),
          size: 1,
          grows: false,
        });
      }
    },
    sparkle(at) {
      for (let index = 0; index < SPARKLE_COUNT; index += 1) {
        const velocity = new THREE.Vector3(between(-1, 1), between(1.2, 2.4), between(-1, 1));
        emit(SPARKLE_GEOMETRY, SPARKLE_MATERIAL, at, velocity, { gravity: 0, life: SPARKLE_LIFE, size: 1, grows: false });
      }
    },
    dust(at) {
      const velocity = new THREE.Vector3(between(-0.3, 0.3), between(0.3, 0.6), between(-0.3, 0.3));
      emit(DUST_GEOMETRY, DUST_MATERIAL, at, velocity, { gravity: 0, life: DUST_LIFE, size: between(0.8, 1.3), grows: true });
    },
    update(dt) {
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.age += dt;
        if (particle.age >= particle.life) {
          scene.remove(particle.mesh);
          particles.splice(index, 1);
          continue;
        }
        particle.velocity.y -= particle.gravity * dt;
        // Confetti flutters: air drag keeps it from falling like a stone.
        if (particle.gravity > 0) particle.velocity.multiplyScalar(Math.exp(-1.6 * dt));
        particle.mesh.position.addScaledVector(particle.velocity, dt);
        particle.mesh.rotation.x += particle.spin.x * dt;
        particle.mesh.rotation.y += particle.spin.y * dt;
        particle.mesh.rotation.z += particle.spin.z * dt;
        const progress = particle.age / particle.life;
        const shrink = progress < SHRINK_START ? 1 : 1 - (progress - SHRINK_START) / (1 - SHRINK_START);
        const growth = particle.grows ? Math.min(1, 0.3 + progress * 1.6) : 1;
        particle.mesh.scale.setScalar(Math.max(0.001, particle.size * shrink * growth));
      }
    },
  };
}
