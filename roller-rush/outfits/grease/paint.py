import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases, edge, line
from outfits.shared.grease_paint import paint_grease_helmet, winged_gear
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, denim, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

BELT, BELT_DARK = rgb(0x5C4430), rgb(0x3A2A1C)
BRASS, STEEL = rgb(0xC9922E), rgb(0x9CA0A8)
WING, SHELL, RIM = rgb(0xE8862A), rgb(0x273A52), rgb(0xF6CA65)
MUSTARD, MUSTARD_DEEP = rgb(0xE8B23C), rgb(0xB07E1C)
ZIP_TAPE = rgb(0x1E2A3C)


def paint_trousers(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    fade = np.clip(0.12 + 0.45 * (fractal(p, 31, 3) - 0.5), 0, 1)
    color, height = denim(p, fade)
    color *= [0.41, 0.49, 0.40]
    v = np.abs(f.x) - (f.z - 1.138) * 0.33
    bib = (p[:, 1] < -0.042) & (f.z > 1.139)
    color = blend(color, MUSTARD, edge(-v) * bib)
    badge = winged_gear(f.x, f.z - 1.213, 0.084) * (n[:, 1] > 0.2) * (p[:, 1] > 0.02)
    seam = np.maximum(line(v - 0.004, 0.002) * bib, line(f.outseam, 0.00175) * (f.z < 0.970))
    color = blend(color, RIM, 0.62 * seam)
    color = blend(color, WING, badge)
    wear.fill(at, color, height + creases(p, f, 0.0008) + 0.001 * badge, 0.62, extra=0.55)


def paint_collar(wear: Atlas) -> None:
    at, p, _, _ = wear.select('collar')
    color, height = denim(p, np.full(len(p), 0.14))
    color *= [0.38, 0.48, 0.40]
    wear.fill(at, color, height, 0.58, extra=0.5)


def paint_cuffs(wear: Atlas) -> None:
    """The turned-back cuff shows a paler lining than the rest of the denim."""
    at, p, _, _ = wear.select('denim_trim')
    color, height = denim(p, np.full(len(p), 0.62))
    wear.fill(at, color, height, 0.68, extra=0.6)


def paint_bandana(wear: Atlas) -> None:
    at, p, _, _ = wear.select('ribbon')
    fold = fractal(p * [1, 1, 0.4], 70, 3)
    color = blend(np.broadcast_to(MUSTARD, p.shape), MUSTARD_DEEP, np.clip(0.5 * fold, 0, 1))
    wear.fill(at, color, 0.0008 * fold, 0.5, extra=0.6)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_trousers(wear)
    paint_collar(wear)
    paint_cuffs(wear)
    paint_bandana(wear)
    plain(wear, 'belt', BELT, 0.62)
    plain(gear, 'sheath', BELT_DARK, 0.60)
    plain(gear, 'clasp', BRASS, 0.24, 0.85)
    plain(gear, 'metal', STEEL, 0.22, 0.85)
    plain(gear, 'chain', STEEL, 0.20, 0.9)
    at, p, _, c = wear.select('zip')
    u, v, _ = c.T
    middle = u - u.max() / 2
    teeth = np.abs(middle) < 0.0036
    color = blend(np.broadcast_to(ZIP_TAPE, p.shape), np.broadcast_to(WING, p.shape), teeth.astype(float))
    wear.fill(at, color, 0.0010 * teeth, 0.5, extra=0.5)
    paint_knee_sleeves(wear, rgb(0x232838), MUSTARD)
    paint_caps(gear, rgb(0x232838), rgb(0x232838), MUSTARD)
    paint_straps(wear, rgb(0x232838), MUSTARD)
    paint_gloves(wear, rgb(0x2A2620), rgb(0x8C6A55))
    paint_scrunchie(wear, MUSTARD_DEEP, MUSTARD)
    paint_grease_helmet(gear, SHELL, WING, RIM, rgb(0x232838))
    paint_skin(wear, look=MakeUp(lips=rgb(0xC06858), lids=rgb(0x8A5A42), ink=rgb(0x201A18), polish=rgb(0xC9922E)))
    paint_skate(gear, SkatePaint(leather=rgb(0x7A5436), crease=rgb(0x5C3E26), counter=rgb(0x3A2A1C), stay=STEEL, thread=MUSTARD, badge=WING, badge_rim=rgb(0x3A2A1C),
                                 scuff=rgb(0x4A3826), tongue=rgb(0x7A5436), label=MUSTARD, sole=rgb(0x2A2018), welt=rgb(0x4A3826), heel=rgb(0x2A2018), lace=rgb(0x4A3826),
                                 lace_shade=rgb(0x2A1E14), metal=STEEL, wheel=WING, tread=rgb(0x2A2018), ring=MUSTARD, hub=STEEL, stopper=rgb(0x2A2018), gloss=0.08))
