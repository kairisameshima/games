import numpy as np

from atlas import SKIN, Atlas, blend, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, plain
from outfits.shared.velvet_paint import finish, insignia
from recipes import paint_gloves


INK, FOIL, PEARL, LIGHT, CHROME = map(rgb, [0x1B2445, 0xA1B2CF, 0xF7FBFF, 0x51D6FF, 0xDDEAFF])


def cross(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    vertical = np.minimum(0.105 + 0.09 * z ** 2 - np.abs(x), 0.82 - np.abs(z + 0.04))
    beam = np.minimum(0.106 + 0.12 * x ** 2 - np.abs(z - 0.22), 0.52 - np.abs(x))
    return edge(np.maximum(vertical, beam), 0.023)


def damask(wear: Atlas) -> None:
    at, p, _, coords = wear.select('cape')
    across, along, width = coords.T
    u = across / width
    v = along / along.max()
    hem = np.minimum(np.minimum(u, 1 - u), 3.8 * (1 - v))
    border = step(0.097, 0.082, hem)
    pinstripe = line(hem - 0.134, 0.011, 0.006)
    motif = cross((u - 0.5) * 2.25, (0.716 - v) * 5.0)
    diamond = np.abs(u - 0.5) + 1.02 * np.abs((v * 7) % 1 - 0.5)
    thread = line(diamond - 0.46, 0.016, 0.01)
    cloth = blend(flat(PEARL, p, 0.03), FOIL, 0.23 * thread + border + 0.18 * filigree(p))
    cloth = blend(cloth, INK, motif + pinstripe)
    wear.fill(at, blend(cloth, LIGHT, line(hem - 0.05, 0.015, 0.008)), 0.00065 * (thread + motif), 0.50, 0.44 * border, 0.47)


def mercury(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    seam = np.abs(x) - 0.047 - 1.04 * (z - 1.134) ** 2
    rim = np.hypot(x / 0.036, (z - 1.146) / 0.062) - 1
    tape = line(seam, 0.0018) + line(rim - 0.074, 0.049, 0.017) * (y < -0.04)
    folds = np.cos(155 * x + 22 * z + 2 * np.sin(32 * z + x * 20))
    foil = blend(FOIL, CHROME, 0.12 + 0.34 * folds)
    foil = blend(foil, INK, 0.39 * line(seam + 0.0023, 0.0016))
    wear.fill(at, blend(foil, PEARL, tape), 0.0007 * tape + 0.00055 * folds, 0.205 + 0.10 * tape, 0.77, 0.10)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, PEARL, INK, FOIL, LIGHT, CHROME, gloss=0.16, shine=0.32, lit=True)
    insignia(gear, CHROME, FOIL, PEARL, CHROME, cross)
    plain(wear, 'rope', PEARL, 0.38)
    mercury(wear)
    damask(wear)
    paint_gloves(wear, PEARL, FOIL)
    plain(wear, 'collar', CHROME, 0.19, 0.68)
    plain(wear, 'lining', PEARL, 0.46, 0.08)
    at, p, _, _ = wear.select('tights')
    z = p[:, 2]
    angle = np.arctan2(np.abs(p[:, 0]) - 0.083, -p[:, 1] - 0.013)
    lace = step(0.581, 0.588, z + 0.007 * np.sin(22 * angle))
    curl = filigree(p) * lace
    wear.fill(at, blend(PEARL * 0.82, SKIN, 0.12 + 0.22 * lace - 0.52 * curl), 0.00064 * curl, 0.51, extra=0.6)
    at, p, _, _ = wear.select('rib')
    trim = line(np.abs(p[:, 2] - 0.635) - 0.008, 0.002)
    wear.fill(at, blend(CHROME, PEARL, trim + filigree(p)), 0.00041 * trim, 0.46)
