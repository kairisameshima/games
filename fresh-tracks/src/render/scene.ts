import { HemisphereLight, PCFShadowMap, PerspectiveCamera, Scene, WebGLRenderer, type Object3D } from "three";
import { SunLight } from "three/addons/lights/SunLight.js";
import type { Terrain } from "../sim/terrain.ts";
import { atmosphere, FLOOR_SPAN, setAtmosphere } from "./atmosphere.ts";
import { bakeNoise } from "./bakedNoise.ts";
import { Film, type Airborne, type FilmLook } from "./film.ts";
import { Mountains } from "./mountains.ts";
import type { Palette } from "./palette.ts";
import { ResolutionGovernor, type Quality } from "./quality.ts";
import { Sky } from "./sky.ts";

const NEAR_PLANE = 0.2;
const FAR_PLANE = 3400;

export class Stage {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(58, 1, NEAR_PLANE, FAR_PLANE);
  private readonly quality: Quality;
  private readonly film: Film;
  private readonly sky = new Sky();
  private readonly mountains = new Mountains();
  private readonly skylight = new HemisphereLight();
  private readonly sun = new SunLight();
  private readonly governor = new ResolutionGovernor();

  constructor(canvas: HTMLCanvasElement, quality: Quality) {
    this.quality = quality;
    this.renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    const { noise, relief } = bakeNoise(this.renderer);
    atmosphere.uNoise.value = noise;
    atmosphere.uRelief.value = relief;

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    this.sun.shadow.camera.far = quality.shadowRange;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.sun.shadow.radius = 1.6;
    this.scene.add(this.sky.dome, this.mountains.group, this.skylight, this.sun);

    this.film = new Film(this.renderer, quality.samples);
    this.resize();
  }

  resize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio, this.quality.maxPixelRatio) * this.governor.scale;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.film.setSize(this.renderer.domElement.width, this.renderer.domElement.height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  applyPalette(palette: Palette, time: number): void {
    setAtmosphere(palette, time);
    this.sky.applyPalette(palette);
    this.mountains.applyPalette(palette);
    this.skylight.color.copy(palette.skylight);
    this.skylight.groundColor.copy(palette.bounce);
    this.skylight.intensity = palette.skylightIntensity;
    this.sun.color.copy(palette.sunlight);
    this.sun.intensity = palette.sunIntensity;
    this.sun.position.copy(atmosphere.uSunDirection.value);
  }

  /** Keeps the horizon centred on the camera and tells the mist where the valley floor is. */
  follow(terrain: Terrain): void {
    const { x, y, z } = this.camera.position;
    this.sky.dome.position.set(x, y, z);
    this.mountains.group.position.set(x, y, z);
    atmosphere.uFloor.value.set(terrain.floorHeight(z), terrain.floorHeight(z + FLOOR_SPAN), z);
  }

  /** Builds the shaders for something about to join the scene, so its first frame does not stutter. */
  async warm(object: Object3D): Promise<void> {
    await this.film.prepare(object, this.camera, this.scene);
  }

  render(airborne: Airborne, look: FilmLook, frameSeconds: number): void {
    if (this.governor.sample(frameSeconds)) this.resize();
    this.film.render(this.scene, airborne, this.camera, look);
  }
}
