import * as T from 'three'
import { contactShadow, gilding, groundLighting, perPlace, weather } from './atmosphere.ts'
import { Stamp, type Kit } from './kit.ts'
import { newSpot, spotAt } from './coils.ts'
import { center, heading } from './path.ts'
import { legAt, type Venue } from './route.ts'
import { sweep } from './sweep.ts'
import { SEA_LEVEL } from './water.ts'
import { clamp, GOLDEN_EDGE, HALF_TRACK, HEIGHT, LANE_WIDTH, METER, groundAt, loopAt, loopLength, loopPace, openingAt, rampLength, tunnelDeck, type Deck, type Exit, type Loop, type Rail, type Shape } from './course.ts'
import type { Run } from './run.ts'

const BEHIND = 30 * METER
const FASCIA = 0.62
/** Metres of guiding lines before a pair of walls, at the calm pace. */
const GUIDE_LENGTH = 7.2
const PYLON_SPACING = 7.4
const POST_SPACING = 3.4
const RAIL_RADIUS = 0.072
/** A loop grows thicker on its way up, or nobody would see it from afar. */
const LOOP_THICK = 0.15
/** Half the width of curved track, in metres, radians in which it narrows to that and widens again, and radians between two of its corners. */
const TURN_HALF: Readonly<Record<Exclude<Shape, 'loop'>, number>> = { helix: 1.9, corkscrew: 1.7 }
const LOOP_NARROWS = 0.75
const LOOP_CORNER = 0.03
const RAIL_SIDES = 20
const STAR_LIMIT = 220
/** Most copies of each part that can be in sight. */
const LIMITS = { rail_post: 110, pylon: 80, deck_lip: 40 }
const WRECK_SPACE = 11
const SHADOW_RANGE = 80
/** Distance between refreshes of what is near enough to cast shadows. */
const REFRESH = 20
/** Number of the paint for the deck in a tunnel. The others come in three colours. */
const TUNNEL_SCHEME = 3
/** What the arrows before an edge ask for: a jump, a double jump, to just go on, or nothing, because a wall leads on. */
const SIGNALS: Record<Exit, number> = { jump: 0, wide: 1, ramp: 2, rails: 2, pads: 2, board: 3, mega: 2, loop: 2, helix: 3, corkscrew: 3 }
/** Metres in front of a helix that stay free of piles, because it passes there on another level, the radius of its post, and how far that stands out on top. */
const HELIX_ROOM = 11
const POST = { radius: 0.32, over: 0.6 }
/** Height at which a pile is as long as its model. */
const PILE_REACH = -SEA_LEVEL + 0.6
/** Metres from the deck down to the beam on top of the piles. */
const PILE_CAP = 0.32
/** Marks the floor of curved track, in the same place as the signals. */
const LOOP_KIND = 5
/** What the kind of a floor grows by where it is golden. */
const GOLDEN_KIND = 0.5
/** Metres from the middle of the track to its painted lines: between two lanes, and along the edge. */
const LANE_LINE = 1.125
const BORDER_LINE = 3.06

const deckPaint = /* glsl */`
float hash1(float n) { return fract(sin(n * 78.233) * 43758.5453); }
// Antialiased coverage of the region where a signed distance is negative. Repeating marks jump at each repeat,
// which would draw a hairline there, so they pass the size of a pixel measured on something continuous.
float inkAt(float d, float pixel) { return 1.0 - smoothstep(-0.75, 0.75, d / max(pixel, 1e-4)); }
float ink(float d) { return inkAt(d, fwidth(d)); }
// Chevron pointing down the course. \`t\` is the arm thickness.
float chevron(vec2 p, float width, float t) {
  float d = abs(p.y + abs(p.x) * 0.78) - t;
  return max(d, abs(p.x) - width);
}
`

// How the track looks in each place. All share the same marks for lanes, edges and warnings, so that they read alike everywhere.
const floors = /* glsl */`
struct Floor { vec3 color; vec3 shoulder; vec3 line; float gloss; float wear; float lit; };
// Sport-court acrylic in three related colour stories. Long lazy waves give speed something to run over.
Floor boardwalkFloor(float o, float along, float scheme) {
  vec3 base = scheme < 0.5 ? vec3(0.030, 0.235, 0.300) : scheme < 1.5 ? vec3(0.225, 0.060, 0.215) : vec3(0.060, 0.090, 0.290);
  vec3 field = scheme < 0.5 ? vec3(0.045, 0.420, 0.430) : scheme < 1.5 ? vec3(0.560, 0.095, 0.235) : vec3(0.050, 0.290, 0.470);
  vec3 pop = scheme < 0.5 ? vec3(0.880, 0.205, 0.120) : scheme < 1.5 ? vec3(0.960, 0.420, 0.080) : vec3(0.880, 0.120, 0.260);
  vec3 cream = vec3(0.86, 0.78, 0.63);
  float wave = o - 1.25 * sin(along * 0.21 + scheme) - 0.55 * sin(along * 0.083 + 1.3);
  vec3 color = mix(base, field, ink(wave));
  color = mix(color, mix(base, field, 0.5) * 1.12, ink(abs(wave - 0.62) - 0.2));
  color = mix(color, cream * 0.9, ink(abs(wave - 0.16) - 0.045));
  return Floor(color, pop, cream, 0.0, 1.0, 0.0);
}
// The floor of a gym: varnished maple with the lines of three different games on top of each other.
Floor gymFloor(float o, float along, float scheme, vec3 grime) {
  float strip = floor(o / 0.092), offset = hash1(strip + 3.0) * 2.1;
  float board = floor((along + offset) / 2.1), tone = hash1(strip * 7.0 + board * 13.0);
  vec3 color = mix(vec3(0.47, 0.245, 0.088), vec3(0.66, 0.40, 0.175), tone * 0.75 + grime.g * 0.35);
  // Joints fade out before they would shimmer.
  float across = abs(fract(o / 0.092) - 0.5) * 0.092, ends = abs(fract((along + offset) / 2.1) - 0.5) * 2.1;
  float fine = 1.0 - clamp(fwidth(o) / 0.03, 0.0, 1.0);
  color *= 1.0 - fine * 0.45 * max(smoothstep(0.0435, 0.0452, across), smoothstep(1.0465, 1.0485, ends));
  vec3 team = scheme < 0.5 ? vec3(0.66, 0.045, 0.05) : scheme < 1.5 ? vec3(0.02, 0.145, 0.50) : vec3(0.02, 0.29, 0.135);
  vec3 second = scheme < 0.5 ? vec3(0.02, 0.16, 0.52) : scheme < 1.5 ? vec3(0.86, 0.52, 0.04) : vec3(0.70, 0.06, 0.06);
  float middle = (floor(along / 26.0) + 0.5) * 26.0, circle = length(vec2(o, along - middle));
  color = mix(color, team, ink(circle - 1.05) * 0.86);
  color = mix(color, vec3(0.85), ink(abs(circle - 1.8) - 0.03));
  color = mix(color, vec3(0.85), ink(abs(along - middle) - 0.03) * step(1.8, circle));
  float key = length(vec2(o, along - middle - 9.0));
  color = mix(color, second, ink(abs(key - 2.55) - 0.028));
  color = mix(color, second, ink(abs(along - middle + 7.0) - 0.028));
  color = mix(color, team, ink(abs(abs(o - 0.35) - 2.15) - 0.024) * 0.9);
  return Floor(color, team, vec3(0.88, 0.86, 0.80), 1.0, 0.45, 0.0);
}
// A playground painted by the neighbours: big plain shapes in warm colours over plum.
Floor playgroundFloor(float o, float along, float scheme) {
  vec3 base = scheme < 0.5 ? vec3(0.200, 0.030, 0.165) : scheme < 1.5 ? vec3(0.105, 0.045, 0.250) : vec3(0.260, 0.045, 0.080);
  vec3 field = scheme < 0.5 ? vec3(0.440, 0.050, 0.250) : scheme < 1.5 ? vec3(0.260, 0.080, 0.430) : vec3(0.560, 0.130, 0.070);
  vec3 pop = scheme < 0.5 ? vec3(0.930, 0.330, 0.050) : scheme < 1.5 ? vec3(0.050, 0.400, 0.420) : vec3(0.930, 0.480, 0.060);
  float cell = floor(along / 17.0), at = along - (cell + 0.5) * 17.0, side = mod(cell, 2.0) * 2.0 - 1.0;
  float slant = o * side + at * 0.42;
  vec3 color = mix(base, field, ink(slant));
  color = mix(color, mix(base, field, 0.5), ink(abs(slant - 0.9) - 0.4));
  float big = length(vec2(o + side * 2.1, at - 1.5));
  color = mix(color, mix(field, pop, 0.55), ink(big - 2.3));
  color = mix(color, base, ink(big - 1.45));
  color = mix(color, mix(field, pop, 0.8), ink(big - 0.75));
  color = mix(color, vec3(0.88, 0.80, 0.68), ink(abs(length(vec2(o - side * 1.6, at + 4.0)) - 1.7) - 0.04) * 0.8);
  return Floor(color, pop, vec3(0.90, 0.83, 0.72), 0.0, 0.9, 0.0);
}
// Deep blue resin with currents and rings like rising bubbles. Its lines glow by day as well.
Floor aquariumFloor(float o, float along, float scheme) {
  vec3 base = vec3(0.006, 0.040, 0.095), field = scheme < 0.5 ? vec3(0.008, 0.150, 0.230) : scheme < 1.5 ? vec3(0.030, 0.085, 0.260) : vec3(0.006, 0.175, 0.200);
  vec3 pop = scheme < 0.5 ? vec3(0.92, 0.27, 0.13) : scheme < 1.5 ? vec3(0.95, 0.55, 0.06) : vec3(0.90, 0.16, 0.30);
  float wave = o - 1.4 * sin(along * 0.17 + scheme * 2.0) - 0.5 * sin(along * 0.31 + 0.7);
  vec3 color = mix(base, field, ink(wave));
  color = mix(color, field * 1.7, ink(abs(wave - 0.7) - 0.1));
  color = mix(color, field * 2.4, ink(abs(wave - 1.15) - 0.035));
  vec2 cell = floor(vec2(o, along) / 1.6);
  float r = hash1(cell.x * 17.0 + cell.y * 5.0), size = 0.12 + 0.42 * r * r;
  vec2 at = (fract(vec2(o, along) / 1.6) - 0.5) * 1.6 - (vec2(hash1(r * 91.0), hash1(r * 47.0)) - 0.5) * 0.7;
  color = mix(color, field * 2.6 + vec3(0.0, 0.05, 0.06), ink(abs(length(at) - size) - 0.022) * 0.85);
  return Floor(color, pop, vec3(0.55, 0.88, 0.90), 0.7, 0.55, 0.32);
}
`

/** Which of these floors lies in each place. */
const GROUNDS: Readonly<Record<Venue, string>> = {
  pier: 'ground = boardwalkFloor(o, along, scheme);', school: 'ground = gymFloor(o, along, scheme, grime);',
  aquarium: 'ground = aquariumFloor(o, along, scheme);', brooklyn: 'ground = playgroundFloor(o, along, scheme);',
}

/** Lane markings, warnings and years of wheel wear, on the floor of each place. */
function deckMaterial(uniforms: Record<string, T.IUniform>): T.Material {
  return weather(new T.MeshStandardMaterial(), {
    key: 'deck', uniforms,
    vertexPars: /* glsl */`
      attribute vec2 deckAt;
      attribute vec4 deckInfo;
      varying vec2 vDeck;
      flat varying vec4 vInfo;`,
    displace: 'vDeck = deckAt; vInfo = deckInfo;',
    fragmentPars: /* glsl */`
      varying vec2 vDeck;
      flat varying vec4 vInfo;
      uniform sampler2D uCourt;
      uniform sampler2D uCourtSurface;
      uniform sampler2D uGrunge;
      uniform vec2 uWave;
      uniform vec3 uWaveColor;
      uniform float uVenue;
      ${contactShadow}
      ${deckPaint}
      ${floors}
      ${gilding}`,
    surface: /* glsl */`
      float o = vDeck.x, along = vDeck.y;
      // The fraction of the kind is how far the pace stretches the arrows, so that they stay on screen as long at any speed, and half more where a golden way begins.
      float kind = floor(vInfo.z), scheme = vInfo.w, share = vInfo.z - kind, golden = step(0.5, share), stretch = 1.0 + (share - 0.5 * golden) * 10.0;
      float left = (vInfo.y - along) / stretch, since = along - vInfo.x;
      vec2 courtUv = vec2(o, along) / 3.0;
      vec3 grain = texture2D(uCourt, courtUv).rgb;
      vec3 packed = texture2D(uCourtSurface, courtUv).rgb;
      vec3 grime = texture2D(uGrunge, vec2(o * 0.11, along * 0.021)).rgb;
      vec3 fine = texture2D(uGrunge, vec2(o * 0.43 + 0.3, along * 0.075)).rgb;

      // Inside a tunnel the floor is dark, and only its lines are lit.
      bool dark = scheme > 2.5;
      Floor ground;
      if (dark) ground = Floor(vec3(0.02, 0.02, 0.034), vec3(0.03, 0.03, 0.05), vec3(0.6), 1.0, 0.4, 0.0);
      else ${perPlace(GROUNDS)}
      vec3 color = ground.color;
      // Painted shoulders.
      float shoulder = abs(o) - 3.12;
      color = mix(color, ground.shoulder, ink(-shoulder));
      float border = ink(abs(abs(o) - ${BORDER_LINE}) - 0.055);
      color = mix(color, ground.line, border);
      // Dashed lane lines.
      float dash = abs(fract(along / 3.2) - 0.5) * 3.2 - 0.62;
      float dashes = ink(max(abs(abs(o) - ${LANE_LINE}) - 0.034, dash));
      color = mix(color, ground.line, 0.82 * dashes);
      glow += ground.line * (border + 0.5 * dashes) * ground.lit * (1.0 + 2.2 * uDusk);
      if (dark) glow += uTunnelLight * (border + 0.7 * dashes) * 0.16 * (0.45 + 0.55 * smoothstep(0.55, 1.0, fract((along - uTunnel.x) * 0.055 - uTime * 1.25)));

      float lit = 0.0, fresh = 0.0, gilt = golden * max(step(4.5, kind), step(left * stretch, ${GOLDEN_EDGE.toFixed(1)}));
      if (kind < 2.5) {
        // Warning field: chevrons in every lane, then a hazard strip along the lip.
        vec3 signal = kind < 0.5 ? vec3(1.0, 0.66, 0.05) : kind < 1.5 ? vec3(1.0, 0.24, 0.07) : vec3(0.08, 0.92, 0.84);
        signal = mix(signal, vec3(1.0, 0.60, 0.08), golden);
        float reach = kind < 1.5 ? 4.6 : 6.6;
        float lane = o - 2.25 * clamp(floor(o / 2.25 + 0.5), -1.0, 1.0);
        float start = kind < 1.5 ? 0.62 : 0.25;
        float inside = step(start, left) * step(left, reach);
        float pitch = kind > 0.5 && kind < 1.5 ? 1.32 : 1.66;
        float cell = mod(left - start, pitch) - pitch * 0.5;
        float mark = chevron(vec2(lane, -cell - 0.33), 0.86, kind > 0.5 && kind < 1.5 ? 0.15 : 0.21);
        float paint = inkAt(mark, fwidth(along) / stretch + 0.78 * fwidth(o)) * inside;
        float backing = ink(max(abs(lane) - 1.0, abs(left - (reach + start) * 0.5) - (reach - start) * 0.5));
        color = mix(color, vec3(0.026, 0.02, 0.055), backing * 0.9);
        fresh = backing;
        color = mix(color, signal, paint);
        // Arrows show best on their dark ground.
        gilt *= 1.0 - backing;
        // Lamps under the paint run toward the edge.
        float runner = fract(left * 0.22 + uTime * 1.5);
        lit = paint * (0.35 + 0.65 * smoothstep(0.45, 0.85, runner) * (1.0 - smoothstep(0.85, 1.0, runner)));
        float strip = step(left, 0.42) * step(0.0, left) * step(kind, 1.5);
        color = mix(color, mix(vec3(0.02), signal, ink(abs(fract((o + left) * 1.35) - 0.5) - 0.25)), strip);
        glow += signal * lit * mix(0.16, 1.5, uDusk);
      }

      // A combo lands: its light runs down the painted lines.
      glow += uWaveColor * (border + dashes) * uWave.y * 7.0 * (1.0 - smoothstep(0.0, 6.0, abs(along - uWave.x)));

      // Wear: scuffed traffic lines and dark wheel marks, both drawn out along the direction of travel.
      float traffic = 0.35 + 0.65 * max(0.0, cos(o * 2.792));
      float worn = smoothstep(0.5, 0.86, grime.r * 0.6 + fine.g * 0.55) * traffic * ground.wear;
      color = mix(color, color * 0.62 + vec3(0.16, 0.14, 0.12), worn * mix(0.3, 0.08, fresh));
      float marks = smoothstep(0.7, 0.95, texture2D(uGrunge, vec2(o * 0.62, along * 0.021 + scheme * 0.3)).b) * traffic;
      color *= 1.0 - 0.36 * marks * ground.wear;
      color *= grain * mix(0.82, 1.1, grime.g);
      // Expansion joints every six metres.
      float joint = abs(fract(along / 6.0) - 0.5) * 6.0 - 2.985;
      float seam = smoothstep(0.0, 0.016, joint);
      color *= 1.0 - 0.7 * seam;
      diffuseColor.rgb = color;
      slope = slopeOf(packed.rg) * mix(0.55, 1.1, worn) * (1.0 - 0.75 * ground.gloss);
      slopeUv = vDeck;
      surfaceRoughness = clamp(mix(mix(0.24, 0.46, packed.b), 0.17, 0.8 * ground.gloss) + worn * 0.22 + (grime.b - 0.5) * 0.16 + seam * 0.3, 0.1, 0.9);
      float polish = 1.0 - smoothstep(0.24, 0.62, surfaceRoughness);
      if (gilt > 0.5) gild(diffuseColor.rgb, glow, surfaceRoughness, surfaceMetal, vWorld);
      float contact = contactAt(vWorld);
      diffuseColor.rgb *= 1.0 - contact;
      polish *= 1.0 - contact;
      occlusion = 1.0 - 0.3 * smoothstep(3.3, 3.6, abs(o));`,
    lighting: groundLighting,
    // What curved track would mirror is nowhere in the picture.
    mirror: `polish * 0.85 * step(vInfo.z, ${(LOOP_KIND - 0.5).toFixed(1)}) * smoothstep(0.985, 0.998, abs(normalize(cross(dFdx(vWorld), dFdy(vWorld))).y))`,
  })
}

/** Painted steel tube with a light line running along both flanks. */
function railMaterial(golden: boolean): T.Material {
  return weather(new T.MeshStandardMaterial({ roughness: 0.2, metalness: 1 }), {
    key: 'rail', uniforms: { uGolden: { value: Number(golden) } },
    vertexPars: 'attribute vec2 railAt; varying vec2 vRail;',
    displace: 'vRail = railAt;',
    fragmentPars: `varying vec2 vRail; uniform float uGolden; ${gilding}`,
    surface: /* glsl */`
      float turnAt = vRail.x;
      float band = step(0.5, fract(vRail.y / 1.7));
      vec3 coat = mix(vec3(0.01, 0.42, 0.45), vec3(0.85, 0.2, 0.12), band);
      // Grinding keeps the crown bare and bright.
      float crown = smoothstep(0.86, 0.94, cos(turnAt));
      diffuseColor.rgb = mix(coat, vec3(0.5, 0.52, 0.56), crown);
      surfaceMetal = crown;
      surfaceRoughness = mix(0.36, 0.3 + 0.05 * sin(vRail.y * 2.3) * sin(vRail.y * 5.9 + 1.3), crown);
      float line = (1.0 - smoothstep(0.06, 0.12, abs(abs(turnAt) - 1.72)));
      float pulse = 0.45 + 0.55 * smoothstep(0.6, 1.0, fract(vRail.y * 0.11 - uTime * 0.9));
      glow = vec3(0.12, 1.0, 0.94) * line * pulse * mix(0.9, 5.0, uDusk);
      if (uGolden > 0.5) gild(diffuseColor.rgb, glow, surfaceRoughness, surfaceMetal, vWorld);`,
  })
}

/** The sides of the track: steel at the sea, wood at school, enamel under water, and the green of old railways in the city. A band runs along them, down to `low`. */
const EDGES: Readonly<Record<Venue, string>> = {
  pier: 'side = vec3(0.115, 0.095, 0.2); band = vec3(0.88, 0.2, 0.13);',
  school: 'side = vec3(0.34, 0.17, 0.07); band = mix(vec3(0.86, 0.84, 0.78), vec3(0.78, 0.05, 0.06), stripes); low = 0.322;',
  aquarium: 'side = vec3(0.02, 0.10, 0.17); band = vec3(0.95, 0.42, 0.1);',
  brooklyn: 'side = vec3(0.02, 0.13, 0.08); band = vec3(0.93, 0.36, 0.05);',
}

function edgeMaterial(golden: boolean): T.Material {
  return weather(new T.MeshStandardMaterial({ roughness: 0.42, metalness: 0 }), {
    key: 'edge', uniforms: { uGolden: { value: Number(golden) } },
    vertexPars: 'attribute vec2 edgeAt; varying vec2 vEdge;',
    displace: 'vEdge = edgeAt;',
    fragmentPars: `varying vec2 vEdge; uniform float uVenue; uniform float uGolden; ${gilding}`,
    surface: /* glsl */`
      float down = vEdge.x;
      float bolt = length(vec2(fract(vEdge.y / 0.75) - 0.5, (down - 0.34) / 0.75) * 0.75);
      float stripes = (1.0 - smoothstep(0.0, 0.02, abs(fract(vEdge.y / 0.9) - 0.5) - 0.25));
      vec3 side, band;
      float low = 0.207;
      ${perPlace(EDGES)}
      diffuseColor.rgb = mix(vec3(0.72, 0.74, 0.78), side, smoothstep(0.055, 0.062, down));
      surfaceMetal = 1.0 - smoothstep(0.055, 0.062, down);
      diffuseColor.rgb = mix(diffuseColor.rgb, band, smoothstep(0.11, 0.118, down) * (1.0 - smoothstep(low, low + 0.008, down)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55), (1.0 - smoothstep(0.026, 0.034, bolt)));
      occlusion = mix(1.0, 0.55, smoothstep(0.3, 0.62, down));
      glow = vec3(0.1, 0.95, 0.95) * (1.0 - smoothstep(0.012, 0.03, abs(down - 0.555))) * mix(0.5, 4.2, uDusk);
      if (uGolden > 0.5) gild(diffuseColor.rgb, glow, surfaceRoughness, surfaceMetal, vWorld);`,
  })
}

/** Lines that open a path through a pair of walls, or lead to a wall that she can ride. The last number of the info is 1 where that is golden. */
function guideMaterial(): T.Material {
  const material = new T.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  return weather(material, {
    key: 'guide',
    vertexPars: 'attribute vec2 deckAt; attribute vec4 deckInfo; varying vec2 vDeck; flat varying vec4 vInfo;',
    displace: 'vDeck = deckAt; vInfo = deckInfo;',
    fragmentPars: `varying vec2 vDeck; flat varying vec4 vInfo; ${deckPaint}`,
    surface: /* glsl */`
      float across = vDeck.x - vInfo.z;
      float ahead = vInfo.y - vDeck.y;
      // Lights up the lines that the lane has already.
      float side = ink(min(abs(abs(vDeck.x) - ${LANE_LINE}), abs(abs(vDeck.x) - ${BORDER_LINE})) - 0.06);
      float arrow = inkAt(chevron(vec2(across, -(mod(ahead, 1.9) - 0.95) + 0.2), 0.52, 0.12), fwidth(ahead) + 0.78 * fwidth(across));
      float runner = fract(ahead * 0.16 + uTime * 1.4);
      float run = 0.4 + 0.6 * smoothstep(0.4, 0.85, runner) * (1.0 - smoothstep(0.85, 1.0, runner));
      float fade = smoothstep(0.0, 1.4, vDeck.y - vInfo.x) * smoothstep(0.0, 0.5, ahead);
      vec3 light = mix(vec3(0.05, 1.0, 0.92), vec3(1.0, 0.60, 0.08), vInfo.w);
      diffuseColor = vec4(light * 0.86, max(side, arrow) * fade);
      glow = light * run * mix(0.35, 2.4, uDusk);`,
  })
}

/** A helix or a corkscrew: its floor inside, and its back and its sides outside. The floor takes the paint of the decks, squeezed to its width. */
function coilSurfaces(loop: Loop & { shape: Exclude<Shape, 'loop'> }, scheme: number): { floor: T.BufferGeometry; shell: T.BufferGeometry } {
  const full = loopLength(loop), pace = loopPace(loop), steps = Math.ceil(full / LOOP_CORNER), spot = newSpot(), origin = loop.start / METER
  const build = (across: readonly { o: number; down: number; normal: (up: T.Vector3, right: T.Vector3) => T.Vector3 }[], name: 'deckAt' | 'edgeAt'): T.BufferGeometry => {
    const positions: number[] = [], normals: number[] = [], marks: number[] = [], faces: number[] = [], infos: number[] = []
    for (let i = 0; i <= steps; i++) {
      const angle = full * i / steps, { lane } = loopAt(loop, angle), { position, right, up } = spotAt(loop, angle, spot)
      const near = Math.min(angle, full - angle) / LOOP_NARROWS, half = T.MathUtils.lerp(HALF_TRACK, TURN_HALF[loop.shape], T.MathUtils.smoothstep(near, 0, 1))
      // It starts and ends as wide as the decks, and in line with them.
      const middle = lane * LANE_WIDTH * (T.MathUtils.smoothstep(near, 0, 1) - 1), along = origin + pace * angle
      for (const { o, down, normal } of across) {
        const at = position.clone().addScaledVector(right, middle + o * half).addScaledVector(up, -down)
        positions.push(at.x, at.y, at.z + origin)
        normals.push(...normal(up, right).toArray())
        if (name === 'deckAt') marks.push(o * HALF_TRACK, along)
        else marks.push(down, along)
        infos.push(origin, origin + pace * full, LOOP_KIND + (loop.golden ? GOLDEN_KIND : 0), scheme)
      }
    }
    const width = across.length
    for (let i = 0; i < steps; i++) for (let j = 0; j < width - 1; j++) {
      const a = i * width + j
      faces.push(a, a + 1, a + width, a + width, a + 1, a + width + 1)
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
    geometry.setAttribute(name, new T.Float32BufferAttribute(marks, 2))
    if (name === 'deckAt') geometry.setAttribute('deckInfo', new T.Float32BufferAttribute(infos, 4))
    geometry.setIndex(faces)
    return geometry
  }
  const floor = build(Array.from({ length: 13 }, (_, i) => i / 6 - 1).map(o => ({ o, down: 0, normal: up => up })), 'deckAt')
  // From the right edge down, across the back, and up again on the left.
  const shell = build([
    { o: 1, down: 0, normal: (_, right) => right }, { o: 1, down: FASCIA, normal: (_, right) => right },
    { o: 1, down: FASCIA, normal: up => up.clone().negate() }, { o: -1, down: FASCIA, normal: up => up.clone().negate() },
    { o: -1, down: FASCIA, normal: (_, right) => right.clone().negate() }, { o: -1, down: 0, normal: (_, right) => right.clone().negate() },
  ], 'edgeAt')
  return { floor, shell }
}

/** The skirt below both sides of a deck, facing outward. Below a ramp it goes down to where that begins. */
function skirt(deck: Deck, rise: (x: number) => number): T.BufferGeometry {
  const foot = deck.end - rampLength(deck)
  const positions: number[] = [], normals: number[] = [], at: number[] = [], faces: number[] = []
  const steps = Math.max(2, Math.ceil((deck.end - deck.start) / METER * 1.25))
  for (const side of [-1, 1]) {
    const first = positions.length / 3
    for (let i = 0; i <= steps; i++) {
      const x = deck.start + (deck.end - deck.start) * i / steps
      const s = x / METER
      for (const down of [0, FASCIA + (x > foot ? rise(x) - rise(foot) : 0)]) {
        positions.push(center(s) + side * HALF_TRACK, rise(x) - down, (deck.start - x) / METER)
        const yaw = heading(s)
        normals.push(side * Math.cos(yaw), 0, -side * Math.sin(yaw))
        at.push(down, s)
      }
      if (i === steps) continue
      const a = first + i * 2
      if (side > 0) faces.push(a, a + 1, a + 2, a + 2, a + 1, a + 3)
      else faces.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('edgeAt', new T.Float32BufferAttribute(at, 2))
  geometry.setIndex(faces)
  return geometry
}

/** Painted board across the leading edge, the face she skates and jumps toward, or across the back of a ramp. */
function brow(tall = FASCIA): T.BufferGeometry {
  const geometry = new T.PlaneGeometry(HALF_TRACK * 2, tall, 1, 1).translate(0, -tall / 2, 0)
  const position = geometry.getAttribute('position')
  const at = new Float32Array(position.count * 2)
  for (let i = 0; i < position.count; i++) at.set([-position.getY(i), position.getX(i)], i * 2)
  geometry.setAttribute('edgeAt', new T.BufferAttribute(at, 2))
  return geometry
}

/** A corner line of a rail: a point on its crown, the directions to its right and up, and how thick it is there. */
type Ring = { at: T.Vector3; right: T.Vector3; up: T.Vector3; radius: number }

/** A tube below the crown that the rings follow. Its paint starts at `along` metres, or ends at 0 without that. */
function tube(rings: readonly Ring[], along?: number): T.BufferGeometry {
  const positions: number[] = [], normals: number[] = [], paint: number[] = [], faces: number[] = [], width = RAIL_SIDES + 1
  const travelled = rings.map(() => 0)
  for (let i = 1; i < rings.length; i++) travelled[i] = travelled[i - 1] + rings[i].at.distanceTo(rings[i - 1].at)
  const from = along ?? -travelled[rings.length - 1], normal = new T.Vector3()
  for (const [i, { at, right, up, radius }] of rings.entries()) {
    for (let j = 0; j <= RAIL_SIDES; j++) {
      const a = (j / RAIL_SIDES * 2 - 1) * Math.PI
      normal.copy(up).multiplyScalar(Math.cos(a)).addScaledVector(right, Math.sin(a))
      positions.push(...at.clone().addScaledVector(up, -radius).addScaledVector(normal, radius).toArray())
      normals.push(...normal.toArray())
      paint.push(a, from + travelled[i])
    }
    if (i) for (let j = 0; j < RAIL_SIDES; j++) {
      const a = i * width + j
      faces.push(a - width, a - width + 1, a, a, a - width + 1, a + 1)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('railAt', new T.Float32BufferAttribute(paint, 2))
  geometry.setIndex(faces)
  return geometry
}

function railGeometry({ start, end, y, lane, joins }: Rail): T.BufferGeometry {
  const from = start / METER, length = (end - start) / METER, across = lane * LANE_WIDTH, crown = -y / HEIGHT, steps = Math.ceil(length * 1.6)
  const line: T.Vector3[] = []
  // Free ends turn down into the frame.
  if (joins !== 'start') for (const drop of [0.5, 0.3, 0.12, 0.03]) line.push(new T.Vector3(center(from) + across, crown - drop, 0.06 - 0.12 * (0.5 - drop)))
  for (let i = 0; i <= steps; i++) line.push(new T.Vector3(center(from + length * i / steps) + across, crown, -length * i / steps))
  if (joins !== 'end') for (const drop of [0.03, 0.12, 0.3, 0.5]) line.push(new T.Vector3(center(end / METER) + across, crown - drop, -length - 0.12 * drop))
  const rings = line.map((at, i) => {
    const forward = new T.Vector3().subVectors(line[Math.min(line.length - 1, i + 1)], line[Math.max(0, i - 1)]).normalize()
    const right = new T.Vector3().crossVectors(forward, new T.Vector3(0, 1, 0)).normalize()
    return { at, right, up: new T.Vector3().crossVectors(right, forward), radius: RAIL_RADIUS }
  })
  return tube(rings, joins === 'end' ? undefined : 0)
}

/** The rail of a loop, from where the flat one before it ends to where the one behind it begins. */
function loopRail(loop: Loop): T.BufferGeometry {
  const full = loopLength(loop), steps = Math.ceil(full / LOOP_CORNER), origin = loop.start / METER
  return tube(Array.from({ length: steps + 1 }, (_, i) => {
    const angle = full * i / steps, { position, right, up } = spotAt(loop, angle, newSpot())
    const radius = T.MathUtils.lerp(RAIL_RADIUS, LOOP_THICK, T.MathUtils.smoothstep(Math.min(angle, full - angle), 0, 1))
    return { at: position.setZ(position.z + origin), right, up, radius }
  }), 0)
}

type Part = Deck | Rail | Loop

export class Track {
  readonly root = new T.Group()
  private readonly surfaces = new Map<Part, T.Object3D>()
  private readonly stamps: Record<string, Stamp> = {}
  private readonly stars: Stamp
  private readonly deck: T.Material
  private readonly rail = railMaterial(false)
  private readonly goldenRail = railMaterial(true)
  private readonly edge = edgeMaterial(false)
  private readonly goldenEdge = edgeMaterial(true)
  private readonly guide = guideMaterial()
  private course: Run['course'] | null = null
  private layout = ''
  private wreckedAt: number | null = null

  constructor(kit: Kit, ground: Record<string, T.IUniform>) {
    this.deck = deckMaterial(ground)
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps[name] = new Stamp(kit.asset(name), limit, this.root)
    this.stars = new Stamp(kit.asset('star'), STAR_LIMIT, this.root)
  }

  update(run: Run, time: number): void {
    const { course } = run
    if (course !== this.course) {
      for (const [part, group] of this.surfaces) this.drop(part, group)
      this.course = course
    }
    for (const [part, group] of this.surfaces) if (part.end < run.x - BEHIND) this.drop(part, group)
    for (const deck of course.decks) if (deck.end >= run.x - BEHIND && !this.surfaces.has(deck)) this.add(deck, this.platform(deck, course))
    for (const rail of course.rails) {
      if (rail.end < run.x - BEHIND || this.surfaces.has(rail)) continue
      const mesh = new T.Mesh(railGeometry(rail), rail.golden ? this.goldenRail : this.rail)
      mesh.position.z = -rail.start / METER
      mesh.castShadow = mesh.receiveShadow = true
      const group = new T.Group()
      group.add(mesh)
      this.add(rail, group)
    }
    for (const loop of course.loops) if (loop.end >= run.x - BEHIND && !this.surfaces.has(loop)) this.add(loop, this.coil(loop, course))
    const layout = `${Math.floor(run.x / METER / REFRESH)} ${course.decks[0].id} ${course.decks.length} ${course.rails[0]?.start} ${course.rails.length}`
    if (layout !== this.layout) {
      this.layout = layout
      this.arrange(course, run.x / METER + SHADOW_RANGE)
    }
    this.placeStars(run, time)
  }

  private coil(loop: Loop, course: Run['course']): T.Group {
    const group = new T.Group(), { shape } = loop
    group.position.z = -loop.start / METER
    if (shape === 'loop') {
      const mesh = new T.Mesh(loopRail(loop), loop.golden ? this.goldenRail : this.rail)
      mesh.castShadow = mesh.receiveShadow = true
      return group.add(mesh)
    }
    const before = course.decks.find(({ end }) => end === loop.start), { floor, shell } = coilSurfaces({ ...loop, shape }, (before?.id ?? 0) % 3)
    // Lines and arrows of light show from afar where the way goes.
    const lit = floor.clone(), infos = lit.getAttribute('deckInfo'), from = loop.start / METER
    for (let i = 0; i < infos.count; i++) infos.setXYZW(i, from, from + loopLength(loop) * loopPace(loop), 0, 0)
    group.add(new T.Mesh(lit, this.guide))
    for (const mesh of [new T.Mesh(floor, this.deck), new T.Mesh(shell, loop.golden ? this.goldenEdge : this.edge)]) {
      mesh.castShadow = mesh.receiveShadow = true
      group.add(mesh)
    }
    if (shape === 'helix') group.add(this.post(loop))
    return group
  }

  /** What a helix winds around. */
  private post({ start, from, to, radius }: Loop): T.Mesh {
    const top = Math.max(-from, -to) / HEIGHT + POST.over, bottom = SEA_LEVEL - 1
    const geometry = new T.CylinderGeometry(POST.radius, POST.radius * 1.3, top - bottom, 16)
    // The steel of the edges, below their coloured stripes.
    geometry.setAttribute('edgeAt', new T.Float32BufferAttribute(new Array<number>(geometry.getAttribute('position').count).fill(0.45).flatMap((down, i) => [down, i]), 2))
    const mesh = new T.Mesh(geometry, this.edge)
    mesh.position.set(center(start / METER) - radius, (top + bottom) / 2, 0)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }

  private add(part: Part, group: T.Object3D): void {
    this.surfaces.set(part, group)
    this.root.add(group)
  }

  private drop(part: Part, group: T.Object3D): void {
    this.root.remove(group)
    for (const child of group.children) (child as T.Mesh).geometry.dispose()
    this.surfaces.delete(part)
  }

  private platform(deck: Deck, course: Run['course']): T.Group {
    const group = new T.Group()
    const rise = (x: number): number => -groundAt(deck, x) / HEIGHT
    const info = [deck.start / METER, deck.end / METER, SIGNALS[deck.exit] + (deck.boost - 1) / 10 + (deck.golden ? GOLDEN_KIND : 0), tunnelDeck(legAt(deck.start / METER)).start === deck.start ? TUNNEL_SCHEME : deck.id % 3]
    const top = new T.Mesh(sweep(deck.start, deck.end, rise, [{ x1: -HALF_TRACK, y1: 0, x2: HALF_TRACK, y2: 0 }], info, 4), this.deck)
    const sides = new T.Mesh(skirt(deck, rise), this.edge)
    const front = new T.Mesh(brow(), this.edge)
    front.position.set(center(deck.start / METER), rise(deck.start) - 0.012, 0.062)
    front.rotation.y = heading(deck.start / METER)
    for (const mesh of [top, sides, front]) mesh.castShadow = mesh.receiveShadow = true
    group.add(top, sides, front)
    if (deck.ramp) {
      const back = new T.Mesh(brow(FASCIA + deck.ramp.height / HEIGHT), this.edge)
      back.position.set(center(deck.end / METER), rise(deck.end) - 0.012, (deck.start - deck.end) / METER)
      back.rotation.y = heading(deck.end / METER) + Math.PI
      back.castShadow = back.receiveShadow = true
      group.add(back)
    }
    let marked = -1
    for (const wall of course.hazards) {
      if (wall.kind !== 'wall' || wall.x === marked || wall.x < deck.start || wall.x > deck.end) continue
      marked = wall.x
      const middle = openingAt(course.hazards, wall.x) * LANE_WIDTH
      group.add(this.guideLines(deck, rise, middle, wall.x - GUIDE_LENGTH * deck.boost * METER, wall.x + 1.2 * METER, false))
    }
    // Lines in the outer lane lead to the wall that she can ride.
    const board = deck.exit === 'board' ? course.boards.find(({ start, end }) => start < deck.end && end > deck.end) : undefined
    if (board) group.add(this.guideLines(deck, rise, board.side * LANE_WIDTH, board.start - GUIDE_LENGTH * deck.boost * METER, deck.end - 0.3 * METER, board.golden))
    group.position.z = -deck.start / METER
    return group
  }

  /** Painted lines that open a path in one lane. */
  private guideLines(deck: Deck, rise: (x: number) => number, middle: number, start: number, to: number, golden: boolean): T.Mesh {
    const from = Math.max(start, deck.start)
    const lines = new T.Mesh(sweep(from, to, x => rise(x) + 0.006, [{ x1: middle - 1.2, y1: 0, x2: middle + 1.2, y2: 0 }], [from / METER, to / METER, middle, Number(golden)], 1), this.guide)
    lines.position.z = (deck.start - from) / METER
    lines.receiveShadow = true
    return lines
  }

  private arrange(course: Run['course'], shadowsUntil: number): void {
    const { stamps } = this
    const matrix = new T.Matrix4(), turn = new T.Quaternion(), at = new T.Vector3(), size = new T.Vector3(1, 1, 1)
    const up = new T.Vector3(0, 1, 0)
    const put = (name: string, x: number, across: number, height: number, flipped = false, stretch = 1): void => {
      const s = x / METER
      turn.setFromAxisAngle(up, heading(s) + (flipped ? Math.PI : 0))
      at.set(center(s) + across, height, -s)
      stamps[name].add(matrix.compose(at, turn, size.set(1, stretch, 1)), s > shadowsUntil)
    }
    for (const stamp of Object.values(stamps)) stamp.clear()
    for (const deck of course.decks) {
      const heightAt = (x: number): number => -groundAt(deck, x) / HEIGHT
      // A helix or a corkscrew goes on from one deck and into the next without an edge.
      if (!course.loops.some(({ end }) => end === deck.start)) put('deck_lip', deck.start, 0, heightAt(deck.start))
      if (deck.exit !== 'helix' && deck.exit !== 'corkscrew') put('deck_lip', deck.end, 0, heightAt(deck.end), true)
      const length = (deck.end - deck.start) / METER
      const count = Math.max(2, Math.round(Math.min(length, 150) / PYLON_SPACING))
      for (let i = 0; i < count; i++) {
        const x = deck.end - (0.9 + (Math.min(length, 150) - 1.8) * i / (count - 1)) * METER
        if (x > deck.end - rampLength(deck) || (deck.exit === 'helix' && x > deck.end - HELIX_ROOM * METER) || course.loops.some(({ shape, end }) => shape === 'helix' && end === deck.start && x < end + HELIX_ROOM * METER)) continue
        const top = heightAt(x)
        // Stretched, its beam would sink away from the deck.
        const stretch = Math.max(1, (top + PILE_REACH) / PILE_REACH)
        put('pylon', x, 0, top + PILE_CAP * (stretch - 1), false, stretch)
      }
    }
    for (const rail of course.rails) {
      for (let x = rail.start + 6; x < rail.end; x += POST_SPACING * METER) put('rail_post', x, rail.lane * LANE_WIDTH, -rail.y / HEIGHT - RAIL_RADIUS * 2)
    }
    for (const stamp of Object.values(stamps)) stamp.commit()
  }

  private placeStars(run: Run, time: number): void {
    const matrix = new T.Matrix4(), turn = new T.Quaternion(), at = new T.Vector3(), size = new T.Vector3(), euler = new T.Euler()
    this.stars.clear()
    // Stars floating over a wreck hide the skater, so the near ones shrink away.
    if (!run.crash) this.wreckedAt = null
    else this.wreckedAt ??= time
    const cleared = this.wreckedAt === null ? 0 : clamp((time - this.wreckedAt) * 4)
    for (const star of run.course.stars) {
      const ahead = (star.x - run.x) / METER
      if (star.taken || ahead < -6 || ahead > 90 || (cleared === 1 && ahead < WRECK_SPACE)) continue
      const s = star.x / METER
      const phase = s * 0.42 + time * 2.4
      at.set(center(s) + star.lane * LANE_WIDTH, -star.y / HEIGHT + 0.055 * Math.sin(phase), -s)
      turn.setFromEuler(euler.set(0, heading(s) + time * 2.1 - s * 0.35, 0.12 * Math.sin(phase * 0.8), 'YXZ'))
      this.stars.add(matrix.compose(at, turn, size.setScalar(1.12 * (ahead < WRECK_SPACE ? 1 - cleared : 1))), ahead > SHADOW_RANGE / 2)
    }
    this.stars.commit()
  }
}
