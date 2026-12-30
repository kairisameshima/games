import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, BURGUNDY, WINE = rgb(0x171219), rgb(0x7A1830), rgb(0x430C1C)
GOLD, DARK_GOLD, LINEN, LEATHER = rgb(0xDDB24C), rgb(0x8A6420), rgb(0xECE2CE), rgb(0x3A2418)


def paint_top(wear: Atlas) -> None:
    """Pale, worn linen chemise, gathered under the corset."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    fold = fractal(p * [1, 1, 0.6], 70, 3)
    color = flat(LINEN, p, 0.08, 60) * (0.9 + 0.2 * fold)[:, None]
    wear.fill(at, color, creases(p, f, 0.0010) + 0.0004 * fold, 0.58, extra=0.4)


def paint_corset(wear: Atlas) -> None:
    """Dark leather, boned, with a burgundy lace up the front."""
    at, p, n, _ = wear.select('belt')
    f = Figure(p, n)
    boning = line((f.ax - 0.015) % 0.028 - 0.014, 0.0012) * (f.ax > 0.015)
    cell = (f.z / 0.020) % 1
    lace = np.maximum(line(f.x - 0.012 * (2 * cell - 1), 0.0018), line(f.x + 0.012 * (2 * cell - 1), 0.0018)) * f.front * (f.ax < 0.014)
    color = blend(blend(flat(LEATHER, p, 0.08, 60), DARK_GOLD, boning), BURGUNDY, lace)
    wear.fill(at, color, 0.0008 * boning + 0.0008 * lace, 0.42, metal=0.5 * boning, extra=0.4)


def paint_skirt(wear: Atlas) -> None:
    """Ragged burgundy strips, darker where they fray, with a worn pale edge."""
    at, p, _, c = wear.select('skirt')
    _, v, _ = c.T
    rim = v.max() - v
    fray = fractal(p * [1, 1, 0.3], 220, 3)
    color = flat(BURGUNDY, p, 0.10, 50) * (0.85 + 0.3 * fray)[:, None]
    color = blend(color, LINEN, line(rim - 0.006, 0.0040) * step(0.45, 0.75, fray))
    wear.fill(at, color, 0.0004 * fray, 0.62, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_corset(wear)
    paint_skirt(wear)
    plain(wear, 'trousers', BLACK, 0.55)
    plain(wear, 'collar', LEATHER, 0.45)
    plain(wear, 'frill', LINEN, 0.30, extra=0.5)
    plain(wear, 'lining', BURGUNDY, 0.42)
    plain(wear, 'ribbon', WINE, 0.50)
    plain(wear, 'tights', LEATHER, 0.40)
    plain(wear, 'strap', BLACK, 0.80)
    plain(wear, 'cape', BURGUNDY, 0.78, extra=0.6)
    plain(gear, 'clasp', GOLD, 0.20, 1.0)
    paint_gloves(wear, LEATHER, BLACK)
    paint_scrunchie(wear, WINE, BURGUNDY)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA82430), lids=rgb(0x4A2A28), ink=BLACK, polish=BURGUNDY))
    plain_helmet(gear, BLACK, BURGUNDY, BLACK)
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=BLACK, counter=BLACK, stay=BURGUNDY, thread=GOLD, badge=GOLD, badge_rim=BLACK, scuff=rgb(0x5E4030), tongue=LEATHER, label=BURGUNDY, sole=BLACK,
                                 welt=GOLD, heel=BLACK, lace=LINEN, lace_shade=DARK_GOLD, metal=GOLD, wheel=BURGUNDY, tread=WINE, ring=GOLD, hub=GOLD, stopper=BLACK))
