import * as THREE from 'three'

/** A texture drawn once on a 2D canvas. */
export function painted(width: number,height: number,draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/** The fan of sun rays from the title poster, for any painted sky. */
export function sunRays(ctx: CanvasRenderingContext2D,x: number,y: number,reach: number,count: number,color: string): void {
  ctx.fillStyle = color
  for (let i=0;i<count;i++) {
    const angle = i/count*Math.PI*2, width = Math.PI/count*.92
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x+Math.cos(angle)*reach,y+Math.sin(angle)*reach)
    ctx.lineTo(x+Math.cos(angle+width)*reach,y+Math.sin(angle+width)*reach)
    ctx.fill()
  }
}

/** Loses the rays in the sky's plain top colour. Tall screens can see past the top edge, where rays would stop dead. */
export function plainZenith(ctx: CanvasRenderingContext2D,color: string,depth: number): void {
  const fade = ctx.createLinearGradient(0,0,0,depth)
  fade.addColorStop(0,color)
  fade.addColorStop(1,`${color}00`)
  ctx.fillStyle = fade
  ctx.fillRect(0,0,ctx.canvas.width,depth)
}

export function fillShape(ctx: CanvasRenderingContext2D,color: string,points: readonly (readonly [number,number])[]): void {
  ctx.fillStyle = color
  ctx.beginPath()
  for (const [x,y] of points) ctx.lineTo(x,y)
  ctx.fill()
}
