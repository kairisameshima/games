import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure
from outfits.shared.solarflare_paint import plumes, sun_knee_caps
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

TEAL, TEAL_DEEP = rgb(0x0E7A82), rgb(0x0A4E54)
GOLD, GOLD_DEEP = rgb(0xD9A227), rgb(0xB8841A)
CORAL = rgb(0xE8524A)
ORANGE = rgb(0xF2762E)
SHELL_DARK = rgb(0x241A1A)


def paint_suit(wear: Atlas) -> None:
    """Gold-set teal satin at the cups and the hip band, with a gem flash near the centre of each."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    centre = step(0.020, 0.008, np.hypot(f.ax, f.z - 1.17)) + step(0.018, 0.006, np.hypot(f.ax, f.z - 0.90))
    color = blend(np.broadcast_to(TEAL, p.shape) * (0.92 + 0.14 * fractal(p, 120, 2))[:, None], GOLD, 0.6 * centre)
    theta = np.arctan2(f.z - np.where(f.z > 1.0, 1.175, 0.890), f.ax - 0.024)
    rays = step(0.77, 0.94, np.cos(theta * 12)) * step(0.20, 0.62, -n[:, 1])
    color = blend(color, GOLD, rays)
    wear.fill(at, color, 0.0004 * fractal(p, 240, 2) + 0.0007 * rays, 0.20, metal=0.5 + 0.3 * centre, extra=0.3)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    plain(wear, 'collar', GOLD, 0.20, metal=0.85)
    paint_straps(wear, rgb(0x16454A), GOLD)
    paint_knee_sleeves(wear, SHELL_DARK, TEAL)
    plain(gear, 'clasp', GOLD, 0.14, metal=1.0)
    plain(gear, 'chain', GOLD, 0.16, metal=1.0)
    sun_knee_caps(gear, TEAL, GOLD)
    plumes(wear, ORANGE, rgb(0x1AAFAE))
    plain_helmet(gear, GOLD, TEAL, rgb(0x6B4A14))
    paint_gloves(wear, TEAL, rgb(0x6A4A3C))
    paint_scrunchie(wear, TEAL, GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC2503A), lids=rgb(0x5C3A28), ink=rgb(0x201810), polish=CORAL))
    paint_skate(gear, SkatePaint(leather=TEAL, crease=TEAL_DEEP, counter=TEAL, stay=GOLD_DEEP, thread=GOLD, badge=GOLD, badge_rim=TEAL_DEEP,
                                 scuff=TEAL_DEEP, tongue=TEAL, label=GOLD, sole=SHELL_DARK, welt=GOLD, heel=SHELL_DARK, lace=GOLD,
                                 lace_shade=GOLD_DEEP, metal=GOLD, wheel=ORANGE, tread=rgb(0x7A3A14), ring=GOLD, hub=GOLD, stopper=TEAL_DEEP, gloss=0.26))
