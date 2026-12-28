import * as THREE from 'three'
import type { Look } from './looks'
import type { Projection } from './sculpt'

const expressions = ['smug','angry','shout','focus','shocked','out','wince','worried','talk','tired','grin'] as const
export type Expression = typeof expressions[number]

const ink = '#10132d'
const sheet = 1024
const faceWidth = 256
const faceHeight = 326
const jacketWidth = 256
const jacketHeight = 372
const jacketTop = 652
const density = matchMedia('(pointer: coarse)').matches ? 1 : 1.5

/** Sits in a plain white block, so vertex colours show through untouched. */
export const blank = [990/sheet,1-990/sheet] as const

// Faces are drawn in the units of the portrait art: 1 unit is 2.6 mm, x 111 is
// the centre line and y 181 is the chin.
export const faceUnit = .0026
export const faceCentre = 111
export const chin = 181
const faceLeft = 46
const faceTop = 20

export const faceProjection: Projection = {
  left:(faceLeft-faceCentre)*faceUnit, right:(faceLeft+130-faceCentre)*faceUnit,
  bottom:(chin-faceTop-165.5)*faceUnit, top:(chin-faceTop)*faceUnit,
  u:0,v:1-faceHeight/sheet,width:faceWidth/sheet,height:faceHeight/sheet,mark:2,
}

/** Millimetres either side of centre, and down from the collar. */
const jacketSpan = 256
const jacketDrop = 745
const collar = 1.535

export const jacketProjection: Projection = {
  left:-jacketSpan/1000,right:jacketSpan/1000,bottom:collar-jacketDrop/1000,top:collar,
  u:0,v:1-(jacketTop+jacketHeight)/sheet,width:jacketWidth/sheet,height:jacketHeight/sheet,
}

/** Column and row of a face. The jacket takes the first place in the last row. */
function cell(index: number): readonly [column: number,row: number] {
  return index<8 ? [index%4,Math.floor(index/4)] : [index-7,2]
}

/** Offset from the first expression to the given one, in atlas space. */
export function expressionOffset(expression: Expression,into: THREE.Vector2): THREE.Vector2 {
  const [column,row] = cell(expressions.indexOf(expression))
  return into.set(column*faceWidth/sheet,-row*faceHeight/sheet)
}

class Brush {
  readonly ctx: CanvasRenderingContext2D
  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx
    ctx.lineCap = ctx.lineJoin = 'round'
  }
  fill(color: string,path: string): this {
    this.ctx.fillStyle = color
    this.ctx.fill(new Path2D(path))
    return this
  }
  stroke(color: string,width: number,path: string): this {
    this.ctx.strokeStyle = color
    this.ctx.lineWidth = width
    this.ctx.stroke(new Path2D(path))
    return this
  }
  shape(color: string,path: string,width = 4.5): this {
    return this.fill(color,path).stroke(ink,width,path)
  }
}

const glareLeft = 'M58 101L102 111 99 129 71 126z'
const glareRight = 'M119 111L164 102 153 125 123 128z'
const angryBrows = 'M60 91L101 109M120 108L160 90'

function eyes(b: Brush,look: Look,expression: Expression): void {
  if (look.eyewear==='shades' && expression!=='out') {
    b.shape(ink,'M50 97L105 105h12L172 97 161 129 127 133 111 112 97 133 62 129z')
    b.stroke('#76e4ef',4,'M73 106l-7 13M88 108l-7 14M146 107l-8 14')
    return
  }
  if (expression==='shocked' || expression==='worried') {
    const small = expression==='worried' ? 5 : 3.6
    b.shape('#fff','M62 112a20 21 0 1 0 40 0a20 21 0 1 0-40 0M120 112a20 21 0 1 0 40 0a20 21 0 1 0-40 0',4)
    b.stroke(ink,small*2,'M83 113v1M139 113v1')
    b.stroke(ink,7,expression==='worried' ? 'M60 90L96 78M126 78L162 90' : 'M62 80Q80 66 98 77M124 77Q142 66 160 80')
    return
  }
  if (expression==='out') {
    b.stroke(ink,9,'M66 99L98 125M98 99L66 125M124 99L156 125M156 99L124 125')
    return
  }
  if (expression==='wince') {
    b.stroke(ink,8,'M64 100L98 113 66 126M158 100L124 113 156 126')
    b.stroke(ink,7,'M62 88L96 100M126 100L160 88')
    return
  }
  if (expression==='tired') {
    b.shape('#fff','M60 111L102 113 98 127 72 126zM119 113L162 111 152 126 124 127z',3)
    b.stroke(ink,8,'M57 112L103 114M118 114L165 112')
    b.stroke(ink,8,'M84 119v5M136 119v5')
    b.stroke(look.shade,4,'M66 136q14 7 30 1M124 137q16 6 30-1')
    b.stroke(ink,6,'M62 98L98 94M124 94L160 98')
    return
  }
  if (expression==='talk' || expression==='grin') {
    b.shape('#fff','M60 103L102 109 99 129 71 126zM119 109L162 103 153 125 123 128z',3)
    b.stroke(ink,6,'M58 103L103 109M118 109L164 103')
    b.stroke(ink,9,'M90 113v8M132 113v8')
    b.stroke(ink,7,'M62 93L100 97M121 97L160 90')
    return
  }
  if (expression==='smug') {
    b.shape('#fff','M60 109L102 111 99 129 71 126zM119 111L163 108 153 125 123 128z',3)
    b.stroke(ink,7,'M58 108L103 111M119 111L165 107')
    b.stroke(ink,8.5,'M91 116v7M133 115v7')
    b.stroke(ink,7,'M60 97L100 100M122 92Q142 74 162 88')
    return
  }
  b.shape('#fff',`${glareLeft}${glareRight}`,3)
  b.stroke(ink,6,'M58 101L102 111M119 111L164 102')
  b.stroke(ink,9,'M90 113v8M132 113v8')
  b.stroke(ink,8,angryBrows)
}

function mouth(b: Brush,expression: Expression): void {
  if (expression==='shout') {
    // A bright mouth, because a dark one reads as a beard from across the room.
    b.shape('#b3243f','M82 146L108 137 136 142 144 160 130 175 94 175 80 160z',3.6)
    b.fill('#ff8a7d','M93 173L101 160 123 159 131 173z')
    b.fill('#fff','M87 148L109 141 133 145 131 154 93 155z')
  } else if (expression==='angry' || expression==='wince') {
    b.shape('#fff','M84 150L110 142 138 149 133 165 90 166z',4.5)
    b.stroke(ink,3,'M86 157L136 156M98 147v19M111 143v23M124 146v19')
  } else if (expression==='talk') {
    b.shape('#b3243f','M90 152L111 147 133 151 129 167 112 172 96 167z',3.6)
    b.fill('#fff','M94 153L111 150 129 153 128 158 95 159z')
  } else if (expression==='grin') {
    b.shape('#fff','M84 148Q111 156 138 146L132 163Q112 176 92 165z',4.5)
    b.stroke(ink,2.5,'M98 152v15M111 153v17M124 151v16')
  } else if (expression==='tired') b.stroke(ink,5,'M92 160q18-6 38 2')
  else if (expression==='smug') b.stroke(ink,5.5,'M90 155Q114 164 136 143M137 138l3 8')
  else if (expression==='shocked') b.shape('#602039','M100 157a12 14 0 1 0 24 0a12 14 0 1 0-24 0',4.5)
  else if (expression==='out') {
    b.fill('#ff5d62','M114 156l18-3 3 17-10 7-9-5z').stroke(ink,4,'M114 156l2 16 9 5 10-7-2-17')
    b.stroke(ink,5.5,'M84 158q9-9 18 0t18-1 18-1')
  } else if (expression==='worried') b.stroke(ink,5.5,'M88 162q8-10 15-3t14-2 16 5')
  else b.stroke(ink,5.5,'M90 158l14-5 26 3')
}

function face(b: Brush,look: Look,expression: Expression): void {
  b.fill(look.skin,'M0 0H230V230H0z')
  // The darker frame is the portrait's own shading, kept lighter here because
  // the scene lights the facets as well.
  b.ctx.globalAlpha = .36
  b.fill(look.shade,'M44 60L62 88 66 142 94 170 104 186 40 186zM178 60L164 84 158 142 130 170 118 186 186 186zM62 62h100l-12 16-39-4-37 6z')
  b.ctx.globalAlpha = 1
  if (look.lined) b.stroke(look.shade,3.5,'M82 74q14-5 27-1M118 72l22 1M68 136l10 10M70 146l6 12M154 134l-9 11M152 146l-5 11M104 172h16')
  if (look.eyewear==='glasses') {
    b.ctx.globalAlpha = .5
    b.fill('#a8ecf6','M52 98L104 103 101 133 60 131zM118 103L170 98 162 131 121 133z')
    b.ctx.globalAlpha = 1
  }
  eyes(b,look,expression)
  if (look.eyewear==='glasses') {
    b.stroke(ink,5.5,'M52 98L104 103 101 133 60 131zM118 103L170 98 162 131 121 133zM104 107h14')
    b.stroke('#f4ffff',3.5,'M60 125l9-20M152 126l8-19')
  }
  mouth(b,expression)
  if (expression==='worried') b.shape('#54e5d0','M168 74q-12 16-1 18 11-2 1-18z',3)
}

function suitFront(b: Brush,look: Look): void {
  if (look.lined) {
    b.ctx.globalAlpha = .35
    for (let x=-240;x<=240;x+=30) b.stroke(look.light,3,`M${x} 0V745`)
    b.ctx.globalAlpha = 1
  }
  b.fill(look.dark,'M-200 250L-126 330-176 325-96 460-150 455-70 745H-256V250zM200 250L126 330 176 325 96 460 150 455 70 745H256V250z')
  b.shape('#fffdf2','M-66 0L-6 360 6 360 66 0z',7)
  b.shape(look.tie,'M-24 40H24L16 84 32 288 0 330-32 288-16 84z',7).stroke(ink,6,'M-16 84H16')
  b.fill('#ffffff55','M-10 96L6 96 14 280-4 304z')
  b.shape('#fff','M-66-4L-8 44-50 108zM66-4L8 44 50 108z',7)
  b.shape(look.light,'M-66 0L-112 56-150 182-106 196-126 224-2 366-14 300zM66 0L112 56 150 182 106 196 126 224 2 366 14 300z',8)
  b.stroke(ink,8,'M0 366L4 470Q0 560-44 745M4 470Q14 560 52 745')
  b.fill(look.dark,'M4 500Q0 580-40 745H48Q14 580 4 500z')
  b.shape('#ffd45a','M-22 392a9 9 0 1 0 18 0a9 9 0 1 0-18 0M-20 470a9 9 0 1 0 18 0a9 9 0 1 0-18 0',4)
  b.stroke(ink,7,'M-184 540L-92 548M184 540L92 548')
  b.shape('#fff','M108 232L132 206 146 218 160 210 166 236z',5)
}

function vestFront(b: Brush,look: Look): void {
  b.shape('#eaf2ff','M-90 0L-60 150 60 150 90 0z',7).stroke('#8fb0de',4,'M-52 0v150M-26 0v150M26 0v150M52 0v150')
  b.shape('#fff','M-62-4L0 60-58 100zM62-4L0 60 58 100z',7)
  for (let y=150;y<745;y+=78) b.stroke(look.dark,7,`M-256 ${y}Q-120 ${y+22} 0 ${y}T256 ${y}`)
  b.shape(look.light,'M-94 0L-14 160V745H14V160L94 0 60 0 0 130-60 0z',7)
  b.stroke(ink,6,'M0 160V745')
  b.shape('#fff','M80 196h86v40H80z',5).stroke(look.suit,8,'M92 216h26M130 216h26')
}

function parkaFront(b: Brush,look: Look): void {
  b.shape(look.light,'M-80 0L-40 90 40 90 80 0z',7)
  b.fill(look.dark,'M-256 470H256V745H-256z')
  b.fill(look.tie,'M-256 440H256V474H-256z')
  b.stroke(ink,7,'M0 90V745M-170 330l70 70M170 330l-70 70')
}

function shirtFront(b: Brush,look: Look): void {
  b.fill('#c8daf2','M-200 250L-126 330-176 325-96 460-150 455-70 745H-256V250zM200 250L126 330 176 325 96 460 150 455 70 745H256V250z')
  b.stroke('#8fa9cc',5,'M0 90V745')
  b.shape('#fff','M-66-4L-4 46-50 104zM66-4L4 46 50 104z',7)
  b.shape(look.tie,'M-20 40H20L14 76 26 250 0 286-26 250-14 76z',6)
  b.stroke('#2fd8a4',13,'M-74 0L4 372 78 0').shape('#fff','M-44 366H52V486H-44z',7)
  b.fill('#2fd8a4','M-38 372H46V404H-38z').fill(look.skin,'M-26 416h28v36h-28z').stroke(ink,6,'M14 424h24M14 442h24M-26 468h64')
}

function waiterFront(b: Brush,look: Look): void {
  b.fill(look.dark,'M-256 130L-90 0H-60L-30 330 0 372 30 330 60 0H90L256 130V600L60 640 0 560-60 640-256 600z')
  b.shape('#fffdf2','M-66 0L-30 330 0 372 30 330 66 0z',7)
  b.shape(look.tie,'M0 44L-54 18V84L0 58 54 84V18z',7)
  b.shape('#ffd45a','M-8 400a8 8 0 1 0 16 0a8 8 0 1 0-16 0M-8 462a8 8 0 1 0 16 0a8 8 0 1 0-16 0',4)
  b.fill('#fdfbf2','M-256 620H256V745H-256z').stroke(ink,8,'M-256 616H256')
}

function chefFront(b: Brush,look: Look): void {
  b.shape(look.tie,'M-90 0L-60 70 0 96 60 70 90 0z',7)
  b.stroke(look.dark,8,'M-96 96Q-70 400-100 745M96 96Q80 400 100 745')
  for (let y=170;y<560;y+=92) b.shape(ink,`M-64 ${y}a13 13 0 1 0 26 0a13 13 0 1 0-26 0M38 ${y}a13 13 0 1 0 26 0a13 13 0 1 0-26 0`,2)
  b.fill('#d7e2f2','M-256 600H256V745H-256z').stroke(ink,8,'M-256 600H256')
}

const fronts = {suit:suitFront,vest:vestFront,parka:parkaFront,shirt:shirtFront,waiter:waiterFront,chef:chefFront}

export function atlas(look: Look): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = sheet*density
  const ctx = canvas.getContext('2d')!
  const brush = new Brush(ctx)
  ctx.scale(density,density)
  ctx.fillStyle = '#fff'
  ctx.fillRect(0,0,sheet,sheet)
  expressions.forEach((expression,index)=>{
    const [column,row] = cell(index)
    ctx.save()
    ctx.translate(column*faceWidth,row*faceHeight)
    ctx.beginPath()
    ctx.rect(0,0,faceWidth,faceHeight)
    ctx.clip()
    ctx.scale(faceWidth/130,faceHeight/165.5)
    ctx.translate(-faceLeft,-faceTop)
    face(brush,look,expression)
    ctx.restore()
  })
  ctx.save()
  ctx.translate(0,jacketTop)
  ctx.beginPath()
  ctx.rect(0,0,jacketWidth,jacketHeight)
  ctx.clip()
  ctx.fillStyle = look.suit
  ctx.fillRect(0,0,jacketWidth,jacketHeight)
  ctx.scale(jacketWidth/(jacketSpan*2),jacketHeight/jacketDrop)
  ctx.translate(jacketSpan,0)
  fronts[look.outfit](brush,look)
  ctx.restore()
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
