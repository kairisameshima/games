import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, petals, plain
from outfits.shared.velvet_paint import finish, insignia
from recipes import paint_gloves


INK, PLUM, GOLD, RUBY, IVORY = map(rgb, [0x151424, 0x45304B, 0xEABA65, 0xC93650, 0xFFF0CA])


def rosette(u: np.ndarray, v: np.ndarray) -> np.ndarray:
    angle = np.arctan2(v, u)
    radius = np.hypot(u, v)
    petals = line(radius - 0.47 - 0.18 * np.cos(6 * angle), 0.063, 0.023)
    return np.maximum(petals, line(radius - 0.79, 0.054, 0.018) + edge(0.16 - radius, 0.022))


def border(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, width = c.T
    angle = 2 * np.pi * u / width
    above = v.max() - v - 0.018
    # A chapter ring: sixty minute marks, one longer mark at each hour.
    tall = step(0.94, 0.98, np.cos(12 * angle))
    ticks = line(np.mod(60 * angle / (2 * np.pi) + 0.5, 1) - 0.5, 0.070, 0.022)
    ticks *= line(above - 0.025, 0.006 + 0.005 * tall, 0.0012)
    rail = line(above - 0.042, 0.0017) + line(above - 0.010, 0.0027)
    across = ((angle * 6 / np.pi + 0.5) % 1 - 0.5) * 3.86
    height = (above - 0.090) / 0.045
    blooms = rosette(across, height)
    rays = line(across, 0.029, 0.017) * step(0.115, 0.14, above)
    weave = 0.5 + 0.4 * np.cos(24 * angle + v * 5.5)
    black = blend(flat(INK, p), PLUM, 0.39 * weave + 0.14 * filigree(p))
    braid = np.clip(rail + ticks + 0.66 * rays, 0, 1)
    shade = blend(blend(black, IVORY, blooms), GOLD, braid)
    facing = step(0.003, 0.0, above)
    satin = blend(flat(RUBY, p), PLUM, 0.28 * weave)
    relief = 0.00085 * (braid + blooms) - 0.00086 * facing
    wear.fill(at, blend(shade, satin, facing), relief, 0.55 - 0.30 * braid - 0.26 * facing, 0.65 * braid, 0.59)


def velvet(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    curve = np.hypot(x, z - 1.194) - 0.075 - 0.009 * np.cos(6 * np.arctan2(x, z - 1.194))
    seam = line(curve, 0.0027) * step(0.005, 0.027, y)
    cinch = np.abs(x) - 0.039 - 0.83 * (z - 1.067) ** 2
    front = step(-0.02, -0.055, y) * step(1.246, 1.17, z)
    boning = line(cinch, 0.0022) * front
    cords = line(np.abs(x) - 0.047 * np.abs((z / 0.056 % 1) * 2 - 1), 0.0021) * front * step(1.142, 1.125, z)
    petals = filigree(p) * step(1.19, 1.26, z)
    nap = 0.37 * fractal(p, 124, 3) + 0.36 * petals
    satin = blend(INK, PLUM, nap)
    satin = blend(satin, RUBY, cords + 0.31 * step(0.0, -0.005, cinch) * front)
    trim = seam + boning
    wear.fill(at, blend(satin, GOLD, trim), 0.00062 * (petals + cords + trim), 0.68 - 0.4 * trim, 0.71 * trim, 0.78)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, PLUM, RUBY, GOLD, GOLD, gloss=0.23, shine=0.17)
    insignia(gear, INK, PLUM, IVORY, GOLD, rosette)
    paint_gloves(wear, INK, PLUM)
    plain(gear, 'mask', INK, 0.17, 0.23)
    plain(gear, 'bell', RUBY, 0.19, 0.37)
    petals(wear, RUBY * 0.28, RUBY)
    velvet(wear)
    border(wear)
    plain(wear, 'belt', RUBY * 0.43, 0.36, 0.16)
    at, p, _, c = wear.select('collar')
    along, across, width = c.T
    rim = line(across - 0.006, 0.002)
    wear.fill(at, blend(flat(INK, p), GOLD, rim + 0.17 * filigree(p)), 0.00065 * rim, 0.38, 0.48 * rim)
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    seam = line(np.abs(x) - 0.079, 0.0018) * step(0.018, 0.053, y)
    boot = blend(flat(INK, p), PLUM, 0.33 * filigree(p) * step(0.501, 0.589, z))
    wear.fill(at, blend(boot, GOLD, seam), 0.00063 * seam, 0.28, 0.21)
    plain(wear, 'rib', INK, 0.20, 0.24)
