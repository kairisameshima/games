import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line, stars_field
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

INK, PLUM, LILAC = rgb(0x1C1426), rgb(0x4E2480), rgb(0x9A62DC)
PUMPKIN, GOLD, SLIME = rgb(0xF07A1E), rgb(0xE8BC4A), rgb(0x66D84E)
SKIRT_HEM = 0.752
STRIPE = 0.044


def paint_dress(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = line(f.ax - 0.044 - 0.12 * np.abs(f.z - 1.02), 0.0018)
    wear.fill(at, blend(flat(PLUM, p, 0.08, 60), PUMPKIN, seam), creases(p, f, 0.0010) + 0.0006 * seam, 0.46, extra=0.5)
    # Night sky that is sprinkled with gold stars toward the hem.
    at, p, _, _ = wear.select('skirt')
    rise, around = p[:, 2] - SKIRT_HEM, np.arctan2(p[:, 0], p[:, 1] + 0.015) * 0.2
    stars = edge(stars_field(around, rise - 0.020, 0.040, 0.0095)) * (rise > 0.020) * (rise < 0.140)
    hem = edge(0.010 - rise)
    color = blend(blend(flat(INK, p, 0.05, 60), PLUM, step(0.0, 0.20, rise)), GOLD, stars)
    wear.fill(at, blend(color, PUMPKIN, hem), 0.0005 * hem, 0.50 - 0.2 * stars, metal=0.7 * stars, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    stripes = step(-0.08, 0.08, np.sin(np.where(f.sleeve, f.arm, f.z) * 2 * np.pi / STRIPE))
    wear.fill(at, blend(flat(INK, p, 0.05, 80), LILAC, stripes), 0.0, 0.60, extra=0.7)
    at, p, _, _ = wear.select('coat')
    felt = fractal(p, 180, 3)
    wear.fill(at, np.broadcast_to(INK * 1.25, p.shape) * (0.80 + 0.40 * felt)[:, None], 0.0006 * felt, 0.94, extra=1.0)
    plain(wear, 'collar', PUMPKIN, 0.50)
    plain(wear, 'ribbon', PUMPKIN, 0.44)
    plain(wear, 'belt', INK, 0.34)
    plain(wear, 'trousers', INK, 0.60)
    plain(wear, 'strap', INK, 0.80)
    plain(gear, 'clasp', GOLD, 0.20, 1.0)
    plain_helmet(gear, INK, PLUM, INK)
    paint_gloves(wear, INK, PLUM)
    paint_scrunchie(wear, PLUM, LILAC)
    paint_skin(wear, look=MakeUp(lips=rgb(0x6E2070), lids=rgb(0x4C7A3A), ink=INK, polish=SLIME))
    paint_skate(gear, SkatePaint(leather=INK, crease=PLUM * 0.7, counter=INK, stay=PLUM, thread=PUMPKIN, badge=GOLD, badge_rim=INK, scuff=PLUM * 0.6, tongue=INK, label=PUMPKIN, sole=INK,
                                 welt=PUMPKIN, heel=INK, lace=PUMPKIN, lace_shade=rgb(0x9A4A10), metal=GOLD, wheel=LILAC, tread=PLUM, ring=GOLD, hub=INK, stopper=SLIME, gloss=0.10))
