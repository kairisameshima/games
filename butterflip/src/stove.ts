import * as T from 'three'
import { panRadius, rimHeight } from './game.ts'
import { box, cylinder, egg, group, mesh, ring, shadow, turn, type Parent } from './shapes.ts'

const iron = '#302535'
const brass = '#e9994a'
const enamel = '#53b8ab'
const cream = '#fff1c6'
const tau = 2 * Math.PI

export function skillet(scene: Parent): T.Group {
  const pan = group(scene)
  const outside = new T.MeshStandardMaterial({ color: '#463b49', roughness: 0.58, flatShading: true })
  turn(pan, outside, [[0, -0.13], [1.31, -0.13], [1.45, -0.075], [1.58, 0.12], [panRadius, rimHeight], [1.57, rimHeight]], 32)
  turn(pan, '#393344', [[1.57, rimHeight], [1.49, 0.115], [1.38, 0.028], [1.3, 0], [0, 0]], 32)
  turn(pan, '#938082', [[1.644, 0.291], [1.654, rimHeight], [1.632, 0.331], [1.585, 0.331], [1.565, rimHeight]], 32)
  const grip = group(pan)
  grip.rotation.y = 0.78
  box(grip, outside, 0, 0.122, 1.604, 0.62, 0.23, 0.22, 0.068)
  box(grip, brass, 0, 0.145, 1.866, 0.415, 0.262, 0.57, 0.061)
  box(grip, '#8d4425', 0, 0.156, 2.12, 0.454, 0.29, 0.095, 0.03)
  const handle = group(grip, 0, 0.145, 2.119)
  handle.rotation.x = -0.114
  box(handle, '#bc592c', 0, 0, 0.988, 0.46, 0.339, 2.01, 0.125)
  box(handle, '#ee9447', 0, 0.057, 1, 0.45, 0.249, 1.99, 0.11)
  for (let i = -1; i <= 1; i++) {
    egg(handle, i ? '#cd6b38' : '#f6af5e', i * 0.103, 0.181, 0.78 + i * 0.09, 0.011, 0.003, 0.48 + i * 0.117)
  }
  for (const sign of [-1, 1]) {
    cylinder(handle, '#ffd378', 0, 0.185, 0.94 + sign * 0.64, 0.053, 0.016, 12)
    egg(grip, '#bdb0a0', sign * 0.171, 0.184, 1.494, 0.066, 0.066, 0.038)
  }
  return pan
}

export function stove(scene: Parent): T.Mesh[] {
  const base = group(scene)
  box(base, '#246359', 0, -0.982, 0, 4.54, 0.14, 3.58, 0.069)
  box(base, enamel, 0, -0.79, 0, 4.72, 0.462, 3.82, 0.159)
  box(base, '#8fdfc0', 0, -0.605, 0, 4.74, 0.128, 3.82, 0.064)
  box(base, '#39766e', 0, -0.535, 0, 4.39, 0.078, 3.56, 0.039)
  box(base, '#38605d', 0, -0.494, 0, 4.16, 0.028, 3.37, 0.013)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 7; i++) box(base, '#285751', sign * (1.22 + 0.113 * i), -0.802, 1.91, 0.049, 0.171, 0.015, 0.007)
    const knob = group(base, sign * 0.706, -0.79, 1.931)
    knob.rotation.x = Math.PI / 2
    cylinder(knob, iron, 0, 0, 0, 0.203, 0.115)
    cylinder(knob, cream, 0, 0.103, 0, 0.169, 0.18, 16, 0.191)
    box(knob, '#e1663c', 0, 0.201, 0.091, 0.034, 0.016, 0.101)
  }
  shadow(base, 0, -0.474, 0, 4.14, 3.52, 0.85)
  cylinder(base, iron, 0, -0.426, 0, 1.49, 0.101, 24)
  cylinder(base, '#675454', 0, -0.345, 0, 1.055, 0.117, 24)
  cylinder(base, '#221c2a', 0, -0.27, 0, 0.92, 0.06, 24)
  ring(base, '#413447', 0, -0.377, 0, 1.459, 0.062, 24)
  for (let i = 0; i < 6; i++) {
    const arm = group(base)
    arm.rotation.y = (i + 0.5) * tau / 6
    box(arm, iron, 0, -0.317, 1.38, 0.216, 0.376, 0.819, 0.042)
  }
  const blue = new T.MeshBasicMaterial({ color: '#3474ff', transparent: true, opacity: 0.86 })
  const cyan = new T.MeshBasicMaterial({ color: '#88faff' })
  ring(base, blue, 0, -0.295, 0, 1.199, 0.069)
  const fire = []
  const flameShape = new T.ConeGeometry(0.105, 0.29, 6)
  flameShape.translate(0, 0.145, 0)
  for (let i = 0; i < 38; i++) {
    const jet = group(base)
    jet.rotation.y = i * tau / 38
    const flame = mesh(jet, flameShape, blue, 0, -0.343, 1.211)
    flame.rotation.x = 0.6
    mesh(flame, flameShape, cyan, 0, 0, 0.046).scale.setScalar(0.63)
    fire.push(flame)
  }
  return fire
}
