import * as THREE from 'three'
import { animateActor, getShotOrigin, makeActor } from './actors.ts'
import { buildMesh, geo, part, xform } from './actor-kit.ts'
import { bearing, clamp, distance, offset, randomStream, sites, tau } from './basin.ts'
import type { Point } from './basin.ts'
import { fieldSeconds } from './expedition.ts'
import type { Expedition, Signal } from './expedition.ts'
import { height } from './sand.ts'

const direction = new THREE.Vector3()
const axis = new THREE.Vector3(0,1,0)
const center = new THREE.Vector3()
const tracerGeometry = new THREE.CylinderGeometry(1,1,1,6)
const tracerMaterial = new THREE.MeshBasicMaterial({color:0x8efffc, transparent:true})
const particle = new THREE.Object3D()

const cachePaint = new THREE.MeshLambertMaterial({vertexColors:true})
const recoveryRadius = 18.6

function debrisRack(index: number): THREE.Mesh {
  const color = [0xad6335,0xb8a98b,0x657977][index]
  const rack = [
    part(geo.box(1.44,.29,.96),xform(0,.06,0),0x483936),
    part(geo.box(1.32,.38,.85),xform(0,.32,0),color),
    part(geo.box(1.18,.19,.68),xform(0,.55,0),0x303638),
    part(geo.box(.45,.33,.34),xform(0,.74,0),0x69504a),
    part(geo.box(.49,.068,.36),xform(0,.91,0),0xd29150),
  ]
  for (const side of [-1,1]) {
    rack.push(
      part(geo.box(.09,.59,.96),xform(side*.53,.31,0),0x494542),
      part(geo.cyl(.118,.118,.64,10),xform(side*.41,.65,0,Math.PI/2),0x9a8364),
      part(geo.box(.072,.36,.38),xform(side*.135,.75,0),0xecdaa2),
    )
  }
  return buildMesh(rack,cachePaint)
}

export class Field {
  private workers = Array.from({length:3},(_, i) => makeActor('salvager',i))
  private salvage = Array.from({length:3},(_,i) => debrisRack(i))
  readonly crewCenter = new THREE.Vector3()
  private attackers = {
    raider: Array.from({length:3},(_,i) => makeActor('raider',i)),
    patrol: Array.from({length:4},(_,i) => makeActor('patrol',i)),
  }
  private beams = Array.from({length:5},() => ({
    ray:new THREE.Mesh(tracerGeometry,tracerMaterial.clone()),
    heat:0,
  }))
  private nextBeam = 0
  private sparkles = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.095),new THREE.MeshBasicMaterial({color:0xffe49a}),96)
  private random = randomStream(169)
  private sparks = Array.from({length:96},() => ({ velocity:new THREE.Vector3(), start:new THREE.Vector3(), age:1 }))
  private nextSpark = 0
  private welding = 0

  constructor(scene: THREE.Scene) {
    for (const actor of [...this.workers,...this.salvage,...this.attackers.raider,...this.attackers.patrol]) {
      actor.visible = false
      scene.add(actor)
    }
    for (const {ray} of this.beams) {
      ray.visible = false
      scene.add(ray)
    }
    this.sparkles.frustumCulled = false
    scene.add(this.sparkles)
  }

  private spray(x: number, y: number, z: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const p = this.sparks[this.nextSpark]
      this.nextSpark = (this.nextSpark+1)%this.sparks.length
      p.age = 0
      p.start.set(x,y,z)
      p.velocity.set(this.random()*9-4.5,this.random()*5+1,this.random()*9-4.5)
    }
  }

  fire(game: Expedition, signal: Signal): void {
    if (!signal.point || (signal.cue !== 'pulse' && signal.cue !== 'enemy')) return
    const {x,z} = signal.point
    const {ray} = this.beams[this.nextBeam]
    const friendly = signal.cue === 'pulse'
    const deck = height(game.book.x,game.book.z)+9.2
    const impact = height(x,z)+1.65
    const bearingTo = bearing(game.book,signal.point)
    const start = offset(game.book,bearingTo,!friendly && game.protected ? 10 : 0)
    center.set(start.x,deck,start.z)
    if (signal.shooter) getShotOrigin(this.attackers[signal.shooter.kind][signal.shooter.index],direction)
    else direction.set(x,impact,z)
    direction.sub(center)
    ray.scale.set(.104,direction.length(),.104)
    ray.position.copy(center).addScaledVector(direction,.5)
    ray.quaternion.setFromUnitVectors(axis,direction.normalize())
    ray.material.color.set(friendly ? 0x89fff6 : 0xff6a32)
    ray.visible = true
    this.beams[this.nextBeam].heat = 1
    this.nextBeam = (this.nextBeam+1)%this.beams.length
    if (friendly) this.spray(x,impact,z,21)
    else this.spray(start.x,deck,start.z,16)
  }

  private work(game: Expedition, dt: number): void {
    const site = sites[game.field]
    const working = game.phase === 'excavate' || game.phase === 'defend'
    const walkingHome = game.phase === 'return'
    const forward = bearing(game.book,site)
    const range = distance(game.book,site)
    const distanceToEdge = Math.abs(Math.cos(forward-game.book.heading)) * 3.4 + 5.25
    this.welding -= dt
    for (let i = 0; i < this.workers.length; i++) {
      const actor = this.workers[i]
      const t = working ? 1 : clamp((game.elapsed-.24*i)/(fieldSeconds-.48),0,1)
      const advance = walkingHome ? 1-t : t
      const route = distanceToEdge + (range-distanceToEdge-recoveryRadius)*advance
      const travel = offset(game.book,forward,route)
      const lane = offset(travel,forward+Math.PI*.5,(i-1)*(1.1+.72*advance))
      actor.position.set(lane.x,height(lane.x,lane.z),lane.z)
      if (i === 1) this.crewCenter.copy(actor.position)
      const pile = this.salvage[i]
      const work = offset(offset(site,forward,1-recoveryRadius),forward+Math.PI*.5,(i-1)*1.82)
      pile.position.set(work.x,height(work.x,work.z),work.z)
      pile.rotation.y = -forward
      pile.scale.y = walkingHome ? .58 : 1
      pile.visible = true
      actor.rotation.y = -forward + (walkingHome ? Math.PI : 0)
      actor.visible = working || (walkingHome ? t < 1 : t > 0)
      animateActor(actor,game.time+i*.45,working ? 'work' : walkingHome ? 'carry' : 'walk')
      if (working && this.welding <= 0) this.spray(lane.x+Math.sin(forward),actor.position.y+.5,lane.z-Math.cos(forward),4)
    }
    if (this.welding <= 0) this.welding = .21
  }

  update(game: Expedition, dt: number): void {
    const crewOut = game.phase === 'outbound' || game.phase === 'excavate' || game.phase === 'return' || game.phase === 'defend'
    if (crewOut) this.work(game,dt)
    else {
      for (const actor of this.workers) actor.visible = false
      for (const pile of this.salvage) pile.visible = false
    }
    for (const actor of this.attackers.patrol) actor.visible = false
    for (const actor of this.attackers.raider) actor.visible = false
    for (const enemy of game.opponents) {
      const actor = this.attackers[enemy.kind][enemy.index]
      actor.visible = enemy.escaped < 2.5
      if (!actor.visible) continue
      actor.position.set(enemy.x,height(enemy.x,enemy.z),enemy.z)
      actor.scale.setScalar(enemy.kind === 'raider' ? 1.65 : 1.25)
      actor.rotation.y = -bearing(enemy,game.book) + (enemy.health ? 0 : Math.PI)
      const firing = enemy.sinceShot < .6 && enemy.health > 0
      animateActor(actor,firing ? enemy.sinceShot : game.time,!enemy.health ? 'flee' : firing ? 'attack' : enemy.range > 30 ? 'walk' : 'idle')
      actor.rotation.z = Math.sin(enemy.struck*11)*.17
    }
    for (const beam of this.beams) {
      if (beam.heat <= 0) continue
      beam.heat -= dt*5
      beam.ray.material.opacity = Math.max(0,beam.heat)
      beam.ray.visible = beam.heat > 0
    }
    let index = 0
    for (const p of this.sparks) {
      if (p.age >= .65) continue
      p.age += dt
      particle.position.copy(p.start).addScaledVector(p.velocity,p.age)
      particle.position.y -= p.age*p.age*10
      particle.scale.setScalar(Math.max(0,1-p.age/.65))
      particle.updateMatrix()
      this.sparkles.setMatrixAt(index++,particle.matrix)
    }
    this.sparkles.count = index
    if (index) this.sparkles.instanceMatrix.needsUpdate = true
  }
}

// Sailbirds ride a thermal above each of the interior wrecks.
export class Flock {
  private wings: THREE.InstancedMesh
  private currents: Point[]

  constructor(scene: THREE.Scene) {
    this.currents = [sites[0],sites[1],sites[3]]
    const feather = new THREE.BufferGeometry()
    feather.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-.4, 2.13,0,.66, .37,0,.52, 0,0,-.4, .37,0,.52, 0,0,.76],3))
    this.wings = new THREE.InstancedMesh(feather,new THREE.MeshBasicMaterial({color:0x523a3f,side:THREE.DoubleSide}),this.currents.length*14)
    this.wings.frustumCulled = false
    scene.add(this.wings)
  }

  update(time: number): void {
    let index = 0
    for (const site of this.currents) {
      for (let i = 0; i < 7; i++) {
        const angle = time*(.135+i*.007)+i*.53
        const radius = 31+Math.sin(i*12)*13
        particle.position.set(site.x+Math.cos(angle)*radius,height(site.x,site.z)+27+Math.sin(angle+i)*6+i,site.z+Math.sin(angle)*radius)
        for (const side of [-1,1]) {
          const beat = Math.max(0,Math.sin(angle*3))*Math.sin(time*5+i*tau/7)*.52
          particle.rotation.set(.03,Math.PI-angle,.27+side*(.12+beat),'YXZ')
          particle.scale.set(side,1,1)
          particle.updateMatrix()
          this.wings.setMatrixAt(index++,particle.matrix)
        }
      }
    }
    this.wings.instanceMatrix.needsUpdate = true
  }
}
