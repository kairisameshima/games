import * as THREE from 'three'
import { clamp, randomStream, sites } from './basin.ts'

const spacing = 2.5
const edge = 840
const width = 2 * edge / spacing + 1
const levels = new Float32Array(width * width)

function ridge(phase: number): number {
  const crest = Math.cos(phase + .47 * Math.sin(phase - 1.25))
  return 1 - Math.sqrt(1.025 - crest)
}

function dunes(x: number, z: number): number {
  const long = .83*x + .55*z
  const cross = -.55*x + .83*z
  const fold = Math.sin(cross*.053 + Math.cos(.013*long))
  const arc = long*.058 + 1.25*Math.sin(cross*.026) + .46*fold
  const main = 8.4 * ridge(arc) * (.76 + .23*Math.cos(.023*cross))
  const drift = 2.1 * ridge(long*.103 + cross*.038 + 1.2*fold + .68*Math.sin(.02*x))
  const basin = 4.9*Math.sin(x*.023-z*.008) + 3.5*Math.cos(z*.035 + Math.cos(.019*x))
  return main + drift + basin
}

// The site aprons flatten gently into the same sampled surface used for wheel suspension.
const aprons = [...sites, {x:0,z:0}].map(p => ({ ...p, height: Math.max(2,dunes(p.x,p.z)) }))
function shape(x: number, z: number): number {
  const y = dunes(x,z)
  for (const site of aprons) {
    const squared = (x-site.x)**2 + (z-site.z)**2
    if (squared >= 68*68) continue
    const flat = site.x === 0 ? 10 : 24
    const t = clamp((Math.sqrt(squared)-flat)/(68-flat), 0, 1)
    return site.height + (y-site.height)*t*t*(3-2*t)
  }
  return y
}

export function height(x: number, z: number): number {
  const u = clamp((x+edge)/spacing,0,width-1.001)
  const v = clamp((z+edge)/spacing,0,width-1.001)
  const col = Math.floor(u), row = Math.floor(v)
  const start = row*width + col
  const fx = u - col, fz = v - row
  if (fx+fz < 1) return levels[start]*(1-fx-fz) + levels[start+1]*fx + levels[start+width]*fz
  return levels[start+width+1]*(fx+fz-1) + levels[start+1]*(1-fz) + levels[start+width]*(1-fx)
}

function duneMaterial(): THREE.MeshLambertMaterial {
  const material = new THREE.MeshLambertMaterial()
  material.onBeforeCompile = shader => {
    shader.vertexShader = `varying vec3 ground; varying vec3 slope;\n` + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      ground = position;
      slope = normal;
    `)
    shader.fragmentShader = `varying vec3 ground; varying vec3 slope;
      float grain(vec2 p) {
        vec3 r = fract(p.xyx * vec3(.1031,.1030,.0973));
        r += dot(r,r.yzx+33.33);
        return fract((r.x+r.y)*r.z);
      }
    ` + shader.fragmentShader.replace('#include <shadowmap_pars_fragment>', `
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
    `).replace('#include <opaque_fragment>', `
      vec2 p = ground.xz;
      vec3 eye = normalize(cameraPosition - ground);
      float dist = length(cameraPosition - ground);
      vec3 n = normalize(slope);
      float transverse = dot(p,vec2(.69,.72));
      float lee = dot(p,vec2(-.72,.69));
      float swirl = sin(lee*.37+sin(transverse*.3)) + .5*sin(.9*lee+.36*transverse);
      float wave = transverse*8.2 + 2.1*swirl + sin(lee*1.8+transverse*.69)*.34;
      float closeUp = 1.-smoothstep(35.,115.,dist);
      float ripple = (.62*sin(wave)+.31*cos(2.*wave+.5)+.14*sin(3.*wave))*closeUp*(1.-smoothstep(1.3,4.1,fwidth(wave)));
      float facing = dot(n, normalize(vec3(.94,.36,-.21)));
      float light = smoothstep(-.12,.84,facing+.026*ripple);
      vec3 umber = vec3(.375,.079,.083);
      vec3 sand = mix(umber,vec3(.96,.335,.125),smoothstep(.0,.54,light));
      sand = mix(sand,vec3(1.12,.695,.335),smoothstep(.45,1.,light));
      float stripe = sin(.22*lee + .035*transverse + .85*swirl + ground.y*.4);
      sand *= 1. + ripple*.067 + stripe*.018;
      float glint = grain(floor(p*37.));
      float sparkle = pow(max(0.,glint),80.)*pow(max(0.,sin(eye.x*46.+p.y*7.)),12.);
      float glitter = (grain(gl_FragCoord.xy)-.5)*.072*closeUp;
      float edgeGlow = pow(1.-max(0.,dot(n,eye)),5.)*.16;
      sand += vec3(.95,.64,.32)*(edgeGlow + closeUp*sparkle*.47);
      sand *= 1.+glitter;
      float shadow = getShadowMask();
      outgoingLight = sand * mix(vec3(.41,.35,.56),vec3(1.),shadow);
      #include <opaque_fragment>
    `)
  }
  return material
}

export function makeGround(): THREE.Group {
  const root = new THREE.Group()
  for (let z = 0; z < width; z++) {
    for (let x = 0; x < width; x++) levels[z*width+x] = shape(x*spacing-edge,z*spacing-edge)
  }
  const material = duneMaterial()
  const span = 56
  const row = span+1
  const faces = new Uint16Array(span*span*6)
  for (let z = 0; z < span; z++) {
    for (let x = 0; x < span; x++) {
      const a = z*row+x
      faces.set([a, a+row, a+1, a+1, a+row, a+row+1], (z*span+x)*6)
    }
  }
  const index = new THREE.BufferAttribute(faces,1)
  for (let tileZ = 0; tileZ < width-1; tileZ += span) {
    for (let tileX = 0; tileX < width-1; tileX += span) {
      const geometry = new THREE.BufferGeometry()
      const positions = new THREE.BufferAttribute(new Float32Array(row*row*3),3)
      const normals = new THREE.BufferAttribute(new Float32Array(row*row*3),3)
      for (let z = 0; z < row; z++) {
        for (let x = 0; x < row; x++) {
          const i = z*row+x
          const world = (tileZ+z)*width+tileX+x
          positions.setXYZ(i, (tileX+x)*spacing-edge, levels[world], (tileZ+z)*spacing-edge)
          const dx = (levels[world-1] ?? 0) - (levels[world+1] ?? 0)
          const dz = (levels[world-width] ?? 0) - (levels[world+width] ?? 0)
          const norm = 1/Math.hypot(dx,2*spacing,dz)
          normals.setXYZ(i, dx*norm,2*spacing*norm,dz*norm)
        }
      }
      geometry.setIndex(index)
      geometry.setAttribute('position',positions)
      geometry.setAttribute('normal',normals)
      const tile = new THREE.Mesh(geometry,material)
      tile.receiveShadow = true
      root.add(tile)
    }
  }
  return root
}

export function scatter(): THREE.Group {
  const root = new THREE.Group()
  const random = randomStream(323)
  const size = 3000
  const gravel = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1), new THREE.MeshLambertMaterial({flatShading:true}), size)
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(.07,1,3),new THREE.MeshLambertMaterial({flatShading:true}),size)
  const piece = new THREE.Object3D()
  const color = new THREE.Color()
  let rockCount = 0, grassCount = 0
  for (let i = 0; i < 570; i++) {
    const far = i > 30
    const radius = far ? 720*Math.sqrt(random()) : 18+random()*85
    const theta = random()*Math.PI*2
    const cx = Math.sin(theta)*radius, cz = Math.cos(theta)*radius
    if (sites.some(site => Math.hypot(site.x-cx,site.z-cz) < 22)) continue
    const scale = random()**3*1.6+.33
    for (let j = 0; j < 5; j++) {
      const x = cx + (random()-.5)*8, z = cz + (random()-.5)*8
      const rock = scale*(j ? .09+random()*.28 : .61)
      piece.position.set(x,height(x,z)-rock*.08,z)
      piece.rotation.set(random()*.52,random()*6,random()*.34)
      piece.scale.set(rock*1.29,rock*.79,rock)
      piece.updateMatrix()
      gravel.setMatrixAt(rockCount,piece.matrix)
      gravel.setColorAt(rockCount++,color.set(random() > .6 ? 0x965646 : 0xbd7252))
    }
    if (random() < .42) continue
    for (let j = 0; j < 8; j++) {
      const x = cx + (random()-.5)*.62, z = cz + (random()-.5)*.62
      piece.position.set(x,height(x,z)+.16,z)
      piece.rotation.set(random()-.5,random()*6,random()-.5)
      piece.scale.set(1.6,.46+random()*.89,1.6)
      piece.updateMatrix()
      grass.setMatrixAt(grassCount,piece.matrix)
      grass.setColorAt(grassCount++,color.set(j%2 ? 0xe6ac59 : 0x937642))
    }
  }
  gravel.count = rockCount
  grass.count = grassCount
  gravel.castShadow = grass.castShadow = true
  root.add(gravel,grass)
  return root
}
