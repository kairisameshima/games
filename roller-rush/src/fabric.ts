import * as T from 'three'
import { classicPrints } from './classic-prints.ts'
import { fablePrints } from './fable-prints.ts'
import { nightPrints } from './night-prints.ts'
import { stagePrints } from './stage-prints.ts'
import { streetPrints } from './street-prints.ts'
import { ABOVE, HEIGHT, Pen, WIDTH, type Design, type Finish } from './thread.ts'
import type { Outfit, OutfitId } from './outfits.ts'

const designs: Partial<Record<OutfitId, Design>> = { ...classicPrints, ...stagePrints, ...fablePrints, ...streetPrints, ...nightPrints }

// Roughness, fibre strength, metal content of the thread, relief of the print.
const finishes: Record<Finish, T.Vector4> = {
  cotton: new T.Vector4(0.79, 0.82, 0, 0.03),
  sport: new T.Vector4(0.52, 0.39, 0, 0.06),
  satin: new T.Vector4(0.35, 0.23, 0, 0.04),
  velvet: new T.Vector4(0.89, 1, 0.15, 0.05),
  embroidery: new T.Vector4(0.64, 0.59, 0.08, 0.25),
  lace: new T.Vector4(0.54, 0.46, 0, 0.38),
  metallic: new T.Vector4(0.43, 0.28, 0.68, 0.12),
}
const edges = { double: 1, dashed: 2, dotted: 3, split: 4, scalloped: 5 }

/** One opaque pair of plates per worn outfit. Neither is needed for Shorts. */
function plates(design: Design, alt: boolean, phone: boolean): T.CanvasTexture {
  const scale = phone ? 1.5 : 2
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * scale
  canvas.height = 2 * HEIGHT * scale
  const ctx = canvas.getContext('2d', { alpha: false })!
  const pen = new Pen(ctx, alt)
  ctx.scale(scale, scale)
  for (const cut of [design.briefs, design.vCut]) {
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, WIDTH, HEIGHT)
    ctx.clip()
    ctx.translate(WIDTH / 2, ABOVE)
    cut.paint(pen)
    ctx.restore()
    ctx.translate(0, HEIGHT)
  }
  const texture = new T.CanvasTexture(canvas)
  texture.flipY = false
  texture.anisotropy = 4
  return texture
}

export function fabric(outfit: Outfit) {
  const id = outfit.base ?? outfit.id, design = designs[id]
  if (!design) throw new Error(`Missing fitted fabric for ${id}`)
  const alt = !!outfit.base
  const uPattern: T.IUniform<T.CanvasTexture | null> = { value: null }
  const variant = alt ? 'alternate' : 'original'
  return {
    briefs: {
      uPattern, uFinish: { value: finishes[design.briefs.finish] },
      uYarns: { value: design.briefs[variant].map(color => new T.Color(color)) },
    },
    // Underlayer binds the inset exactly once, on the first switch away from Shorts.
    inset(material: T.Material, phone: boolean, tBack: T.IUniform<boolean>) {
      uPattern.value = plates(design, alt, phone)
      material.addEventListener('dispose', () => {
        uPattern.value?.dispose()
        uPattern.value = null
      })
      const { vCut } = design
      const vCutYarns = vCut[variant].map(color => new T.Color(color))
      const tBackYarns = design.tBack[variant].map(color => new T.Color(color))
      return {
        uPattern, uFinish: { value: finishes[vCut.finish] },
        uYarns: { get value() { return tBack.value ? tBackYarns : vCutYarns } },
        uEdgeStyle: { value: vCut.edge ? edges[vCut.edge] : 0 },
      }
    },
  }
}

// The print follows the unposed body, not the UV islands of the outfit atlas.
// Spread the sides a little, and continue round the underside below the last band.
export const printVertex = /* glsl */`
  vec2 printPoint(vec3 p) {
    float across = p.x * (1.0 + 0.14 * smoothstep(0.07, 0.155, abs(p.x)));
    float turn = (0.088 - abs(p.z + 0.016)) * (1.0 - smoothstep(0.905, 0.947, p.y));
    return vec2(across, 1.097 - p.y + 0.35 * turn) * 1000.0;
  }
`

export const printSurface = /* glsl */`
  uniform sampler2D uPattern;
  uniform vec3 uYarns[4];
  uniform vec4 uFinish;
  struct Textile { vec3 color; vec2 slope; float rough; float metal; };
  const vec2 sheet = vec2(${WIDTH}.0, ${2 * HEIGHT}.0);
  float raised(vec3 w) { return dot(w, vec3(uFinish.w, 0.15, 0.42)); }
  // Edge RGB holds the weights of the three yarns, alpha replaces the print
  // with the edging. Neither changes the coverage of the fabric.
  Textile textile(vec2 at, vec4 footprint, float row, vec4 edge) {
    vec2 uv = (at + vec2(${WIDTH / 2}.0, ${ABOVE}.0)) / sheet + vec2(0.0, row);
    // Take derivatives before the cut branches: skin pixels need no fabric
    // fetches, but still contribute to the footprint of a pixel along the edge.
    vec2 dx = footprint.xy / sheet, dy = footprint.zw / sheet;
    vec3 w = textureGrad(uPattern, uv, dx, dy).rgb;
    float height = raised(w);
    float right = raised(textureGrad(uPattern, uv + vec2(0.65, 0.0) / sheet, dx, dy).rgb);
    float down = raised(textureGrad(uPattern, uv + vec2(0.0, 0.65) / sheet, dx, dy).rgb);
    vec3 weave = textureGrad(uWeave, at / 60.0, footprint.xy / 60.0, footprint.zw / 60.0).rgb;
    vec2 slope = vec2(height - right, down - height) * (1.0 - edge.a) / 0.65;
    w = mix(w, edge.rgb, edge.a);
    vec3 dye = uYarns[0] * max(0.0, 1.0 - w.r - w.g - w.b) + uYarns[1] * w.r + uYarns[2] * w.g + uYarns[3] * w.b;
    float thread = w.b + 0.32 * w.g;
    return Textile(dye * (1.0 + (weave.b - 0.5) * 0.22 * uFinish.y), slope + slopeOf(weave.rg) * uFinish.y * 0.45,
      mix(uFinish.x, 0.34 - 0.10 * uFinish.z, thread), thread * uFinish.z);
  }
`

// Signed distance is measured in millimetres here. Along each side of the V,
// increasing |x| and decreasing depth both advance along the binding.
export const piping = /* glsl */`
  uniform int uEdgeStyle;
  float tapeLine(float d, float radius, float aa) {
    return (1.0 - smoothstep(radius - aa, radius + aa, abs(d))) * min(1.0, radius / aa);
  }
  vec4 edging(vec2 at, float d, float aa) {
    float along = abs(at.x) - at.y;
    float pixel = max(0.4, 0.5 * fwidth(along));
    float tape = tapeLine(d - 2.25, 1.28, aa);
    vec3 color = vec3(0.0, 1.0, 0.0);
    if (uEdgeStyle == 1) {
      float second = tapeLine(d - 5.5, 0.74, aa);
      color = mix(color, vec3(0.0, 0.0, 1.0), second / max(second + tape, 0.001));
      tape = max(tape, second);
    } else if (uEdgeStyle == 2) {
      float gap = tapeLine(mod(along, 16.0) - 8.0, 2.6, pixel);
      color = vec3(gap, 1.0 - gap, 0.0);
    } else if (uEdgeStyle == 3) {
      float dotDye = tapeLine(length(vec2(mod(along, 8.0) - 4.0, d - 2.25)), 1.05, max(pixel, aa));
      color = vec3(dotDye, 1.0 - dotDye, 0.0);
      tape = tapeLine(d - 2.25, 1.9, aa);
    } else if (uEdgeStyle == 4 && at.x < 0.0) {
      color = vec3(1.0, 0.0, 0.0);
    } else if (uEdgeStyle == 5) {
      float arch = length(vec2(mod(along, 8.0) - 4.0, d - 0.7));
      tape = max(tape, tapeLine(arch, 3.8, max(aa, pixel)));
    }
    return vec4(color, tape);
  }
`
