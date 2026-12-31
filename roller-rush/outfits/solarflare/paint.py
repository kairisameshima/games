import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, line, sequins
from outfits.shared.solarflare_paint import plumes, sun_knee_caps
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

TEAL, TEAL_DEEP = rgb(0x0E7A82), rgb(0x0A4E54)
GOLD, GOLD_DEEP = rgb(0xD9A227), rgb(0xB8841A)
CORAL = rgb(0xE8524A)
ORANGE = rgb(0xF2762E)
SHELL_DARK = rgb(0x241A1A)


def paint_jacket(wear: Atlas) -> None:
    at, p, n, _ = wear.select('jacket')
    f = Figure(p, n)
    disc, tone = sequins(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11, p[:, 2], 0.0072)
    color = np.broadcast_to(TEAL, p.shape) * (0.78 + 0.40 * np.clip(tone, 0, 1))[:, None]
    width = np.clip((1.35 - f.z) * 0.17 + 0.025, 0.032, 0.08)
    panel = step(0.002, -0.002, f.ax - width) * f.front
    facing = line(f.ax - width, 0.006) * f.front
    color = blend(color, GOLD * (0.78 + 0.37 * tone)[:, None], panel)
    color = blend(color, CORAL, facing)
    wear.fill(at, color, 0.0006 * disc + creases(p, f, 0.0007) + 0.0007 * facing, 0.27, metal=0.54, extra=0.2)


def paint_skirt(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skirt')
    f = Figure(p, n)
    wear.fill(at, np.broadcast_to(TEAL, p.shape) * (0.9 + 0.16 * fractal(p, 60, 3))[:, None], creases(p, f, 0.0006), 0.30, extra=0.55)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_jacket(wear)
    paint_skirt(wear)
    at, p, _, _ = wear.select('frill')
    color = blend(np.broadcast_to(TEAL, p.shape), CORAL, step(0.897, 0.868, p[:, 2]))
    wear.fill(at, color, 0.0, 0.38, extra=0.6)
    plain(wear, 'lining', GOLD, 0.26, 0.57, extra=0.5)
    plain(wear, 'towel', CORAL, 0.34, extra=0.6)
    plain(wear, 'rib', GOLD, 0.26, metal=0.75)
    plain(wear, 'trousers', SHELL_DARK, 0.55)
    paint_straps(wear, rgb(0x16454A), GOLD)
    paint_knee_sleeves(wear, SHELL_DARK, TEAL)
    plain(gear, 'clasp', GOLD, 0.18, metal=1.0)
    sun_knee_caps(gear, TEAL, GOLD)
    plumes(wear, ORANGE, rgb(0x1AAFAE))
    plain_helmet(gear, GOLD, TEAL, rgb(0x6B4A14))
    paint_gloves(wear, TEAL, rgb(0x6A4A3C))
    paint_scrunchie(wear, TEAL, GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC2503A), lids=rgb(0x5C3A28), ink=rgb(0x201810), polish=CORAL))
    paint_skate(gear, SkatePaint(leather=TEAL, crease=TEAL_DEEP, counter=TEAL, stay=GOLD_DEEP, thread=GOLD, badge=GOLD, badge_rim=TEAL_DEEP,
                                 scuff=TEAL_DEEP, tongue=TEAL, label=GOLD, sole=SHELL_DARK, welt=GOLD, heel=SHELL_DARK, lace=GOLD,
                                 lace_shade=GOLD_DEEP, metal=GOLD, wheel=ORANGE, tread=rgb(0x7A3A14), ring=GOLD, hub=GOLD, stopper=TEAL_DEEP, gloss=0.26))
