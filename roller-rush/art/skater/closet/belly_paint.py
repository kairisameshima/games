import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

TEAL, DEEP_TEAL, AQUA = rgb(0x0E8A90), rgb(0x064650), rgb(0x5AE0D8)
GOLD, DARK_GOLD, GARNET = rgb(0xF0C050), rgb(0x8A6018), rgb(0xD01848)
VEIL_TOP, VEIL_LOW = 0.99, 0.47


def paint(wear: Atlas, gear: Atlas) -> None:
    # Teal silk with small gold drops.
    at, p, _, _ = wear.select('suit')
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11
    row = np.floor(p[:, 2] / 0.016)
    a, b = ((around / 0.016 + 0.5 * (row % 2)) % 1 - 0.5) * 0.016, (p[:, 2] / 0.016 - row - 0.5) * 0.016
    dots = edge(0.0032 - np.hypot(a, b))
    wear.fill(at, blend(flat(TEAL, p, 0.06, 60), GOLD, dots), 0.0010 * dots, 0.34, metal=0.9 * dots, extra=0.3)
    at, p, _, c = wear.select('skirt')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    fall = np.clip((VEIL_TOP - p[:, 2]) / (VEIL_TOP - VEIL_LOW), 0, 1)
    fold = fractal(p * [1, 1, 0.2], 50, 3)
    color = blend(np.broadcast_to(DEEP_TEAL, p.shape), AQUA, fall) * (0.84 + 0.26 * fold)[:, None]
    gold = line(rim - 0.006, 0.0030)
    wear.fill(at, blend(color, GOLD, gold), 0.0005 * fold, 0.34, metal=0.8 * gold, extra=0.5)
    plain(wear, 'collar', GOLD, 0.24, 1.0)
    at, p, _, c = wear.select('belt')
    lattice = np.abs(np.sin(c[:, 0] * np.pi / 0.014)) * np.abs(np.sin(c[:, 1] * np.pi / 0.014))
    wear.fill(at, blend(flat(GOLD, p, 0.06, 90), GARNET, edge(lattice - 0.72, 0.04)), 0.0008 * lattice, 0.28, metal=0.8, extra=0.1)
    plain(wear, 'trousers', DEEP_TEAL, 0.45)
    plain(wear, 'strap', DEEP_TEAL, 0.80)
    plain(gear, 'clasp', GOLD, 0.16, 1.0)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, flat(GARNET, p, 0.08, 120), 0.0, 0.05, light=0.3)
    plain_helmet(gear, DEEP_TEAL, GOLD, DEEP_TEAL)
    paint_gloves(wear, DEEP_TEAL, TEAL)
    paint_scrunchie(wear, DARK_GOLD, GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB03848), lids=rgb(0x2E7A80), ink=rgb(0x14100E), polish=GARNET))
    paint_skate(gear, SkatePaint(leather=DEEP_TEAL, crease=TEAL, counter=DEEP_TEAL, stay=TEAL, thread=GOLD, badge=GOLD, badge_rim=DEEP_TEAL, scuff=TEAL, tongue=DEEP_TEAL, label=GOLD, sole=DARK_GOLD,
                                 welt=GOLD, heel=DARK_GOLD, lace=GOLD, lace_shade=DARK_GOLD, metal=GOLD, wheel=AQUA, tread=TEAL, ring=GOLD, hub=GOLD, stopper=GARNET, gloss=0.12))
