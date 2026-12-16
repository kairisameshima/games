import * as T from 'three'
import { box, canvasMap, cylinder, egg, group, light, mesh, ring, shadow, turn, type Parent } from './shapes.ts'
import { clamp } from './game.ts'
import type { Loadout } from './progression.ts'

const vanilla = '#fff2d5'
const oak = '#bd6841'
const maple = '#eb9a57'
const red = '#dc4a39'
const mint = '#5bbdb0'
const counterY = -1.06

function kitten(parent: Parent, x: number, y: number, z: number): void {
  const cat = group(parent, x, y, z)
  cat.rotation.y = 0.27
  const orange = '#f68d36'
  const stripe = '#bb5627'
  const ink = '#452332'
  shadow(cat, 0, 0.01, 0, 1.4, 0.8)
  egg(cat, orange, 0, 0.4, 0, 0.49, 0.5, 0.39)
  egg(cat, vanilla, 0, 0.36, 0.18, 0.36, 0.43, 0.32)
  const head = group(cat, 0, 0.94, 0.12)
  head.rotation.z = -0.11
  head.rotation.x = 0.16
  egg(head, orange, 0, 0, 0, 0.61, 0.51, 0.51)
  egg(head, vanilla, 0, -0.17, 0.15, 0.54, 0.35, 0.43)
  for (const sign of [-1, 1]) {
    const ear = group(head, sign * 0.39, 0.38, 0)
    ear.rotation.z = -sign * 0.32
    cylinder(ear, orange, 0, 0, 0, 0.045, 0.56, 5, 0.28)
    cylinder(ear, '#f19283', 0, -0.015, 0.094, 0.02, 0.38, 5, 0.18)
    egg(head, ink, sign * 0.25, 0, 0.469, 0.062, 0.083, 0.05)
    egg(head, '#fffefa', sign * 0.25 - 0.012, 0.034, 0.514, 0.019)
    egg(head, '#f68e7a', sign * 0.36, -0.095, 0.458, 0.076, 0.036, 0.025)
    egg(cat, vanilla, sign * 0.27, 0.095, 0.36, 0.166, 0.116, 0.2)
    mesh(head, new T.TorusGeometry(0.056, 0.013, 5, 8, Math.PI), ink, sign * 0.055, -0.15, 0.573).rotation.z = Math.PI
    for (let j = 0; j < 2; j++) {
      box(head, '#754027', sign * 0.54, -0.13 - j * 0.09, 0.36, 0.29, 0.014, 0.014).rotation.z = sign * (0.07 - j * 0.24)
    }
  }
  egg(head, '#893834', 0, -0.118, 0.573, 0.053, 0.036, 0.032)
  for (let i = -1; i <= 1; i++) {
    egg(head, stripe, i * 0.14, 0.34, 0.338, 0.046, 0.16 - Math.abs(i) * 0.04, 0.046).rotation.x = -0.69
  }
  const tail = new T.CatmullRomCurve3([new T.Vector3(-0.3, 0.17, 0), new T.Vector3(-0.77, 0.14, 0), new T.Vector3(-0.84, 0.43, 0), new T.Vector3(-0.73, 0.57, 0)])
  mesh(cat, new T.TubeGeometry(tail, 12, 0.093, 8), orange)
  egg(cat, vanilla, -0.74, 0.57, 0, 0.105)
}

function plant(parent: Parent, x: number, y: number, z: number, size: number, flowers: boolean): void {
  const pot = group(parent, x, y, z)
  pot.scale.setScalar(size)
  shadow(pot, 0, 0.012, 0, 1.15, 1)
  cylinder(pot, flowers ? mint : '#df6542', 0, 0.27, 0, 0.4, 0.54, 12, 0.31)
  cylinder(pot, flowers ? '#83d4bf' : '#f98d5e', 0, 0.48, 0, 0.44, 0.13, 12)
  cylinder(pot, '#513325', 0, 0.55, 0, 0.38, 0.02)
  for (let i = 0; i < 17; i++) {
    const leaf = group(pot, 0, 0.56, 0)
    leaf.rotation.y = i * 2.4
    const tilt = 0.16 + i * 0.084
    egg(leaf, ['#4e903b', '#a3c739', '#72b446', '#418455'][i % 4], 0, Math.cos(tilt) * 0.43, Math.sin(tilt) * 0.43, 0.195, 0.52, 0.11, true).rotation.x = tilt
  }
  if (!flowers) return
  for (let i = -1; i <= 1; i++) {
    const bloom = group(pot, i * 0.38, 1.56 - Math.abs(i) * 0.23, i * 0.16)
    cylinder(bloom, '#639237', 0, -0.36, 0, 0.025, 0.72)
    bloom.rotation.y = i * 0.37
    for (let j = 0; j < 8; j++) {
      const petal = group(bloom)
      petal.rotation.z = j * Math.PI / 4
      egg(petal, vanilla, 0, 0.18, 0, 0.082, 0.139, 0.075)
    }
    egg(bloom, '#ffad19', 0, 0, 0.08, 0.134)
  }
}

function breakfast(parent: Parent, x: number, z: number): void {
  const plate = group(parent, x, counterY, z)
  shadow(plate, 0, 0.012, 0, 2.7, 2.4, 0.64)
  turn(plate, vanilla, [[0, 0.03], [0.76, 0.03], [1.17, 0.16], [1.18, 0.21], [1.12, 0.23], [0.81, 0.14], [0, 0.14]])
  ring(plate, '#4ba3ae', 0, 0.226, 0, 1.1, 0.018)
  shadow(plate, 0, 0.15, 0, 1.88, 1.88)
  for (let i = 0; i < 4; i++) {
    const cake = group(plate, 0.036 * Math.cos(i * 4), 0.14 + i * 0.177, -0.05 + 0.04 * Math.sin(i * 2))
    turn(cake, '#ffbd57', [[0, 0], [0.66, 0], [0.74, 0.05], [0.75, 0.11], [0.69, 0.17], [0, 0.18]], 22)
    cylinder(cake, '#c96120', 0, 0.166, 0, 0.685, 0.045, 22, 0.72)
  }
  egg(plate, '#913514', 0, 0.866, 0, 0.64, 0.046, 0.62)
  for (let i = 0; i < 4; i++) {
    const drip = group(plate, 0, 0.87, 0)
    drip.rotation.y = i * 0.46 - 0.83
    egg(drip, '#a33b12', 0, 0, 0.57, 0.101, 0.035, 0.2)
    egg(drip, '#a33b12', 0, -0.139, 0.743, 0.08, i % 2 ? 0.17 : 0.29, 0.058)
  }
  box(plate, '#ffe676', 0, 0.987, 0, 0.41, 0.16, 0.37, 0.045).rotation.y = 0.4
  for (let i = 0; i < 8; i++) {
    const fruit = group(plate)
    fruit.rotation.y = -1.2 + i * 0.29
    const berry = i % 3 === 0
    egg(fruit, berry ? '#ee3530' : '#42438c', 0, 0.29, 0.91, berry ? 0.16 : 0.117, berry ? 0.2 : 0.11, 0.128)
    if (berry) cylinder(fruit, '#65952c', 0, 0.46, 0.91, 0.05, 0.055, 6, 0.13)
  }
}

function syrup(parent: Parent, x: number, z: number): void {
  const bottle = group(parent, x, counterY, z)
  bottle.rotation.y = -0.22
  shadow(bottle, 0, 0.018, 0, 1.53, 0.92)
  const glass = new T.MeshStandardMaterial({ color: '#813016', roughness: 0.23, flatShading: true })
  turn(bottle, glass, [[0, 0], [0.42, 0], [0.55, 0.11], [0.53, 1.14], [0.46, 1.33], [0.21, 1.52], [0.19, 1.85]], 12).scale.z = 0.64
  cylinder(bottle, '#482530', 0, 1.88, 0, 0.245, 0.32, 12)
  cylinder(bottle, '#ffbd46', 0, 1.724, 0, 0.24, 0.061, 12)
  ring(bottle, glass, 0.36, 1.45, 0, 0.197, 0.067, 12).rotation.x = 0
  box(bottle, '#ffb934', 0, 0.76, 0.313, 0.79, 0.83, 0.05, 0.02)
  box(bottle, '#ffdf86', 0, 0.76, 0.345, 0.706, 0.74, 0.03)
  const leaf = new T.Shape()
  leaf.moveTo(0, 0.31)
  for (const [u, v] of [[0.11, 0.08], [0.25, 0.14], [0.22, 0.03], [0.31, -0.04], [0.13, -0.12], [0.16, -0.19], [0.02, -0.16], [0, -0.29], [-0.02, -0.16], [-0.16, -0.19], [-0.13, -0.12], [-0.31, -0.04], [-0.22, 0.03], [-0.25, 0.14], [-0.11, 0.08]]) leaf.lineTo(u, v)
  mesh(bottle, new T.ShapeGeometry(leaf), '#cc431c', 0, 0.76, 0.365)
}

function mug(parent: Parent, x: number, z: number): void {
  const cup = group(parent, x, counterY, z)
  shadow(cup, 0, 0.014, 0, 1.63, 1.44)
  turn(cup, mint, [[0, 0], [0.42, 0], [0.55, 0.12], [0.59, 0.94], [0.56, 0.98], [0.51, 0.96], [0.5, 0.82]], 20)
  ring(cup, vanilla, 0, 0.95, 0, 0.555, 0.038, 20)
  ring(cup, mint, -0.58, 0.54, 0, 0.296, 0.088, 12).rotation.x = 0
  cylinder(cup, '#612b1a', 0, 0.872, 0, 0.526, 0.028, 20)
  for (const sign of [-1, 1]) {
    egg(cup, vanilla, sign * 0.08, 0.48, 0.557, 0.108, 0.199, 0.034).rotation.z = -sign * 0.66
  }
}

function towel(parent: Parent, x: number, z: number): void {
  const fabric = group(parent, x, counterY + 0.023, z)
  fabric.rotation.y = -0.26
  const map = canvasMap(256, 256, ctx => {
    ctx.fillStyle = '#ffedcf'
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = '#dd3c32aa'
    for (let i = 0; i < 256; i += 32) {
      ctx.fillRect(0, i, 256, 16)
      ctx.fillRect(i, 0, 16, 256)
    }
  })
  map.wrapT = T.RepeatWrapping
  map.repeat.y = 1.5
  box(fabric, new T.MeshStandardMaterial({ map }), 0, 0, 0, 2.46, 0.04, 3.7)
}

function sillDuck(parent: Parent, x: number, y: number, z: number): void {
  const duck = group(parent, x, y, z)
  const yellow = '#ffd23f'
  const bill = '#ff9f1c'
  shadow(duck, 0, 0.012, 0, 0.92, 0.6)
  egg(duck, yellow, 0, 0.26, -0.05, 0.33, 0.28, 0.42)
  egg(duck, yellow, 0, 0.1, -0.44, 0.19, 0.17, 0.22)
  const head = group(duck, 0, 0.5, 0.22)
  egg(head, yellow, 0, 0, 0, 0.24, 0.23, 0.25)
  egg(head, bill, 0, -0.03, 0.22, 0.14, 0.065, 0.16)
  for (const sign of [-1, 1]) egg(head, '#2b2320', sign * 0.1, 0.08, 0.19, 0.032)
}

function sillMushrooms(parent: Parent, x: number, y: number, z: number): void {
  const patch = group(parent, x, y, z)
  const moss = '#6f9850'
  shadow(patch, 0, 0.012, 0, 0.95, 0.68)
  cylinder(patch, moss, 0, 0.025, 0, 0.47, 0.05, 12, 0.52)
  const caps: [number, number, number, string][] = [
    [-0.2, 0, 1, red],
    [0.14, 0.05, 0.68, '#c23b2f'],
    [0.33, -0.08, 0.48, red],
  ]
  for (const [cx, cz, s, color] of caps) {
    const shroom = group(patch, cx, 0.045, cz)
    cylinder(shroom, vanilla, 0, 0.09 * s, 0, 0.045 * s, 0.18 * s, 7)
    egg(shroom, color, 0, 0.2 * s, 0, 0.15 * s, 0.095 * s, 0.15 * s)
    for (const [sx, sz] of [[0, 0], [0.07, 0.05], [-0.06, 0.04], [0.02, -0.08]]) {
      egg(shroom, vanilla, sx * s, 0.25 * s, sz * s, 0.03 * s)
    }
  }
}

function sillLighthouse(parent: Parent, x: number, y: number, z: number): void {
  const tower = group(parent, x, y, z)
  shadow(tower, 0, 0.012, 0, 0.6, 0.6)
  cylinder(tower, '#8a8f94', 0, 0.03, 0, 0.27, 0.06, 10, 0.3)
  turn(tower, vanilla, [[0, 0], [0.24, 0], [0.21, 0.6], [0.17, 0.95], [0.17, 1]], 10)
  for (let i = 0; i < 3; i++) {
    cylinder(tower, red, 0, 0.18 + i * 0.26, 0, 0.24 - i * 0.014, 0.12, 10, 0.25 - i * 0.014)
  }
  cylinder(tower, '#452332', 0, 1, 0, 0.23, 0.05, 10)
  cylinder(tower, '#bfe9ff', 0, 1.1, 0, 0.145, 0.19, 8)
  for (let i = 0; i < 8; i++) {
    box(tower, '#452332', 0.14 * Math.cos(i * Math.PI / 4), 1.1, 0.14 * Math.sin(i * Math.PI / 4), 0.012, 0.19, 0.012)
  }
  cylinder(tower, '#452332', 0, 1.2, 0, 0.16, 0.03, 8)
  cylinder(tower, red, 0, 1.28, 0, 0.001, 0.14, 8, 0.145)
  egg(tower, '#fff6cf', 0, 1.17, 0, 0.08)
}

function sillKnickKnack(parent: Parent, x: number, y: number, z: number, item: Loadout['sill']): void {
  if (item === 'duck') sillDuck(parent, x, y, z)
  else if (item === 'mushrooms') sillMushrooms(parent, x, y, z)
  else if (item === 'lighthouse') sillLighthouse(parent, x, y, z)
}

function room(scene: T.Scene, sill: number): void {
  const wallZ = -4.86
  scene.background = new T.Color('#91dfff')
  scene.fog = new T.FogExp2('#ffeaca', 0.019)
  for (let i = 0; i < 32; i++) {
    const tree = group(scene, (i * 3.7 % 21) - 10.5, -2.5 + 0.94 * Math.sin(i * 13), -8.8 - 1.4 * Math.cos(i))
    egg(tree, ['#91c961', '#aed851', '#57ac76', '#7ab84e'][i % 4], 0, 0, 0, 1.55, 1.6, 1.25, true)
    if (i % 4 === 0) egg(scene, '#fffffb', tree.position.x, sill + 0.7 * Math.sin(i) - 0.32, -11, 1.6, 0.38, 0.7)
  }
  box(scene, oak, 0, sill - 1.56, wallZ, 32, 3, 0.34)
  for (let i = -9; i <= 9; i++) {
    for (let j = 0; j < 3; j++) box(scene, (i + j) % 2 ? '#ffcf97' : '#ffe2ac', i * 0.86, sill - 0.51 - j * 0.63, wallZ + 0.17, 0.85, 0.62, 0.1, 0.048)
  }
  box(scene, oak, 0, sill - 0.12, wallZ + 0.32, 17, 0.24, 1.32, 0.045)
  box(scene, maple, 0, sill - 0.034, wallZ + 0.32, 17, 0.12, 1.34, 0.036)
  for (let i = -3; i <= 3; i++) {
    box(scene, oak, i * 2.83, sill + 3.74, wallZ, 0.225, 7.5, 0.34)
    box(scene, maple, i * 2.83, sill + 3.74, wallZ + 0.19, 0.164, 7.5, 0.07)
  }
  box(scene, oak, 0, sill + 1.89, wallZ, 19, 0.17, 0.38)
  for (const sign of [-1, 1]) {
    box(scene, '#ffd5a0', sign * 9.65, 2, wallZ + 0.1, 8, 10, 0.41)
    for (let i = 0; i < 10; i++) {
      const drape = group(scene, sign * (4.27 + i * 0.24), sill + 2, wallZ + 0.5)
      drape.rotation.z = sign * 0.24
      cylinder(drape, i % 2 ? '#f07157' : vanilla, 0, 0, 0, 0.26, 4.3, 8, 0.115)
    }
  }
  for (let i = -20; i <= 20; i++) {
    const x = i * 0.476
    const color = i % 2 ? vanilla : '#ed6249'
    const y = sill + 2.72 + 0.064 * Math.cos(i * 0.75)
    box(scene, color, x, y + 1.99, wallZ + 0.6, 0.48, 4, 0.21)
    egg(scene, color, x, y, wallZ + 0.6, 0.256, 0.22, 0.127)
  }
}

export function kitchen(width: number, height: number, sillItem: Loadout['sill']): T.Scene {
  const scene = new T.Scene()
  light(scene, true)
  const narrow = clamp((8 - width) / 3.6)
  const sill = -0.43 + (height - 5.9) * 0.18
  room(scene, sill)
  const wood = ['#eaa162', '#edab6d', '#e29859', '#e9a166']
  for (let j = 0; j < 13; j++) {
    const z = -4.35 + j * 0.95
    box(scene, wood[j % 4], 0, counterY - 0.084, z, 40, 0.168, 0.948, 0.018)
    for (let i = -3; i <= 3; i++) {
      egg(scene, '#da8c51', i * 2.25 + Math.sin(i + j), counterY, z + 0.3 * Math.cos(i * 31 + j), 0.68, 0.003, 0.018)
    }
  }
  kitten(scene, -3.23 + 1.53 * narrow, sill + 0.024, -4.38)
  sillKnickKnack(scene, 0, sill, -4.42, sillItem)
  plant(scene, 2.97 - 1.13 * narrow, sill, -4.48, 1.05, true)
  plant(scene, -5.08, sill, -4.39, 1.37, false)
  plant(scene, 4.68, sill, -4.39, 1.41, false)
  towel(scene, -3.57 + 0.65 * narrow, -0.95)
  mug(scene, -2.81 + 0.93 * narrow, -2.08 - 0.54 * narrow)
  syrup(scene, 3.85 - 1.68 * narrow, -3.32)
  breakfast(scene, 2.67 - 0.79 * narrow, -1.82 - 0.59 * narrow)
  const tools = group(scene, -4.87, counterY, -3.16)
  cylinder(tools, '#ffdf8d', 0, 0.61, 0, 0.53, 1.22, 12, 0.49)
  ring(tools, red, 0, 1.1, 0, 0.514, 0.05)
  for (let i = -1; i <= 1; i++) {
    const spoon = group(tools, i * 0.16, 0.85, -i * 0.12)
    spoon.rotation.z = -i * 0.35
    cylinder(spoon, oak, 0, 0.43, 0, 0.066, 1.5, 8)
    egg(spoon, i === 1 ? red : maple, 0, 1.19, 0, 0.21, 0.35, 0.096)
  }
  for (let i = 0; i < 2; i++) {
    const jar = group(scene, 4.59 + i * 1.05, counterY, -2.6 + i * 0.51)
    cylinder(jar, i ? '#e08569' : vanilla, 0, 0.65, 0, 0.54, 1.3)
    cylinder(jar, oak, 0, 1.33, 0, 0.58, 0.16)
    egg(jar, maple, 0, 1.47, 0, 0.145)
    ring(jar, '#cd5945', 0, 1.08, 0, 0.54, 0.032)
  }
  shadow(scene, 0.18, counterY + 0.05, 0.06, 7, 5.9, 0.9)
  shadow(scene, 0, counterY + 0.06, 1.79, 6.31, 0.87, 0.62)
  return scene
}
