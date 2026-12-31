import numpy as np

from atlas import Atlas, blend, rgb, step, stitches
from designs import Figure, edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import crystal_mesh, finish, insignia


DARK, GOLD, LIGHT, AMETHYST = map(rgb, [0x311625, 0xF1B944, 0xFFE9AC, 0x9F288B])


def fan(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    level = y + 0.54
    distance = np.hypot(x, level)
    arc = np.arctan2(x, level)
    rays = line(np.sin(arc * 11.5), 0.25, 0.12) * edge(1.18 - distance, 0.03)
    diamonds = edge(0.16 - 0.28 * np.abs(np.sin(arc * 11.5)) - np.abs(distance - 1.18), 0.024)
    return edge(0.92 - np.abs(arc), 0.02) * np.maximum.reduce([rays, diamonds, line(distance - 0.46, 0.044, 0.012)])


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, DARK, DARK, GOLD, AMETHYST, GOLD, gloss=0.20, shine=0.31)
    insignia(gear, DARK, AMETHYST, GOLD, LIGHT, fan)
    crystal_mesh(wear, DARK, AMETHYST, GOLD)
    plain(wear, 'collar', GOLD, 0.24, 0.68)
    plain(wear, 'skirt', DARK, 0.3, 0.19)
    plain(wear, 'belt', GOLD, 0.25, 0.64)
    at, p, _, c = wear.select('frill')
    facets = step(0.0005, 0.0038, c[:, 1])
    color = blend(GOLD, LIGHT, 0.75 * facets)
    wear.fill(at, color, facets * 0.00021, 0.19, 0.81, light=0.074 * facets)
    at, p, n, _ = wear.select('tights')
    leg = Figure(p, n)
    seam = line(leg.outseam, 0.004)
    stitch = stitches(np.abs(leg.outseam) - 0.008, leg.z)
    back = line(np.abs(leg.turn) - 1.57, 0.20, 0.028) * (leg.turn < 0)
    color = blend(flat(DARK, p), AMETHYST, 0.30 * back + seam)
    wear.fill(at, blend(color, GOLD, stitch), 0.0009 * seam + 0.00036 * stitch, 0.23, 0.19 + 0.54 * stitch, 0.03)
