import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.redeye_paint import kick_pleats
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin

# A burgundy flight blazer with gold wings and buttons, ivory lapels and lining, and a red scarf.
BURGUNDY, DEEP = rgb(0x5A1B2E), rgb(0x2E0E18)
GOLD, IVORY, RED = rgb(0xE0B35C), rgb(0xF6EFE2), rgb(0xC43347)
DARK = rgb(0x1C0F14)


def blazer(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(BURGUNDY, p, 0.09, 90)
    cuff = edge(f.arm - 0.300) * f.sleeve
    braid = line(np.abs(f.arm - 0.327) - 0.012, 0.0032) * f.sleeve
    color = blend(blend(color, DEEP, cuff), GOLD, braid)
    wear.fill(at, color, creases(p, f, 0.0009) + 0.0008 * braid, 0.74, 0.18 * braid, extra=0.86)
    plain(wear, 'collar', IVORY, 0.42)


def scarf(wear: Atlas) -> None:
    at, p, _, c = wear.select('ribbon')
    u, v, _ = c.T
    mark = line((u * 9 + v * 4) % 1 - 0.5, 0.10, 0.03)
    color = blend(flat(RED, p, 0.08, 90), GOLD, 0.7 * mark)
    wear.fill(at, color, 0.0004 * mark, 0.38, extra=0.56)


def tights(wear: Atlas) -> None:
    at, p, _, _ = wear.select('sock')
    color = flat(DARK, p, 0.05, 90)
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 24))
    wear.fill(at, color * (0.94 + 0.06 * ribs)[:, None], 0.0003 * ribs, 0.56, extra=0.4)





def paint(wear: Atlas, gear: Atlas) -> None:
    blazer(wear)
    scarf(wear)
    kick_pleats(wear, BURGUNDY, DEEP, GOLD, IVORY)
    plain(wear, 'belt', DEEP, 0.40)
    plain(wear, 'trousers', DARK, 0.62)
    plain(wear, 'strap', DARK, 0.75)
    tights(wear)
    plain(gear, 'clasp', GOLD, 0.20, metal=0.9)
    plain(gear, 'brass', GOLD, 0.22, metal=0.85)
    plain_helmet(gear, BURGUNDY, GOLD, DEEP)
    paint_knee_sleeves(wear, DEEP, BURGUNDY)
    paint_caps(gear, BURGUNDY, DEEP, GOLD)
    paint_gloves(wear, DEEP, BURGUNDY)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=BURGUNDY, crease=rgb(0x401828), counter=GOLD, stay=DEEP, thread=GOLD, badge=IVORY, badge_rim=GOLD,
                                 scuff=rgb(0x50263A), tongue=IVORY, label=GOLD, sole=rgb(0x15090F), welt=GOLD, heel=rgb(0x15090F),
                                 lace=IVORY, lace_shade=GOLD, metal=GOLD, wheel=rgb(0xE8B65C), tread=DEEP, ring=IVORY, hub=GOLD,
                                 stopper=DEEP, gloss=0.32))
