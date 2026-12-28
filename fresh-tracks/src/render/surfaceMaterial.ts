import {
  CustomBlending,
  MeshLambertMaterial,
  OneFactor,
  OneMinusSrcAlphaFactor,
  SrcAlphaFactor,
  ZeroFactor,
  type WebGLProgramParametersWithUniforms,
} from "three";
import { applyAtmosphere, replaceChunk } from "./atmosphere.ts";
import type { TrackMap } from "./trackMap.ts";

export interface SurfaceStyle {
  /** How far light wraps round the shaded side. */
  wrap: number;
  /** Light coming through the object toward the eye when it stands against the sun. */
  through: number;
  /** Strength of the bright outline that separates a backlit object from what is behind it. */
  rim: number;
  /** Metres the top of a tree moves in the wind. */
  sway: number;
  /** 0..1 how readily snow settles on upward faces. */
  settled: number;
  gloss: number;
  /** Light from nowhere in particular, so the rider never disappears into a shadow. */
  fill: number;
  /** 0..1 how far light and shade pull apart into two clean tones, as in a drawing. */
  crisp: number;
}

const DEFAULT_STYLE: SurfaceStyle = { wrap: 0.25, through: 0, rim: 0.5, sway: 0, settled: 0, gloss: 0, fill: 0, crisp: 0 };

export interface SurfaceFeatures {
  /** Reads a `glow` attribute for lamps and windows. */
  glow?: boolean;
  /** Buries whatever stands where the board has passed. */
  tracks?: TrackMap;
  /** Drawn over a solid surface by the picture's own alpha, leaving that surface's depth in place. */
  overlay?: boolean;
}

const vertexPars = /* glsl */ `
  #include <common>
  uniform float uSway;
  uniform float uTime;
  #ifdef BURIED
    uniform sampler2D uTracks;
    uniform vec4 uTrackWindow;
  #endif
  #ifdef GLOW
    attribute float glow;
    varying float vGlow;
  #endif
`;

/** Sways by height, out of phase from tree to tree, so a stand of pines never moves as one. */
const swayVertex = /* glsl */ `
  #include <begin_vertex>
  #ifdef GLOW
    vGlow = glow;
  #endif
  vec3 root = vec3(0.0);
  #ifdef USE_INSTANCING
    root = instanceMatrix[3].xyz;
  #endif
  root = (modelMatrix * vec4(root, 1.0)).xyz;
  #ifdef SWAY
    float bend = position.y * position.y * 0.018 * uSway;
    transformed.x += bend * (sin(uTime * 1.1 + root.x * 0.21 + root.z * 0.13) + 0.4 * sin(uTime * 2.9 + root.z));
    transformed.z += bend * 0.6 * sin(uTime * 0.8 + root.z * 0.17);
  #endif
  #ifdef BURIED
    vec2 fromCentre = abs(root.xz - uTrackWindow.xy);
    if (max(fromCentre.x, fromCentre.y) < uTrackWindow.z) {
      // Red is the depth of the cut and blue how hard the snow was pressed.
      vec4 track = texture2D(uTracks, root.xz * uTrackWindow.w);
      transformed.y = mix(transformed.y, -track.r - 0.08, smoothstep(0.1, 0.5, track.b));
    }
  #endif
`;

const fragmentPars = /* glsl */ `
  #include <lights_lambert_pars_fragment>
  uniform float uWrap;
  uniform float uThrough;
  uniform float uRim;
  uniform float uSettled;
  uniform float uGloss;
  uniform float uFill;
  uniform float uCrisp;
  #ifdef GLOW
    varying float vGlow;
  #endif

  void RE_Direct_Surface(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight) {
    float facing = dot(geometryNormal, directLight.direction);
    float lit = saturate((facing + uWrap) / (1.0 + uWrap));
    lit = mix(lit, smoothstep(0.22, 0.52, lit), uCrisp);
    float against = saturate(dot(-geometryViewDir, directLight.direction));
    float outline = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 3.0) * smoothstep(-0.35, 0.35, facing);
    vec3 rim = mix(vec3(1.0), material.diffuseColor, 0.45) * outline * (0.25 + 0.75 * against) * uRim;
    float shine = uGloss * pow(saturate(dot(geometryNormal, normalize(directLight.direction + geometryViewDir))), 48.0);
    vec3 passing = material.diffuseColor * against * against * uThrough;
    reflectedLight.directDiffuse += directLight.color * (RECIPROCAL_PI * (material.diffuseColor * lit + passing) + rim + shine * saturate(facing * 4.0));
  }

  #undef RE_Direct
  #define RE_Direct RE_Direct_Surface
`;

const settledFragment = /* glsl */ `
  #include <normal_fragment_begin>
  if (uSettled > 0.0) {
    vec3 up = (vec4(normal, 0.0) * viewMatrix).xyz;
    float ragged = texture2D(uNoise, vWorld.xz * 0.23 + vWorld.y * 0.11).r - 0.5;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 1.0), smoothstep(0.62 - 0.4 * uSettled, 0.78 - 0.4 * uSettled, up.y + ragged * 0.35));
  }
`;

const glowFragment = /* glsl */ `
  #include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * uFill * (uSkylight * 0.16 + uSunlight * 0.035 + 0.05);
  #ifdef GLOW
    // Lamps and windows come on with the dark.
    totalEmissiveRadiance += vColor.rgb * vGlow * smoothstep(0.08, 0.5, uNight) * 5.0;
  #endif
`;

/** Shared look for everything solid that is not snow: trees, rock, timber, steel and the rider. */
export class SurfaceMaterial extends MeshLambertMaterial {
  private readonly uniforms: Record<string, { value: number }>;
  private readonly tracks: TrackMap | undefined;

  constructor(style: Partial<SurfaceStyle> = {}, features: SurfaceFeatures = {}) {
    super({ vertexColors: true });
    const full = { ...DEFAULT_STYLE, ...style };
    this.uniforms = {
      uWrap: { value: full.wrap },
      uThrough: { value: full.through },
      uRim: { value: full.rim },
      uSway: { value: full.sway },
      uSettled: { value: full.settled },
      uGloss: { value: full.gloss },
      uFill: { value: full.fill },
      uCrisp: { value: full.crisp },
    };
    this.tracks = features.tracks;
    this.defines = {};
    if (full.sway > 0) this.defines.SWAY = "";
    if (features.glow) this.defines.GLOW = "";
    if (features.tracks) this.defines.BURIED = "";
    if (features.overlay) {
      this.defines.OVERLAY = "";
      this.transparent = true;
      this.depthWrite = false;
      this.blending = CustomBlending;
      this.blendSrc = SrcAlphaFactor;
      this.blendDst = OneMinusSrcAlphaFactor;
      this.blendSrcAlpha = ZeroFactor;
      this.blendDstAlpha = OneFactor;
    }
  }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms): void {
    applyAtmosphere(shader);
    Object.assign(shader.uniforms, this.uniforms, this.tracks?.uniforms);
    shader.vertexShader = replaceChunk(shader.vertexShader, "common", vertexPars);
    shader.vertexShader = replaceChunk(shader.vertexShader, "begin_vertex", swayVertex);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "lights_lambert_pars_fragment", fragmentPars);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "normal_fragment_begin", settledFragment);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "emissivemap_fragment", glowFragment);
  }

  /** Defines already tell the variants apart. */
  override customProgramCacheKey(): string {
    return "surface";
  }
}
