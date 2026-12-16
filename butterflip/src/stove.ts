import * as T from 'three'
import { panRadius, rimHeight } from './game.ts'
import { box, cylinder, egg, group, mesh, ring, shadow, turn, type Parent } from './shapes.ts'
import type { Loadout } from './progression.ts'

const iron = '#302535'
const brass = '#e9994a'
const enamel = '#53b8ab'
const cream = '#fff1c6'
const tau = 2 * Math.PI

function metalPaint(color: string, roughness = 0.32, metalness = 0.6): T.MeshStandardMaterial {
  return new T.MeshStandardMaterial({ color, roughness, metalness, flatShading: true })
}

type PanPalette = {
  outside: string
  outsideRoughness: number
  outsideMetalness: number
  inner: string
  rim: string
  gripBand: string
  screws: string
  handleBase: string
  handleTop: string
  rivetDark: string
  rivetLight: string
  pin: string
  endCap: string
}

const panPalettes: Record<Loadout['pan'], PanPalette> = {
  iron: {
    outside: '#463b49', outsideRoughness: 0.58, outsideMetalness: 0,
    inner: '#393344', rim: '#938082', gripBand: brass, screws: '#8d4425',
    handleBase: '#bc592c', handleTop: '#ee9447',
    rivetDark: '#cd6b38', rivetLight: '#f6af5e',
    pin: '#ffd378', endCap: '#bdb0a0',
  },
  copper: {
    outside: '#b5662a', outsideRoughness: 0.3, outsideMetalness: 0.6,
    inner: '#8a4a1f', rim: '#f0c080', gripBand: '#c97c3a', screws: '#5c3414',
    handleBase: '#5c3a22', handleTop: '#7a5338',
    rivetDark: '#c9823f', rivetLight: '#f0b36b',
    pin: '#f4cf8e', endCap: '#d9a55c',
  },
  sky: {
    outside: '#7ec8e3', outsideRoughness: 0.22, outsideMetalness: 0,
    inner: '#4f9fc4', rim: '#eaf6fb', gripBand: '#dce9ee', screws: '#b8ccd2',
    handleBase: '#f2f6f3', handleTop: '#ffffff',
    rivetDark: '#9fb8c2', rivetLight: '#e3eef1',
    pin: '#cfd8dc', endCap: '#eceff1',
  },
}

export function skillet(scene: Parent, style: Loadout['pan']): T.Group {
  const p = panPalettes[style]
  const pan = group(scene)
  const outside = new T.MeshStandardMaterial({ color: p.outside, roughness: p.outsideRoughness, metalness: p.outsideMetalness, flatShading: true })
  turn(pan, outside, [[0, -0.13], [1.31, -0.13], [1.45, -0.075], [1.58, 0.12], [panRadius, rimHeight], [1.57, rimHeight]], 32)
  turn(pan, p.inner, [[1.57, rimHeight], [1.49, 0.115], [1.38, 0.028], [1.3, 0], [0, 0]], 32)
  turn(pan, p.rim, [[1.644, 0.291], [1.654, rimHeight], [1.632, 0.331], [1.585, 0.331], [1.565, rimHeight]], 32)
  if (style === 'copper') {
    const loop = group(pan)
    loop.rotation.y = -Math.PI / 2
    ring(loop, p.gripBand, 0, 0.195, 1.6, 0.305, 0.059, 16).scale.z = 0.74
    ring(pan, p.rim, 0, 0.085, 0, 1.56, 0.024, 32)
  } else if (style === 'sky') {
    for (let i = 0; i < 24; i++) {
      const dot = group(pan)
      dot.rotation.y = tau * i / 24
      egg(dot, cream, 0, 0.175, 1.6, 0.054, 0.053, 0.023)
    }
  }
  const grip = group(pan)
  grip.rotation.y = 0.78
  box(grip, outside, 0, 0.122, 1.604, 0.62, 0.23, 0.22, 0.068)
  box(grip, p.gripBand, 0, 0.145, 1.866, 0.415, 0.262, 0.57, 0.061)
  box(grip, p.screws, 0, 0.156, 2.12, 0.454, 0.29, 0.095, 0.03)
  const handle = group(grip, 0, 0.145, 2.119)
  handle.rotation.x = -0.114
  box(handle, p.handleBase, 0, 0, 0.988, 0.46, 0.339, 2.01, 0.125)
  box(handle, p.handleTop, 0, 0.057, 1, 0.45, 0.249, 1.99, 0.11)
  for (let i = -1; i <= 1; i++) {
    egg(handle, i ? p.rivetDark : p.rivetLight, i * 0.103, 0.181, 0.78 + i * 0.09, 0.011, 0.003, 0.48 + i * 0.117)
  }
  for (const sign of [-1, 1]) {
    cylinder(handle, p.pin, 0, 0.185, 0.94 + sign * 0.64, 0.053, 0.016, 12)
    egg(grip, p.endCap, sign * 0.171, 0.184, 1.494, 0.066, 0.066, 0.038)
  }
  return pan
}

type StovePalette = {
  underside: string
  body: string
  trimLight: string
  trimMid: string
  trimDark: string
  tick: string
  knobBase: string | T.Material
  knobBody: string | T.Material
  knobAccent: string | T.Material
  burnerTop: string | T.Material
  burnerRing: string
  burnerCenter: string
  burnerOuterRing: string | T.Material
  grate: string | T.Material
}

const stovePalettes: Record<Loadout['stove'], StovePalette> = {
  mint: {
    underside: '#246359', body: enamel, trimLight: '#8fdfc0', trimMid: '#39766e', trimDark: '#38605d',
    tick: '#285751', knobBase: iron, knobBody: cream, knobAccent: '#e1663c',
    burnerTop: iron, burnerRing: '#675454', burnerCenter: '#221c2a', burnerOuterRing: '#413447', grate: iron,
  },
  rose: {
    underside: '#6b2c43', body: '#e8899f', trimLight: '#f6c9d4', trimMid: '#c45c78', trimDark: '#8a3a56',
    tick: '#6b2c43', knobBase: '#3a2230', knobBody: '#ffe3ea', knobAccent: '#d23d63',
    burnerTop: '#3a2230', burnerRing: '#7a4a5a', burnerCenter: '#2a1822', burnerOuterRing: '#5c3347', grate: '#3a2230',
  },
  midnight: {
    underside: '#111a33', body: '#1b2a55', trimLight: '#3c508c', trimMid: '#263a66', trimDark: '#16213f',
    tick: brass, knobBase: '#0d1326', knobBody: cream, knobAccent: metalPaint(brass),
    burnerTop: metalPaint(brass), burnerRing: '#2a3a63', burnerCenter: '#0d1326', burnerOuterRing: metalPaint(brass), grate: metalPaint(brass),
  },
}

export function stove(scene: Parent, style: Loadout['stove']): T.Mesh[] {
  const p = stovePalettes[style]
  const base = group(scene)
  box(base, p.underside, 0, -0.982, 0, 4.54, 0.14, 3.58, 0.069)
  box(base, p.body, 0, -0.79, 0, 4.72, 0.462, 3.82, 0.159)
  box(base, p.trimLight, 0, -0.605, 0, 4.74, 0.128, 3.82, 0.064)
  box(base, p.trimMid, 0, -0.535, 0, 4.39, 0.078, 3.56, 0.039)
  box(base, p.trimDark, 0, -0.494, 0, 4.16, 0.028, 3.37, 0.013)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 7; i++) box(base, p.tick, sign * (1.22 + 0.113 * i), -0.802, 1.91, 0.049, 0.171, 0.015, 0.007)
    const knob = group(base, sign * 0.706, -0.79, 1.931)
    knob.rotation.x = Math.PI / 2
    cylinder(knob, p.knobBase, 0, 0, 0, 0.203, 0.115)
    cylinder(knob, p.knobBody, 0, 0.103, 0, 0.169, 0.18, 16, 0.191)
    box(knob, p.knobAccent, 0, 0.201, 0.091, 0.034, 0.016, 0.101)
  }
  if (style === 'rose') {
    const daisy = group(base, 0, -0.78, 1.922)
    for (let i = 0; i < 7; i++) {
      const petal = group(daisy)
      petal.rotation.z = tau * i / 7
      egg(petal, cream, 0, 0.108, 0, 0.047, 0.082, 0.035)
    }
    egg(daisy, '#ffb020', 0, 0, 0.028, 0.07)
  } else if (style === 'midnight') {
    for (const sign of [-1, 1]) {
      box(base, brass, sign * 1.74, -0.49, 0, 0.039, 0.04, 3.39)
      box(base, brass, 0, -0.78 + sign * 0.071, 1.919, 0.76, 0.027, 0.032)
    }
    box(base, brass, 0, -0.78, 1.94, 0.2, 0.2, 0.041).rotation.z = Math.PI / 4
  }
  shadow(base, 0, -0.474, 0, 4.14, 3.52, 0.85)
  cylinder(base, p.burnerTop, 0, -0.426, 0, 1.49, 0.101, 24)
  cylinder(base, p.burnerRing, 0, -0.345, 0, 1.055, 0.117, 24)
  cylinder(base, p.burnerCenter, 0, -0.27, 0, 0.92, 0.06, 24)
  ring(base, p.burnerOuterRing, 0, -0.377, 0, 1.459, 0.062, 24)
  for (let i = 0; i < 6; i++) {
    const arm = group(base)
    arm.rotation.y = (i + 0.5) * tau / 6
    box(arm, p.grate, 0, -0.317, 1.38, 0.216, 0.376, 0.819, 0.042)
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
