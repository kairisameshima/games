import * as THREE from 'three'

function surface(width: number,height: number): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas.getContext('2d')!
}

function texture(ctx: CanvasRenderingContext2D): THREE.CanvasTexture {
  const map = new THREE.CanvasTexture(ctx.canvas)
  map.colorSpace = THREE.SRGBColorSpace
  return map
}

function noise(seed: number): number {
  const value = Math.sin(seed*127.1+31.7)*43758.5453
  return value-Math.floor(value)
}

// A distant painted skyline behind the roofs that have real parallax.
export function eveningSky(): THREE.CanvasTexture {
  const ctx = surface(2048,1024)
  const sky = ctx.createLinearGradient(0,0,0,1024)
  sky.addColorStop(0,'#171535')
  sky.addColorStop(.26,'#443970')
  sky.addColorStop(.45,'#a55883')
  sky.addColorStop(.55,'#fb8967')
  sky.addColorStop(.64,'#ffcb84')
  sky.addColorStop(1,'#743c6e')
  ctx.fillStyle = sky
  ctx.fillRect(0,0,2048,1024)
  const sunset = ctx.createRadialGradient(1400,485,36,1400,485,340)
  sunset.addColorStop(0,'#ffdf8ad9')
  sunset.addColorStop(.38,'#ff8a595e')
  sunset.addColorStop(1,'#ff714600')
  ctx.fillStyle = sunset
  ctx.fillRect(0,0,2048,1024)
  ctx.fillStyle = '#fff2bc'
  ctx.beginPath()
  ctx.arc(1400,485,55,0,2*Math.PI)
  ctx.fill()
  for (let i=0;i<125;i++) {
    const x = noise(i)*2048
    const y = 16+noise(i+155)*304
    ctx.fillStyle = i%4 ? '#fff7e894' : '#f8ffe8'
    ctx.fillRect(x,y,1.5,1.5)
  }
  for (let i=0;i<47;i++) {
    const x = noise(i+71)*2100-130
    const y = 180+noise(i+12)*377
    const w = 50+noise(i+33)*246
    const h = noise(i+19)*18+3
    ctx.fillStyle = y<420 ? '#33274b47' : '#feba854f'
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(x+w*.18,y-h*.45)
    ctx.lineTo(x+w*.52,y-h*.7)
    ctx.lineTo(x+w*.68,y-h)
    ctx.lineTo(x+w,y-2)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#ffcf9960'
    ctx.fillRect(x+w*.25,y,w*.7,1.5)
  }
  for (let layer=0;layer<3;layer++) {
    for (let i=0,x=0;x<2048;i++) {
      const seed = i+layer*194
      const w = Math.floor(15+noise(seed)*34+8*layer)
      const top = Math.floor(585+layer*72-noise(seed+80)*142)
      ctx.fillStyle = ['#794773','#513960','#292843'][layer]
      ctx.fillRect(x,top,w,1024-top)
      ctx.fillRect(x+w*.17,top-7,w*.4,8)
      if (i%6===0) {
        ctx.fillRect(x+w*.3,top-45,2,44)
        ctx.fillStyle = '#ff7d73'
        ctx.fillRect(x+w*.3-1,top-47,4,3)
      }
      ctx.fillStyle = '#211e414f'
      ctx.fillRect(x,top,w*.22,1024-top)
      for (let y=top+6;y<920;y+=8) {
        ctx.fillStyle = y%3===0 ? '#fff0a7b0' : '#fea3767c'
        for (let col=4;col<w-3;col+=6) if (noise(y*13+x+col)>.64) ctx.fillRect(x+col,y,3,3)
      }
      x += w+1
    }
  }
  return texture(ctx)
}

export function marketBoard(): THREE.CanvasTexture {
  const ctx = surface(1024,384)
  ctx.fillStyle = '#101832'
  ctx.fillRect(0,0,1024,384)
  ctx.fillStyle = '#1e3150'
  ctx.fillRect(0,0,1024,72)
  ctx.fillStyle = '#ffcd77'
  ctx.font = '900 36px Arial, sans-serif'
  ctx.fillText('B&B    /    PROJECT ATLAS',32,50)
  ctx.font = 'bold 22px monospace'
  ctx.fillText('PRIVATE   •   03:59',732,45)
  ctx.fillStyle = '#99bacf'
  ctx.fillText('ENTERPRISE VALUE',36,139)
  ctx.font = '900 85px Arial, sans-serif'
  ctx.fillStyle = '#fff9e1'
  ctx.fillText('$4.2B',32,230)
  ctx.font = 'bold 31px monospace'
  ctx.fillStyle = '#5ef5c6'
  ctx.fillText('▲ 212%  SYNERGIES',36,286)
  ctx.fillStyle = '#35435d'
  for (let y=106;y<320;y+=44) ctx.fillRect(412,y,575,2)
  for (let i=0;i<18;i++) {
    const h = 28+i*8+noise(i)*44
    ctx.fillStyle = i>13 ? '#42cbac' : '#366b89'
    ctx.fillRect(418+i*32,320-h,21,h)
  }
  ctx.beginPath()
  for (let i=0;i<18;i++) ctx.lineTo(428+i*32,279-10*i-noise(i)*49)
  ctx.lineWidth = 7
  ctx.strokeStyle = '#ffda89'
  ctx.stroke()
  ctx.fillStyle = '#fa5063'
  ctx.fillRect(0,346,1024,38)
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 22px monospace'
  ctx.fillText('BOARD APPROVAL    /    FINAL_v27    /    PENDING SIGNATURE',34,373)
  return texture(ctx)
}

export function walnut(): THREE.CanvasTexture {
  const ctx = surface(512,1024)
  const sheen = ctx.createLinearGradient(0,0,512,0)
  sheen.addColorStop(0,'#4e2731')
  sheen.addColorStop(.22,'#9e5340')
  sheen.addColorStop(.5,'#663037')
  sheen.addColorStop(.8,'#a45942')
  sheen.addColorStop(1,'#4e2731')
  ctx.fillStyle = sheen
  ctx.fillRect(0,0,512,1024)
  for (let i=0;i<230;i++) {
    const x = noise(i)*512
    ctx.beginPath()
    ctx.moveTo(x,0)
    ctx.bezierCurveTo(x-8,310,x+12,720,x,1024)
    ctx.strokeStyle = i%3 ? '#28142133' : '#ffb1782e'
    ctx.stroke()
  }
  ctx.fillStyle = '#ffbd71'
  for (const x of [9,18,492,501]) ctx.fillRect(x,0,2,1024)
  const map = texture(ctx)
  map.wrapT = THREE.RepeatWrapping
  map.repeat.y = 4
  map.anisotropy = 4
  return map
}

export function helipadMarkings(): THREE.CanvasTexture {
  const ctx = surface(1024,1024)
  ctx.fillStyle = '#2a334b'
  ctx.fillRect(0,0,1024,1024)
  ctx.fillStyle = '#1c253e'
  for (let i=0;i<1024;i+=128) {
    ctx.fillRect(i,0,2,1024)
    ctx.fillRect(0,i,1024,2)
  }
  ctx.strokeStyle = '#f9b24f'
  ctx.lineWidth = 6
  ctx.strokeRect(13,13,998,998)
  ctx.beginPath()
  ctx.arc(512,512,445,0,Math.PI*2)
  ctx.lineWidth = 29
  ctx.stroke()
  ctx.fillStyle = '#fbf6e0'
  ctx.fillRect(322,267,102,490)
  ctx.fillRect(600,267,102,490)
  ctx.fillRect(420,456,184,102)
  ctx.font = '900 54px Arial, sans-serif'
  ctx.fillText('B&B',47,963)
  ctx.fillText('01',902,963)
  for (let i=0;i<32;i++) {
    ctx.save()
    ctx.translate(512,512)
    ctx.rotate(i*Math.PI/16)
    ctx.fillRect(-5,380,10,i%4===0 ? 40 : 16)
    ctx.restore()
  }
  const map = texture(ctx)
  map.anisotropy = 4
  return map
}
