"""Paint recipes shared by Mainstage and Mainstage After Dark: the iridescent moth, the jersey's mesh and
sleeve stripes, the shorts, the fishnets and the webbing charm on the hip."""
import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, edge, flat, hoops, line
from outfits.shared.uniform_paint import net, plain

CHROME = rgb(0xDCDFE6)


def moth(p: np.ndarray, cx: float, cz: float, scale: float, violet: np.ndarray, cyan: np.ndarray,
         highlight: np.ndarray, ink: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """A luna moth: pointed forewings, swept tails and a four-point reflection above the antennae."""
    x, y = np.abs(p[:, 0] - cx) / scale, (p[:, 2] - cz) / scale
    # Trace just the right half. The pinched tips leave a dark wedge between each pair of wings.
    u = np.clip(x, 0, 1)
    ridge = 0.034 + 0.388 * u - 0.065 * np.sin(np.pi * u)
    spread = 0.226 * (4 * u * (1 - u)) ** 0.77
    fore = spread - np.abs(y - ridge)
    t = np.clip(-y / 0.68, 0, 1)
    sweep = 0.095 + 0.45 * t + 0.072 * np.sin(t * np.pi)
    tail = 0.205 * (4 * t * (1 - t)) ** 0.83 - np.abs(x - sweep)
    wing = np.maximum(np.minimum(fore, 1 - x), np.minimum(tail, np.minimum(-y, y + 0.68)))
    soft = 0.0007 / scale
    membrane = edge(wing, soft)
    veins = np.minimum(np.abs(np.abs(y - ridge) - 0.46 * spread), np.abs(y - ridge))
    veins = np.where(fore > tail, veins, np.abs(x - sweep))
    shimmer = 0.5 + 0.5 * np.sin((x * 2.9 + y * 1.8) * np.pi)
    color = blend(violet, cyan, step(0.14, 0.88, x) * 0.7 + 0.30 * shimmer)
    color = blend(color, ink, 0.70 * line(veins, 0.013, soft))
    rim = line(wing - 0.015, 0.014, soft)
    spots = line(np.hypot(x - 0.68, y - 0.273) - 0.044, 0.013, soft)
    body = edge(0.050 - np.hypot(x, (y + 0.08) * 0.142), soft)
    antenna = line(x - (y - 0.17) * 0.80, 0.012, soft) * edge(0.40 - y, soft)
    spark = edge(0.105 - x - 0.65 * np.abs(y - 0.54), soft)
    silver = np.maximum.reduce([body, antenna, spark, rim * membrane, spots * membrane])
    present = np.maximum(membrane, silver)
    return blend(color, highlight, silver), present, np.maximum(silver, membrane * (0.42 + 0.35 * shimmer))


def jersey_paint(wear: Atlas, skin: np.ndarray, thread: np.ndarray, stripe: np.ndarray, violet: np.ndarray,
                  cyan: np.ndarray, highlight: np.ndarray, ink: np.ndarray, glow: float, front_moth: bool) -> None:
    """The mesh jersey: a fine net over bare skin, two metallic stripes banding the sleeve, and the moth on
    her back (and, by day, a small one over her heart too)."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    around_torso = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.16
    around = np.where(f.sleeve, f.seam, around_torso)
    along = np.where(f.sleeve, f.arm, p[:, 2])
    color = net(p, thread * 0.77 + skin * 0.23, thread * 0.72, around, along, 0.008)
    down = hoops(p)
    for centre in (0.153, 0.202):
        band = edge(0.011 - np.abs(down - centre)) * f.sleeve
        color = blend(color, stripe, band)
        color = blend(color, ink, line(np.abs(down - centre) - 0.011, 0.0012) * f.sleeve)
    back_color, back_present, back_glow = moth(p, 0.0, 1.208 if front_moth else 1.184, 0.112, violet, cyan, highlight, ink)
    on_back = (~f.front & ~f.sleeve).astype(float)
    color = blend(color, back_color, back_present * on_back)
    light = back_glow * on_back
    if front_moth:
        front_color, front_present, front_glow = moth(p, 0.065, 1.218, 0.033, violet, cyan, highlight, ink)
        on_front = (f.front & ~f.sleeve).astype(float)
        color = blend(color, front_color, front_present * on_front)
        light = np.maximum(light, front_glow * on_front)
    wear.fill(at, color, creases(p, f, 0.0008), 0.42, extra=0.5, light=glow * light)


def halter_paint(wear: Atlas, metal: np.ndarray, deep: np.ndarray, highlight: np.ndarray) -> None:
    """A metallic halter, darker at its edges and bright along the fold at its point."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    fold = edge(0.012 - np.abs(p[:, 0]), 0.006) * step(1.10, 1.22, p[:, 2])
    color = blend(flat(metal, p, 0.05, 90), deep, 0.5 * edge(np.abs(p[:, 0]) - 0.068, 0.024))
    color = blend(color, highlight, 0.42 * fold)
    color = blend(color, deep, edge(1.128 - p[:, 2]))
    wear.fill(at, color, creases(p, f, 0.0006) + 0.0008 * fold, 0.18, extra=0.75)


def cargo_paint(wear: Atlas, black: np.ndarray, accent: np.ndarray) -> None:
    """Baggy cargo cloth, with a seam curving down past each pocket and a shade darker over the flaps."""
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    seam = line(np.abs(p[:, 0]) - 0.085 - 0.11 * (p[:, 2] - 0.70), 0.0018)
    color = blend(flat(black, p, 0.08, 70), accent, seam)
    pocket = step(0.815, 0.80, p[:, 2]) * step(0.670, 0.685, p[:, 2])
    color = color * (1 - 0.12 * pocket)[:, None]
    wear.fill(at, color, creases(p, f, 0.0009) + 0.0012 * seam - 0.0006 * pocket, 0.58, extra=0.4)


def hot_pants_paint(wear: Atlas, black: np.ndarray, accent: np.ndarray) -> None:
    """Glossy pleather, with a bright seam curving past the cut-out and a lit edge all around it."""
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    seam = line(np.abs(p[:, 0]) - 0.090 - 0.07 * (p[:, 2] - 0.90), 0.0015)
    color = blend(flat(black, p, 0.03, 90), accent, seam)
    wear.fill(at, color, creases(p, f, 0.0006) + 0.0009 * seam, 0.16, extra=0.8)


def fishnet_paint(wear: Atlas, skin: np.ndarray, thread: np.ndarray) -> None:
    """Vertical diamonds; the grid keeps its direction when the leg tapers."""
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    color = net(p, skin * 0.92 + thread * 0.08, thread, f.turn * 0.076, p[:, 2] * 0.82, 0.019)
    wear.fill(at, color, 0.0, 0.50, extra=0.3)


def trim_paint(wear: Atlas, accent: np.ndarray) -> None:
    """The piping around the jersey's edges and the halter's straps, in one bright accent colour."""
    plain(wear, 'collar', accent, 0.30, extra=0.5)


def hardware_paint(wear: Atlas, gear: Atlas, black: np.ndarray, accent: np.ndarray, chrome: np.ndarray = CHROME) -> None:
    """Black webbing and straps, a bright ribbon of accent colour for the hip charm, and chrome clasps and rings."""
    plain(wear, 'belt', black, 0.40, extra=0.25)
    plain(wear, 'ribbon', accent, 0.28, extra=0.5)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(chrome, p, 0.06, 180), 0.0, 0.18, 1.0)
    at, p, _, _ = gear.select('chain')
    gear.fill(at, flat(chrome, p, 0.08, 200), 0.0, 0.18, 1.0)
