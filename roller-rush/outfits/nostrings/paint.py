import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


VIOLET, BLACK, ORCHID, GOLD = map(rgb, [0x5E18B2, 0x160F28, 0xF13BD9, 0xFDC54A])


def orbits(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    first = line(np.hypot(x + 0.272, y + 0.096) - 0.461, 0.083, 0.023)
    second = line(np.hypot(x - 0.272, y - 0.096) - 0.461, 0.083, 0.023)
    return np.maximum(first, second)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, BLACK, VIOLET, ORCHID, ORCHID, GOLD, gloss=0.16, shine=0.16, lit=True)
    insignia(gear, VIOLET, BLACK, GOLD, ORCHID, orbits)
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    front = step(0.005, -0.031, y)
    panel = np.abs(x) - 0.015 - 0.64 * np.abs(z - 1.088)
    lines = line(panel - 0.016, 0.002) + line(panel, 0.0056)
    color = blend(flat(VIOLET, p), BLACK, edge(-panel) + 0.32 * (1 - front))
    color = blend(color, ORCHID, lines)
    thread = line(z - 0.995, 0.0038) + line(z - 1.004, 0.0016)
    wear.fill(at, blend(color, GOLD, thread), 0.00041 * lines + 0.00056 * thread, 0.29, 0.13 + 0.57 * thread, 0.3)
    plain(wear, 'belt', ORCHID, 0.21, 0.19)
    at, p, _, c = wear.select('skirt')
    u, v, width = c.T
    mesh = np.minimum(np.abs(((u + v) % 0.013) - 0.0065), np.abs(((u - v) % 0.013) - 0.0065))
    net = line(mesh, 0.00115)
    border = line(np.minimum(u, width - u) - 0.007, 0.0045)
    color = blend(BLACK, VIOLET, 0.58 * net + 0.48 * step(0.01, 0.24, v))
    wear.fill(at, blend(color, ORCHID, border), 0.0006 * net + 0.00012 * fractal(p, 240, 2), 0.43, 0.19, 0.47)
