import numpy as np

from atlas import SKIN, Atlas, blend, rgb, step, stitches
from designs import flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia
from recipes import paint_gloves


NAVY, IVORY, RED, BLUE, GOLD = map(rgb, [0x152953, 0xFFF9ED, 0xD52044, 0x3962B0, 0xE6B569])


def signal(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    a = np.arctan2(y, x)
    radial = np.hypot(x, y)
    lifebuoy = line(radial - 0.64, 0.15, 0.019) * step(0.33, 0.38, np.abs(np.cos(2 * a)))
    return lifebuoy + line(radial - 0.81, 0.031, 0.015) + line(radial - 0.47, 0.026, 0.014)


def whites(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    gathers = np.cos(33 * np.arctan2(x, -y) + z * 8) * step(1.18, 1.109, z)
    wear.fill(at, flat(IVORY, p) * (0.959 + 0.057 * gathers)[:, None], 0.0012 * gathers, 0.63, extra=0.60)
    at, p, _, _ = wear.select('ribbon')
    fold = (np.abs(p[:, 0]) - 0.025) * 0.23
    channels = np.cos(192 * (p[:, 2] - fold)) * np.cos(58 * p[:, 0])
    color = flat(RED, p) * (0.67 + 0.26 * channels)[:, None]
    wear.fill(at, color, 0.0027 * channels, 0.31, 0.08, 0.43)
    for coat in ('frill', 'coat', 'lining'):
        plain(wear, coat, IVORY, 0.41, extra=0.54)
    at, p, n, _ = wear.select('tights')
    seam = line(p[:, 0] - 0.083, 0.0016) * (np.abs(n[:, 1]) > 0.4)
    wear.fill(at, blend(flat(SKIN, p), IVORY, 0.095 + 0.72 * seam), 0.00033 * seam, 0.53, extra=0.59)
    at, p, _, _ = wear.select('rib')
    border = line(p[:, 2] - 0.643, 0.0033)
    wear.fill(at, blend(SKIN, IVORY, 0.18 + 0.80 * border), 0.00047 * border, 0.45)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, IVORY, NAVY, BLUE, RED, GOLD)
    insignia(gear, NAVY, IVORY, RED, GOLD, signal)
    paint_gloves(wear, IVORY, IVORY * 0.83)
    whites(wear)
    at, p, _, c = wear.select('collar')
    u, v, _ = c.T
    d = np.minimum(u, v)
    piping = line(d - 0.008, 0.0034) + line(d - 0.016, 0.0012)
    wear.fill(at, blend(flat(NAVY, p), IVORY, piping), 0.00053 * piping, 0.42, extra=0.36)
    at, p, _, c = wear.select('belt')
    u, v, _ = c.T
    cord = line(v - 0.019, 0.0044) * step(0.036, 0.041, np.abs(p[:, 0]) + np.maximum(p[:, 1], 0))
    wear.fill(at, blend(flat(NAVY, p), IVORY, cord), cord * (0.0016 + 0.0005 * np.sin(1260 * (u + v))), 0.44)
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    hem = v.max() - v
    stitch = stitches(hem - 0.005, u)
    wear.fill(at, blend(flat(NAVY, p), BLUE, 0.34 * stitch), 0.00031 * stitch, 0.44, extra=0.48)
