import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import edge, flat, line
from outfits.shared.uniform_paint import feathers, plain
from outfits.shared.velvet_paint import finish, insignia, lace


LACE, RUBY, BLUSH, GOLD = map(rgb, [0x181225, 0xB11145, 0xFF95A7, 0xEBC568])


def sakura(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    phase = np.cos(5 * np.arctan2(x, y))
    r = np.hypot(x, y)
    petal = edge(0.58 + 0.39 * phase - 0.16 * np.maximum(phase, 0) ** 9 - r, 0.032)
    return petal * edge(r - 0.14, 0.026)


def jacquard(wear: Atlas, coat: str) -> None:
    at, p, _, _ = wear.select(coat)
    x, y, z = p.T
    bias = x + 0.33 * z + 0.17 * y
    row = z + 0.52 * y
    cell = np.floor(row / 0.112)
    u = (bias + 0.054 * (cell % 2)) % 0.127 - 0.0635
    v = row % 0.112 - 0.056
    blossom = sakura(u / 0.035, v / 0.035)
    bud = sakura((u - 0.039) / 0.018, (v + 0.027) / 0.018)
    tendril = line(v + 0.011 * np.sin(72 * u) + 0.47 * u, 0.0012)
    thread = line(np.hypot(u, v) - 0.0045, 0.0015) + tendril
    fold = 0.21 + 0.10 * np.sin(42 * bias + 4 * np.cos(y * 54))
    color = blend(flat(RUBY, p, 0.05), LACE, fold)
    color = blend(color, BLUSH, 0.69 * blossom + 0.54 * bud)
    color = blend(color, GOLD, thread * (1 - blossom))
    wear.fill(at, color, 0.00016 * fractal(p, 160, 2) + 0.00023 * thread, 0.27, 0.12 + thread * 0.23, 0.37)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, LACE, LACE, RUBY, BLUSH, GOLD, gloss=0.15)
    insignia(gear, LACE, RUBY, BLUSH, GOLD, sakura)
    plain(gear, 'mask', BLUSH, 0.17, 0.29, 0.0)
    lace(wear, LACE, RUBY, BLUSH)
    plain(wear, 'collar', LACE, 0.34)
    jacquard(wear, 'skirt')
    jacquard(wear, 'coat')
    feathers(wear, RUBY, BLUSH * 1.17)
    plain(wear, 'lining', BLUSH, 0.25, 0.11)
    at, p, _, _ = wear.select('belt')
    cord = line(p[:, 2] - 1.004, 0.0040)
    wear.fill(at, blend(flat(LACE, p), GOLD, cord), 0.0012 * cord, 0.26, 0.13 + cord * 0.56, 0.20)
