import numpy as np

from atlas import Atlas, blend, fractal, heart, rgb, step, stitches
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, petals, plain
from outfits.shared.velvet_paint import finish, insignia, lace


PATENT, RED, WINE, GOLD = map(rgb, [0x181522, 0xDA113C, 0x71092A, 0xE7AF5D])


def spade(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    head = edge(heart(x * 0.87, -(y - 0.18) * 0.99), 0.021)
    stem = edge(-0.22 - y, 0.03) * edge(y + 0.86, 0.03) * edge(0.074 + 0.46 * (y + 0.22) ** 2 - np.abs(x), 0.02)
    return np.maximum(head, stem)


def boning(wear: Atlas) -> None:
    at, p, _, _ = wear.select('coat')
    x, y, z = p.T
    angle = np.arctan2(x, -y - 0.014)
    rib = np.abs(np.sin(angle * 7)) * 0.017
    stay = line(rib, 0.0043)
    topstitch = stitches(rib - 0.006, z)
    busk = line(x, 0.014) * step(0.01, -0.03, y)
    color = blend(flat(PATENT, p), WINE, 0.40 * stay + busk)
    color = blend(color, GOLD, 0.8 * topstitch)
    wear.fill(at, color, 0.0013 * stay + 0.00043 * topstitch, 0.145 + stay * 0.093, 0.19 + 0.30 * topstitch, 0.015)


def patent_skirt(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    x, y, z = p.T
    angle = np.arctan2(y + 0.015, x)
    seam = 0.022 * np.abs(np.sin(4 * (angle + 0.02)))
    inset = step(0.014, 0.032, z - 0.765) * edge(0.28 - np.abs(np.cos(angle)))
    color = blend(flat(PATENT, p), WINE, 0.28 * inset + 0.46 * line(seam, 0.0022))
    thread = stitches(seam - 0.003, v) + stitches(z - 0.786, u)
    wear.fill(at, blend(color, RED, thread), 0.0005 * thread - 0.00085 * line(seam, 0.0012), 0.16, 0.19, 0.03)
    at, p, _, c = wear.select('lining')
    u, v, _ = c.T
    studs = edge(0.0034 - np.hypot(u % 0.035 - 0.0175, v - 0.025))
    border = line(np.minimum(v, v.max() - v) - 0.004, 0.0017)
    paint = blend(flat(WINE, p), RED, 0.82 * border)
    wear.fill(at, blend(paint, GOLD, studs), 0.0012 * studs + 0.0005 * border, 0.25, 0.15 + 0.75 * studs)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, PATENT, WINE, RED, RED, GOLD, gloss=0.21, shine=0.28)
    insignia(gear, PATENT, WINE, RED, GOLD, spade)
    petals(wear, WINE, RED)
    lace(wear, RED, WINE, GOLD)
    plain(wear, 'collar', RED, 0.26)
    plain(wear, 'rope', RED, 0.29)
    plain(wear, 'belt', PATENT, 0.24)
    boning(wear)
    patent_skirt(wear)
    at, p, _, _ = wear.select('tights')
    x, y, _ = p.T
    seam = line(x - 0.081, 0.0020) * step(0.012, 0.032, y)
    color = blend(flat(PATENT * 0.8 + rgb(0x703640) * 0.21, p), RED, seam)
    wear.fill(at, color, 0.00019 * fractal(p, 230, 2) + 0.0004 * seam, 0.57, extra=0.67)
    at, p, _, _ = wear.select('rib')
    motif = filigree(p)
    wear.fill(at, blend(WINE, RED, motif), 0.00065 * motif, 0.48, extra=0.69)
