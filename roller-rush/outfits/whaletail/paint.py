import numpy as np

from atlas import Atlas, blend, fractal, rgb, star, step, stitches
from designs import edge, flat, line, sequins
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


DENIM, PINK, AQUA, INK, SILVER = map(rgb, [0x315588, 0xFF68B9, 0x99EAFF, 0x241532, 0xECE4FF])


def butterfly(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    u = np.abs(x)
    high = np.hypot((u - 0.47) / 0.46, (y - 0.65 * u + 0.12) / 0.42)
    low = np.hypot((u - 0.39) / 0.34, (y + 0.62 * u + 0.10) / 0.31)
    wings = np.minimum(high, low)
    core = np.hypot(x / 0.095, y / 0.45)
    return np.maximum(edge(1 - core, 0.04), edge(1 - wings, 0.04) * (1 - line(wings - 0.58, 0.12, 0.04)))


def top(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    design = butterfly(x / 0.117, (z - 1.153) / 0.117) * step(0.01, -0.02, y)
    sparkle = edge(star((x + z * 0.24) % 0.048 - 0.024, z % 0.048 - 0.024, 0.012))
    disc, variation = sequins(x, z, 0.0056)
    foil = np.maximum(design, sparkle)
    color = blend(PINK * 0.76, PINK * 1.18, step(1.09, 1.20, z))
    color = blend(color, blend(AQUA * 0.84, SILVER, disc * variation * 1.66), foil)
    wear.fill(at, color, 0.00086 * disc * foil, 0.38 - 0.2 * foil, 0.15 + 0.62 * foil, 0.11)
    plain(wear, 'collar', PINK, 0.30, 0.18)
    plain(wear, 'ribbon', AQUA, 0.25, 0.45)


def stonewash(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    x, y, z = p.T
    ax = np.abs(x)
    u, v, _ = c.T
    back = step(0.0, 0.020, y)
    grain = fractal(p, 85, 3)
    faded = 0.14 * grain + 0.19 * step(0.922, 0.803, z) + 0.10 * np.sin(18 * x) ** 2
    twill = np.sin((u - v * 0.48) * 2250)
    panel = blend(DENIM, AQUA, faded) * (0.90 + 0.18 * grain + 0.049 * twill)[:, None]
    pocket = np.maximum(np.maximum(np.abs(ax - 0.078) - 0.049, z - 0.889), 0.812 + 0.43 * np.abs(ax - 0.078) - z)
    panel = blend(panel, DENIM, back * edge(-pocket) * 0.74)
    # Paired pocket topstitching and front scoop, with a crystal on each pocket.
    scoop = z - 0.851 - 3.1 * (ax - 0.145) ** 2
    fly = np.minimum(np.abs(x), np.abs(x + 0.021))
    seam = np.where(y > 0, pocket, np.minimum(np.abs(scoop), fly * (z > 0.82) + (z <= 0.82)))
    hem = z - 0.784 - 0.008 * np.cos(2 * np.arctan2(y + 0.015, x) + 0.3) ** 2
    seam = np.minimum(np.abs(seam), np.abs(hem))
    thread = stitches(seam - 0.0032, u + 0.7 * v, 0.005, 0.0011)
    emblem = edge(star(ax - 0.079, z - 0.855, 0.031)) * back
    panel = blend(panel, INK, 0.53 * line(seam, 0.0016))
    panel = blend(panel, SILVER, thread * 0.82 + emblem)
    panel = blend(panel, PINK, edge(star(ax - 0.079, z - 0.855, 0.021)) * back)
    wear.fill(at, panel, 0.00058 * (thread + emblem) + 0.00016 * twill - 0.0004 * line(seam, 0.0016), 0.71 - 0.52 * emblem, 0.61 * emblem, 0.78)
    at, p, _, c = wear.select('belt')
    u, v, _ = c.T
    keepers = line((u % 0.101) - 0.0505, 0.009)
    stitch = stitches(np.minimum(v, v.max() - v) - 0.004, u)
    cloth = blend(flat(DENIM, p), SILVER, 0.8 * stitch + 0.23 * keepers)
    wear.fill(at, blend(cloth, INK, step(1.04, 1.10, p[:, 2])), 0.0014 * keepers + 0.0004 * stitch, 0.57, extra=0.65)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, SILVER, INK, AQUA, PINK, SILVER, gloss=0.18, shine=0.30)
    insignia(gear, AQUA, INK, PINK, SILVER, butterfly)
    top(wear)
    stonewash(wear)
    plain(wear, 'sock', SILVER, 0.78)
    plain(wear, 'frill', PINK, 0.52)
    plain(wear, 'lining', AQUA, 0.35, 0.38)
