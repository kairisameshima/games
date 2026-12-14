import { Color } from "three";

export interface Palette {
  name: string;
  skyTop: Color;
  skyHorizon: Color;
  /** Colour of the sun or moon disc. */
  sun: Color;
  fog: Color;
  /** Tint on all snow. */
  snow: Color;
  /** Light bouncing up from the snow and filling the shadows. */
  shade: Color;
  ambient: Color;
  sunlight: Color;
  sunIntensity: number;
  ambientIntensity: number;
  /** Tint on pines and rocks, so they sink into the night. */
  props: Color;
  trail: Color;
  spray: Color;
  mountainNear: Color;
  mountainFar: Color;
  /** 0..1 how hard it snows. */
  snowfall: number;
  /** Strength of the glints on the snow. */
  sparkle: number;
}

/** Distance down the mountain each time of day lasts, and how long the hand-over takes, metres. */
const ZONE_LENGTH = 1400;
const BLEND_LENGTH = 300;

function palette(
  name: string,
  colors: Record<Exclude<keyof Palette, "name" | "sunIntensity" | "ambientIntensity" | "snowfall" | "sparkle">, string>,
  levels: Pick<Palette, "sunIntensity" | "ambientIntensity" | "snowfall" | "sparkle">,
): Palette {
  return {
    name,
    skyTop: new Color(colors.skyTop),
    skyHorizon: new Color(colors.skyHorizon),
    sun: new Color(colors.sun),
    fog: new Color(colors.fog),
    snow: new Color(colors.snow),
    shade: new Color(colors.shade),
    ambient: new Color(colors.ambient),
    sunlight: new Color(colors.sunlight),
    props: new Color(colors.props),
    trail: new Color(colors.trail),
    spray: new Color(colors.spray),
    mountainNear: new Color(colors.mountainNear),
    mountainFar: new Color(colors.mountainFar),
    ...levels,
  };
}

export const PALETTES: readonly Palette[] = [
  palette(
    "golden hour",
    {
      skyTop: "#4480cd",
      skyHorizon: "#ff9466",
      sun: "#ffecc0",
      fog: "#ffd5bf",
      snow: "#f9fbff",
      shade: "#97a4e9",
      ambient: "#c1d6ff",
      sunlight: "#ffd199",
      props: "#ffffff",
      trail: "#7989c4",
      spray: "#fffaf4",
      mountainNear: "#526598",
      mountainFar: "#a182a1",
    },
    { sunIntensity: 3.2, ambientIntensity: 1.55, snowfall: 0.35, sparkle: 1 },
  ),
  palette(
    "lavender dusk",
    {
      skyTop: "#3a3b7e",
      skyHorizon: "#f29fb2",
      sun: "#ffd2c4",
      fog: "#c99ab8",
      snow: "#f3e2f2",
      shade: "#6e5fae",
      ambient: "#b9a8ee",
      sunlight: "#ff9e8a",
      props: "#d9cdea",
      trail: "#8f78c0",
      spray: "#f8e8f4",
      mountainNear: "#4c4879",
      mountainFar: "#986795",
    },
    { sunIntensity: 1.8, ambientIntensity: 1.2, snowfall: 0.5, sparkle: 0.8 },
  ),
  palette(
    "night snow",
    {
      skyTop: "#0b1230",
      skyHorizon: "#2f4277",
      sun: "#e8eeff",
      fog: "#2a3762",
      snow: "#d0deff",
      shade: "#1e2650",
      ambient: "#8098d8",
      sunlight: "#a9bcff",
      props: "#a0b3e6",
      trail: "#2f4380",
      spray: "#d8e2ff",
      mountainNear: "#26315e",
      mountainFar: "#34437a",
    },
    { sunIntensity: 1, ambientIntensity: 1, snowfall: 1, sparkle: 1.4 },
  ),
  palette(
    "blue morning",
    {
      skyTop: "#317cd4",
      skyHorizon: "#f6e7e4",
      sun: "#fffbe8",
      fog: "#dfe7f2",
      snow: "#ffffff",
      shade: "#9fb2d9",
      ambient: "#dbe6ff",
      sunlight: "#fff0d8",
      props: "#ffffff",
      trail: "#9fb0d8",
      spray: "#ffffff",
      mountainNear: "#5878aa",
      mountainFar: "#90a3d2",
    },
    { sunIntensity: 2.2, ambientIntensity: 1.35, snowfall: 0.2, sparkle: 1 },
  ),
];

export function clonePalette(source: Palette): Palette {
  return {
    ...source,
    skyTop: source.skyTop.clone(),
    skyHorizon: source.skyHorizon.clone(),
    sun: source.sun.clone(),
    fog: source.fog.clone(),
    snow: source.snow.clone(),
    shade: source.shade.clone(),
    ambient: source.ambient.clone(),
    sunlight: source.sunlight.clone(),
    props: source.props.clone(),
    trail: source.trail.clone(),
    spray: source.spray.clone(),
    mountainNear: source.mountainNear.clone(),
    mountainFar: source.mountainFar.clone(),
  };
}

function blendInto(out: Palette, from: Palette, to: Palette, amount: number): void {
  out.name = amount < 0.5 ? from.name : to.name;
  out.skyTop.lerpColors(from.skyTop, to.skyTop, amount);
  out.skyHorizon.lerpColors(from.skyHorizon, to.skyHorizon, amount);
  out.sun.lerpColors(from.sun, to.sun, amount);
  out.fog.lerpColors(from.fog, to.fog, amount);
  out.snow.lerpColors(from.snow, to.snow, amount);
  out.shade.lerpColors(from.shade, to.shade, amount);
  out.ambient.lerpColors(from.ambient, to.ambient, amount);
  out.sunlight.lerpColors(from.sunlight, to.sunlight, amount);
  out.props.lerpColors(from.props, to.props, amount);
  out.trail.lerpColors(from.trail, to.trail, amount);
  out.spray.lerpColors(from.spray, to.spray, amount);
  out.mountainNear.lerpColors(from.mountainNear, to.mountainNear, amount);
  out.mountainFar.lerpColors(from.mountainFar, to.mountainFar, amount);
  out.sunIntensity = from.sunIntensity + (to.sunIntensity - from.sunIntensity) * amount;
  out.ambientIntensity = from.ambientIntensity + (to.ambientIntensity - from.ambientIntensity) * amount;
  out.snowfall = from.snowfall + (to.snowfall - from.snowfall) * amount;
  out.sparkle = from.sparkle + (to.sparkle - from.sparkle) * amount;
}

/** The time of day at a distance down the mountain, cycling through every palette. */
export function paletteAt(distance: number, out: Palette): Palette {
  const zone = Math.floor(Math.max(0, distance) / ZONE_LENGTH);
  const into = Math.max(0, distance) - zone * ZONE_LENGTH;
  const from = PALETTES[zone % PALETTES.length];
  const to = PALETTES[(zone + 1) % PALETTES.length];
  const amount = Math.max(0, (into - (ZONE_LENGTH - BLEND_LENGTH)) / BLEND_LENGTH);
  blendInto(out, from, to, amount * amount * (3 - 2 * amount));
  return out;
}
