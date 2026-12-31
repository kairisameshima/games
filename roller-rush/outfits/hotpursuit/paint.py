import numpy as np

from atlas import SKIN, Atlas, blend, rgb, star, step, stitches
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, plain
from outfits.shared.velvet_paint import finish, insignia
from recipes import paint_gloves


INK, GRAPHITE, CHROME, BLUE, RED = map(rgb, [0x111222, 0x383650, 0xD5E6FC, 0x3387FF, 0xED374F])


def floral_panels(wear: Atlas, name: str) -> None:
    at, p, _, _ = wear.select(name)
    x, y, z = p.T
    angle = np.arctan2(x, -y - 0.013)
    u = np.mod(11 * angle / np.pi + 2.8 * z, 1) - 0.5
    v = np.mod(z / 0.035, 1) - 0.5
    bloom = line(np.hypot(u, v) - 0.26 - 0.09 * np.cos(5 * np.arctan2(v, u)), 0.080, 0.046)
    thread = np.maximum(bloom, 0.75 * filigree(p))
    mesh = step(0.07, 0.16, np.abs(np.sin(330 * z + 12 * angle)))
    lace = blend(flat(INK, p), SKIN, (1.0 - thread) * (0.19 + 0.19 * mesh))
    satin = flat(INK, p, 0.057)
    if name == 'suit':
        seam = z - 1.148 - 3.1 * (np.abs(x) - 0.059) ** 2
        panel = step(0.0, 0.003, seam) * step(0.01, -0.041, y)
    else:
        panel = np.ones(len(p))
    wear.fill(at, blend(satin, lace, panel), 0.00076 * thread * panel, 0.19 + 0.31 * panel, 0.22 * (1 - panel), 0.61 * panel)


def leather(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    x, y, z = p.T
    u, v, _ = c.T
    turn = np.arctan2(x, -y - 0.015)
    dip = 0.096 - 0.046 * np.sin(turn) - v
    scallop = step(-0.002, 0.002, dip + 0.003 * np.cos(28 * turn))
    curl = filigree(p)
    lace = blend(flat(INK, p), SKIN, 0.26 * (1 - curl))
    wrinkle = np.sin(128 * z + 3.7 * np.sin(turn * 2) + turn * 4) * step(0.067, 0.188, v)
    patent = blend(flat(INK, p), GRAPHITE, 0.064 + 0.05 * wrinkle)
    stitch = stitches(v - v.max() + 0.008, u)
    relief = 0.0007 * curl * scallop + 0.00063 * wrinkle + 0.0004 * stitch
    wear.fill(at, blend(patent, lace, scallop), relief, 0.152 + 0.34 * scallop, 0.27 * (1 - scallop))
    at, p, _, c = wear.select('belt')
    u, v, _ = c.T
    studs = edge(0.0034 - np.hypot(u % 0.029 - 0.0145, v - 0.023))
    border = line(np.minimum(v, v.max() - v) - 0.004, 0.0013)
    color = blend(flat(INK, p), GRAPHITE, border)
    wear.fill(at, blend(color, CHROME, studs), 0.001 * studs + 0.0005 * border, 0.29, 0.85 * studs)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, GRAPHITE, RED, BLUE, CHROME, gloss=0.26, shine=0.25)
    insignia(gear, INK, GRAPHITE, CHROME, CHROME, lambda x, z: edge(star(x, z, 0.78), 0.026))
    floral_panels(wear, 'suit')
    floral_panels(wear, 'coat')
    paint_gloves(wear, INK, GRAPHITE)
    leather(wear)
    plain(wear, 'rope', INK, 0.45)
    plain(wear, 'lining', INK * 1.27, 0.41, extra=0.53)
    plain(wear, 'collar', INK, 0.24, 0.15)
    plain(gear, 'peak', INK, 0.12, 0.15)
    plain(gear, 'mask', GRAPHITE, 0.26, 0.46)
    at, p, _, _ = gear.select('lens')
    stripe = line(p[:, 2] - 1.508 - 0.38 * (np.abs(p[:, 0]) - 0.037), 0.0024, 0.001)
    color = blend(INK, BLUE, 0.49 * step(1.515, 1.478, p[:, 2]))
    gear.fill(at, blend(color, CHROME, 0.20 * stripe), 0, 0.115, 0.46)
