import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, fractal, rgb
from closet.uniform_paint import net, plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_scrunchie, paint_skate, paint_skin, paint_straps

NIGHT, INDIGO, VIOLET = rgb(0x15131F), rgb(0x2C2450), rgb(0x8A3CE0)
STEEL, SILVER = rgb(0x8E94A4), rgb(0xD4D8E2)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    fold = line(f.x - 0.55 * (f.z - 1.205), 0.0016) * f.front
    wear.fill(at, blend(flat(INDIGO, p, 0.08, 60), VIOLET, fold), creases(p, f, 0.0012), 0.70, extra=0.7)
    at, p, _, c = wear.select('skirt')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    wear.fill(at, blend(flat(INDIGO, p, 0.08, 60), VIOLET, line(rim - 0.008, 0.0026)), 0.0, 0.66, extra=0.6)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    wear.fill(at, net(p, SKIN, NIGHT, np.where(f.sleeve, f.seam, f.outseam), np.where(f.sleeve, f.arm, f.z)), 0.0, 0.60, extra=0.4)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.4], 60, 3)
    wear.fill(at, np.broadcast_to(VIOLET, p.shape) * (0.74 + 0.40 * fold)[:, None], 0.0008 * fold, 0.62, extra=0.7)
    plain(wear, 'collar', NIGHT, 0.60)
    plain(wear, 'belt', NIGHT, 0.55)
    plain(wear, 'trousers', NIGHT, 0.60)
    # A steel plate with a crescent.
    at, p, _, _ = gear.select('clasp')
    x, z = p[:, 0], p[:, 2] - 1.585
    moon = np.minimum(0.014 - np.hypot(x, z), np.hypot(x - 0.006, z - 0.003) - 0.0115)
    gear.fill(at, blend(flat(SILVER, p, 0.08, 160), NIGHT, edge(moon)), -0.0005 * edge(moon), 0.26, 1.0)
    paint_caps(gear, STEEL, STEEL, NIGHT)
    paint_straps(wear, NIGHT, VIOLET)
    plain_helmet(gear, NIGHT, INDIGO, NIGHT)
    paint_gloves(wear, NIGHT, INDIGO)
    paint_scrunchie(wear, INDIGO, VIOLET)
    paint_skin(wear, look=MakeUp(lips=rgb(0x8E3A58), lids=rgb(0x3A2A58), ink=NIGHT, polish=VIOLET))
    paint_skate(gear, SkatePaint(leather=NIGHT, crease=INDIGO, counter=NIGHT, stay=INDIGO, thread=VIOLET, badge=SILVER, badge_rim=NIGHT, scuff=INDIGO, tongue=NIGHT, label=VIOLET, sole=NIGHT,
                                 welt=VIOLET, heel=NIGHT, lace=VIOLET, lace_shade=INDIGO, metal=STEEL, wheel=VIOLET, tread=INDIGO, ring=SILVER, hub=NIGHT, stopper=INDIGO))
