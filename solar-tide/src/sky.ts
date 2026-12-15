import * as T from 'three'

export function randomStream(seed: number): () => number {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function glowTexture(): T.CanvasTexture {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d')!
  const glow=c.createRadialGradient(64,64,0,64,64,64)
  for (const [stop,alpha] of [[0,1],[.07,.89],[.2,.4],[.52,.09],[1,0]]) glow.addColorStop(stop,`rgba(255,255,255,${alpha})`)
  c.fillStyle=glow
  c.fillRect(0,0,128,128)
  return new T.CanvasTexture(canvas)
}

// Bake directional noise, atmosphere and planets once, not on every flight frame.
const skyShader = `
varying vec3 ray;
uniform sampler2D grain;
float noise(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 uv=i.xy+vec2(37.,17.)*i.z+f.xy;
  return mix(texture2D(grain,(uv+.5)/256.).r,texture2D(grain,(uv+vec2(37.5,17.5))/256.).r,f.z);
}
float clouds(vec3 p) {
  float n=0., a=.5;
  for(int j=0;j<7;j++) {
    n+=a*noise(p);
    p=p.yzx*2.08+vec3(11.,3.,7.);
    a*=.51;
  }
  return n;
}
vec3 planet(vec3 color,vec3 dir,vec3 center,float radius, vec3 light,bool rings) {
  vec3 normal=normalize(vec3(-.37,.87,.32));
  float alignment=dot(center,dir);
  if(alignment<.68) return color;
  vec3 delta=(dir*alignment-center)/radius;
  float d=length(delta);
  float ringPlane=dot(center,normal)/dot(dir,normal);
  float r=length(dir*ringPlane-center)/radius;
  float bands=(.28+.65*noise(vec3(r*87.,0.,0.)))*smoothstep(1.15,1.35,r)*(1.-smoothstep(2.04,2.14,r));
  bands*=1.-.97*smoothstep(1.72,1.73,r)*(1.-smoothstep(1.80,1.81,r));
  bands+=.55*(1.-smoothstep(.002,.012,abs(r-2.21)));
  color+=vec3(1.,.54,.25)*exp(-abs(d-1.)*9.)*.28;
  if(d<1.) {
    vec3 n=delta-center*sqrt(1.-d*d);
    float sun=dot(n,light);
    float latitude=dot(n,normal)+.081*clouds(n*4.)+.025*clouds(n*13.);
    float stripe=clouds(vec3(latitude*24.,n.x*2.,n.z));
    vec3 face=mix(vec3(.78,.32,.31),vec3(1.,.87,.58),smoothstep(.22,.76,stripe));
    if(!rings) face=mix(vec3(.34,.54,.86),vec3(.81,1.,1.),clouds(n*6.));
    vec3 shadow=vec3(.145,.13,.32)+vec3(.25,.12,.18)*stripe;
    color=mix(shadow,face,smoothstep(-.29,.73,sun));
    color+=vec3(1.,.63,.29)*pow(d,11.)*(.14+.79*smoothstep(-.6,.9,sun));
    color+=vec3(.47,.42,.24)*pow(d,64.);
  }
  if(rings && ringPlane>0. && (d>=1. || ringPlane<alignment)) {
    color=mix(color,vec3(1.,.76,.53),bands*.86);
  }
  return color;
}
void main(){
  vec3 dir=normalize(ray);
  vec3 sunDir=normalize(vec3(-.21,.018,-1.));
  float sun=length(dir-sunDir);
  float y=dir.y;
  float warp=clouds(dir*3.7);
  float storm=clouds(dir*vec3(3.2,6.,3.2)+warp*2.6);
  float galaxy=clouds(dir*vec3(6.,14.,6.)+storm*3.);
  float horizon=abs(y+.026)+.084*(warp-.5);
  vec3 color=mix(vec3(.065,.059,.218),vec3(.16,.18,.42),storm);
  color=mix(color,vec3(.48,.24,.59),smoothstep(.45,.74,storm)*.86);
  color+=vec3(.13,.28,.36)*smoothstep(.44,.77,galaxy)*smoothstep(.2,.5,y);
  color=mix(color,vec3(.83,.34,.57),exp(-horizon*6.)*.88);
  color=mix(color,vec3(1.,.655,.38),exp(-horizon*13.)*.95);
  float band=abs(y-.16+dir.x*.23+.26*(warp-.5));
  color+=vec3(.44,.23,.26)*exp(-band*8.)*smoothstep(.34,.72,galaxy);
  color+=vec3(1.,.57,.23)*(.45*exp(-sun*3.)+.61*exp(-sun*13.));
  color+=vec3(.9,.78,.46)*(1.-smoothstep(.037,.039,sun));
  color=planet(color,dir,normalize(vec3(.558,.177,-1.)),.131,normalize(vec3(-.94,.18,-.32)),true);
  color=planet(color,dir,normalize(vec3(-.091,.223,-1.)),.036,normalize(vec3(-.6,.2,-.76)),false);
  color=planet(color,dir,normalize(vec3(-.72,.42,.88)),.216,normalize(vec3(.3,-.1,-.8)),false);
  // Slanted layers of illuminated dust above and below the horizon.
  float wisps=galaxy*.54+storm*.46-.48-y*.33;
  vec3 dust=mix(vec3(.63,.28,.55),vec3(1.,.76,.45),exp(-horizon*6.));
  color=mix(color,dust,smoothstep(.023,.14,wisps)*.75);
  if(y<.09){
    vec3 sea=dir/max(.055,-y+.09);
    float puff=clouds(sea*1.24+4.*storm);
    float depth=clamp(-y*1.47+.29,0.,1.);
    vec3 fog=mix(vec3(.93,.48,.58),vec3(.129,.097,.31),depth);
    fog=mix(fog,vec3(1.,.74,.49),smoothstep(.43,.79,puff)*(.97-.72*depth));
    fog+=vec3(.23,.12,.22)*smoothstep(.35,.77,galaxy);
    color=mix(color,fog,smoothstep(.02,.19,.02-y+.37*(puff-.48)));
  }
  gl_FragColor=vec4(pow(max(color,vec3(0.)),vec3(2.2)),1.);
}`

export function paintSky(scene: T.Scene, renderer: T.WebGLRenderer): T.Group {
  const random = randomStream(742)
  const bytes=new Uint8Array(256*256)
  for(let i=0; i<bytes.length; i++) bytes[i]=random()*256
  const grain=new T.DataTexture(bytes,256,256,T.RedFormat)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.magFilter=grain.minFilter=T.LinearFilter
  grain.needsUpdate=true
  const target=new T.WebGLCubeRenderTarget(1024,{ generateMipmaps:true, minFilter:T.LinearMipmapLinearFilter })
  const camera=new T.CubeCamera(.1,10,target)
  const dome=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({
    side:T.BackSide, uniforms:{grain:{value:grain}},
    vertexShader:`varying vec3 ray; void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:skyShader,
  }))
  const studio=new T.Scene()
  studio.add(dome)
  camera.update(renderer,studio)
  scene.background=target.texture
  grain.dispose(); dome.material.dispose(); dome.geometry.dispose()

  const stars=new T.Group()
  const flecks:number[]=[], tints:number[]=[], crosses:number[]=[]
  for(let i=0;i<6800;i++) {
    const y=random(), angle=random()*2*Math.PI, radial=Math.sqrt(1-y*y)
    const x=Math.sin(angle)*radial,z=Math.cos(angle)*radial
    const distance=Math.hypot(x-.482,y-.153,z+.863)
    if (distance<.135 || Math.hypot(x+.089,y-.217,z+.973)<.038 || Math.hypot(x+.594,y-.347,z-.726)<.22) continue
    const p=new T.Vector3(x,y,z).multiplyScalar(1200)
    flecks.push(p.x,p.y,p.z)
    const brightness=(.15+.85*random())*Math.min(1,y*6)
    tints.push(brightness,brightness,brightness)
    if(i%31===0 && y>.11) {
      const width=random()*5+2
      crosses.push(p.x-width,p.y,p.z,p.x+width,p.y,p.z,p.x,p.y-width*1.6,p.z,p.x,p.y+width*1.6,p.z)
    }
  }
  const points=new T.BufferGeometry()
  points.setAttribute('position',new T.Float32BufferAttribute(flecks,3))
  points.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  stars.add(new T.Points(points,new T.PointsMaterial({vertexColors:true,size:1.45,sizeAttenuation:false,fog:false,transparent:true,opacity:.83,depthWrite:false})))
  const glints=new T.BufferGeometry()
  glints.setAttribute('position',new T.Float32BufferAttribute(crosses,3))
  stars.add(new T.LineSegments(glints,new T.LineBasicMaterial({color:0xffecd4,transparent:true,opacity:.64,fog:false,depthWrite:false})))
  scene.add(stars)
  return stars
}
