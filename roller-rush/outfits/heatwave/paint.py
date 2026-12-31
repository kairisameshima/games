import numpy as np

from atlas import AMBER, GOLD, Atlas, blend, fractal, rgb
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

LAGOON, DEEP = rgb(0x008F99), rgb(0x01626D)
MINT, IVORY = rgb(0x71EDD0), rgb(0xFFF6E9)
SUN, CORAL = rgb(0xFF912D), rgb(0xF15C53)


def paint_rashguard(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    x, y, z = p.T
    color = flat(LAGOON, p, 0.04, 60)
    seam = line(f.ax - 0.060 - 0.13 * (f.z - 1.02), 0.0028) * ~f.sleeve
    zipper = line(x, 0.0016) * (y < 0) * edge(z - 1.115)
    color = blend(color, IVORY, np.maximum(seam, zipper))
    # An orange disc and seven ivory rays rising from the horizon on her back.
    v = z - 1.092
    sun = (y > 0.020) * edge(v) * edge(0.068 - np.hypot(x, v))
    rays = line(np.sin(np.arctan2(v, x) * 8), 0.12, 0.02) * edge(v - 0.007) * (y > 0.02) * edge(0.155 - np.hypot(x, v))
    horizon = line(v, 0.0022) * edge(0.100 - f.ax) * (y > 0.02)
    color = blend(blend(color, IVORY, rays), SUN, sun)
    wear.fill(at, blend(color, IVORY, horizon), creases(p, f, 0.0006) + 0.00045 * (sun + seam), 0.4, extra=0.6)
    plain(wear, 'collar', IVORY, 0.34)
    plain(wear, 'belt', IVORY, 0.36)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    pleat = c[:, 2] < 10
    color = flat(IVORY, p, 0.04, 60)
    color = blend(color, LAGOON, line(p[:, 2] - 0.724, 0.004) * pleat)
    color = blend(color, CORAL, line(p[:, 2] - 0.733, 0.0014) * pleat)
    wear.fill(at, color, 0.0003 * fractal(p, 220, 2), 0.46, extra=0.6)
    plain(wear, 'lining', CORAL, 0.4)


def beach_kit(wear: Atlas, gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    y, z = p[:, 1], p[:, 2] - rim_line(p)
    wave = z - 0.026 - 0.007 * np.sin(y * 68)
    disc = edge(0.032 - np.hypot(y + 0.004, z - 0.049))
    color = blend(flat(IVORY, p, 0.02, 80), SUN, disc)
    color = blend(color, LAGOON, edge(-wave))
    color = blend(color, MINT, line(wave + 0.011, 0.003))
    fill_shell(gear, color, 0.0, 0.14)
    paint_helmet_lining(gear, DEEP)
    at, p, _, _ = gear.select('lens')
    wash = fractal(p, 90, 2)
    gear.fill(at, blend(flat(AMBER, p, 0.06, 70), CORAL, 0.25 * wash), 0.0, 0.16, metal=0.16, light=0.08)
    plain(gear, 'bell', GOLD, 0.20, metal=0.8, extra=0.0)
    plain(gear, 'stud', GOLD, 0.16, metal=0.9, extra=0.0)
    plain(gear, 'clasp', GOLD, 0.16, metal=0.9, extra=0.0)
    plain(wear, 'strap', DEEP, 0.80)
    plain(wear, 'trousers', IVORY, 0.43)
    paint_knee_sleeves(wear, LAGOON, IVORY)
    paint_caps(gear, IVORY, IVORY, SUN)
    paint_gloves(wear, IVORY, MINT)
    paint_scrunchie(wear, DEEP, LAGOON)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE2607C), lids=rgb(0xC87AA8), ink=rgb(0x3A1C30), polish=CORAL))
    paint_skate(gear, SkatePaint(leather=IVORY, crease=rgb(0xDFD2C0), counter=IVORY, stay=IVORY, thread=GOLD, badge=SUN, badge_rim=GOLD, scuff=rgb(0xD8C6AE), tongue=IVORY, label=SUN,
                                 sole=IVORY, welt=GOLD, heel=IVORY, lace=IVORY, lace_shade=rgb(0xD2B59B), metal=GOLD, wheel=MINT, tread=LAGOON, ring=GOLD, hub=IVORY,
                                 stopper=MINT, gloss=0.32))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_rashguard(wear)
    paint_skirt(wear)
    plain(gear, 'sheath', CORAL, 0.55, extra=0.0)
    beach_kit(wear, gear)
