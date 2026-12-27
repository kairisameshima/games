import { BackSide, Color, Mesh, ShaderMaterial, SphereGeometry } from "three";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import type { Palette } from "./palette.ts";

const DOME_RADIUS = 100;
/** Radius of the disc on the picture plane. The moon is larger, so its face can be read. */
const SUN_RADIUS = 0.021;
const MOON_RADIUS = 0.032;

const vertexShader = /* glsl */ `
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    vec4 clip = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
    // Pinned to the far plane: drawn after the land, it only fills pixels nothing else covered.
    gl_Position = clip.xyww;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uDiscDirection;
  uniform vec3 uDisc;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShade;
  uniform float uClouds;
  uniform float uAurora;
  uniform float uMoon;
  varying vec3 vDirection;
  ${atmosphereGlsl}

  vec3 hash32(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yxz + 33.33);
    return fract((q.xxy + q.yzz) * q.zyx);
  }

  float cloudDepth(vec2 uv) {
    return texture2D(uNoise, uv).r * 0.7 + texture2D(uNoise, uv * 3.1 + 0.37).g * 0.3;
  }

  /** Coverage in alpha; colour is lit by comparing density toward the sun with density here. */
  vec4 clouds(vec3 dir) {
    float lift = max(dir.y, 0.0);
    // Dividing by height lays the texture on a flat ceiling, so clouds foreshorten toward the horizon.
    vec2 ceiling = dir.xz / (lift + 0.16) * vec2(0.075, 0.13) + vec2(uTime * 0.0011, uTime * 0.0004);
    vec2 sunward = normalize(uSunDirection.xz) * vec2(0.012, 0.02);
    float here = cloudDepth(ceiling);
    float toward = cloudDepth(ceiling + sunward);
    float edge = mix(0.66, 0.44, uClouds);
    float cover = smoothstep(edge, edge + 0.2, here) * smoothstep(0.015, 0.16, lift);
    float lit = clamp(0.55 + (here - toward) * 4.5 - (here - edge) * 0.9, 0.0, 1.0);
    float toSun = max(dot(dir, uSunDirection), 0.0);
    // Thin edges in front of the sun glow brightest.
    float lining = pow(toSun, 9.0) * (1.0 - smoothstep(0.1, 0.9, cover)) * cover * 2.6;
    vec3 color = mix(uCloudShade, uCloudLit, lit) + uCloudLit * lining;
    return vec4(mix(skyColor(dir), color, 0.88), cover * 0.86);
  }

  vec3 starlight(vec3 dir) {
    vec2 chart = dir.xz / (1.0 + dir.y) * 64.0;
    vec2 cell = floor(chart);
    vec3 seed = hash32(cell);
    vec2 spot = fract(chart) - 0.5 - (seed.xy - 0.5) * 0.6;
    float band = texture2D(uNoise, dir.xz * 0.35 + 0.2).r;
    float size = mix(0.035, 0.12, pow(seed.z, 14.0));
    float twinkle = 0.72 + 0.28 * sin(uTime * (1.2 + seed.x * 3.5) + seed.y * 40.0);
    float star = (1.0 - smoothstep(0.0, size, length(spot))) * step(0.62 - band * 0.35, seed.z) * twinkle;
    vec3 tint = mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.86, 0.7), seed.x);
    // A faint band of dust behind the stars.
    float milky = smoothstep(0.45, 0.8, band) * (1.0 - smoothstep(0.0, 0.35, abs(dir.x * 0.8 + dir.y * 0.5 - 0.35)));
    return tint * star * (0.5 + 3.2 * pow(seed.z, 9.0)) + vec3(0.09, 0.12, 0.24) * milky;
  }

  /** One curtain: a sharp lower hem that wanders along the horizon, with rays climbing away from it. */
  vec3 curtain(float bearing, float lift, float hem, float seed) {
    float sway = texture2D(uNoise, vec2(bearing * 0.13 + seed, uTime * 0.0045 + seed)).r - 0.5;
    float ruffle = texture2D(uNoise, vec2(bearing * 0.55 + seed, uTime * 0.008 + seed)).g - 0.5;
    float rise = lift - hem - sway * 0.55 - ruffle * 0.09;
    // Folds in the curtain gather its light into rays.
    float fold = bearing + sway * 1.3;
    float rays = texture2D(uNoise, vec2(fold * 0.9 + uTime * 0.005, seed + uTime * 0.002)).g * 0.6 + texture2D(uNoise, vec2(fold * 3.4 - uTime * 0.007, seed + 0.5)).r * 0.4;
    rays = smoothstep(0.34, 0.72, rays);
    float reach = mix(0.035, 0.24, rays);
    float glow = smoothstep(-0.02, 0.012, rise) * exp(-max(rise, 0.0) / reach);
    float presence = smoothstep(0.3, 0.6, texture2D(uNoise, vec2(bearing * 0.07 + seed * 2.0, uTime * 0.0025)).r);
    vec3 color = mix(vec3(0.16, 1.0, 0.46), vec3(0.08, 0.62, 0.8), smoothstep(0.03, 0.17, rise));
    color = mix(color, vec3(0.7, 0.16, 0.8), smoothstep(0.1, 0.34, rise));
    return color * glow * presence * (0.18 + 1.35 * rays);
  }

  vec3 aurora(vec3 dir) {
    float bearing = atan(dir.x, dir.z);
    float lift = dir.y;
    vec3 light = curtain(bearing, lift, 0.24, 0.13) + curtain(bearing + 1.7, lift, 0.36, 0.57) * 0.75 + curtain(bearing - 2.3, lift, 0.5, 0.83) * 0.5;
    return light * smoothstep(0.04, 0.2, lift);
  }

  /** The disc over the sky behind it, with a corona round the sun and grey seas on the moon. */
  vec3 disc(vec3 dir, vec3 behind) {
    // Measured on the picture plane: a wide lens would stretch a true sphere into an egg near the frame's edge.
    vec3 here = (viewMatrix * vec4(dir, 0.0)).xyz;
    vec3 centre = (viewMatrix * vec4(uDiscDirection, 0.0)).xyz;
    if (here.z > -0.05 || centre.z > -0.05) return behind;
    vec2 face = (here.xy / here.z - centre.xy / centre.z) / -mix(${SUN_RADIUS.toFixed(4)}, ${MOON_RADIUS.toFixed(4)}, uMoon);
    // The camera leans into turns; the moon's face must not lean with it.
    vec2 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy);
    face = vec2(face.x * up.y - face.y * up.x, dot(face, up));
    float away = length(face);
    float seas = smoothstep(0.42, 0.6, texture2D(uNoise, face * 0.15 + 0.31).r * 0.75 + texture2D(uNoise, face * 0.5 + 0.7).g * 0.25);
    float moon = (0.72 + 0.28 * sqrt(max(1.0 - away * away, 0.0))) * mix(1.0, 0.56, seas);
    float corona = mix(1.5 * exp(-max(away - 1.0, 0.0) * 0.55), 0.1 * exp(-max(away - 1.0, 0.0) * 0.4), uMoon);
    return mix(behind + uDisc * corona, uDisc * mix(26.0, 0.98 * moon, uMoon), 1.0 - smoothstep(0.94, 1.0, away));
  }

  void main() {
    vec3 dir = normalize(vDirection);
    vec3 color = skyColor(dir);
    float dark = smoothstep(0.3, 1.0, uNight);
    if (dark > 0.0 && dir.y > 0.0) color += starlight(dir) * dark * smoothstep(0.02, 0.3, dir.y);
    if (uAurora > 0.0) color += aurora(dir) * uAurora * 0.85;
    color = disc(dir, color);
    vec4 cloud = clouds(dir);
    color = mix(color, cloud.rgb, cloud.a);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export class Sky {
  readonly dome: Mesh<SphereGeometry, ShaderMaterial>;
  private readonly uniforms = {
    uDisc: { value: new Color() },
    uCloudLit: { value: new Color() },
    uCloudShade: { value: new Color() },
    uClouds: { value: 0.5 },
    uAurora: { value: 0 },
    uMoon: { value: 0 },
  };

  constructor() {
    this.dome = new Mesh(
      new SphereGeometry(DOME_RADIUS, 32, 16),
      new ShaderMaterial({ vertexShader, fragmentShader, side: BackSide, depthWrite: false, uniforms: { ...atmosphere, ...this.uniforms } }),
    );
    this.dome.frustumCulled = false;
    this.dome.renderOrder = 1;
  }

  applyPalette(palette: Palette): void {
    this.uniforms.uDisc.value.copy(palette.disc);
    this.uniforms.uCloudLit.value.copy(palette.cloudLit);
    this.uniforms.uCloudShade.value.copy(palette.cloudShade);
    this.uniforms.uClouds.value = palette.clouds;
    this.uniforms.uAurora.value = palette.aurora;
    this.uniforms.uMoon.value = palette.moon;
  }
}
