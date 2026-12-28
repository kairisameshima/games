import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import Complexion, MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, WINE, BLOOD = rgb(0x120E14), rgb(0x5C0A1A), rgb(0xB0122A)
GOLD, IVORY = rgb(0xD8AC4A), rgb(0xF4ECE0)
PALE = Complexion(base=rgb(0xDAB29A), shade=rgb(0xAE8070), blush=rgb(0xCB8478), bright=rgb(0xEECDB8), lids=rgb(0x7E2C3C), freckle=rgb(0xC99C88), sheen=rgb(0xFFEBDF), rouge=rgb(0xC06070))


def paint_suit(wear: Atlas) -> None:
    """Black velvet around a front of wine-red brocade."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    side = f.ax - 0.040 - 0.16 * np.abs(f.z - 1.01)
    front = f.front * edge(-side)
    lattice = np.minimum(np.abs(((f.x + f.z) / 0.020) % 1 - 0.5), np.abs(((f.x - f.z) / 0.020) % 1 - 0.5))
    brocade = blend(flat(BLOOD, p, 0.06, 60), WINE, edge(0.10 - lattice, 0.03))
    color = np.where(front[:, None] > 0.5, brocade, flat(BLACK, p, 0.08, 60))
    seam = line(side, 0.0016) * f.front
    color = blend(color, GOLD, seam)
    wear.fill(at, color, creases(p, f, 0.0007) + 0.0008 * seam, np.where(front > 0.5, 0.34, 0.75), metal=0.8 * seam, extra=0.6)


def paint_cape(wear: Atlas) -> None:
    """Black outside, blood red inside. The painter knows the lining by its negative width."""
    at, p, _, c = wear.select('cape')
    fold = fractal(p * [1, 1, 0.3], 40, 3)
    color = np.where((c[:, 2] < 0)[:, None], BLOOD, BLACK) * (0.84 + 0.28 * fold)[:, None]
    wear.fill(at, color, 0.0005 * fold, np.where(c[:, 2] < 0, 0.30, 0.62), extra=0.6)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_cape(wear)
    plain(wear, 'lining', BLOOD, 0.32)
    plain(wear, 'collar', GOLD, 0.30, 0.8)
    plain(wear, 'belt', BLACK, 0.30)
    plain(wear, 'ribbon', BLACK, 0.40)
    plain(wear, 'tights', BLACK, 0.36)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    plain(gear, 'teeth', IVORY, 0.20)
    plain_helmet(gear, BLACK, BLOOD, WINE)
    paint_gloves(wear, BLACK, WINE)
    paint_scrunchie(wear, WINE, BLOOD)
    paint_skin(wear, look=MakeUp(lips=rgb(0x8E0A1E), lids=rgb(0x4A1420), ink=BLACK, polish=BLOOD), tone=PALE)
    paint_skate(gear, SkatePaint(leather=BLACK, crease=rgb(0x2A2028), counter=BLACK, stay=WINE, thread=GOLD, badge=GOLD, badge_rim=BLACK, scuff=rgb(0x3A2E36), tongue=BLACK, label=BLOOD,
                                 sole=BLACK, welt=GOLD, heel=BLACK, lace=BLOOD, lace_shade=WINE, metal=GOLD, wheel=BLOOD, tread=WINE, ring=GOLD, hub=BLACK, stopper=WINE, gloss=0.18, shine=0.3))
