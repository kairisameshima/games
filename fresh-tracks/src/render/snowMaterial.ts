import { Color, MeshLambertMaterial, Vector4, type WebGLProgramParametersWithUniforms } from "three";
import { LANTERN_SHARE, LANTERN_SPACING } from "../sim/landmarks.ts";
import { applyAtmosphere, replaceChunk } from "./atmosphere.ts";
import type { Palette } from "./palette.ts";
import type { TrackMap } from "./trackMap.ts";

const vertexPars = /* glsl */ `
  #include <common>
  /** Metres from the run's centre line, depth of fresh snow, how hollow the ground is, and the run's half-width. */
  attribute vec4 cover;
  varying vec4 vCover;
  varying vec3 vGround;
  #ifdef YIELDING
    uniform sampler2D uTracks;
    uniform vec4 uTrackWindow;
    /** Board position on the slope, and the direction it points. */
    uniform vec4 uBoard;
    uniform float uPress;

    /** The groove averaged over one grid cell: any sharper and its walls would show the grid as steps. */
    float softTrack(vec2 spot) {
      float sum = 0.0;
      for (int i = -1; i <= 1; i++) {
        for (int j = -1; j <= 1; j++) {
          vec2 track = texture2D(uTracks, (spot + vec2(float(i), float(j)) * 0.055) * uTrackWindow.w).rg;
          sum += track.g - track.r;
        }
      }
      return sum / 9.0;
    }

    float yielded(vec2 spot) {
      vec2 inside = uTrackWindow.zz - abs(spot - uTrackWindow.xy);
      float groove = softTrack(spot) * smoothstep(0.0, 1.0, min(inside.x, inside.y));
      vec2 fromBoard = spot - uBoard.xy;
      float along = abs(dot(fromBoard, uBoard.zw));
      float across = abs(fromBoard.x * uBoard.w - fromBoard.y * uBoard.z);
      float under = (1.0 - smoothstep(0.62, 0.95, along)) * (1.0 - smoothstep(0.15, 0.32, across));
      return min(groove, mix(groove, -uPress, under));
    }
  #endif
`;

const beginVertex = /* glsl */ `
  #include <begin_vertex>
  vCover = cover;
  vGround = normal;
  #ifdef YIELDING
    transformed.y += yielded((modelMatrix * vec4(position, 1.0)).xz);
  #endif
`;

const fragmentPars = /* glsl */ `
  #include <common>
  varying vec4 vCover;
  varying vec3 vGround;
  uniform vec3 uSnow;
  uniform vec3 uSnowDepth;
  uniform vec3 uRock;
  uniform float uSparkle;
  uniform sampler2D uTracks;
  uniform vec4 uTrackWindow;
  uniform float uTrackTexel;
`;

/** Runs before the lights: builds the surface out of wind relief, corduroy, tracks and bare rock. */
const surface = /* glsl */ `
  #include <lights_lambert_pars_fragment>

  float gRock;
  float gPacked;
  float gOpen;
  vec3 gSun;
  vec3 gUp;

  // Two unrelated headings, so the tiled relief never lines up with itself or the run.
  const mat2 WIND = mat2(0.86, 0.51, -0.51, 0.86);
  const mat2 CROSS = mat2(0.32, 0.95, -0.95, 0.32);

  float trackHeight(vec2 spot) {
    vec2 track = texture2D(uTracks, spot * uTrackWindow.w).rg;
    return track.g - track.r;
  }

  /** The track map through a cubic filter. Plain filtering breaks a steep diagonal wall into a row of facets. */
  vec4 smoothTrack(vec2 spot) {
    vec2 at = spot / uTrackTexel - 0.5;
    vec2 whole = floor(at);
    vec2 t = at - whole;
    vec2 s = 1.0 - t;
    vec2 w0 = s * s * s / 6.0;
    vec2 w1 = 2.0 / 3.0 - 0.5 * t * t * (2.0 - t);
    vec2 w3 = t * t * t / 6.0;
    vec2 w2 = 1.0 - w0 - w1 - w3;
    vec2 near = w0 + w1;
    vec2 far = w2 + w3;
    // Each pair of weights becomes one filtered read between two texels.
    vec4 uv = vec4(whole - 0.5 + w1 / near, whole + 1.5 + w3 / far) * uTrackTexel * uTrackWindow.w;
    return near.y * (near.x * texture2D(uTracks, uv.xy) + far.x * texture2D(uTracks, uv.zy))
      + far.y * (near.x * texture2D(uTracks, uv.xw) + far.x * texture2D(uTracks, uv.zw));
  }

  float smoothHeight(vec2 spot) {
    vec4 track = smoothTrack(spot);
    return track.g - track.r;
  }

  /** 0 where the wall or bank of a track stands between this point and the sun. */
  float trackShade(vec2 spot, float here, vec3 ground) {
    vec2 toSun = normalize(uSunDirection.xz);
    float groundRise = -dot(ground.xz / ground.y, toSun);
    float climb = max(uSunDirection.y / length(uSunDirection.xz) - groundRise, 0.08);
    float hidden = 0.0;
    float along = 0.02;
    for (int i = 0; i < 7; i++) {
      hidden = max(hidden, trackHeight(spot + toSun * along) - here - along * climb);
      along *= 1.5;
    }
    return 1.0 - smoothstep(0.0, 0.03, hidden);
  }

  vec3 shapeSnow(vec3 ground, out vec3 albedo) {
    vec2 spot = vWorld.xz;
    float reach = distance(cameraPosition, vWorld);
    float powder = clamp(vCover.y, 0.0, 1.0);

    // Rock only breaks through where the slope is steepest, in outcrops with ledges that hold snow.
    float outcrop = texture2D(uNoise, spot * 0.0052).r - 0.5;
    // Projected from the side the slope faces, or the pattern would smear down the hill.
    float sideways = smoothstep(-0.15, 0.15, abs(ground.x) - abs(ground.z));
    vec2 wall = vec2(mix(spot.x, spot.y, sideways), vWorld.y);
    float crag = texture2D(uNoise, wall * vec2(0.034, 0.05)).b;
    float ledge = texture2D(uNoise, wall * vec2(0.007, 0.075)).r;
    gRock = smoothstep(0.0, 0.035, 0.635 - ground.y + outcrop * 0.34 + (crag - 0.6) * 0.09 - (ledge - 0.5) * 0.16);

    // Slopes are stored, so layers of relief simply add up.
    vec2 broad = (texture2D(uRelief, WIND * spot * 0.093).rg - 0.5) * WIND;
    vec2 fine = (texture2D(uRelief, CROSS * spot * 0.47).rg - 0.5) * CROSS;
    vec2 slope = broad * mix(0.5, 1.6, powder) + fine * mix(0.35, 0.75, powder);
    slope += (texture2D(uNoise, wall * 0.06).rg - 0.5) * gRock * 3.4;

    // Corduroy: ribs left by the groomer, with a low ridge where one pass overlaps the next.
    float ribs = vCover.x * 50.0;
    float groomed = (1.0 - smoothstep(0.05, 0.3, powder)) * (1.0 - gRock);
    float ribFade = 1.0 - smoothstep(0.6, 2.4, fwidth(ribs));
    float seam = abs(fract(vCover.x / 5.4) - 0.5) * 5.4;
    slope.x += sin(ribs) * 0.34 * groomed * ribFade;
    slope.x += (smoothstep(0.0, 0.05, seam) - smoothstep(0.05, 0.16, seam)) * 0.4 * groomed * sign(fract(vCover.x / 5.4) - 0.5);

    gPacked = 0.0;
    gOpen = 1.0;
    float trench = 0.0;
    vec2 fromCentre = abs(spot - uTrackWindow.xy);
    if (max(fromCentre.x, fromCentre.y) < uTrackWindow.z) {
      vec4 track = smoothTrack(spot);
      if (track.a > 0.0) {
        float e = uTrackTexel;
        vec2 bank = vec2(smoothHeight(spot + vec2(e, 0.0)) - smoothHeight(spot - vec2(e, 0.0)), smoothHeight(spot + vec2(0.0, e)) - smoothHeight(spot - vec2(0.0, e)));
        // The board flattens the wind relief it rides over.
        slope = slope * (1.0 - 0.8 * track.b) + clamp(bank / (2.0 * e), -2.2, 2.2);
        gPacked = track.b;
        trench = track.r;
        gOpen = trackShade(spot, track.g - track.r, ground);
      }
    }

    // Loose snow snaking downhill just above the surface.
    vec2 blown = CROSS * spot * vec2(0.055, 0.011) + vec2(uTime * 0.05, uTime * 0.21);
    float gust = smoothstep(0.42, 0.66, texture2D(uNoise, spot * 0.0045 + uTime * 0.012).g);
    float drift = smoothstep(0.56, 0.8, texture2D(uNoise, blown).r) * gust * (1.0 - gRock) * smoothstep(3.0, 14.0, reach);

    float broadTone = texture2D(uNoise, spot * 0.0085).g - 0.5;
    albedo = uSnow * (1.0 + broadTone * 0.12 - vCover.z * 0.5) + drift * 0.1;
    // Compacted snow is denser and bluer than the loose snow around it.
    albedo *= mix(vec3(1.0), vec3(0.07, 0.15, 0.37), gPacked) * (1.0 - 0.25 * smoothstep(0.0, 0.3, trench));
    vec3 stone = uRock * (0.65 + 0.8 * crag) * mix(0.75, 1.15, ledge);
    albedo = mix(albedo, stone, gRock);

    slope *= 1.0 - 0.55 * smoothstep(60.0, 260.0, reach);
    return normalize(ground - vec3(slope.x, 0.0, slope.y));
  }

  vec4 hash42(vec2 p) {
    vec4 q = fract(p.xyxy * vec4(0.1031, 0.1030, 0.0973, 0.1099));
    q += dot(q, q.wzxy + 33.33);
    return fract((q.xxyz + q.yzzw) * q.zywx);
  }

  /** Ice crystals: one tilted mirror per cell, lit only while it happens to face between eye and sun. */
  float crystals(vec2 grid, vec3 halfway) {
    vec4 seed = hash42(floor(grid));
    vec2 spot = fract(grid) - 0.5 - (seed.xy - 0.5) * 0.7;
    vec3 mirror = normalize(vec3((seed.z - 0.5) * 1.1, 1.0, (seed.w - 0.5) * 1.1));
    return (1.0 - smoothstep(0.0, 0.16, length(spot))) * smoothstep(0.975, 0.998, dot(mirror, halfway));
  }

  /** Cells double in size as distance doubles, so glints stay about a pixel wide all the way up the hill. */
  float glitter(vec3 halfway, float reach) {
    float level = log2(max(reach, 1.5) * 1.3);
    float coarse = floor(level);
    vec2 grid = vWorld.xz * 128.0;
    float here = crystals(grid / exp2(coarse), halfway);
    float next = crystals(grid / exp2(coarse + 1.0) + 17.0, halfway);
    return mix(here, next, level - coarse);
  }

  /** Warm pools under the lanterns, worked out from their spacing instead of from dozens of real lights. */
  vec3 lanternLight() {
    float along = abs(fract(vWorld.z / ${LANTERN_SPACING.toFixed(1)}) - 0.5) * ${LANTERN_SPACING.toFixed(1)};
    float across = abs(vCover.x) - vCover.w * ${LANTERN_SHARE.toFixed(2)};
    float reach = along * along + across * across;
    return vec3(1.0, 0.44, 0.13) * (1.6 * exp(-reach / 4.0) + 0.6 * exp(-reach / 48.0)) * smoothstep(0.08, 0.6, uNight);
  }

  void RE_Direct_Snow(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight) {
    float facing = dot(geometryNormal, directLight.direction);
    float wrap = mix(0.22, 0.0, gRock);
    float lit = saturate((facing + wrap) / (1.0 + wrap));
    // Light bleeds a little way past the terminator and comes out tinted.
    vec3 tint = mix(uSnowDepth, vec3(1.0), smoothstep(0.02, 0.36, lit + gRock));
    vec3 halfway = normalize(directLight.direction + geometryViewDir);
    float fresnel = 0.03 + 0.97 * pow(1.0 - saturate(dot(geometryViewDir, halfway)), 4.0);
    float crust = pow(saturate(dot(geometryNormal, halfway)), 34.0) * fresnel * (1.0 - gRock) * (1.0 - gPacked * 0.6);
    vec3 arriving = directLight.color * gOpen;
    reflectedLight.directDiffuse += arriving * (RECIPROCAL_PI * lit * tint * material.diffuseColor + crust * 0.9 * saturate(facing * 5.0));
    // The sun is lit last, so this ends up holding sunlight after shadows.
    gSun = arriving * saturate(facing * 3.0);
  }

  #undef RE_Direct
  #define RE_Direct RE_Direct_Snow
`;

const shapeFragment = /* glsl */ `
  #include <normal_fragment_begin>
  vec3 albedo;
  gUp = shapeSnow(normalize(vGround), albedo);
  normal = normalize((viewMatrix * vec4(gUp, 0.0)).xyz);
  diffuseColor.rgb = albedo;
  gSun = vec3(0.0);
`;

const glitterFragment = /* glsl */ `
  #include <lights_fragment_end>
  {
    vec3 toEye = cameraPosition - vWorld;
    float reach = length(toEye);
    vec3 halfway = normalize(toEye / reach + uSunDirection);
    float spark = glitter(halfway, reach) * (1.0 - gRock) * (1.0 - gPacked * 0.7) * (1.0 - smoothstep(70.0, 190.0, reach));
    reflectedLight.directDiffuse += gSun * spark * uSparkle * 1.9;
    reflectedLight.directDiffuse += lanternLight() * diffuseColor.rgb;
    // Hollows see less sky, and the side of a ripple facing the glow sees a brighter part of it.
    float glowward = dot(gUp.xz - normalize(vGround).xz, normalize(uSunDirection.xz));
    reflectedLight.indirectDiffuse *= (1.0 - saturate(vCover.z) * 0.6) * clamp(1.0 + glowward * 1.1, 0.45, 1.6);
  }
`;

export interface SnowUniforms {
  uSnow: { value: Color };
  uSnowDepth: { value: Color };
  uRock: { value: Color };
  uSparkle: { value: number };
  uBoard: { value: Vector4 };
  uPress: { value: number };
}

export function createSnowUniforms(): SnowUniforms {
  return {
    uSnow: { value: new Color() },
    uSnowDepth: { value: new Color() },
    uRock: { value: new Color() },
    uSparkle: { value: 1 },
    uBoard: { value: new Vector4(0, 0, 0, 1) },
    uPress: { value: 0 },
  };
}

export function applySnowPalette(uniforms: SnowUniforms, palette: Palette): void {
  uniforms.uSnow.value.copy(palette.snow);
  uniforms.uSnowDepth.value.copy(palette.snowDepth);
  uniforms.uRock.value.copy(palette.rock);
  uniforms.uSparkle.value = palette.sparkle;
}

/** Snow lit as a translucent, wind-textured, glittering surface instead of a white plane. */
export class SnowMaterial extends MeshLambertMaterial {
  private readonly tracks: TrackMap;
  private readonly uniforms: SnowUniforms;
  private readonly yielding: boolean;

  /** `yielding` snow has a mesh fine enough to sink under the board and along its track. */
  constructor(tracks: TrackMap, uniforms: SnowUniforms, yielding: boolean) {
    super();
    this.tracks = tracks;
    this.uniforms = uniforms;
    this.yielding = yielding;
    this.defines = yielding ? { YIELDING: "" } : {};
  }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms): void {
    applyAtmosphere(shader);
    Object.assign(shader.uniforms, this.uniforms, this.tracks.uniforms);
    shader.vertexShader = replaceChunk(shader.vertexShader, "common", vertexPars);
    shader.vertexShader = replaceChunk(shader.vertexShader, "begin_vertex", beginVertex);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "common", fragmentPars);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "lights_lambert_pars_fragment", surface);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "normal_fragment_begin", shapeFragment);
    shader.fragmentShader = replaceChunk(shader.fragmentShader, "lights_fragment_end", glitterFragment);
  }

  override customProgramCacheKey(): string {
    return `snow:${this.yielding}`;
  }
}
