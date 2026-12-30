import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, flat, line
from outfits.shared.uniform_paint import feathers, filigree, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

MIDNIGHT, DUSK, STEEL = rgb(0x120F1C), rgb(0x2C2650), rgb(0x3C3868)
GOLD, LIGHT = rgb(0xE8C05A), rgb(0xFFE9A0)
FEATHER_FOOT, FEATHER_TIP = rgb(0x0A0812), rgb(0x463A6C)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = np.maximum(line(f.ax - 0.046 - 0.14 * np.abs(f.z - 1.02), 0.0018), line(f.x, 0.0012) * f.front)
    # A thin curling filigree of gold traces the open back.
    filig = filigree(p) * (p[:, 1] > 0.0)
    color = blend(blend(flat(MIDNIGHT, p, 0.05, 60), GOLD, seam), GOLD, 0.4 * filig)
    wear.fill(at, color, creases(p, f, 0.0007) + 0.0006 * seam + 0.0005 * filig, 0.28, metal=0.85 * seam + 0.5 * filig, extra=0.3)
    feathers(wear, FEATHER_FOOT, FEATHER_TIP, 0.10)
    plain(wear, 'collar', GOLD, 0.26, 0.9)
    plain(wear, 'belt', GOLD, 0.24, 0.85)
    plain(wear, 'tights', MIDNIGHT, 0.30)
    plain(wear, 'trousers', MIDNIGHT, 0.18, 0.08)
    plain(wear, 'strap', STEEL, 0.78)
    plain(gear, 'clasp', GOLD, 0.16, 1.0)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, flat(LIGHT, p, 0.02), 0.0, 0.14, light=0.85)
    plain_helmet(gear, MIDNIGHT, GOLD, DUSK)
    paint_gloves(wear, MIDNIGHT, DUSK)
    paint_scrunchie(wear, GOLD, LIGHT)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9A3C56), lids=rgb(0x4A3A64), ink=rgb(0x2A1C3A), polish=GOLD))
    paint_skate(gear, SkatePaint(leather=MIDNIGHT, crease=DUSK, counter=MIDNIGHT, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=MIDNIGHT, scuff=DUSK, tongue=MIDNIGHT, label=GOLD, sole=GOLD, welt=GOLD,
                                 heel=MIDNIGHT, lace=GOLD, lace_shade=rgb(0xA8842E), metal=GOLD, wheel=STEEL, tread=DUSK, ring=GOLD, hub=GOLD, stopper=GOLD, gloss=0.16))
