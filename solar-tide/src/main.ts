import * as T from 'three'
import { chime, startAudio, toggleSound, windSpeed } from './audio.ts'
import { course, Flight } from './flight.ts'
import { openBoard, resetRun } from './leaderboard.ts'
import { formatTime } from './score.ts'
import { createSurfer } from './surfer.ts'
import { createWorld } from './world.ts'

const element = (id: string): HTMLElement => document.getElementById(id)!
const canvas = element('view') as HTMLCanvasElement
const renderer = new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(48,1,.08,1700)
const world = createWorld(scene,renderer)
const surfer = createSurfer()
const pose = new T.Group()
scene.add(pose)
pose.add(surfer.board)
const exhaust = new T.SpriteMaterial({map:world.glow,color:0x41f4ff,blending:T.AdditiveBlending,depthWrite:false})
for(const side of [-1,1]) {
  const halo=new T.Sprite(exhaust)
  halo.position.set(side*.41,-.07,2.24)
  halo.scale.setScalar(1.45)
  surfer.board.add(halo)
}
const dashCount=210
const lines = new T.BufferGeometry()
const streaks = new T.BufferAttribute(new Float32Array(dashCount*6),3)
lines.setAttribute('position',streaks)
const dashMaterial = new T.LineBasicMaterial({color:0xfff6cf,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false})
const wind=new T.LineSegments(lines,dashMaterial)
wind.frustumCulled=false
scene.add(camera)
camera.add(wind)
const dust=new T.BufferGeometry()
const particles=new Float32Array(460*3)
for(let i=0;i<particles.length;i++) particles[i]=(Math.random()-.5)*66
dust.setAttribute('position',new T.BufferAttribute(particles,3))
const sparks=new T.Points(dust,new T.PointsMaterial({color:0xffd472,map:world.glow,size:.32,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
scene.add(sparks)

let screen: 'title' | 'flight' | 'pause' | 'guide' | 'finish' = 'title'
let flight = new Flight()
let time=0, launchTime=0, noticeUntil=0, distance=0
const keys=new Set<string>()
const stick=new T.Vector2()
const swipe=new T.Vector2()
const pixelsPerSecond=440
const maxSwipeSeconds=.23
let pointer: number | undefined, originX=0, originY=0
const controls={turn:0,climb:0,brake:false,boost:false}
const goal=new T.Vector3()
const cameraLagSeconds=.12
const chaseView={pitch:0,yaw:0,turn:0}
const hud={
  clock:element('clock'), count:element('count'), speed:element('speed'), mode:element('mode'), charge:element('charge'),
  target:element('target'), arrow:element('target').querySelector('span')!, range:element('target').querySelector('b')!,
  toast:element('toast'), tips:element('tips'), knob:element('stick').querySelector('i')!,
}
element('total').textContent=`/ ${course.length}`

function resize(): void {
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8))
  renderer.setSize(innerWidth,innerHeight,false)
  camera.aspect=innerWidth/innerHeight
  camera.updateProjectionMatrix()
}
resize()
window.addEventListener('resize',resize)

function releaseStick(): void {
  pointer=undefined
  stick.set(0,0)
  hud.knob.style.transform=''
}

function captureMouse(): void {
  if(!canvas.requestPointerLock || document.pointerLockElement || !matchMedia('(any-pointer: fine)').matches) return
  // Browsers can deny capture after Escape. Relative movement still works over the canvas.
  canvas.requestPointerLock()?.catch(()=>notify('Click the sky to capture the mouse'))
}

document.addEventListener('pointerlockchange',()=>{
  if(document.pointerLockElement===canvas) {
    if(screen!=='flight') document.exitPointerLock()
    else element('toolbar').hidden=true
  } else if(screen==='flight') display('pause')
})

window.addEventListener('mousemove',event=>{
  if(screen!=='flight' || event.target!==canvas) return
  const limit=pixelsPerSecond*maxSwipeSeconds
  swipe.x=T.MathUtils.clamp(swipe.x+event.movementX,-limit,limit)
  swipe.y=T.MathUtils.clamp(swipe.y-event.movementY,-limit,limit)
})

function display(next: typeof screen): void {
  screen=next
  document.body.dataset.screen=screen
  const flying=screen==='flight'
  const menu=screen==='title'
  element('title').hidden=!menu
  element('toolbar').hidden=flying ? document.pointerLockElement===canvas : !menu && screen!=='pause'
  element('pause').hidden=!flying
  element('hud').hidden=!flying
  element('panel').hidden=menu || flying
  element('heading').textContent=screen==='finish'?'Course complete':screen==='pause'?'Paused':'Flight guide'
  element('instructions').hidden=screen==='finish'
  element('finish').hidden=screen!=='finish'
  element('reset').hidden=screen!=='pause'
  element('accept').textContent=screen==='pause'?'Resume':screen==='finish'?'Fly again':'Set sail'
  keys.clear()
  releaseStick()
  swipe.set(0,0)
  if(flying) captureMouse()
  else {
    if(document.pointerLockElement===canvas) document.exitPointerLock()
    windSpeed(0)
  }
  if(document.activeElement instanceof HTMLElement) document.activeElement.blur()
}

// Snap on launch and course returns so the camera never sweeps across a teleport.
function followFlight(blend=1): void {
  chaseView.pitch=T.MathUtils.lerp(chaseView.pitch,flight.pitch,blend)
  chaseView.yaw=T.MathUtils.lerp(chaseView.yaw,flight.yaw,blend)
  chaseView.turn=T.MathUtils.lerp(chaseView.turn,flight.turn,blend)
}

function launch(): void {
  startAudio()
  chime([392,523.25,659.25,784])
  flight=new Flight()
  resetRun()
  followFlight()
  launchTime=time
  display('flight')
  notify('Fly through the golden rings')
}

function notify(message: string): void {
  hud.toast.textContent=message
  noticeUntil=time+2.6
}

function returnToCourse(): void {
  flight.returnToCourse()
  followFlight()
  display('flight')
  notify('Back on course')
}

function elapsedTenths(): number {
  return Math.floor(flight.elapsed*10)
}

function finish(): void {
  display('finish')
  chime([523,659,784,988,1047,1319])
  element('time').textContent=formatTime(elapsedTenths())
  const best=Number(localStorage.getItem('solar-tide-best'))
  if (!best || best>flight.elapsed) {
    localStorage.setItem('solar-tide-best',String(flight.elapsed))
    element('record').textContent='New best time'
  } else element('record').textContent=`Best time ${formatTime(Math.floor(best*10))}`
}

element('launch').onclick=launch
element('leaders').onclick=()=>openBoard()
element('post-time').onclick=()=>openBoard(elapsedTenths())
element('guide').onclick=()=>display('guide')
element('home').onclick=()=>display('title')
element('accept').onclick=()=>screen==='pause'?display('flight'):launch()
element('pause').onclick=()=>display('pause')
element('reset').onclick=returnToCourse
element('sound').onclick=()=>{
  const enabled=toggleSound()
  element('sound').setAttribute('aria-label',enabled?'Mute sound':'Enable sound')
  element('sound').querySelector('use')!.setAttribute('href',enabled?'#speaker':'#mute')
  if(enabled) chime([523,784])
}
window.addEventListener('keydown',event=>{
  if(event.ctrlKey || event.altKey || event.metaKey || event.repeat || element('leaderboard').matches('[open]')) return
  if(event.code==='Escape') {
    if(screen==='pause') display('flight')
    else if(screen==='flight') display('pause')
    else display('title')
    return
  }
  if(event.target instanceof HTMLButtonElement && ['Space','Enter'].includes(event.code) && screen!=='flight') return
  if(event.code==='Space' || event.code.startsWith('Arrow')) event.preventDefault()
  if(screen==='title' && ['Space','Enter'].includes(event.code)) return launch()
  if(screen!=='flight') return
  if(event.code==='KeyR') return returnToCourse()
  keys.add(event.code)
})
window.addEventListener('keyup',event=>keys.delete(event.code))
window.addEventListener('blur',()=>{if(screen==='flight') display('pause')})
for(const [id,key] of [['boost','Space'],['brake','ShiftLeft']]) {
  const button=element(id)
  button.onpointerdown=event=>{
    button.setPointerCapture(event.pointerId)
    keys.add(key)
  }
  button.onlostpointercapture=()=>keys.delete(key)
}
window.addEventListener('pointerdown',event=>{
  if(screen!=='flight' || pointer!==undefined || (event.target as Element).closest('button')) return
  if(event.pointerType==='mouse') return captureMouse()
  pointer=event.pointerId
  originX=event.clientX; originY=event.clientY
  const stickRect=element('stick').getBoundingClientRect()
  if(event.target instanceof Element && event.target.closest('#stick')) {
    originX=stickRect.x+stickRect.width/2; originY=stickRect.y+stickRect.height/2
    moveStick(event)
  }
})
function moveStick(event: PointerEvent): void {
  if(event.pointerId!==pointer) return
  const reach=event.pointerType==='touch'?47:108
  stick.set((event.clientX-originX)/reach,(originY-event.clientY)/reach).clampLength(0,1)
  hud.knob.style.transform=`translate(${stick.x*38}px,${-stick.y*38}px)`
}
window.addEventListener('pointermove',moveStick)
for(const type of ['pointerup','pointercancel'] as const) window.addEventListener(type,event=>{
  if(event.pointerId===pointer) releaseStick()
})

function axis(positive:string,arrow:string,negative:string,back:string,analog:number):number {
  return Number(keys.has(positive)||keys.has(arrow))-Number(keys.has(negative)||keys.has(back)) || analog
}

function advance(dt:number):void {
  // Consume a finite distance, not the pointer's displacement from a fixed origin.
  const travel=pixelsPerSecond*dt
  const turn=travel ? T.MathUtils.clamp(swipe.x/travel,-1,1) : 0
  const climb=travel ? T.MathUtils.clamp(swipe.y/travel,-1,1) : 0
  swipe.x=Math.abs(swipe.x)<=travel ? 0 : swipe.x-turn*travel
  swipe.y=Math.abs(swipe.y)<=travel ? 0 : swipe.y-climb*travel
  controls.turn=axis('KeyD','ArrowRight','KeyA','ArrowLeft',stick.x || turn)
  controls.climb=axis('KeyW','ArrowUp','KeyS','ArrowDown',stick.y || climb)
  controls.brake=keys.has('ShiftLeft')||keys.has('ShiftRight')
  controls.boost=keys.has('Space')
  const boosting=flight.boosting
  const event=flight.step(dt,controls,world.obstacles)
  followFlight(event==='return'?1:1-Math.exp(-dt/cameraLagSeconds))
  if(event==='finish') return finish()
  if(event==='ring') chime([523,784,1047])
  if(event==='return') {
    swipe.set(0,0)
    notify('Edge of the sky · returned to course')
  }
  if(event==='impact') {chime([110,82]); notify('Turn away or climb to clear the rocks')}
  if(!boosting && flight.boosting) chime([196,294,392])
  if(boosting && flight.exhausted) notify('Sail open · release boost to rearm')
  distance+=flight.speed*dt
  windSpeed(flight.speed)
}

function instruments():void {
  hud.count.textContent=String(flight.next)
  hud.clock.textContent=formatTime(elapsedTenths())
  hud.speed.textContent=String(Math.round(flight.speed))
  hud.charge.style.transform=`scaleX(${flight.charge})`
  hud.mode.textContent=flight.boosting?'Boost':flight.exhausted?'Recharging':flight.charge<1?'Charging':'Solar sail'
  hud.mode.parentElement!.style.color=flight.boosting?'#84ffff':'#ffda85'
  hud.toast.style.opacity=time<noticeUntil?'1':'0'
  hud.tips.hidden=time-launchTime>14
  goal.copy(course[flight.next].center)
  const meters=goal.distanceTo(flight.position)
  camera.worldToLocal(goal)
  const behind=goal.z>0
  const angle=behind ? (goal.x<0 ? Math.PI : 0) : Math.atan2(-goal.y,goal.x)
  goal.applyMatrix4(camera.projectionMatrix)
  const outside=behind || Math.abs(goal.x)>.83 || Math.abs(goal.y)>.78
  hud.target.hidden=!outside && meters<155
  if(hud.target.hidden) return
  if(outside) {
    const radius=Math.min(innerWidth*.41/Math.abs(Math.cos(angle)),innerHeight*.36/Math.abs(Math.sin(angle)))
    hud.target.style.left=`${innerWidth*.5+Math.cos(angle)*radius}px`
    hud.target.style.top=`${innerHeight*.5+Math.sin(angle)*radius}px`
  } else {
    hud.target.style.left=`${(goal.x+1)*50}%`
    hud.target.style.top=`${(1-goal.y)*50-8}%`
  }
  hud.arrow.style.transform=`rotate(${outside?angle:Math.PI/2}rad)`
  hud.range.textContent=`${Math.round(meters)} m`
}

function frameSurfer():void {
  const menu=screen==='title'||screen==='guide'
  const chase=menu?0:T.MathUtils.smoothstep(time-launchTime,0,1.25)
  const fold=menu?0:flight.fold, turn=menu?0:flight.turn
  const portrait=camera.aspect<=1
  const offset=portrait?0:Math.min(4.5,camera.aspect*1.14)
  const depth=portrait?Math.max(11.5,6.2/camera.aspect):8.45
  const mix=T.MathUtils.lerp
  const bob=.092*Math.sin(time*1.75)
  camera.fov=mix(48,(portrait?69:58)+fold*13,chase)
  camera.updateProjectionMatrix()
  camera.position.set(0,14,0)
  camera.rotation.set(-.074,0,0,'YXZ')
  if(!menu) {
    camera.rotation.set(mix(-.074,chaseView.pitch-.112,chase),-chaseView.yaw*chase,-chaseView.turn*.095*chase,'YXZ')
    camera.position.set(.57,2.78,9.35+fold*.34).applyQuaternion(camera.quaternion).multiplyScalar(chase).add(flight.position)
  }
  pose.position.set(offset,portrait?-2.85+bob:-2.13+bob,-depth).applyQuaternion(camera.quaternion).multiplyScalar(1-chase)
  if(menu) pose.position.add(camera.position)
  else pose.position.add(flight.position)
  pose.rotation.set(mix(.29+.035*Math.sin(time*1.62),flight.pitch,chase),mix(1.99,-flight.yaw,chase),mix(-.075+.04*Math.sin(time*1.14),-turn*.59,chase),'YXZ')
  surfer.animate(time,fold,turn,chase,menu?1:flight.charge,flight.boosting)
  surfer.board.position.y=chase*(bob+flight.impact*.09*Math.sin(time*70))
  wind.visible=!menu
  if(!menu) {
    dashMaterial.opacity=.22+fold*.65
    for(let i=0;i<dashCount;i++) {
      const angle=i*2.4, radius=2.4+(i*71%139)*.118
      const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius,z=-((i*31-distance)%53+53)%53
      streaks.setXYZ(i*2,x,y,z)
      streaks.setXYZ(i*2+1,x,y,z-.24-fold*4)
    }
    streaks.needsUpdate=true
  }
  sparks.position.copy(camera.position)
  sparks.rotation.y=time*.022
  world.animate(camera,time,menu?-1:flight.next)
  if(screen==='flight') instruments()
}

let last=performance.now()
function draw(now:number):void {
  const dt=Math.min(.06,Math.max(0,(now-last)/1000))
  last=now
  if(screen!=='pause' && screen!=='finish') time+=dt
  if(screen==='flight') advance(dt)
  frameSurfer()
  renderer.render(scene,camera)
}
renderer.setAnimationLoop(draw)
