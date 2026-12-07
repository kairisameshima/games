import * as THREE from "three";
import { WORLD_BOUNDS } from "../sim/layout.ts";
import { createTree } from "./models.ts";

export interface Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly sun: THREE.DirectionalLight;
  resize(): void;
}

const SKY = 0xa8dcf0;
const GRASS = 0x8ccf6a;
const YARD = 0x9bd877;
const PATH = 0xead9a6;
const GROUND_SIZE = 160;
const FOG_NEAR = 30;
const FOG_FAR = 70;
const MAX_PIXEL_RATIO = 2;
const SHADOW_EXTENT = 16;
const SHADOW_MAP_SIZE = 2048;
const TREE_MARGIN = 2.5;
const TREE_SPACING = 2.4;
const TREE_JITTER = 0.8;

export function createStage(canvas: HTMLCanvasElement): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY);
  scene.fog = new THREE.Fog(SKY, FOG_NEAR, FOG_FAR);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x6b8f5a, 1.7));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
  sun.shadow.camera.left = -SHADOW_EXTENT;
  sun.shadow.camera.right = SHADOW_EXTENT;
  sun.shadow.camera.top = SHADOW_EXTENT;
  sun.shadow.camera.bottom = -SHADOW_EXTENT;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  addGround(scene);
  addTrees(scene);

  return {
    renderer,
    scene,
    camera,
    sun,
    resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
  };
}

function flatPatch(width: number, depth: number, color: number, x: number, z: number, lift: number): THREE.Mesh {
  const patch = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color, roughness: 1 }),
  );
  patch.position.set(x, lift, z);
  patch.receiveShadow = true;
  return patch;
}

function addGround(scene: THREE.Scene): void {
  scene.add(
    flatPatch(GROUND_SIZE, GROUND_SIZE, GRASS, 0, 0, 0),
    flatPatch(WORLD_BOUNDS.halfWidth * 2 + 2, WORLD_BOUNDS.halfDepth * 2 + 2, YARD, WORLD_BOUNDS.x, WORLD_BOUNDS.z, 0.004),
    flatPatch(13, 2.2, PATH, 2.5, -3.6, 0.008),
    flatPatch(1.8, 4.6, PATH, 6, -0.6, 0.008),
    flatPatch(4.6, 1.8, PATH, -2.3, 0, 0.008),
    flatPatch(10.5, 1.8, PATH, 15.4, 2.6, 0.008),
    flatPatch(1.8, 7.2, PATH, 17, -0.4, 0.008),
  );
}

/** A deterministic ring of trees just outside the play area. */
function addTrees(scene: THREE.Scene): void {
  const left = WORLD_BOUNDS.x - WORLD_BOUNDS.halfWidth - TREE_MARGIN;
  const right = WORLD_BOUNDS.x + WORLD_BOUNDS.halfWidth + TREE_MARGIN;
  const top = WORLD_BOUNDS.z - WORLD_BOUNDS.halfDepth - TREE_MARGIN;
  const bottom = WORLD_BOUNDS.z + WORLD_BOUNDS.halfDepth + TREE_MARGIN;
  const spots: [number, number][] = [];
  for (let x = left; x <= right; x += TREE_SPACING) spots.push([x, top], [x, bottom]);
  for (let z = top + TREE_SPACING; z < bottom; z += TREE_SPACING) spots.push([left, z], [right, z]);
  spots.forEach(([x, z], index) => {
    const tree = createTree();
    const jitter = Math.sin(index * 12.9898) * 43758.5453;
    const unit = jitter - Math.floor(jitter);
    tree.position.set(x + (unit - 0.5) * TREE_JITTER, 0, z + (0.5 - unit) * TREE_JITTER);
    tree.scale.setScalar(0.85 + unit * 0.4);
    tree.rotation.y = unit * Math.PI * 2;
    scene.add(tree);
  });
}
