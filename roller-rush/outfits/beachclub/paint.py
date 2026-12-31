import numpy as np

from atlas import Atlas, bell, blend, fractal, rgb, step, stitches
from designs import edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


CREAM, LAGOON, GOLD, CORAL = map(rgb, [0xFFEACA, 0x017C80, 0xF5BB49, 0xFF6349])


def conch(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    a = np.arctan2(x, y + 0.76)
    distance = np.hypot(x, y + 0.76)
    lip = 1.4 - 0.39 * a * a + 0.069 * np.cos(15 * a)
    ribs = line(np.sin(a * 15), 0.29, 0.067)
    shell = edge(lip - distance, 0.022) * edge(0.94 - np.abs(a), 0.024)
    return shell * (1 - 0.82 * ribs * edge(distance - 0.32, 0.05) * edge(lip - distance - 0.13, 0.04))


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, CREAM, LAGOON, GOLD, CORAL, GOLD, gloss=0.19, shine=0.15)
    insignia(gear, CREAM, LAGOON, CORAL, GOLD, conch)
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    shell = np.arctan2(np.abs(x) - 0.046, z - 1.090)
    flutes = np.cos(25 * shell) * step(0.002, -0.045, y)
    gold = blend(flat(GOLD, p, 0.09), CREAM, 0.18 + 0.18 * flutes)
    piping = line(z - 1.114, 0.0018)
    wear.fill(at, blend(gold, LAGOON, piping), 0.00089 * flutes + 0.00018 * fractal(p, 285, 2), 0.22, 0.71, 0.08)
    plain(wear, 'collar', GOLD, 0.18, 0.81)
    plain(wear, 'ribbon', CORAL, 0.42)
    plain(wear, 'frill', GOLD, 0.26)
    plain(wear, 'belt', LAGOON, 0.41)
    at, p, _, c = wear.select('skirt')
    yarn = np.sin((c[:, 0] + c[:, 1]) * 1520)
    wear.fill(at, blend(flat(CREAM, p), GOLD, 0.096 * (1 + yarn)), 0.00048 * yarn, 0.74, extra=0.75)
    at, p, _, c = wear.select('rib')
    stitch = stitches(c[:, 1] - 0.006, c[:, 0])
    wear.fill(at, blend(CREAM, LAGOON, stitch), 0.00061 * stitch, 0.65, extra=0.72)
    at, p, _, _ = gear.select('lens')
    x, _, z = p.T
    tint = blend(CORAL, LAGOON * 0.39, step(1.483, 1.524, z))
    sun = bell(np.abs(x) - 0.47 * (z - 1.510) - 0.049, 0.006)
    gear.fill(at, blend(tint, CREAM, 0.46 * sun), 0, 0.089, 0.37, light=sun * 0.10)
    plain(gear, 'bell', GOLD, 0.22, 0.73)
    plain(gear, 'stud', CORAL, 0.26, 0.26)
