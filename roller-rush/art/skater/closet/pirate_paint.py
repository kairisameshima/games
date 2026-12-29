import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import feathers, plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, OXBLOOD, WINE = rgb(0x19141A), rgb(0x8A1624), rgb(0x4A0C18)
GOLD, DARK_GOLD, LINEN, LEATHER = rgb(0xE2B450), rgb(0x8A6420), rgb(0xF0E8D8), rgb(0x3A241A)


def paint(wear: Atlas, gear: Atlas) -> None:
    # A black corset with gold boning and a laced front.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    boning = line((f.ax - 0.030) % 0.030 - 0.015, 0.0012) * (f.ax > 0.030)
    cell = (f.z / 0.022) % 1
    lace = np.maximum(line(f.x - 0.014 * (2 * cell - 1), 0.0018), line(f.x + 0.014 * (2 * cell - 1), 0.0018)) * f.front * (f.ax < 0.016)
    color = blend(blend(flat(BLACK, p, 0.08, 60), DARK_GOLD, boning), LINEN, lace)
    wear.fill(at, color, 0.0008 * boning + 0.0008 * lace, 0.40, metal=0.6 * boning, extra=0.4)
    # The coat, and its tails, which have a gold border.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    seam = line(f.ax - 0.036 - 0.05 * np.clip(f.z - 1.0, 0, 1), 0.0016) * ~f.front * ~f.sleeve
    wear.fill(at, blend(flat(OXBLOOD, p, 0.10, 50), GOLD, seam), creases(p, f, 0.0014), 0.72, extra=0.8)
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    fold = fractal(p * [1, 1, 0.2], 40, 3)
    gold = np.maximum(line(rim - 0.010, 0.0040), line(rim - 0.020, 0.0012))
    wear.fill(at, blend(np.broadcast_to(OXBLOOD, p.shape) * (0.84 + 0.28 * fold)[:, None], GOLD, gold), 0.0005 * fold, 0.70 - 0.3 * gold, metal=0.8 * gold, extra=0.7)
    # Black felt with a worn nap, for the hat.
    at, p, _, _ = wear.select('cape')
    felt = fractal(p, 180, 3)
    wear.fill(at, np.broadcast_to(BLACK * 1.2, p.shape) * (0.82 + 0.36 * felt)[:, None], 0.0005 * felt, 0.92, extra=1.0)
    feathers(wear, LINEN, OXBLOOD)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    wear.fill(at, blend(flat(LEATHER, p, 0.20, 40), BLACK, 0.5 * step(0.5, 0.7, fractal(p, 18, 3, 5))), creases(p, f, 0.0012), 0.42, extra=0.3)
    plain(wear, 'lining', GOLD, 0.36, 0.7)
    plain(wear, 'collar', LINEN, 0.60)
    plain(wear, 'belt', LEATHER, 0.45)
    plain(wear, 'trousers', BLACK, 0.55)
    plain(wear, 'ribbon', WINE, 0.50)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', GOLD, 0.20, 1.0)
    plain_helmet(gear, BLACK, GOLD, BLACK)
    paint_gloves(wear, LEATHER, BLACK)
    paint_scrunchie(wear, WINE, OXBLOOD)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA82430), lids=rgb(0x4A2A28), ink=BLACK, polish=OXBLOOD))
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=BLACK, counter=BLACK, stay=OXBLOOD, thread=GOLD, badge=GOLD, badge_rim=BLACK, scuff=rgb(0x5E4030), tongue=LEATHER, label=OXBLOOD, sole=BLACK,
                                 welt=GOLD, heel=BLACK, lace=LINEN, lace_shade=DARK_GOLD, metal=GOLD, wheel=OXBLOOD, tread=WINE, ring=GOLD, hub=GOLD, stopper=BLACK))
