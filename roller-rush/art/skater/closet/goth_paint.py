import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, fractal, rgb, step
from closet.uniform_paint import net, plain, plain_helmet
from designs import Figure, creases, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, COAL, ASH = rgb(0x16141A), rgb(0x2C2932), rgb(0x54505C)
SILVER, BONE, VEIL = rgb(0xC8CCD6), rgb(0xEDE8E0), rgb(0x1E1A24)
# Colours of their own, because the second colourway changes them differently from the cloth.
NET, DAMASK = rgb(0x17141B), rgb(0x2D2A33)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Dull satin with shiny boning, and pale laces in front and behind.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    boning = line((f.ax - 0.030) % 0.028 - 0.014, 0.0013) * (f.ax > 0.030)
    cell = (f.z / 0.020) % 1
    lace = np.maximum(line(f.x - 0.015 * (2 * cell - 1), 0.0019), line(f.x + 0.015 * (2 * cell - 1), 0.0019)) * (f.ax < 0.017)
    damask = step(0.52, 0.60, fractal(p * [1, 1, 0.8], 62, 2, 3))
    color = blend(blend(blend(flat(BLACK, p, 0.08, 60), DAMASK, 0.8 * damask), ASH, boning), BONE, lace)
    wear.fill(at, color, 0.0008 * boning + 0.0009 * lace + creases(p, f, 0.0006), 0.52 - 0.22 * damask - 0.15 * boning, extra=0.4)
    # Charcoal checks and pale lines above the hem of the pleats.
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    rise = v.max() - v
    check = np.maximum(line((u % 0.052) - 0.026, 0.0034), line((v % 0.052) - 0.026, 0.0034))
    fine = np.maximum(line((u % 0.052) - 0.010, 0.0008), line((v % 0.052) - 0.010, 0.0008))
    color = blend(blend(flat(BLACK, p, 0.08, 60), COAL * 1.25, check), ASH, 0.8 * fine)
    wear.fill(at, blend(color, BONE, np.maximum(line(rise - 0.012, 0.0030), line(rise - 0.024, 0.0012))), 0.0, 0.66, extra=0.7)
    plain(wear, 'cape', VEIL, 0.70)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    around = np.where(f.sleeve, f.seam, f.outseam)
    along = np.where(f.sleeve, f.arm, f.z)
    # The net has a few holes, where a coarser one shows.
    torn = step(0.63, 0.66, fractal(p, 24, 2, 11))
    fishnet = blend(net(p, SKIN, NET, around, along, 0.0105), net(p, SKIN, NET, around, along, 0.030), torn)
    wear.fill(at, fishnet, 0.0, 0.55, extra=0.3)
    plain(wear, 'collar', BONE, 0.50)
    plain(wear, 'belt', BLACK, 0.30)
    plain(wear, 'trousers', BLACK, 0.55)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', SILVER, 0.16, 1.0)
    plain(gear, 'stud', SILVER, 0.16, 1.0)
    plain(gear, 'chain', SILVER, 0.18, 1.0)
    plain(gear, 'peak', BLACK, 0.30)
    plain_helmet(gear, BLACK, SILVER, COAL)
    paint_gloves(wear, BLACK, ASH)
    paint_scrunchie(wear, COAL, BONE)
    paint_skin(wear, look=MakeUp(lips=rgb(0x2A141C), lids=rgb(0x241C28), ink=rgb(0x0E0C10), polish=BLACK))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=COAL, counter=BLACK, stay=COAL, thread=ASH, badge=SILVER, badge_rim=COAL, scuff=ASH, tongue=BLACK, label=BONE, sole=BLACK,
                                 welt=BONE, heel=BLACK, lace=BONE, lace_shade=ASH, metal=SILVER, wheel=BLACK, tread=COAL, ring=BONE, hub=SILVER, stopper=COAL, gloss=0.22))
