import * as T from 'three'
import type { Venue } from './route.ts'

/** The light of a place at one time of day. */
export type Mood = {
  /** The sky from its top to the horizon, the horizon under the sun, and the glow and disc of the sun or the moon. */
  zenith: T.Color
  upper: T.Color
  lower: T.Color
  horizon: T.Color
  sunward: T.Color
  glow: T.Color
  disc: T.Color
  cloudLight: T.Color
  cloudShade: T.Color
  /** The light that casts shadows. */
  key: T.Color
  sea: T.Color
  /** Street lamps, and the light that comes from the houses. */
  lamp: T.Color
  wash: T.Color
  /** Where the disc stands, and from where the shadows fall. */
  sun: T.Vector3
  shine: T.Vector3
  /** How thick the haze is, and how fast it thins with height. */
  haze: T.Vector2
  /** Share of the light from the houses that keeps changing its colour, like shop signs do. */
  motley: number
  /** How much light dances through moving water. */
  ripples: number
  exposure: number
  bloom: number
}
/**
 * `open` is false under water, where there are no clouds and no stars. `pool` is half the width of the water below the track, or 0 for an open sea.
 * Where it is below 0, the track runs over dry ground, and the water begins that many metres to its left.
 * `blur` is the share of the usual motion blur. It takes everything for standing still, so it would smear fish that swim along with her.
 */
export type Climate = { day: Mood; night: Mood; open: boolean; pool: number; blur: number }

function radiance(hex: number, scale: number): T.Color {
  return new T.Color(hex).multiplyScalar(scale)
}

function toward(x: number, y: number, z: number): T.Vector3 {
  return new T.Vector3(x, y, z).normalize()
}

const evening = Math.atan2(-0.36, -1)
/** The visible disc sits near the horizon. Shading uses a higher sun so shadows stay legible. */
const KEY_ELEVATION = 0.44
const lowSun = toward(Math.sin(evening), 0.118, Math.cos(evening))
const lowShine = toward(Math.sin(evening) * Math.cos(KEY_ELEVATION), Math.sin(KEY_ELEVATION), Math.cos(evening) * Math.cos(KEY_ELEVATION))

const pier: Climate = {
  open: true, pool: 0, blur: 1,
  day: {
    zenith: radiance(0x2a74d4, 0.5), upper: radiance(0x6f93ee, 0.66), lower: radiance(0xff9486, 0.84), horizon: radiance(0xf59a9c, 0.86), sunward: radiance(0xffa94e, 1.35),
    glow: radiance(0xff9440, 1.5), disc: radiance(0xffe0a0, 34), cloudLight: radiance(0xffc58e, 2.4), cloudShade: radiance(0x9a78b4, 0.78),
    key: radiance(0xffc48c, 6.6), sea: radiance(0x0c8f9c, 0.34), lamp: new T.Color(13, 8.06, 3.9), wash: new T.Color(1, 0.2, 0.62),
    sun: lowSun, shine: lowShine, haze: new T.Vector2(0.0034, 0.028), motley: 0.65, ripples: 0, exposure: 0.92, bloom: 0.045,
  },
  night: {
    zenith: radiance(0x101b52, 0.4), upper: radiance(0x26308c, 0.4), lower: radiance(0x5f3a98, 0.38), horizon: radiance(0x7a4aa6, 0.34), sunward: radiance(0xee6a86, 0.46),
    glow: radiance(0x9a7cff, 0.2), disc: radiance(0xdfe8ff, 5.5), cloudLight: radiance(0xc57ad0, 0.4), cloudShade: radiance(0x332a72, 0.34),
    key: radiance(0x9fb4ff, 1.5), sea: radiance(0x0a3f74, 0.2), lamp: new T.Color(13, 8.06, 3.9), wash: new T.Color(1, 0.2, 0.62),
    sun: lowSun, shine: lowShine, haze: new T.Vector2(0.0034, 0.028), motley: 0.65, ripples: 0, exposure: 1.42, bloom: 0.095,
  },
}

// The sun stands behind her left shoulder, so everything that faces her or the track is lit, and trees on the left throw their shadows over the track.
const afternoon = toward(-0.72, 0.62, 0.42)
const school: Climate = {
  open: true, pool: 0, blur: 1,
  day: {
    zenith: radiance(0x1f62c4, 0.62), upper: radiance(0x5a9be8, 0.84), lower: radiance(0xb4d4f0, 0.94), horizon: radiance(0xe8e6da, 0.92), sunward: radiance(0xffe6b4, 1.1),
    glow: radiance(0xfff0cc, 0.9), disc: radiance(0xfff4dc, 38), cloudLight: radiance(0xfff6e6, 2.3), cloudShade: radiance(0xbccbe2, 1.3),
    key: radiance(0xffecc8, 7.4), sea: radiance(0x3a7a58, 0.3), lamp: new T.Color(13, 7.2, 2.7), wash: new T.Color(1, 0.52, 0.2),
    sun: afternoon, shine: afternoon, haze: new T.Vector2(0.0024, 0.02), motley: 0.12, ripples: 0, exposure: 0.88, bloom: 0.035,
  },
  night: {
    zenith: radiance(0x0b1546, 0.36), upper: radiance(0x1c2c74, 0.37), lower: radiance(0x44408a, 0.34), horizon: radiance(0x8a5070, 0.33), sunward: radiance(0xff8c5a, 0.42),
    glow: radiance(0xffd9a0, 0.18), disc: radiance(0xfff2d0, 2.6), cloudLight: radiance(0xb07a9c, 0.34), cloudShade: radiance(0x2a2a66, 0.34),
    key: radiance(0xa8b8ff, 1.5), sea: radiance(0x123448, 0.2), lamp: new T.Color(13, 7.2, 2.7), wash: new T.Color(1, 0.52, 0.2),
    sun: toward(-0.5, 0.4, -1), shine: toward(-0.55, 0.6, -0.5), haze: new T.Vector2(0.003, 0.024), motley: 0.12, ripples: 0, exposure: 1.4, bloom: 0.095,
  },
}

const above = toward(-0.16, 1, -0.3)
const aquarium: Climate = {
  open: false, pool: 4.6, blur: 0.16,
  day: {
    zenith: radiance(0xb4f6ea, 1.15), upper: radiance(0x3ccfd2, 0.72), lower: radiance(0x0f92b4, 0.5), horizon: radiance(0x0a6c9c, 0.42), sunward: radiance(0x14a0bc, 0.52),
    glow: radiance(0xcffff2, 0.7), disc: radiance(0x000000, 0), cloudLight: radiance(0x000000, 0), cloudShade: radiance(0x000000, 0),
    key: radiance(0xfffaf0, 5.2), sea: radiance(0x0c7f9c, 0.4), lamp: new T.Color(3.4, 9.6, 11), wash: new T.Color(0.2, 0.7, 1),
    sun: above, shine: above, haze: new T.Vector2(0.0048, 0.011), motley: 0.1, ripples: 1, exposure: 1, bloom: 0.06,
  },
  night: {
    zenith: radiance(0x2c2ea4, 0.36), upper: radiance(0x1c2c8c, 0.29), lower: radiance(0x141e6c, 0.23), horizon: radiance(0x0e1856, 0.2), sunward: radiance(0x4a2a94, 0.26),
    glow: radiance(0x8a7cff, 0.2), disc: radiance(0x000000, 0), cloudLight: radiance(0x000000, 0), cloudShade: radiance(0x000000, 0),
    key: radiance(0xc0c4ff, 1.4), sea: radiance(0x0a2c70, 0.2), lamp: new T.Color(3.4, 9.6, 11), wash: new T.Color(0.62, 0.3, 1),
    sun: above, shine: above, haze: new T.Vector2(0.0058, 0.011), motley: 0.25, ripples: 0.4, exposure: 1.4, bloom: 0.1,
  },
}

// Late sun from across the river, ahead of her to the left. It lights the fronts to the right, and the sky turns lilac above it.
const across = Math.atan2(-0.62, -1)
const brooklyn: Climate = {
  open: true, pool: -23, blur: 1,
  day: {
    zenith: radiance(0x5a62c8, 0.6), upper: radiance(0x9c8ee6, 0.8), lower: radiance(0xe8a8c8, 0.92), horizon: radiance(0xf6b6a4, 0.94), sunward: radiance(0xffc46a, 1.35),
    glow: radiance(0xffb050, 1.3), disc: radiance(0xffe8b4, 34), cloudLight: radiance(0xffd6b4, 2.3), cloudShade: radiance(0xb492cc, 0.95),
    key: radiance(0xffcf90, 7), sea: radiance(0x2a5a80, 0.32), lamp: new T.Color(13, 8.6, 4.2), wash: new T.Color(1, 0.34, 0.5),
    sun: toward(Math.sin(across), 0.2, Math.cos(across)), shine: toward(-0.74, 0.62, -0.42), haze: new T.Vector2(0.003, 0.022), motley: 0.45, ripples: 0, exposure: 0.9, bloom: 0.045,
  },
  night: {
    zenith: radiance(0x120f44, 0.38), upper: radiance(0x2c1f78, 0.4), lower: radiance(0x6a2f8c, 0.38), horizon: radiance(0xa84a86, 0.36), sunward: radiance(0xff7a62, 0.46),
    glow: radiance(0xffa0c0, 0.2), disc: radiance(0xfff0dc, 5.5), cloudLight: radiance(0xc8709c, 0.4), cloudShade: radiance(0x34246a, 0.34),
    key: radiance(0xa8a4ff, 1.5), sea: radiance(0x14285c, 0.2), lamp: new T.Color(13, 8.6, 4.2), wash: new T.Color(1, 0.3, 0.46),
    sun: toward(Math.sin(across), 0.3, Math.cos(across)), shine: toward(-0.5, 0.66, -0.5), haze: new T.Vector2(0.0032, 0.024), motley: 0.55, ripples: 0, exposure: 1.42, bloom: 0.1,
  },
}

export const CLIMATES: Readonly<Record<Venue, Climate>> = { pier, school, aquarium, brooklyn }
