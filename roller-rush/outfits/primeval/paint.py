import numpy as np

from atlas import Atlas, fractal, rgb
from designs import Figure, creases
from outfits.shared.primeval_paint import JUNGLE_GREEN, KHAKI, LEOPARD_BASE, OLIVE, jaguar_print, jungle_canvas, leaf_lining
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

GOLD = rgb(0xD9B36A)
DARK = rgb(0x3A2818)
LIME = rgb(0xA8C24E)


def paint_bando(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    wear.fill(at, jaguar_print(p), 0.0004 * fractal(p, 220, 2), 0.46, extra=0.6)


def paint_jacket(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    wear.fill(at, jungle_canvas(p), creases(p, f, 0.0008), 0.58, extra=0.5)


def paint_lining(wear: Atlas) -> None:
    at, p, _, _ = wear.select('lining')
    wear.fill(at, leaf_lining(p), 0.0004 * fractal(p, 150, 2), 0.40, extra=0.5)


def paint_shorts(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    wear.fill(at, np.broadcast_to(OLIVE, p.shape) * (0.9 + 0.2 * fractal(p, 70, 3))[:, None], creases(p, f, 0.0009), 0.62, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bando(wear)
    paint_jacket(wear)
    paint_lining(wear)
    paint_shorts(wear)
    plain(wear, 'belt', DARK, 0.5)
    plain(wear, 'tights', OLIVE, 0.6)
    plain(wear, 'strap', DARK, 0.6)
    plain(gear, 'clasp', GOLD, 0.22, 1.0)
    plain(wear, 'collar', DARK, 0.58)
    plain(gear, 'lens', LIME * 0.64, 0.13, 0.40, extra=0)
    plain(gear, 'bell', DARK, 0.28, 0.4, extra=0)
    plain(gear, 'stud', GOLD, 0.18, 0.9, extra=0)
    plain_helmet(gear, JUNGLE_GREEN, GOLD, DARK)
    paint_knee_sleeves(wear, OLIVE, GOLD)
    paint_caps(gear, OLIVE, OLIVE, GOLD)
    paint_gloves(wear, DARK, KHAKI)
    paint_scrunchie(wear, DARK, LEOPARD_BASE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB85C5A), lids=rgb(0x8E6A4C), ink=DARK, polish=GOLD))
    paint_skate(gear, SkatePaint(leather=KHAKI, crease=OLIVE, counter=DARK, stay=JUNGLE_GREEN, thread=GOLD, badge=GOLD, badge_rim=DARK, tongue=KHAKI,
                                 label=DARK, sole=DARK, welt=JUNGLE_GREEN, heel=DARK, lace=GOLD, lace_shade=rgb(0x8C6A1E), metal=GOLD, wheel=LIME,
                                 tread=DARK, ring=GOLD, hub=DARK, stopper=DARK, gloss=0.10))
