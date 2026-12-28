import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases, edge, flat, line, rim_line
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

BLACK, SOFT_BLACK = rgb(0x17151C), rgb(0x2B2833)
LINEN, LINEN_SHADE = rgb(0xF5F2EC), rgb(0xCFCAD0)
SILVER = rgb(0xDCDFE6)
SKIRT_HEM = 0.728
# The bib of the apron, from the waistband to the neckline.
BIB_HALF, BIB_TOP = 0.056, 1.232


def lace(u: np.ndarray, rise: np.ndarray, pitch: float) -> tuple[np.ndarray, np.ndarray]:
    """A row of scallops along an edge at rise = 0, and the holes in them."""
    across = ((u / pitch) % 1 - 0.5) * pitch
    scallop = edge(pitch * 0.62 + np.sqrt(np.clip((pitch / 2) ** 2 - across ** 2, 0, None)) - rise)
    return scallop, edge(pitch * 0.17 - np.hypot(across, rise - pitch * 0.55))


def paint_dress(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color, height = flat(BLACK, p, 0.08, 60), creases(p, f, 0.0012)
    front = f.front & ~f.sleeve
    inside = np.minimum(BIB_HALF + 0.10 * np.clip(f.z - 1.03, 0, 1) - f.ax, BIB_TOP - f.z)
    bib = edge(inside) * front
    tucks = line((f.ax % 0.014) - 0.007, 0.0007) * edge(inside - 0.010) * front
    color = blend(color, LINEN, bib)
    color = blend(color, LINEN_SHADE, 0.75 * np.maximum(tucks, line(inside - 0.006, 0.0008) * bib))
    wear.fill(at, color, height + 0.0012 * bib - 0.0005 * tucks, 0.66, extra=0.6)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    around = np.arctan2(p[:, 0], p[:, 1] + 0.015) * 0.2
    trim, holes = lace(around, p[:, 2] - SKIRT_HEM, 0.014)
    color = blend(blend(flat(BLACK, p, 0.08, 60), LINEN, trim), BLACK, 0.8 * holes)
    wear.fill(at, color, 0.0006 * trim - 0.0004 * holes, 0.66, extra=0.6)


def paint_frills(wear: Atlas) -> None:
    """White cotton: the apron with a line of openwork inside its ruffle, the shoulder straps and the headpiece."""
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    apron = p[:, 2] < 1.0
    rim = np.where(apron, np.minimum(np.minimum(u, total - u), v[apron].max() - v), 1.0)
    along = np.where(np.minimum(u, total - u) < v[apron].max() - v, v, u)
    holes = edge(0.0021 - np.hypot((along % 0.0095) - 0.00475, rim - 0.034))
    seam = line(rim - 0.027, 0.0008)
    fold = fractal(p * [1, 1, 0.35], 70, 3)
    color = flat(LINEN, p, 0.03, 60) * (0.93 + 0.08 * fold)[:, None]
    color = blend(color, LINEN_SHADE, 0.8 * seam)
    color = blend(color, SOFT_BLACK, 0.8 * holes)
    wear.fill(at, color, 0.0004 * fold - 0.0005 * holes, 0.78, extra=0.7)


def paint_linen(wear: Atlas) -> None:
    """The bow, the waistband, and the bands at the neckline, sleeves and stockings."""
    for coat in ('lining', 'belt', 'collar'):
        at, p, _, _ = wear.select(coat)
        fold = fractal(p * [1, 1, 0.4], 60, 3)
        wear.fill(at, flat(LINEN, p, 0.03, 60) * (0.90 + 0.12 * fold)[:, None], 0.0006 * fold, 0.62, extra=0.6)


def paint_dark_cloth(wear: Atlas) -> None:
    at, p, _, _ = wear.select('ribbon')
    wear.fill(at, flat(BLACK, p, 0.06, 90), 0.0002 * fractal(p, 260, 2), 0.38, extra=0.4)
    at, p, _, _ = wear.select('tights')
    rib = np.abs(np.sin(np.arctan2(p[:, 1] + 0.02, np.abs(p[:, 0]) - 0.075) * 40))
    wear.fill(at, flat(SOFT_BLACK, p, 0.05, 80) * (0.86 + 0.14 * rib)[:, None], 0.00015 * rib, 0.52, extra=0.6)


def paint_helmet(gear: Atlas) -> None:
    """Black lacquer with a white rim."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    color = blend(flat(BLACK, p, 0.03), LINEN, edge(0.011 - rim))
    fill_shell(gear, color, 0.0, 0.14)
    paint_helmet_lining(gear, BLACK)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    paint_skirt(wear)
    paint_frills(wear)
    paint_linen(wear)
    paint_dark_cloth(wear)
    paint_gloves(wear, LINEN, LINEN_SHADE)
    paint_scrunchie(wear, LINEN_SHADE, LINEN)
    paint_skin(wear)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(SILVER, p, 0.06, 160), 0.0, 0.18, 1.0)
    paint_helmet(gear)
    paint_skate(gear, SkatePaint(leather=BLACK, crease=SOFT_BLACK, counter=BLACK, stay=SOFT_BLACK, thread=LINEN_SHADE, badge=LINEN, badge_rim=BLACK, scuff=rgb(0x4A4654),
                                 tongue=BLACK, label=LINEN, sole=BLACK, welt=LINEN, heel=BLACK, lace=LINEN, lace_shade=LINEN_SHADE, metal=SILVER,
                                 wheel=LINEN, tread=LINEN_SHADE, ring=BLACK, hub=SILVER, stopper=BLACK, gloss=0.16))
