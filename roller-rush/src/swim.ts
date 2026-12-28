/**
 * Moves the animals of the aquarium. `uv1` says how: its first number is the part times 100 plus a rate, the second one how far a point swings.
 * A body (1) carries a wave from head to tail, its rate is the length of the wave in radians per metre. A wing (2) beats with that rate per second.
 * The colour of a copy is not a tint: it holds the speed, the phase, and how much of the animal glows at night.
 */
export const swimPars = /* glsl */`
attribute vec2 uv1;
varying float vShine;
`

export const swim = /* glsl */`
float swimSpeed = 1.0, swimPhase = 0.0;
vShine = 0.0;
#ifdef USE_INSTANCING_COLOR
  vColor.rgb = color.rgb;
  swimSpeed = instanceColor.r;
  swimPhase = instanceColor.g * 6.2831853;
  vShine = instanceColor.b;
#endif
int swimPart = int(uv1.x / 100.0 + 0.001);
float swimRate = uv1.x - 100.0 * float(swimPart);
// Model files count the second coordinate from the other end.
float swimReach = 1.0 - uv1.y;
if (swimPart == 1) {
  // Long animals beat slowly, small ones fast.
  float beat = uTime * swimSpeed * 2.2 * pow(max(swimRate, 0.01), 0.75) + swimPhase;
  transformed.x += swimReach * sin(beat + position.z * swimRate);
} else if (swimPart == 2) {
  // The tips follow the shoulders.
  float beat = uTime * swimSpeed * swimRate + swimPhase - abs(position.x) * 0.55;
  transformed.y += swimReach * (sin(beat) + 0.18 * sin(beat * 2.0));
  transformed.x -= sign(position.x) * swimReach * 0.16 * (1.0 - cos(beat));
}
`

export const swimSurfacePars = /* glsl */`
varying float vShine;
float spotHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
// Rows of pale dots between thin bars, as on the back of a whale shark. \`at\` runs around the body and along it, in metres.
float spotsAt(vec2 at) {
  vec2 grid = at / vec2(0.3, 0.42), cell = floor(grid);
  vec2 off = vec2(spotHash(cell), spotHash(cell + 17.0)) - 0.5;
  float r = length((fract(grid) - 0.5 - off * 0.42) * vec2(0.3, 0.42));
  float size = 0.03 + 0.035 * spotHash(cell + 5.0);
  float soft = max(fwidth(at.x) + fwidth(at.y), 0.006);
  float bar = 1.0 - smoothstep(0.012, 0.012 + soft, abs(fract(grid.y) - 0.02) * 0.42);
  return max(1.0 - smoothstep(size, size + soft, r), bar * 0.45);
}
`

/** `spotted` is the number of the finish that gets the dots of a whale shark, and `scales` the one that shimmers. */
export function swimSurface(spotted: number, scales: number): string {
  return /* glsl */`
      vec3 seaNormal = normalize(vNormal), seaView = normalize(vViewPosition);
      float seaRim = pow(clamp(1.0 - abs(dot(seaNormal, seaView)), 0.0, 1.0), 3.0);
      if (finishId == ${spotted}) {
        // The pale belly has none.
        float dots = spotsAt(vKitUv) * (1.0 - smoothstep(0.2, 0.5, tint.g * 2.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.88, 0.9), dots * 0.9);
        glow += vec3(0.25, 0.85, 1.0) * dots * uDusk * 1.6;
      }
      if (finishId == ${scales}) diffuseColor.rgb += (0.5 + 0.5 * cos(6.2831853 * (vec3(0.0, 0.33, 0.67) + seaRim * 1.4 + vWorld.y * 0.3))) * seaRim * 0.3;
      // At night the rim of every animal catches the light of the deep, or it would be black on black.
      glow += (vec3(0.08, 0.42, 0.75) * seaRim + tint * vShine) * uDusk;`
}
