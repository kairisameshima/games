import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

WHITE, LILAC = rgb(0xFCF6FA), rgb(0xCDB6E6)
PINK, ROSE, AQUA, GOLD = rgb(0xFF92CC), rgb(0xE0428E), rgb(0x7ADCF0), rgb(0xF4CC60)
OUTER_HEM, INNER_HEM = 0.772, 0.742


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    side = f.ax - 0.040 - 0.20 * np.abs(f.z - 1.01)
    color = blend(flat(WHITE, p, 0.03, 60), PINK, edge(side))
    wear.fill(at, blend(color, GOLD, line(side, 0.0018)), creases(p, f, 0.0007), 0.36, metal=0.8 * line(side, 0.0018), extra=0.3)
    at, p, _, _ = wear.select('skirt')
    rise = p[:, 2] - OUTER_HEM
    color = blend(flat(PINK, p, 0.04, 60), WHITE, step(0.05, 0.20, rise))
    gold = line(rise - 0.012, 0.0024)
    wear.fill(at, blend(color, GOLD, gold), 0.0, 0.40, metal=0.8 * gold, extra=0.4)
    at, p, _, _ = wear.select('frill')
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), AQUA, edge(0.010 - (p[:, 2] - INNER_HEM))), 0.0, 0.60, extra=0.6)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.4], 60, 3)
    wear.fill(at, np.broadcast_to(ROSE, p.shape) * (0.84 + 0.30 * fold)[:, None], 0.0006 * fold, 0.34, extra=0.4)
    plain(wear, 'collar', GOLD, 0.28, 0.8)
    plain(wear, 'belt', AQUA, 0.36)
    plain(wear, 'tights', WHITE, 0.45)
    plain(wear, 'trousers', WHITE, 0.55)
    plain(wear, 'strap', LILAC, 0.80)
    at, p, _, _ = gear.select('clasp')
    jewel = p[:, 2] < 1.30
    gear.fill(at, np.where(jewel[:, None], ROSE, GOLD), 0.0, 0.12, np.where(jewel, 0.0, 1.0), light=0.3 * jewel)
    at, p, _, _ = gear.select('chain')
    top = p[:, 2] > 1.305
    gear.fill(at, np.where(top[:, None], GOLD, WHITE), 0.0, 0.18, np.where(top, 0.7, 0.0), light=0.35 * top)
    plain_helmet(gear, PINK, WHITE, ROSE)
    paint_gloves(wear, WHITE, PINK)
    paint_scrunchie(wear, ROSE, PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD8587C), lids=rgb(0xD890C0), ink=rgb(0x5A2A50), polish=PINK))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=LILAC, counter=PINK, stay=PINK, thread=GOLD, badge=GOLD, badge_rim=ROSE, scuff=LILAC, tongue=WHITE, label=ROSE, sole=ROSE, welt=GOLD, heel=PINK,
                                 lace=ROSE, lace_shade=rgb(0xA02A64), metal=GOLD, wheel=AQUA, tread=rgb(0x3A9AB0), ring=WHITE, hub=GOLD, stopper=ROSE, gloss=0.12))
