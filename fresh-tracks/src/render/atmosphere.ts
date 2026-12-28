import { Color, MathUtils, Vector3, type IUniform, type Texture, type WebGLProgramParametersWithUniforms } from "three";
import { BASE_GRADE } from "../sim/terrain.ts";
import type { Palette } from "./palette.ts";

/** The light never drops below this, or a setting sun would light the snow from underneath, degrees. */
const LOWEST_LIGHT = 2.5;
/** Distance over which `focus` in the alpha channel climbs toward 1, metres. */
const FOCUS_RANGE = 90;
/** The run's floor is known at the camera and this far ahead; mist follows the line between them. */
export const FLOOR_SPAN = 500;

const noTexture: IUniform<Texture | null> = { value: null };

/** Shared by reference with every shader, so one write a frame relights sky, snow, trees and spray together. */
export const atmosphere = {
  uSunDirection: { value: new Vector3(0, 0.2, 1) },
  /** Where the disc is drawn, which may be below the horizon while the light is not. */
  uDiscDirection: { value: new Vector3(0, 0.2, 1) },
  uSkyTop: { value: new Color() },
  uSkyMid: { value: new Color() },
  uSkyHorizon: { value: new Color() },
  uSunGlow: { value: new Color() },
  /** Sunlight colour times intensity. */
  uSunlight: { value: new Color() },
  uSkylight: { value: new Color() },
  uHaze: { value: 0.001 },
  uMist: { value: 0.5 },
  /** Height of the run's floor above the fall line at the camera, `FLOOR_SPAN` ahead, and the camera's z. */
  uFloor: { value: new Vector3() },
  uNight: { value: 0 },
  uTime: { value: 0 },
  uNoise: noTexture,
  uRelief: { value: null } as IUniform<Texture | null>,
};

export const atmosphereGlsl = /* glsl */ `
  uniform vec3 uSunDirection;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunGlow;
  uniform vec3 uSunlight;
  uniform vec3 uSkylight;
  uniform float uHaze;
  uniform float uMist;
  uniform vec3 uFloor;
  uniform float uNight;
  uniform float uTime;
  uniform sampler2D uNoise;
  uniform sampler2D uRelief;

  vec3 skyColor(vec3 dir) {
    float height = max(dir.y, 0.0);
    vec3 color = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.24, height));
    color = mix(color, uSkyTop, smoothstep(0.1, 0.7, height));
    // The glow hugs the horizon, where sunlight crosses the most air.
    float toSun = max(dot(normalize(vec3(dir.x, dir.y * 1.7, dir.z)), normalize(vec3(uSunDirection.x, uSunDirection.y * 1.7, uSunDirection.z))), 0.0);
    return color + uSunGlow * (pow(toSun, 7.0) * 0.34 * exp(-height * 4.5) + pow(toSun, 48.0) * 0.5);
  }

  /** Fades distance into the sky behind it, plus mist that pools on the valley floor. */
  vec3 throughAir(vec3 color, vec3 world) {
    vec3 ray = world - cameraPosition;
    float reach = length(ray);
    vec3 dir = ray / reach;
    vec3 air = skyColor(normalize(vec3(dir.x, max(dir.y, 0.0) * 0.7 + 0.015, dir.z)));
    float haze = 1.0 - exp(-pow(reach * uHaze, 1.35));
    float floorHeight = mix(uFloor.x, uFloor.y, (world.z - uFloor.z) / ${FLOOR_SPAN.toFixed(1)});
    float above = max(world.y + ${BASE_GRADE.toFixed(3)} * world.z - floorHeight, 0.0);
    float mist = uMist * exp(-above / 13.0) * (1.0 - exp(-pow(reach / 330.0, 2.0)));
    return mix(color, air, haze + mist - haze * mist);
  }

  /** Written to alpha so later passes know how far each pixel is; 1 is open sky. */
  float focusDepth(vec3 world) {
    return 1.0 - exp(-distance(cameraPosition, world) / ${FOCUS_RANGE.toFixed(1)});
  }

  /** Metres, from what \`focusDepth\` wrote. */
  float focusDistance(float focus) {
    return -${FOCUS_RANGE.toFixed(1)} * log(max(1.0 - focus, 0.0001));
  }
`;

/** Swaps one `#include` in a built-in shader, and fails loudly if a three.js upgrade renames it. */
export function replaceChunk(source: string, chunk: string, replacement: string): string {
  const include = `#include <${chunk}>`;
  if (!source.includes(include)) throw new Error(`Shader has no ${include} to patch`);
  return source.replace(include, () => replacement);
}

const worldPositionVertex = /* glsl */ `
  #include <project_vertex>
  vec4 placed = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    placed = instanceMatrix * placed;
  #endif
  vWorld = (modelMatrix * placed).xyz;
`;

const airFragment = /* glsl */ `
  gl_FragColor.rgb = throughAir(gl_FragColor.rgb, vWorld);
  #ifndef OVERLAY
    gl_FragColor.a = focusDepth(vWorld);
  #endif
`;

/** Gives a built-in material a `vWorld` varying and the same air as everything else in the scene. */
export function applyAtmosphere(shader: WebGLProgramParametersWithUniforms): void {
  Object.assign(shader.uniforms, atmosphere);
  shader.vertexShader = replaceChunk(shader.vertexShader, "common", "#include <common>\nvarying vec3 vWorld;");
  shader.vertexShader = replaceChunk(shader.vertexShader, "project_vertex", worldPositionVertex);
  shader.fragmentShader = replaceChunk(shader.fragmentShader, "common", `#include <common>\nvarying vec3 vWorld;\n${atmosphereGlsl}`);
  shader.fragmentShader = replaceChunk(shader.fragmentShader, "fog_fragment", airFragment);
}

function aim(out: Vector3, azimuth: number, elevation: number): void {
  const turn = MathUtils.degToRad(azimuth);
  const tilt = MathUtils.degToRad(elevation);
  out.set(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt));
}

export function setAtmosphere(palette: Palette, time: number): void {
  aim(atmosphere.uSunDirection.value, palette.azimuth, Math.max(LOWEST_LIGHT, palette.elevation));
  aim(atmosphere.uDiscDirection.value, palette.azimuth, palette.elevation);
  atmosphere.uSkyTop.value.copy(palette.skyTop);
  atmosphere.uSkyMid.value.copy(palette.skyMid);
  atmosphere.uSkyHorizon.value.copy(palette.skyHorizon);
  atmosphere.uSunGlow.value.copy(palette.sunGlow);
  atmosphere.uSunlight.value.copy(palette.sunlight).multiplyScalar(palette.sunIntensity);
  atmosphere.uSkylight.value.copy(palette.skylight).multiplyScalar(palette.skylightIntensity);
  atmosphere.uHaze.value = palette.haze;
  atmosphere.uMist.value = palette.mist;
  atmosphere.uNight.value = palette.night;
  atmosphere.uTime.value = time;
}
