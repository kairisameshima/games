import * as THREE from 'three'
import { randomStream, tau } from './basin.ts'

const vertexShader = `
varying vec3 ray;
void main() {
  ray = position;
  gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
}`

const fragmentShader = `
varying vec3 ray;
uniform float clock;
uniform float home;
float hash(vec2 p) {
  vec3 r = fract(vec3(p.xyx)*.1031);
  r += dot(r,r.yzx + 31.32);
  return fract((r.x+r.y)*r.z);
}
float noise(vec2 p) {
  vec2 f = fract(p);
  vec2 i = floor(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float cloud(vec2 p) {
  mat2 m = mat2(1.67,1.08,-1.08,1.67);
  float f = .5*noise(p);
  p = m*p+18.7;
  f += .25*noise(p);
  p = m*p+22.6;
  f += .125*noise(p);
  p = m*p+61.1;
  return f+.0625*noise(p);
}
void main() {
  vec3 d = normalize(ray);
  float v = max(0.,d.y);
  vec3 sun = normalize(vec3(.95,.128,-.327));
  float s = length(sun-d);
  vec3 sky = mix(vec3(1.,.765,.55),vec3(.31,.717,.776),smoothstep(.006,.255,v));
  sky = mix(sky,vec3(.045,.236,.416),smoothstep(.135,.69,v));
  sky = mix(sky,vec3(.98,.685,.465),1.-smoothstep(-.07,.045,d.y));
  // A tilted orbit, partly hidden by the near hemisphere.
  vec3 axis = normalize(vec3(.543,.113,-.84));
  vec3 right = normalize(cross(axis,vec3(0.,1.,0.)));
  vec3 up = cross(right,axis);
  vec2 q = vec2(dot(d,right),dot(d,up))/.082;
  q = mat2(.951,-.309,.309,.951)*q;
  float r = length(q);
  if (dot(d,axis)>.95) {
    float depth = sqrt(max(0.,1.-r*r));
    float bands = cloud(vec2(q.x*2.,q.y*22.))*.27 + noise(vec2(q.x,18.*q.y))*.08;
    float rim = pow(1.-depth,2.4);
    float lit = smoothstep(-.29,.77,dot(vec3(q,depth),vec3(.85,.18,-.33)));
    vec3 planet = mix(vec3(.38,.553,.64),vec3(1.,.805,.585)+bands*.25,lit);
    planet += (bands-.15)*.36 + rim*vec3(.18,.205,.22);
    sky = mix(sky,planet,.8*(1.-smoothstep(.988,1.,r))*smoothstep(-.07,.16,v));
    float dist = length(vec2(q.x,q.y*4.8));
    float ring = smoothstep(1.27,1.31,dist)*(1.-smoothstep(2.09,2.13,dist));
    ring *= .5 + .45*sin(dist*58.)*.34 + .08*sin(dist*113.);
    ring *= 1.-.79*smoothstep(1.64,1.66,dist)*(1.-smoothstep(1.73,1.75,dist));
    if (q.y < 0. || r > 1.) sky = mix(sky,vec3(1.,.953,.813),ring*.86);
  }
  if (d.y>.012) {
    vec2 p = d.xz/(d.y+.028);
    p = vec2(p.x*.5+p.y*.5,p.y-p.x)*vec2(.95,2.4);
    p.x += clock*.013;
    float wisp = cloud(p*.67+cloud(p*.42)*.7);
    float coverage = smoothstep(.515,.78,wisp)*smoothstep(.012,.13,v);
    sky = mix(sky,vec3(1.,.92,.796),coverage*.58);
    float curtain = smoothstep(.06,.31,v)*(1.-smoothstep(.46,.76,v));
    float aurora = .55+.44*sin(24.*(d.z+.33*d.x)+clock*.47 + sin(d.y*8.));
    sky += vec3(.03,.29,.195)*curtain*home*aurora;
  }
  sky += vec3(1.,.74,.36)*.25*exp(-s*3.6);
  sky += vec3(1.,.92,.59)*.43*exp(-s*12.);
  sky = mix(sky,vec3(1.,.998,.916),1.-smoothstep(.040,.043,s));
  sky += (hash(gl_FragCoord.xy)-.5)*.008;
  gl_FragColor = vec4(sky,1.);
}`

export function makeSky(): THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial> {
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1,40,20),new THREE.ShaderMaterial({
    uniforms: { clock: {value:0}, home: {value:0} }, vertexShader, fragmentShader,
    side: THREE.BackSide, depthWrite: false,
  }))
  shell.frustumCulled = false
  shell.renderOrder = 1000
  return shell
}

// Eroded towers share a stack of sediment layers, not a single scaled cone.
export function makeRim(): THREE.Group {
  const random = randomStream(66)
  const root = new THREE.Group()
  const profiles = [
    [[0,1.9],[.24,1.12],[.35,.89],[.57,.86],[.58,.91],[.68,.87],[.7,.72],[.93,.67],[.94,.72],[1,.68]],
    [[0,2.35],[.24,1.34],[.29,1.31],[.34,.83],[.68,.67],[.8,.64],[.845,.5],[1,.44]],
    [[0,1.75],[.25,1.29],[.27,1.3],[.46,.69],[.73,.66],[.75,.72],[.78,.72],[.8,.48],[.98,.39],[1,.34]],
  ]
  for (let layer = 0; layer < 3; layer++) {
    const points: number[] = [], colors: number[] = []
    const color = new THREE.Color()
    const count = [28,41,48][layer]
    const base = [0x864135,0xbb7370,0xd79480][layer]
    for (let j = 0; j < count; j++) {
      const heading = (j+random()*.7)*tau/count
      const range = 864 + layer*185 + random()*89
      const x = Math.sin(heading)*range
      const z = -Math.cos(heading)*range
      const pass = 1-.57*Math.exp(-((heading-1.24)**2)/.042)
      const elevation = (51 + random()**1.7*116 + layer*22)*pass
      const spread = 20+random()**2*94 + layer*24
      for (let group = 0; group < 5; group++) {
        const cx = x + (group ? (random()-.5)*spread*2.9 : 0)
        const cz = z + (group ? (random()-.5)*spread*2.9 : 0)
        const high = elevation*(group ? .28+random()*.65 : 1)
        const radius = spread*(group ? .21+random()*.66 : 1)
        const profile = profiles[Math.floor(random()*profiles.length)]
        const n = 9
        const rim = Array.from({length:n}, (_,i) => {
          const a = (i+random()*.32)*tau/n
          const factor = .77+random()*.37
          return {x: Math.cos(a)*factor, z: Math.sin(a)*factor, top: random()*.038}
        })
        const lean = random()*.35-.18
        const rings = profile.map(([t,r]) => rim.map(p => [cx+(p.x*r+lean*t)*radius, high*(t+p.top)-28,cz+p.z*r*radius]))
        for (let level = 1; level < rings.length; level++) {
          const prev = rings[level-1], next = rings[level]
          const strata = .84+random()*.28
          for (let k = 0; k < n; k++) {
            const m = (k+1)%n
            const light = .65+.58*Math.max(0,rim[k].x-.19*rim[k].z)
            color.set(base).multiplyScalar(light*strata)
            points.push(...prev[k],...next[k],...next[m],...prev[k],...next[m],...prev[m])
            for (let i = 0; i < 6; i++) colors.push(color.r,color.g,color.b)
            if (level === rings.length-1 && k > 0 && m !== 0) {
              points.push(...next[0], ...next[m], ...next[k])
              for (let i = 0; i < 3; i++) colors.push(color.r*1.4,color.g*1.3,color.b)
            }
          }
        }
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
    const mat = new THREE.MeshBasicMaterial({vertexColors:true, fog:false})
    mat.onBeforeCompile = shader => {
      shader.vertexShader = 'varying float altitude; varying float haze;\n' + shader.vertexShader.replace('#include <project_vertex>', `
        #include <project_vertex>
        altitude = position.y;
        haze = smoothstep(230.,1480.,length(mvPosition.xyz));
      `)
      shader.fragmentShader = 'varying float altitude; varying float haze;\n' + shader.fragmentShader.replace('#include <fog_fragment>', `
        float dust = .39*(1.-smoothstep(-10.,114.,altitude));
        gl_FragColor.rgb = mix(gl_FragColor.rgb,vec3(.99,.705,.515),min(.94,.16+.55*haze+dust));
      `)
    }
    root.add(new THREE.Mesh(geometry,mat))
  }
  return root
}
