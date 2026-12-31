import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

# Same wardrobe after dark: the blouse knotted at the waist, a wine bow and gold key behind her,
# and the reading glasses turned teal.
IVORY, WINE, GOLD = rgb(0xF6EFE2), rgb(0x5C1B2E), rgb(0xD9AD5A)
DARK, TEAL = rgb(0x1C1420), rgb(0x1E8F86)


def blouse(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(IVORY, p, 0.06, 70)
    knot = p[:, 2] < 1.045
    color = blend(color, IVORY * 0.92, 0.5 * knot)
    wear.fill(at, color, creases(p, f, 0.0008), 0.42, extra=0.5)


def collar(wear: Atlas) -> None:
    """The stand collar and cuffs stay ivory; the small bow above her tail is wine, its key gold."""
    at, p, _, _ = wear.select('collar')
    x, y, z = p.T
    bow = (y > 0.02) & (z < 1.05) & (np.abs(x) < 0.15)
    color = flat(IVORY, p, 0.06, 70)
    color[bow] = blend(flat(WINE, p[bow], 0.08, 70), rgb(0x3A1020), 0.3 * edge(0.006 - np.abs(x[bow])))
    wear.fill(at, color, 0.0, np.where(bow, 0.46, 0.40))
    plain(wear, 'frill', IVORY, 0.44)
    plain(wear, 'ribbon', WINE, 0.34)


def tights(wear: Atlas) -> None:
    at, p, _, _ = wear.select('sock')
    color = flat(DARK, p, 0.05, 90)
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 24))
    wear.fill(at, color * (0.94 + 0.06 * ribs)[:, None], 0.0003 * ribs, 0.58, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    blouse(wear)
    collar(wear)
    plain(wear, 'belt', DARK, 0.32, extra=0.2)
    at, p, _, _ = wear.select('skirt')
    stripe = np.cos(62 * np.arctan2(p[:, 0], -p[:, 1] - 0.015))
    color = blend(flat(rgb(0x241B28), p, 0.06), WINE, 0.24 * np.maximum(stripe, 0))
    color = blend(color, IVORY, 0.28 * np.clip(12 * (stripe - 0.91), 0, 1))
    wear.fill(at, color, 0.00016 * stripe, 0.52, extra=0.6)
    plain(wear, 'trousers', DARK, 0.62)
    plain(wear, 'strap', DARK, 0.75)
    tights(wear)
    plain(gear, 'clasp', GOLD, 0.22, metal=0.85)
    plain(gear, 'chain', GOLD, 0.20, metal=0.9)
    plain(gear, 'bell', TEAL, 0.14, metal=0.05, extra=0.30)
    plain_helmet(gear, rgb(0x241B28), GOLD, rgb(0x120D16))
    paint_knee_sleeves(wear, WINE, rgb(0x241B28))
    paint_caps(gear, rgb(0x241B28), WINE, GOLD)
    paint_gloves(wear, WINE, rgb(0x241B28))
    paint_scrunchie(wear, WINE, rgb(0x241B28))
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WINE, crease=rgb(0x3A1B2A), counter=GOLD, stay=rgb(0x241B28), thread=GOLD, badge=IVORY, badge_rim=GOLD,
                                 scuff=rgb(0x4A2436), tongue=IVORY, label=GOLD, sole=rgb(0x120D16), welt=GOLD, heel=rgb(0x120D16),
                                 lace=GOLD, lace_shade=WINE, metal=GOLD, wheel=rgb(0xE85A6E), tread=WINE, ring=IVORY, hub=GOLD,
                                 stopper=WINE, gloss=0.30))
