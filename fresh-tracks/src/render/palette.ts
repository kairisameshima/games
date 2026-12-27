import { Color } from "three";

const COLOR_KEYS = [
  // Sky gradient from overhead down to the horizon.
  "skyTop",
  "skyMid",
  "skyHorizon",
  /** Light the air scatters around the sun. */
  "sunGlow",
  /** The sun or moon itself. */
  "disc",
  "sunlight",
  /** Fills every shadow from above, so this is the colour shadows read as. */
  "skylight",
  /** Fills undersides with light returned by the snow. */
  "bounce",
  "snow",
  /** What light turns into after travelling through snow: the soft edge of each shaded bump. */
  "snowDepth",
  "cloudLit",
  "cloudShade",
  "rock",
  "needles",
] as const;

const LEVEL_KEYS = [
  "sunIntensity",
  "skylightIntensity",
  /** Degrees from straight down the hill, positive toward the rider's left. */
  "azimuth",
  "elevation",
  /** Share of light lost per metre of air. */
  "haze",
  /** 0..1 how much cold mist lies on the valley floor. */
  "mist",
  "clouds",
  /** 0 by day, 1 when the stars are out and lamps are lit. */
  "night",
  /** 1 when the disc is a moon. Never in between: they swap while out of sight. */
  "moon",
  "aurora",
  /** 0..1 how hard it snows. */
  "snowfall",
  "sparkle",
  "exposure",
] as const;

type ColorKey = (typeof COLOR_KEYS)[number];
type LevelKey = (typeof LEVEL_KEYS)[number];

export type Palette = { name: string } & Record<ColorKey, Color> & Record<LevelKey, number>;

/** Distance down the mountain each time of day lasts, and how long the hand-over takes, metres. */
const ZONE_LENGTH = 1400;
const BLEND_LENGTH = 340;
/** Between day and night the disc sinks this far, swaps between sun and moon, and rises again, degrees. */
const BELOW_HORIZON = -5;

function palette(name: string, colors: Record<ColorKey, string>, levels: Record<LevelKey, number>): Palette {
  const out = { name, ...levels } as Palette;
  for (const key of COLOR_KEYS) out[key] = new Color(colors[key]);
  return out;
}

export const PALETTES: readonly Palette[] = [
  palette(
    "golden hour",
    {
      skyTop: "#2667ad",
      skyMid: "#86b7cf",
      skyHorizon: "#ffcf9a",
      sunGlow: "#ff8a33",
      disc: "#fff1c9",
      sunlight: "#ffbe7d",
      skylight: "#6f9bf2",
      bounce: "#e6b9a6",
      snow: "#fdf6f0",
      snowDepth: "#ff9e7a",
      cloudLit: "#ffd9a8",
      cloudShade: "#9a8fb5",
      rock: "#5b5262",
      needles: "#ffffff",
    },
    {
      sunIntensity: 5.7,
      skylightIntensity: 1.4,
      azimuth: 17,
      elevation: 9.5,
      haze: 0.0013,
      mist: 0.55,
      clouds: 0.55,
      night: 0,
      moon: 0,
      aurora: 0,
      snowfall: 0.18,
      sparkle: 1,
      exposure: 1,
    },
  ),
  palette(
    "lavender dusk",
    {
      skyTop: "#25275f",
      skyMid: "#8060ae",
      skyHorizon: "#ff9c96",
      sunGlow: "#ff5a4d",
      disc: "#ffd9b8",
      sunlight: "#ffa489",
      skylight: "#6470dc",
      bounce: "#a8709c",
      snow: "#f8f0f8",
      snowDepth: "#e86a86",
      cloudLit: "#ff9f9c",
      cloudShade: "#5b4a8a",
      rock: "#453b5c",
      needles: "#cfc4ea",
    },
    {
      sunIntensity: 4.6,
      skylightIntensity: 1.45,
      azimuth: 11,
      elevation: 5,
      haze: 0.0015,
      mist: 0.75,
      clouds: 0.7,
      night: 0.35,
      moon: 0,
      aurora: 0,
      snowfall: 0.35,
      sparkle: 0.8,
      exposure: 1,
    },
  ),
  palette(
    "night snow",
    {
      skyTop: "#050a1f",
      skyMid: "#10204d",
      skyHorizon: "#2b5480",
      sunGlow: "#3f6cb0",
      disc: "#eef3ff",
      sunlight: "#b4cdff",
      skylight: "#3d5fb8",
      bounce: "#2a3f78",
      snow: "#eaf1ff",
      snowDepth: "#4f7fd6",
      cloudLit: "#6f8fc4",
      cloudShade: "#101c3f",
      rock: "#262c47",
      needles: "#a9bce8",
    },
    {
      sunIntensity: 2.3,
      skylightIntensity: 0.95,
      azimuth: -27,
      elevation: 21,
      haze: 0.0014,
      mist: 0.6,
      clouds: 0.35,
      night: 1,
      moon: 1,
      aurora: 1,
      snowfall: 0.7,
      sparkle: 1.2,
      exposure: 1,
    },
  ),
  palette(
    "bluebird morning",
    {
      skyTop: "#0f58c4",
      skyMid: "#55a5ec",
      skyHorizon: "#d8efff",
      sunGlow: "#ffe2ae",
      disc: "#fffbe8",
      sunlight: "#fff0d2",
      skylight: "#5fa0ff",
      bounce: "#cfe0f7",
      snow: "#ffffff",
      snowDepth: "#8fd0ff",
      cloudLit: "#ffffff",
      cloudShade: "#a9c3e4",
      rock: "#5a6072",
      needles: "#ffffff",
    },
    {
      sunIntensity: 4.2,
      skylightIntensity: 1.45,
      azimuth: -44,
      elevation: 21,
      haze: 0.0009,
      mist: 0.3,
      clouds: 0.4,
      night: 0,
      moon: 0,
      aurora: 0,
      snowfall: 0.06,
      sparkle: 1.2,
      exposure: 1,
    },
  ),
];

export function clonePalette(source: Palette): Palette {
  const out = { ...source };
  for (const key of COLOR_KEYS) out[key] = source[key].clone();
  return out;
}

function smooth(amount: number): number {
  return amount * amount * (3 - 2 * amount);
}

/** Sun and moon take turns below the horizon instead of one sliding across the sky into the other. */
function crossHorizon(out: Palette, from: Palette, to: Palette, amount: number): void {
  const setting = amount < 0.5;
  const source = setting ? from : to;
  const below = smooth(setting ? amount * 2 : (1 - amount) * 2);
  out.azimuth = source.azimuth;
  out.elevation = source.elevation + (BELOW_HORIZON - source.elevation) * below;
  out.sunIntensity = source.sunIntensity * (1 - below);
  out.sunlight.copy(source.sunlight);
  out.disc.copy(source.disc);
  out.moon = source.moon;
}

function blendInto(out: Palette, from: Palette, to: Palette, amount: number): void {
  out.name = amount < 0.5 ? from.name : to.name;
  for (const key of COLOR_KEYS) out[key].lerpColors(from[key], to[key], amount);
  for (const key of LEVEL_KEYS) out[key] = from[key] + (to[key] - from[key]) * amount;
  if (from.moon !== to.moon) crossHorizon(out, from, to, amount);
}

/** The time of day at a distance down the mountain, cycling through every palette. */
export function paletteAt(distance: number, out: Palette): Palette {
  const zone = Math.floor(Math.max(0, distance) / ZONE_LENGTH);
  const into = Math.max(0, distance) - zone * ZONE_LENGTH;
  const from = PALETTES[zone % PALETTES.length];
  const to = PALETTES[(zone + 1) % PALETTES.length];
  blendInto(out, from, to, smooth(Math.max(0, (into - (ZONE_LENGTH - BLEND_LENGTH)) / BLEND_LENGTH)));
  return out;
}
