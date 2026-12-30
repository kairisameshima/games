import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat, line
from outfits.shared.uniform_paint import net, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, COAL, ASH = rgb(0x0C0A10), rgb(0x1E1B24), rgb(0x3C3844)
SILVER, BLOOD, BLOOD_DEEP = rgb(0xD2D6E0), rgb(0x9E0C22), rgb(0x3E0510)
NET = rgb(0x120810)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Wet-look black vinyl, boned in blood red, laced in pale silver behind.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    boning = line((f.ax - 0.030) % 0.028 - 0.014, 0.0013) * (f.ax > 0.030)
    cell = (f.z / 0.020) % 1
    lace = np.maximum(line(f.x - 0.015 * (2 * cell - 1), 0.0019), line(f.x + 0.015 * (2 * cell - 1), 0.0019)) * (f.ax < 0.017)
    sheen = fractal(p * [1, 1, 0.8], 70, 2)
    color = blend(blend(blend(flat(BLACK, p, 0.03, 20), COAL, 0.4 * sheen), BLOOD, boning), SILVER, lace)
    wear.fill(at, color, 0.0008 * boning + 0.0009 * lace + creases(p, f, 0.0005), 0.14 - 0.08 * boning, extra=0.7)
    # Three layered lace tiers, each with a scalloped blood-red hem.
    at, p, _, c = wear.select('frill')
    u, v, _ = c.T
    rim = v.max() - v
    check = np.maximum(line((u % 0.040) - 0.020, 0.0030), line((v % 0.040) - 0.020, 0.0030))
    color = blend(flat(BLACK, p, 0.05, 50), COAL, check)
    wear.fill(at, blend(color, BLOOD, line(rim - 0.009, 0.0030)), 0.0, 0.58, extra=0.6)
    plain(wear, 'lining', BLOOD_DEEP, 0.34)
    plain(wear, 'skirt', BLACK, 0.52)
    # Fishnets, torn in a few places to show a coarser net beneath.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    around = np.where(f.sleeve, f.seam, f.outseam)
    along = np.where(f.sleeve, f.arm, f.z)
    torn = step(0.63, 0.66, fractal(p, 24, 2, 11))
    fishnet = blend(net(p, SKIN, NET, around, along, 0.0105), net(p, SKIN, NET, around, along, 0.030), torn)
    wear.fill(at, fishnet, 0.0, 0.55, extra=0.3)
    plain(wear, 'collar', BLACK, 0.50)
    plain(wear, 'belt', BLACK, 0.26)
    plain(wear, 'strap', BLACK, 0.72)
    plain(wear, 'trousers', BLACK, 0.55)
    # Silver chain harness, buckle, studs and clasp hardware.
    plain(gear, 'clasp', SILVER, 0.14, 1.0)
    plain(gear, 'stud', SILVER, 0.16, 1.0)
    plain(gear, 'chain', SILVER, 0.18, 1.0)
    plain_helmet(gear, BLACK, SILVER, COAL)
    paint_gloves(wear, BLACK, ASH)
    paint_scrunchie(wear, COAL, ASH)
    paint_skin(wear, look=MakeUp(lips=rgb(0x4A0714), lids=rgb(0x201822), ink=rgb(0x0C0A10), polish=BLOOD))
    # The platform wedge shares the boot's heel coat, so it stacks in the same blood-red layers.
    paint_skate(gear, SkatePaint(leather=BLACK, crease=COAL, counter=BLACK, stay=SILVER, thread=ASH, badge=SILVER, badge_rim=COAL, scuff=ASH, tongue=BLACK, label=BLOOD, sole=BLACK,
                                 welt=BLOOD, heel=BLOOD, lace=SILVER, lace_shade=COAL, metal=SILVER, wheel=BLACK, tread=BLOOD_DEEP, ring=SILVER, hub=SILVER, stopper=COAL, gloss=0.30))
