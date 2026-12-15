import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const brass = 0xe18b32, gold = 0xffd575, ink = 0x1b1b32, leather = 0x652e29
const teal = 0x087c89, cyan = 0x6affff, coral = 0xed3927, cream = 0xffe4ae
const fur = 0x875457, mask = 0x331f32
const up = new T.Vector3(0, 1, 0)
const V = T.Vector3
type Point = [number, number, number]

// Bake the rigid parts once. The pilot, rig, scarf and exhaust move independently.
class Parts {
  private surfaces: T.BufferGeometry[] = []
  private lights: T.BufferGeometry[] = []

  add(shape: T.BufferGeometry, color: number, position: Point, rotation: Point = [0, 0, 0], lit = false): void {
    const geometry = shape.index ? shape.toNonIndexed() : shape
    geometry.deleteAttribute('uv')
    geometry.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rotation)))
    geometry.translate(...position)
    const tint = new T.Color(color)
    const colors = new Float32Array(geometry.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i)
    geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
    if (lit) this.lights.push(geometry)
    else this.surfaces.push(geometry)
  }

  oval(color: number, position: Point, size: Point, rotation?: Point, lit = false): void {
    this.add(new T.SphereGeometry(1, 16, 12).scale(...size), color, position, rotation, lit)
  }

  rod(color: number, start: Point, end: Point, width: number, tip = width, lit = false): void {
    const offset = new V(...end).sub(new V(...start))
    const geometry = new T.CylinderGeometry(tip, width, offset.length(), 12)
    const center = offset.clone().multiplyScalar(.5).add(new V(...start))
    geometry.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, offset.normalize()))
    this.add(geometry, color, center.toArray(), undefined, lit)
  }

  curve(color: number, points: Point[], width: number, lit = false): void {
    const path = new T.CatmullRomCurve3(points.map(p => new V(...p)))
    this.add(new T.TubeGeometry(path, 24, width, 7, false), color, [0, 0, 0], undefined, lit)
  }

  build(): T.Group {
    const group = new T.Group()
    if (this.surfaces.length) group.add(new T.Mesh(mergeGeometries(this.surfaces), new T.MeshPhongMaterial({ vertexColors: true, shininess: 19, specular: 0x29202a })))
    if (this.lights.length) group.add(new T.Mesh(mergeGeometries(this.lights), new T.MeshBasicMaterial({ vertexColors: true })))
    return group
  }
}

function deck(): T.Group {
  const hull = new Parts()
  const sections: Point[] = [[.025,.32,-2.65],[.25,.19,-2.25],[.43,.05,-1.52],[.47,0,-.6],[.43,0,.54],[.48,.04,1.45],[.34,.085,1.91]]
  for (let i = 1; i < sections.length; i++) {
    const [a,h,z] = sections[i-1], [b,k,w] = sections[i]
    const slope = -Math.atan2(k-h,w-z)
    for (const [y,thickness,color] of [[-.15,.18,ink],[-.08,.075,brass],[-.03,.07,leather]] as const) {
      const plank = new T.BoxGeometry(2, thickness, Math.hypot(k-h,w-z)+.008)
      const p = plank.attributes.position
      for (let j=0; j<p.count; j++) p.setX(j,p.getX(j)*(p.getZ(j)<0?a:b))
      plank.computeVertexNormals()
      hull.add(plank,color,[0,(h+k)/2+y,(z+w)/2],[slope,0,0])
    }
  }
  for (const s of [-1,1]) {
    hull.curve(gold, sections.map(([x,y,z]) => [s*x,y,z]),.028)
    hull.curve(cyan, sections.map(([x,y,z]) => [s*x,y-.155,z]),.018,true)
    hull.curve(brass, sections.map(([,y,z]) => [s*.09,y+.01,z]),.012)
    const x = s*.41
    hull.rod(ink,[x,-.11,.59],[x,-.07,1.99],.105,.18)
    for (const z of [1.03,1.28,1.71,1.96]) hull.rod(brass,[x,-.07,z-.06],[x,-.07,z],.19)
    hull.rod(teal,[x,-.07,1.31],[x,-.07,1.68],.176)
    hull.rod(cyan,[x,-.07,1.97],[x,-.07,2.035],.148,.128,true)
    hull.rod(0xffffff,[x,-.07,2.04],[x,-.07,2.1],.082,.06,true)
    hull.rod(brass,[x,-.06,1.24],[s*.72,.3,2.12],.09,.015)
    hull.rod(teal,[x,-.12,1.19],[s*.69,.21,2.02],.12,.032)
  }
  hull.oval(ink,[0,-.22,.85],[.31,.21,.97])
  hull.rod(brass,[0,-.21,1.56],[0,-.21,1.83],.19,.24)
  hull.rod(cyan,[0,-.21,1.83],[0,-.21,1.88],.18,.17,true)
  hull.oval(brass,[0,.07,-.86],[.29,.16,.29])
  hull.oval(teal,[0,.17,-.86],[.18,.12,.18])
  hull.oval(gold,[0,.28,-2.46],[.125,.08,.24],[.24,0,0])
  return hull.build()
}

function pilot(): {rider: T.Group; face: T.Group} {
  const body = new Parts()
  for (const s of [-1,1]) {
    const foot: Point = [-.11,.17,s*.53]
    const knee: Point = [-.45,.52,s*.45-.19]
    body.oval(ink,[-.11,.081,s*.53],[.31,.079,.146],[0,-.45,0])
    body.oval(leather,foot,[.29,.14,.14],[0,-.45,0])
    body.rod(0x39283a,foot,knee,.135,.121)
    body.rod(leather,foot,[-.35,.43,s*.45-.14],.146,.158)
    body.rod(brass,[-.27,.35,s*.45-.09],[-.31,.39,s*.45-.12],.161)
    body.oval(ink,knee,[.141,.139,.138])
    body.rod(ink,knee,[-.28,.8,s*.13],.139,.19)
  }
  body.oval(ink,[-.28,.79,0],[.245,.224,.265])
  body.rod(teal,[-.28,.81,0],[-.44,1.39,-.16],.31,.24)
  body.rod(leather,[-.306,.9,-.02],[-.33,.98,-.045],.307,.301)
  body.oval(gold,[-.552,.895,-.13],[.053,.058,.081])
  body.oval(teal,[-.42,1.29,-.13],[.256,.261,.345])
  body.rod(leather,[-.62,1.4,.045],[-.5,1,-.235],.053)
  body.oval(gold,[-.59,1.2,-.1],[.05,.075,.066])
  // One hand on the wishbone, the other extended for balance.
  for (const s of [-1,1]) {
    const shoulder: Point = [-.43,1.31,-.13+s*.23]
    const elbow: Point = s<0 ? [-.54,1.09,-.63] : [-.69,1.16,.43]
    const glove: Point = s<0 ? [-.16,1.25,-.76] : [-.88,1.29,.76]
    body.oval(teal,shoulder,[.171,.158,.15])
    body.rod(teal,shoulder,elbow,.152,.115)
    body.oval(ink,elbow,[.116,.116,.116])
    body.rod(leather,elbow,glove,.124,.091)
    const cuff = new V(...elbow).lerp(new V(...glove),.72)
    body.rod(brass,cuff.toArray(),cuff.lerp(new V(...glove),.42).toArray(),.112)
    body.oval(mask,glove,[.127,.115,.131])
    body.oval(leather,[glove[0]-.05,glove[1]+.083,glove[2]-.048],[.066,.068,.06])
  }
  const tail = new T.CatmullRomCurve3([new V(-.23,.82,.18),new V(-.05,.6,.77),new V(-.14,.64,1.28),new V(-.24,1.02,1.77)])
  for (let i=0; i<36; i++) {
    const t=i/36, r=.092+.096*Math.sin(t*Math.PI*.88)
    body.rod(Math.floor(t*5)%2 ? fur : mask,tail.getPoint(t).toArray(),tail.getPoint((i+1)/36).toArray(),r,r+.004)
  }
  body.oval(mask,tail.getPoint(1).toArray(),[.13,.15,.14])
  body.oval(coral,[-.48,1.48,-.19],[.329,.153,.365])
  body.oval(0xff5a29,[-.46,1.535,-.16],[.31,.105,.36])
  const rider = body.build()
  const head = new Parts()
  head.oval(fur,[0,0,0],[.4,.41,.48])
  for (const s of [-1,1]) {
    head.oval(mask,[.03,.315,s*.339],[.123,.247,.157],[s*.51,0,0])
    head.oval(0xe68b72,[-.056,.332,s*.35],[.065,.164,.101],[s*.51,0,0])
    head.oval(cream,[-.185,-.116,s*.21],[.232,.19,.274],[s*.3,0,0])
    head.oval(mask,[-.295,.004,s*.218],[.14,.158,.241],[s*.23,s*.34,0])
    head.oval(0x150f20,[-.414,.013,s*.184],[.047,.093,.066])
    head.oval(0xffffe6,[-.455,.049,s*.177],[.015,.026,.02],undefined,true)
    head.oval(cream,[-.35,.144,s*.195],[.035,.029,.098],[-s*.27,0,0])
    head.oval(leather,[.038,.147,s*.428],[.16,.13,.057])
    head.oval(brass,[.038,.147,s*.473],[.076,.076,.024])
    const tilt: Point = [0,s*.35,-.61]
    head.oval(leather,[-.221,.283,s*.176],[.096,.176,.193],tilt)
    head.oval(gold,[-.256,.309,s*.18],[.086,.151,.17],tilt)
    head.oval(0x133450,[-.29,.338,s*.19],[.069,.135,.145],tilt)
    head.oval(0x48dbe3,[-.319,.368,s*.198],[.054,.1,.12],tilt)
    head.oval(0xfff6d3,[-.333,.413,s*.158],[.028,.021,.06],tilt,true)
  }
  head.oval(cream,[-.351,-.126,0],[.182,.143,.2])
  head.oval(ink,[-.505,-.074,0],[.079,.062,.093])
  const face = head.build()
  face.position.set(-.525,1.85,-.24)
  face.rotation.set(0,-.62,-.11)
  rider.add(face)
  return {rider,face}
}

function solarFabric(): T.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')!
  const sunset = c.createLinearGradient(0,0,600,960)
  for (const [stop, color] of [[0,'#fffca5'],[.23,'#ffcc37'],[.6,'#ff8a19'],[1,'#ed321d']] as const) sunset.addColorStop(stop,color)
  c.fillStyle = sunset
  c.fillRect(0,0,1024,1024)
  for (let row=0; row<6; row++) {
    const y=row*1024/6
    const shade=c.createLinearGradient(0,y,0,y+171)
    shade.addColorStop(0,'#9b2c0666'); shade.addColorStop(.17,'#fff29918'); shade.addColorStop(.82,'#fff49b42'); shade.addColorStop(1,'#fff9a11c')
    c.fillStyle=shade; c.fillRect(0,y,1024,171)
  }
  c.strokeStyle='#ffe489'; c.lineWidth=7
  c.strokeRect(27,18,970,988)
  c.strokeStyle='#98200f88'; c.lineWidth=3
  c.strokeRect(40,25,944,974)
  c.translate(457,548); c.scale(1.33,1)
  c.fillStyle='#fff3a8'; c.strokeStyle='#fff3a8'
  for (const radius of [116,129]) {
    c.lineWidth=radius===116?8:3
    c.beginPath(); c.arc(0,0,radius,0,Math.PI*2); c.stroke()
  }
  for (let i=0;i<16;i++) {
    c.rotate(Math.PI/8)
    const r=i%4===3?232:i%2?167:99
    c.beginPath(); c.moveTo(-15,-62); c.lineTo(0,-r); c.lineTo(15,-62); c.fill()
  }
  c.beginPath(); c.arc(0,0,48,0,Math.PI*2); c.fill()
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}

function sailPoint(u: number, v: number): Point {
  const sweep = Math.sin(Math.PI*v)
  const billow = Math.sin(Math.PI*u)
  return [.16*v+.52*u*(1-v)+billow*(.23+.052*Math.sin(v*Math.PI*6))*(1-v), .78+3.94*v+.44*u*(1-v), .29+1.38*v+u*(3.12*(1-v)+.64*sweep+.06)]
}

function solarCells(): T.ShaderMaterial {
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{ fabric:{value:solarFabric()}, charge:{value:1}, clock:{value:0}, charging:{value:false} },
    vertexShader:`
      varying vec2 panel;
      varying vec2 cloth;
      void main() {
        panel=uv;
        // Local dimensions keep the cells hexagonal as the sail narrows.
        cloth=position.zy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D fabric;
      uniform float charge, clock;
      uniform bool charging;
      varying vec2 panel;
      varying vec2 cloth;
      void main() {
        vec2 p=cloth/.245;
        vec2 repeatSize=vec2(1.,1.73205);
        vec2 a=mod(p,repeatSize)-repeatSize*.5;
        vec2 b=mod(p+repeatSize*.5,repeatSize)-repeatSize*.5;
        vec2 local=dot(a,a)<dot(b,b)?a:b;
        vec2 cell=p-local;
        vec2 q=abs(local);
        float edge=.5-max(q.x,dot(q,vec2(.5,.866025)));
        float aa=max(.001,fwidth(p.x)+fwidth(p.y))*.38;
        float seam=1.-smoothstep(.022-aa,.022+aa,edge);
        float phase=dot(cell,vec2(2.31,1.79));
        vec3 color=texture2D(fabric,panel).rgb*(.95+.05*sin(phase));
        float lit=charge>=1.?1.:smoothstep(-.012,.012,charge-panel.y);
        color*=mix(vec3(.39,.23,.34),vec3(1.),lit);
        color=mix(color,vec3(1.,.82,.32),seam*(.22+.34*lit));
        if(charging) {
          float wave=charge-panel.y+.012*sin(phase+clock*2.);
          float glint=.5+.5*cos(phase-clock*3.2);
          float front=exp(-abs(wave)*24.);
          color+=vec3(1.,.83,.36)*(front*(.56+glint+seam)+lit*glint*glint*(.12+.48*seam));
        }
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
}

function rig(material: T.ShaderMaterial): T.Group {
  const spars = new Parts()
  spars.rod(ink,[0,0,0],[.16,4.79,1.69],.069,.029)
  spars.rod(brass,[0,0,0],[.02,.74,.257],.095,.071)
  spars.rod(brass,[.16,4.57,1.62],[.16,4.91,1.73],.053,.021)
  spars.oval(0xfff9ba,[.16,4.87,1.72],[.051,.077,.051],undefined,true)
  const fabric = new T.PlaneGeometry(1,1,32,48)
  const uv=fabric.attributes.uv
  for (let i=0;i<uv.count;i++) fabric.attributes.position.setXYZ(i,...sailPoint(uv.getX(i),uv.getY(i)))
  for (let i=0;i<=6;i++) {
    const v=i/6
    const rib: Point[]=[]
    for(let j=0;j<=12;j++) rib.push(sailPoint(j/12,v))
    spars.curve(i===0?ink:brass,rib,i===0?.045:.013)
    spars.oval(gold,rib[0],[.069,.06,.067])
    spars.oval(brass,rib[12],[.044,.044,.044])
  }
  const leech: Point[]=[]
  for(let j=0;j<=24;j++) leech.push(sailPoint(1,j/24))
  spars.curve(ink,leech,.031)
  spars.curve(gold,leech.map(([x,y,z])=>[x-.022,y,z+.016]),.014,true)
  spars.rod(brass,[0,0,0],leech[0],.013)
  const group=spars.build()
  group.add(new T.Mesh(fabric,material))
  return group
}

export function createSurfer() {
  const cells=solarCells()
  const board=deck(), sail=rig(cells)
  const {rider,face}=pilot()
  const handle=new T.Mesh(new T.CylinderGeometry(.039,.049,1,10),new T.MeshPhongMaterial({color:brass}))
  const grip=new V(), span=new V()
  board.add(handle)
  const scarf=new T.PlaneGeometry(1,1,22,1)
  const ribbon=new T.Mesh(scarf,new T.MeshPhongMaterial({color:coral,side:T.DoubleSide}))
  ribbon.frustumCulled=false
  const jets = new T.Group()
  const flame = new T.ConeGeometry(.134,1,16).rotateX(Math.PI/2).translate(0,0,.5)
  for(const s of [-1,1]) {
    const jet = new T.Mesh(flame,new T.MeshBasicMaterial({color:cyan,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}))
    jet.position.set(s*.41,-.07,0)
    jets.add(jet)
  }
  jets.position.z=2.04
  sail.position.set(0,.11,-.86)
  board.add(sail,rider,ribbon,jets)
  return {board, animate(time: number, fold: number, turn: number, chase: number, charge: number, boosting: boolean): void {
    cells.uniforms.clock.value=time
    cells.uniforms.charge.value=charge
    cells.uniforms.charging.value=!boosting && charge<1
    // The battens gather against the mast before it pivots down onto the deck.
    const gather = Math.min(1,fold*1.65)
    const lower = Math.max(0,(fold-.26)/.74)
    sail.scale.set(1-.89*gather,1-.52*lower,1-.92*gather)
    sail.rotation.order='YXZ'
    sail.rotation.set(1.52*lower,-.09+.76*chase*(1-lower)+.035*Math.sin(time*1.3),-.13-.28*chase*(1-lower))
    rider.scale.y=1-.26*fold+.012*Math.sin(time*2.7)
    rider.rotation.set(-.12-fold*.14,0,turn*.18)
    face.rotation.y=-.62-.54*chase
    grip.set(-.16,1.25,-.76).multiply(rider.scale).applyQuaternion(rider.quaternion)
    span.set(0,1.08,.38).multiply(sail.scale).applyQuaternion(sail.quaternion).add(sail.position).sub(grip)
    handle.position.copy(grip).addScaledVector(span,.5)
    handle.scale.y=span.length()
    handle.quaternion.setFromUnitVectors(up,span.normalize())
    const uv=scarf.attributes.uv, position=scarf.attributes.position
    for(let i=0;i<uv.count;i++) {
      const u=uv.getX(i), edge=uv.getY(i)-.5
      position.setXYZ(i,-.49-.29*u+.06*Math.sin(11*u-time*4), 1.49+u*(.29+.14*Math.sin(9*u-time*6))+edge*(.19-.1*u), .05+u*(1.53+fold*.6))
    }
    ribbon.scale.copy(rider.scale)
    ribbon.quaternion.copy(rider.quaternion)
    position.needsUpdate=true
    scarf.computeVertexNormals()
    jets.scale.z=(.68+fold*2.7)*(.92+.08*Math.sin(time*46))
  }}
}
