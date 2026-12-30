import * as T from 'three'
import type { OutfitId } from './outfits.ts'

// The bands are laid out in the rest pose. They stay horizontal across atlas seams
// and stretch with the surface. Fade to the average dye at subpixel sizes.
const stripes = /* glsl */`
  float phase = (vPrint.y - 0.935) / 0.032;
  float width = max(fwidth(phase), 0.001);
  float band = 1.0 - smoothstep(0.21 - width * 0.5, 0.21 + width * 0.5, abs(fract(phase) - 0.5));
  band = mix(band, 0.42, smoothstep(0.3, 0.75, width));
  if (vPrint.z > 1.5) tint = mix(vec3(1.0), uAccent, band);
`

const shapes = {
  diamonds: '1.0 - smoothstep(0.30 - aa, 0.30 + aa, abs(q.x) + abs(q.y))',
  checks: 'mod(floor(st.x) + floor(st.y), 2.0)',
  sailor: '1.0 - smoothstep(0.12 - aa, 0.12 + aa, abs(q.y))',
  candy: '1.0 - smoothstep(0.16 - aa, 0.16 + aa, abs(fract(st.x + st.y) - 0.5))',
  seeds: '1.0 - smoothstep(0.13 - aa, 0.13 + aa, length(q * vec2(1.4, 0.78)))',
  stars: '1.0 - smoothstep(0.19 - aa, 0.19 + aa, length(q) - 0.083 * cos(5.0 * atan(q.x, q.y)))',
}

type Print = [kind: keyof typeof shapes, ground: number, accent: number, trim: number] | [kind: 'bands', accent: number]
const prints: Partial<Record<OutfitId, Print>> = {
  egirl: ['bands', 0xff8ac4], 'egirl-alt': ['bands', 0x61e5c2],
  player: ['bands', 0xff2e4e], 'player-alt': ['bands', 0x2aff9a],
  alice: ['diamonds', 0x9cc4f0, 0xfaf6ee, 0x201c24],
  diner: ['checks', 0x8adcc0, 0xfbf8f2, 0xff6a6e],
  goth: ['diamonds', 0x16141a, 0x382e44, 0xc8ccd6],
  sailor: ['sailor', 0x16296e, 0xfaf8f4, 0xe8bc4e],
  santa: ['candy', 0xae1126, 0xfbf8f2, 0x1e7a44],
  strawberry: ['seeds', 0xe6283e, 0xffe08a, 0xfff4e4],
  witch: ['stars', 0x4e2480, 0xe8bc4a, 0x1c1426],
  race: ['checks', 0x181922, 0xeceefa, 0xe62435],
}

export function fabric(id: OutfitId) {
  const print = prints[id]
  if (!print) return null
  const [kind, first, accent, trim] = print
  const uniforms: Record<string, T.IUniform> = { uAccent: { value: new T.Color(accent ?? first) } }
  if (kind !== 'bands') {
    uniforms.uGround = { value: new T.Color(first) }
    uniforms.uTrim = { value: new T.Color(trim) }
  }
  return {
    kind, uniforms,
    vertex: `vPrint = vec3(position.x, ${kind === 'bands' ? 'position.y' : 'position.y + position.z * 0.28'}, uv.x);`,
    surface: kind === 'bands' ? stripes : /* glsl */`
      vec2 st = vPrint.xy / 0.022;
      ${kind === 'stars' || kind === 'seeds' ? 'st.x += 0.5 * mod(floor(st.y), 2.0);' : ''}
      vec2 q = fract(st) - 0.5;
      float aa = clamp(length(fwidth(st)) * 0.45, 0.006, 0.20);
      float amount = mix(${shapes[kind]}, 0.25, smoothstep(0.13, 0.20, aa));
      if (vPrint.z > 1.5) tint = vPrint.z > 3.5 ? uTrim : mix(uGround, uAccent, amount);
    `,
  }
}
