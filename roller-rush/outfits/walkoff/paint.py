import numpy as np

from atlas import Atlas, blend, fractal, rgb, step, stitches
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, plain
from outfits.shared.velvet_paint import finish, insignia, lace, satin


CREAM, BLACK, WINE, LIPSTICK, GOLD = map(rgb, [0xFFF6E9, 0x21172C, 0x961535, 0xFA395A, 0xE5B668])


def kiss(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    u, v = 0.955 * x + 0.296 * y, 0.955 * y - 0.296 * x
    top = (0.26 + 0.15 * np.sin(np.pi * np.abs(u)) ** 2) * (1 - u * u)
    bottom = -0.42 * (1 - u * u)
    part = v + 0.062 * np.cos(4 * u)
    return edge(np.minimum.reduce([top - v, v - bottom, np.abs(part) - 0.044]), 0.024)


def oxford(wear: Atlas) -> None:
    at, p, _, _ = wear.select('coat')
    x, y, z = p.T
    back = step(0.01, 0.05, y)
    yoke = z - 1.238 - 0.18 * np.abs(x)
    grain = line((x % 0.008) - 0.004, 0.00045, 0.0004)
    seam = line(yoke, 0.0018) * back
    thread = stitches(yoke - 0.005, x) * back
    color = flat(CREAM, p, 0.055, 85) * (1 - 0.04 * grain - 0.14 * seam)[:, None]
    color = blend(color, WINE, thread * 0.6)
    print_mark = kiss((x - 0.051) / 0.043, (z - 1.190) / 0.043) * back
    color = blend(color, LIPSTICK, print_mark * (0.7 + 0.45 * fractal(p, 170, 2)))
    wear.fill(at, color, 0.00028 * (grain + thread - seam), 0.66, extra=0.85)
    plain(wear, 'lining', CREAM, 0.50)
    at, p, _, _ = wear.select('ribbon')
    x, _, z = p.T
    pin = line(z - 1.058 + x * 0.40, 0.003) + line(z - 1.068 + x * 0.40, 0.0014)
    wear.fill(at, blend(flat(BLACK, p), GOLD, pin), 0.0005 * pin, 0.29, 0.10 + 0.6 * pin, 0.5)


def odd_pair(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    welt = line(np.abs(x) - 0.081, 0.002) * step(0.012, 0.025, y)
    dot = step(0.0026, 0.0015, np.hypot((z % 0.025) - 0.0125, ((x + 0.4 * z) % 0.02) - 0.01))
    color = blend(BLACK * 1.6, CREAM, (x < 0) * 0.71)
    color = blend(color, WINE, welt + dot * (x < 0))
    wear.fill(at, color, 0.00016 * (dot + welt), 0.57, extra=0.66)
    at, p, _, _ = wear.select('rib')
    wear.fill(at, blend(BLACK, WINE, filigree(p) * 0.8 + (p[:, 0] < 0) * 0.55), 0.00026 * filigree(p), 0.48, extra=0.8)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, BLACK, BLACK, WINE, LIPSTICK, GOLD)
    insignia(gear, CREAM, BLACK, LIPSTICK, GOLD, kiss)
    oxford(wear)
    lace(wear, BLACK, WINE, LIPSTICK)
    plain(wear, 'collar', BLACK, 0.32)
    satin(wear, 'skirt', WINE * 0.61, LIPSTICK, GOLD)
    odd_pair(wear)
