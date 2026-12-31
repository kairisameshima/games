import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


NAVY, INDIGO, WHITE, PINK, WATER = map(rgb, [0x151C4D, 0x424889, 0xFCFDFF, 0xFF81AC, 0x57D9FF])


def eight(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    upper = line(np.hypot(x, z - 0.325) - 0.32, 0.086, 0.025)
    lower = line(np.hypot(x, z + 0.343) - 0.345, 0.09, 0.025)
    return np.maximum(upper, lower)


def patches(color: np.ndarray, x: np.ndarray, y: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    letter = eight(x / 0.012, y / 0.012)
    thickness = np.zeros(len(x))
    for angle, ink in ((-0.43, NAVY), (-0.43 + np.pi / 2, PINK)):
        u = x * np.cos(angle) + y * np.sin(angle)
        v = y * np.cos(angle) - x * np.sin(angle)
        d = 0.009 - np.hypot(np.maximum(0, np.abs(u) - 0.023), np.maximum(0, np.abs(v) - 0.003))
        tape = edge(d)
        holes = edge(0.0013 - np.hypot(u % 0.005 - 0.0025, v % 0.005 - 0.0025)) * step(0.012, 0.016, np.abs(u))
        color = blend(color, WHITE, edge(d + 0.001))
        color = blend(color, ink, tape * (1 - 0.78 * holes))
        thickness += tape * (1 - holes) * 0.00043
    return blend(color, WHITE, letter), thickness


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, NAVY, INDIGO, WHITE, WATER, PINK, gloss=0.17, shine=0.15)
    insignia(gear, NAVY, INDIGO, WHITE, WATER, eight)
    plain(gear, 'bell', PINK, 0.21, 0.14)
    at, p, _, _ = gear.select('mask')
    x, y, z = p.T
    glint = line(z + 0.25 * np.abs(x) - 1.614, 0.0035, 0.0012)
    gear.fill(at, blend(blend(NAVY, WATER, step(1.569, 1.65, z)), WHITE, glint * 0.67), 0.0, 0.10, 0.59)
    for name in ('collar', 'belt'):
        plain(wear, name, WHITE, 0.41)
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    u = np.abs(x)
    upper = step(1.121, 1.124, z + 3.5 * (u - 0.052) ** 2) * step(-0.002, -0.046, y)
    weave = fractal(p, 360, 2)
    knit = blend(flat(NAVY, p), INDIGO, 0.017 + 0.15 * weave)
    organza = blend(INDIGO, SKIN, 0.20 + 0.14 * weave)
    color = blend(knit, organza, upper)
    color, depth = patches(color, u - 0.056, np.where(y < -0.056, z - 1.178, 1.0))
    wear.fill(at, color, depth + 0.00017 * weave, 0.39 + 0.17 * upper, 0.06, 0.52)
