from atlas import Atlas, fractal, rgb
from designs import Figure, creases, flat
from outfits.shared.primeval_paint import JUNGLE_GREEN, KHAKI, LEOPARD_BASE, jaguar_print
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

GOLD = rgb(0xD9B36A)
DARK = rgb(0x3A2818)
LIME = rgb(0xA8C24E)
RUST_SUEDE = rgb(0x9E4125)
GOLD_SUEDE = rgb(0xD4862E)


def paint_bando(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    wear.fill(at, jaguar_print(p), 0.0004 * fractal(p, 220, 2), 0.46, extra=0.6)


def paint_underlayer(wear: Atlas) -> None:
    """The hidden briefs and the leopard underskirt share the same print."""
    at, p, _, _ = wear.select('trousers')
    wear.fill(at, jaguar_print(p), 0.0004 * fractal(p, 220, 2), 0.50, extra=0.6)


def paint_wrap(wear: Atlas) -> None:
    """Gold suede, napped and a little uneven."""
    at, p, n, _ = wear.select('skirt')
    f = Figure(p, n)
    nap = fractal(p, 260, 2)
    wear.fill(at, flat(GOLD_SUEDE, p, 0.07, 60) * (0.90 + 0.18 * nap)[:, None], creases(p, f, 0.0007) + 0.0004 * nap, 0.74, extra=0.7)


def paint_petal(wear: Atlas) -> None:
    """The contrast rust suede petal that ties the wrap."""
    at, p, _, _ = wear.select('frill')
    nap = fractal(p, 260, 2)
    wear.fill(at, flat(RUST_SUEDE, p, 0.07, 60) * (0.90 + 0.18 * nap)[:, None], 0.0004 * nap, 0.72, extra=0.7)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bando(wear)
    paint_underlayer(wear)
    paint_wrap(wear)
    paint_petal(wear)
    plain(wear, 'belt', DARK, 0.5)
    plain(wear, 'strap', DARK, 0.55)
    plain(gear, 'clasp', GOLD, 0.22, 1.0)
    plain(wear, 'collar', RUST_SUEDE, 0.58)
    plain(gear, 'lens', LIME * 0.64, 0.13, 0.40, extra=0)
    plain(gear, 'bell', DARK, 0.28, 0.4, extra=0)
    plain(gear, 'stud', GOLD, 0.18, 0.9, extra=0)
    plain_helmet(gear, JUNGLE_GREEN, GOLD, DARK)
    paint_knee_sleeves(wear, DARK, GOLD)
    paint_caps(gear, DARK, DARK, GOLD)
    paint_gloves(wear, DARK, KHAKI)
    paint_scrunchie(wear, DARK, LEOPARD_BASE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB85C5A), lids=rgb(0x8E6A4C), ink=DARK, polish=GOLD))
    paint_skate(gear, SkatePaint(leather=KHAKI, crease=rgb(0x4A4A2C), counter=DARK, stay=JUNGLE_GREEN, thread=GOLD, badge=GOLD, badge_rim=DARK,
                                 tongue=KHAKI, label=DARK, sole=DARK, welt=JUNGLE_GREEN, heel=DARK, lace=GOLD, lace_shade=rgb(0x8C6A1E), metal=GOLD,
                                 wheel=LIME, tread=DARK, ring=GOLD, hub=DARK, stopper=DARK, gloss=0.10))
