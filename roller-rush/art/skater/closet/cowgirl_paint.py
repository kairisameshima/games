import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import flat, line
from recipes import SkatePaint, denim, paint_gloves, paint_scrunchie, paint_skate, paint_skin

RED, DEEP_RED, CREAM = rgb(0xC8283A), rgb(0x7A1424), rgb(0xF6EAD2)
TAN, SADDLE, DARK = rgb(0xB9783E), rgb(0x7A4420), rgb(0x3A2014)
GOLD = rgb(0xE2B44A)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Red gingham.
    at, p, _, _ = wear.select('suit')
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11
    checks = 0.5 * (np.sin(around * 2 * np.pi / 0.020) > 0) + 0.5 * (np.sin(p[:, 2] * 2 * np.pi / 0.020) > 0)
    wear.fill(at, blend(flat(CREAM, p, 0.03, 60), RED, checks), 0.0002 * fractal(p, 260, 2), 0.72, extra=0.7)
    at, p, n, _ = wear.select('trousers')
    color, height = denim(p, np.clip(0.45 + 0.5 * (fractal(p, 20, 3) - 0.5), 0, 1))
    stitch = np.maximum(line(p[:, 0] - 0.012, 0.0008) * (n[:, 1] < 0), line(p[:, 1] + 0.010, 0.0010) * (np.abs(p[:, 0]) > 0.09))
    wear.fill(at, blend(color, GOLD, stitch), height, 0.82, extra=0.8)
    # Suede for the chaps, the fringe and the hat.
    at, p, _, _ = wear.select('coat')
    nap = fractal(p, 120, 3)
    worn = step(0.52, 0.70, fractal(p, 16, 3, 7))
    wear.fill(at, blend(np.broadcast_to(TAN, p.shape), SADDLE, 0.5 * worn) * (0.82 + 0.32 * nap)[:, None], 0.0005 * nap, 0.90, extra=0.9)
    plain(wear, 'belt', DARK, 0.45)
    plain(wear, 'collar', RED, 0.60)
    plain(wear, 'strap', DARK, 0.80)
    plain(gear, 'clasp', GOLD, 0.20, 1.0)
    plain_helmet(gear, SADDLE, DARK, DARK)
    paint_gloves(wear, SADDLE, TAN)
    paint_scrunchie(wear, DEEP_RED, RED)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=SADDLE, crease=DARK, counter=DARK, stay=TAN, thread=CREAM, badge=GOLD, badge_rim=DARK, scuff=rgb(0x9A6A40), tongue=TAN, label=RED, sole=DARK, welt=CREAM,
                                 heel=DARK, lace=CREAM, lace_shade=TAN, metal=GOLD, wheel=RED, tread=DEEP_RED, ring=CREAM, hub=GOLD, stopper=TAN))
