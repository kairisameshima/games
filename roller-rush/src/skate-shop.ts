import * as T from 'three'
import { ARCADE } from './arcade-decks.ts'
import { CITY } from './city-decks.ts'
import { CLUB } from './club-decks.ts'
import { COAST } from './coast-decks.ts'
import { NIGHT } from './night-decks.ts'
import { SHIFT } from './shift-decks.ts'
import { STAGE } from './stage-decks.ts'
import { VELVET } from './velvet-decks.ts'
import type { BaseId, Outfit } from './outfits.ts'
import type { Inks, Panel, SkateArt } from './skate-art.ts'
import { Pen, type Mark } from './thread.ts'

export { createSkateboard } from './board-model.ts'
export { laceUp, removeSkates } from './sneakers.ts'

const prints: Record<BaseId, SkateArt> = { ...COAST, ...ARCADE, ...STAGE, ...CLUB, ...CITY, ...NIGHT, ...VELVET, ...SHIFT }

/** Quarter panels in profile: measured from the toe, with the top of the sidewall at 108. */
const panels: Record<Panel, string> = {
  wing: 'M62 100L201 41L190 56L212 51L196 66L212 65L191 79L95 101Z',
  orbit: 'M65 102Q105 24 202 45L221 63Q140 50 100 105ZM119 104Q192 96 224 54L231 69Q207 100 183 105Z',
  court: 'M51 105L79 71L122 74L142 40L170 44L191 70L225 74L230 98L186 90L154 63L129 94L89 87L79 108Z',
  blaze: 'M48 105Q63 90 99 88L84 84Q125 69 125 55L126 65L168 40L159 59Q198 41 215 45Q189 50 177 76L220 61Q195 87 149 93L171 86Q93 107 48 105Z',
  swell: 'M34 111C87 39 148 120 217 38C192 105 126 83 97 103L126 102Q85 121 34 111Z',
  bolt: 'M38 105L137 62L122 86L214 41L182 72L216 68L129 106L140 85Z',
  check: 'M44 107L59 83L215 50L230 79L79 112Z',
  petal: 'M47 102Q71 65 144 76Q127 49 158 35Q188 41 166 70Q200 32 233 59Q204 88 175 79Q206 93 188 111Q156 102 149 87Q137 122 113 103Q124 84 139 83Z',
  claw: 'M61 111L116 50L128 58L94 111ZM100 111L165 36L178 41L132 111ZM140 111L214 32L230 40L173 111Z',
  track: 'M65 108L119 47L137 49L102 88L202 56L202 67L76 107ZM94 107L210 72L205 81L127 107Z',
}

function stitch(p: Pen, outline: string, ink: string, light: string): void {
  p.stroke(ink, 1.5, outline)
  p.ctx.setLineDash([1.45, 1.7])
  p.stroke(light, 0.72, outline)
  p.ctx.setLineDash([])
}

function upper(p: Pen, inks: Inks, panel: Panel, mark: Mark): void {
  const [ink, light, main, trim, pop] = inks
  const pale = panel === 'court' || panel === 'swell' || panel === 'petal' || panel === 'track'
  const quarter = pale ? light : main, overlay = pale ? main : trim
  p.ctx.save()
  p.ctx.translate(34, 0)
  p.rect(quarter, -34, 0, 320, 145)
  const heel = 'M181 114Q193 88 199 62L221 39L286 32V120Z'
  p.fill(overlay, heel)
  stitch(p, 'M188 111Q199 83 202 64L227 42L280 39', ink, light)
  p.fill(ink, 'M153 23Q172 58 222 47L286 41V0H145Z')
  p.fill(trim, 'M160 28Q202 50 253 21L282 22V42L240 46Q188 62 160 28')
  p.fill(pop, 'M225 109L241 53L278 46V55L249 60L236 109Z')
  p.fill(ink, 'M244 109L256 69L278 65V107Z')
  for (let i = 0; i < 3; i++) p.rect(i === 1 ? pop : light, 260 - i * 2, 75 + 6 * i, 23, 2)

  const stripe = panels[panel]
  p.stroke(ink, 4, stripe)
  p.stroke(light, 2, stripe)
  p.fill(panel === 'blaze' || panel === 'bolt' ? pop : trim, stripe)
  if (panel === 'check') {
    p.ctx.save()
    p.ctx.clip(new Path2D(stripe))
    p.ctx.rotate(-0.21)
    for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) p.rect(light, 22 + i * 18 + j % 2 * 9, 88 + j * 9, 9, 9)
    p.ctx.restore()
  }
  const facing = 'M59 72L86 88L137 50L159 27L130 20L64 28Z'
  p.fill(overlay, facing)
  stitch(p, 'M64 70L86 85L131 51L156 26', ink, light)
  // Double-stitched suede around a perforated vamp. The other half mirrors at centre front.
  p.fill(overlay, 'M-36 51L64 65Q86 79 81 94L66 117H-36Z')
  p.fill(quarter, 'M-36 38L68 52L63 81Q31 89 -18 84L-36 89Z')
  stitch(p, 'M-33 87Q29 92 63 83Q73 81 73 91L61 111M-33 94Q25 96 61 89', ink, light)
  for (let row = 0; row < 4; row++) for (let column = 0; column < 4; column++) {
    p.dot(ink, 29 + row * 8 + 0.7 * column ** 2, 55 + column * 5.2, 1.05, 0.75)
  }
  // The badge sits below the dipped ankle opening, clear of the bottom row of eyelets.
  p.dot(ink, 154, 74, 23)
  p.dot(light, 154, 74, 21)
  p.dot(pale ? main : ink, 154, 74, 19.5)
  p.at(154, 74, 0.43, mark, -0.1)
  p.rect(ink, -34, 105, 320, 14)
  stitch(p, 'M-30 103H268', ink, light)
  p.ctx.restore()
}

function rubber(p: Pen, [ink, light, main, trim, pop]: Inks): void {
  const gum = p.alt ? ink : '#965536'
  p.rect(light, 0, 148, 320, 41)
  p.rect(ink, 0, 155, 320, 3)
  p.rect(main, 0, 160, 320, 2.7)
  p.rect(trim, 0, 172, 320, 4)
  p.rect(gum, 0, 175, 320, 14)
  for (let x = 2; x < 95; x += 2.6) p.stroke('#40354339', 0.85, `M${x} 164l-4 9`)
  p.fill(ink, 'M230 155L245 174H316V155Z')
  p.fill(pop, 'M243 159L251 170H311V159Z')
  for (let i = 0; i < 3; i++) p.rect(ink, 263 + 6 * i, 161, 2.3, 7)
  // Herringbone blocks under the heel and ball, split by a custom arch shank.
  p.rect(gum, 0, 193, 320, 123)
  for (let x = 13; x < 308; x += 9) {
    p.at(x, 255, 1, q => {
      const groove = 'M0 -54L7 -37L0 -19L7 0L0 19L7 37L0 54'
      q.stroke('#140e2288', 3.1, groove)
      q.stroke('#ffffff37', 1, groove)
    })
  }
  p.fill(ink, 'M108 201L184 252L216 308H171L145 262L91 218Z')
  p.fill(trim, 'M111 206L179 256L206 303H195L169 261L105 213Z')
  p.dot(main, 105, 255, 29)
  for (let r = 6; r < 30; r += 5) {
    p.dot(gum, 105, 255, 31 - r)
    p.dot(ink, 105, 255, 28 - r)
  }
}

function trimShoe(p: Pen, [ink, light, main, trim, pop]: Inks, mark: Mark): void {
  // Rib knitting and racing stripes over the ankle, with a rolled cuff.
  p.rect(p.alt ? ink : light, 0, 320, 320, 145)
  for (const [y, height, colour] of [[328, 12, main], [346, 6, trim], [356, 3, pop]] as const) p.rect(colour, 0, y, 320, height)
  for (let x = 0; x < 320; x += 3.6) p.rect('#160e2a28', x, 324, 1.3, 135)
  p.at(88, 381, 0.31, mark)
  p.rect(ink, 0, 467, 162, 134)
  p.rect(trim, 14, 469, 60, 128)
  p.rect(main, 17, 469, 54, 124)
  for (let y = 480; y < 590; y += 3) p.rect('#200f2f35', 19, y, 51, 1)
  p.rect(ink, 26, 480, 36, 24)
  p.rect(light, 27.5, 481.5, 33, 21)
  p.at(44, 492, 0.23, mark)
  p.rect(main, 97, 474, 25, 124)
  stitch(p, 'M117 481V591M102 481V591', ink, light)
  for (let i = 1; i <= 7; i++) {
    const y = 589 - i * 13
    p.dot(ink, 110, y, 5.4)
    p.dot(i === 7 ? pop : light, 110, y, 4.5)
    p.dot(ink, 110, y, 3.1)
  }
  p.rect(p.alt ? pop : light, 132, 475, 22, 115)
  for (let i = 0; i < 32; i++) p.stroke('#22152a25', 1, `M132 ${477 + i * 3}l22 6`)
}

function fittings(p: Pen, [ink, light, main, trim, pop]: Inks): void {
  // Wheel face, from a nylon locknut to the polyurethane edge.
  p.at(229, 535, 1, q => {
    for (const [radius, colour] of [[65, light], [54, trim], [49, main], [35, light], [31, ink], [26, '#a2adbe'], [23, ink], [19, pop], [14, '#404258']] as const) q.dot(colour, 0, 0, radius)
    for (let i = 0; i < 9; i++) q.at(0, 0, 1, r => r.fill(i % 3 ? light : pop, 'M-3 -45L9 -45L5 -39H-7Z'), i * Math.PI * 2 / 9)
    q.fill('#e1e9f4', 'M-7 -11H7L13 0L7 11H-7L-13 0Z')
    q.dot('#444257', 0, 0, 7)
    q.dot('#b3b6c8', 0, 0, 5)
  })
  // Parallel plies of maple and two dyed veneers.
  p.rect('#dcad78', 0, 605, 320, 35)
  for (let i = 0; i < 7; i++) p.rect([ink, '#ffd49c', main, '#bc815a', '#fbcc88', trim, ink][i], 0, 608 + 4 * i, 320, 4)
}

function grip(p: Pen, [ink, light, main, trim, pop]: Inks, mark: Mark): void {
  p.rect('#242334', -54, -208, 108, 416)
  p.fill(ink, 'M-51 -204H51V-99L-51 -77ZM-51 98L51 70V210H-51Z')
  p.fill(main, 'M-51 -201H51V-173L-51 -151ZM-51 150L51 122V149L-51 177Z')
  p.fill(trim, 'M-51 -147L51 -169V-164L-51 -142ZM-51 186L51 158V204H-51Z')
  p.stroke(pop, 2.5, 'M-52 -92L52 -115M-52 94L52 66')
  p.stroke(main, 2, 'M-46 -79V91M46 -98V72')
  p.dot(ink, 0, -5, 38)
  p.dot(light, 0, -5, 35)
  p.dot(ink, 0, -5, 33)
  p.at(0, -5, 0.68, mark)
  // Fine, stationary grit. One repeated tile instead of generating speckles per board.
  p.ctx.fillStyle = grain(p.ctx)
  p.ctx.fillRect(-52, -204, 104, 408)
  for (const z of [-140, 140]) for (const x of [-10, 10]) for (const offset of [-13, 13]) {
    p.dot('#080b12', x, z + offset, 3.4)
    p.dot(z < 0 ? pop : '#b8bac7', x, z + offset, 2.35)
    p.dot(ink, x, z + offset, 0.95)
  }
}

let grit: HTMLCanvasElement | undefined
function grain(ctx: CanvasRenderingContext2D): CanvasPattern {
  if (!grit) {
    grit = document.createElement('canvas')
    grit.width = grit.height = 64
    const tile = grit.getContext('2d')!, flecks = tile.createImageData(64, 64)
    let seed = 37
    for (let i = 0; i < flecks.data.length; i += 4) {
      seed = Math.imul(seed, 1664525) + 1013904223 | 0
      const shade = seed < 0 ? 210 : 0
      flecks.data[i] = flecks.data[i + 1] = flecks.data[i + 2] = shade
      flecks.data[i + 3] = seed & 31
    }
    tile.putImageData(flecks, 0, 0)
  }
  const pattern = ctx.createPattern(grit, 'repeat')!
  pattern.setTransform(new DOMMatrix().scale(0.45))
  return pattern
}

/** One upload per board outfit: underside and grip on the left, the shoe pattern and fittings on the right. */
export function screenprint(outfit: Outfit, lite: boolean): T.CanvasTexture {
  const design = prints[(outfit.base ?? outfit.id) as BaseId], alt = !!outfit.base
  const inks = alt ? design.alternate : design.original
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = lite ? 512 : 1024
  const ctx = canvas.getContext('2d', { alpha: false })!, p = new Pen(ctx, alt)
  const mark: Mark = q => design.mark(q, inks)
  const scale = canvas.width / 1024
  ctx.scale(scale, scale)
  p.rect(inks[0], 0, 0, 1024, 1024)
  for (const top of [false, true]) {
    ctx.save()
    ctx.beginPath()
    ctx.rect(top ? 256 : 0, 0, 256, 1024)
    ctx.clip()
    ctx.translate(top ? 384 : 128, 512)
    ctx.scale(2.48, 2.48)
    if (top) grip(p, inks, mark)
    else design.print(p, inks, mark)
    ctx.restore()
  }
  ctx.translate(512, 0)
  ctx.scale(1.6, 1.6)
  upper(p, inks, design.panel, mark)
  rubber(p, inks)
  trimShoe(p, inks, mark)
  fittings(p, inks)
  const map = new T.CanvasTexture(canvas)
  map.name = outfit.id
  map.colorSpace = T.SRGBColorSpace
  map.flipY = false
  map.anisotropy = lite ? 4 : 8
  return map
}
