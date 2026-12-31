import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, fur, plain
from outfits.shared.velvet_paint import finish, insignia


INK, SCARLET, EMBER, GOLD, SMOKE = map(rgb, [0x171322, 0xCB1739, 0xFF5332, 0xE9AF56, 0x48304A])


def maple(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    a = np.abs(np.arctan2(x, y))
    radius = np.interp(a, [0, 0.34, 0.71, 1.06, 1.41, 1.77, 2.12, 2.46, np.pi],
                          [1.0, 0.39, 0.92, 0.32, 0.80, 0.26, 0.51, 0.11, 0.08])
    blade = radius - np.hypot(x, y)
    stem = np.minimum(0.031 - np.abs(x + 0.11 * y ** 2), y + 0.56)
    return np.maximum(blade, np.minimum(stem, -y))


def embroidery(wear: Atlas, name: str, sprays: list[tuple[float, float, float, float]]) -> None:
    at, p, _, c = wear.select(name)
    x, y, z = p.T
    a = np.arctan2(x, -y - 0.01)
    thread = filigree(p)
    u, v, width = c.T
    if name == 'skirt':
        piping = line(np.minimum(u, width - u) - 0.006, 0.003)
        color = blend(flat(INK, p), SMOKE, 0.35 * thread)
        around = np.arctan2(x, np.abs(y + 0.01)) * 0.19
    else:
        piping = line(np.hypot(x / 0.039, (z - 1.057) / 0.072) - 1.13, 0.055, 0.025) * (y < 0)
        color = blend(flat(INK, p), SKIN, 0.23 * (1 - thread) * step(1.16, 1.11, z))
        around = a * 0.116
    leaves = np.zeros(len(x))
    veins = np.zeros(len(x))
    for centre, level, size, turn in sprays:
        h, w = (z - level) / size, (around - centre) / size
        dx, dy = w * np.cos(turn) - h * np.sin(turn), h * np.cos(turn) + w * np.sin(turn)
        field = maple(dx, dy)
        leaf = edge(field, 0.0011 / size)
        color = blend(color, blend(SCARLET, EMBER, step(-0.47, 0.74, dy)), leaf)
        veins += 0.74 * line(field, 0.024, 0.021) + 0.64 * leaf * line(np.sin(4.45 * np.arctan2(dx, dy)) * np.hypot(dx, dy), 0.059, 0.035)
        leaves = np.maximum(leaves, leaf)
    foil = np.clip(veins + piping, 0, 1)
    relief = 0.0003 * thread + 0.0007 * leaves + 0.0004 * foil
    wear.fill(at, blend(color, GOLD, 0.68 * veins), relief, 0.44 - 0.12 * leaves, 0.13 + 0.43 * veins, 0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, SMOKE, SCARLET, EMBER, GOLD, gloss=0.23, shine=0.17)
    insignia(gear, INK, SCARLET, EMBER, GOLD, lambda x, y: edge(maple(x, y + 0.10), 0.022))
    embroidery(wear, 'suit', [(-0.075, 1.186, 0.037, -0.55), (0.036, 1.076, 0.059, 0.53),
                              (0.080, 1.121, 0.026, -0.04), (-0.05, 1.011, 0.027, -1.0),
                              (0.31, 1.052, 0.041, -0.89), (-0.26, 1.096, 0.028, 0.5)])
    embroidery(wear, 'skirt', [(-0.105, 0.899, 0.039, -0.39), (0.070, 0.824, 0.067, 0.41),
                               (0.014, 0.866, 0.024, 0.79), (0.098, 0.747, 0.028, 1.94),
                               (-0.111, 0.691, 0.066, 1.13), (-0.052, 0.727, 0.039, 0.24),
                               (0.082, 0.637, 0.030, 1.67), (-0.052, 0.808, 0.017, 1.63)])
    plain(wear, 'rope', INK, 0.34, 0.17)
    plain(wear, 'belt', INK, 0.52)
    plain(wear, 'collar', INK, 0.35)
    plain(gear, 'mask', EMBER, 0.23, 0.26)
    at, p, _, _ = wear.select('fur')
    fur(wear, rgb(0xFFF5E9), at, p)
    at, p, _, _ = wear.select('tights')
    thread = filigree(p) * step(0.544, 0.608, p[:, 2])
    wear.fill(at, blend(flat(INK, p), SKIN, 0.34 * (1 - thread)), 0.00045 * thread + 0.00008 * fractal(p, 290, 2), 0.52, extra=0.58)
    plain(wear, 'rib', INK, 0.42)
