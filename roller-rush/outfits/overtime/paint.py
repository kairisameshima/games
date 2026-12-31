import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.shared.uniform_paint import plain
from recipes import SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

# Dark plum pinstripe suiting, an ivory blouse, wine leather and gold hardware, cherry reading glasses.
PLUM, PINSTRIPE = rgb(0x241B28), rgb(0x6B5F72)
IVORY, WINE, GOLD = rgb(0xF6EFE2), rgb(0x5C1B2E), rgb(0xD9AD5A)
CHERRY, DARK = rgb(0xC62B3A), rgb(0x1C1420)


def waistcoat(wear: Atlas) -> None:
    """Pinstripe wool over the blouse, with a gold button line down the V."""
    at, p, n, _ = wear.select('jacket')
    f = Figure(p, n)
    color = flat(PLUM, p, 0.08, 80)
    repeat = (p[:, 0] * 95) % 1
    color = blend(color, PINSTRIPE, line(repeat - 0.5, 0.05))
    placket = np.abs(f.x) - 0.016
    color = blend(color, GOLD, line(placket, 0.0014) * (f.y < -0.015))
    wear.fill(at, color, creases(p, f, 0.0009), 0.68, extra=0.74)


def blouse(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(IVORY, p, 0.06, 70)
    color = blend(color, PINSTRIPE * 1.3, 0.3 * line(f.arm - 0.33, 0.004) * f.sleeve)
    wear.fill(at, color, creases(p, f, 0.0007), 0.42, extra=0.5)
    plain(wear, 'collar', IVORY, 0.40)
    plain(wear, 'frill', IVORY, 0.44)
    plain(wear, 'ribbon', WINE, 0.34)


def helmet(gear: Atlas) -> None:
    """The shared vented shell, lacquered plum with a gold centre stripe and rim."""
    _, p, _, _ = gear.select('shell')
    x, _, z = p.T
    rim = z - rim_line(p)
    color = flat(PLUM, p, 0.03, 60)
    color = blend(color, GOLD, line(x, 0.0035))
    color = blend(color, rgb(0x120D16), edge(0.014 - rim))
    color = blend(color, GOLD, line(rim - 0.016, 0.002))
    fill_shell(gear, color, 0.0, 0.18)
    paint_helmet_lining(gear, rgb(0x120D16))


def tights(wear: Atlas) -> None:
    """Fitted opaque tights have no circular UVs: painted flat in rest space."""
    at, p, _, _ = wear.select('sock')
    color = flat(DARK, p, 0.05, 90)
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 24))
    wear.fill(at, color * (0.94 + 0.06 * ribs)[:, None], 0.0003 * ribs, 0.58, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    waistcoat(wear)
    blouse(wear)
    at, p, _, _ = wear.select('skirt')
    edge_height = p[:, 2] - p[:, 2].min()
    turn = np.arctan2(p[:, 0], -p[:, 1] - 0.015)
    pinstripe = np.clip((np.cos(56 * turn) - 0.94) * 16, 0, 1)
    color = blend(flat(PLUM, p, 0.05, 70), PINSTRIPE, 0.55 * pinstripe)
    color = blend(color, WINE, edge(0.014 - edge_height))
    wear.fill(at, blend(color, GOLD, line(edge_height - 0.015, 0.0018)), 0.0002 * pinstripe, 0.64, extra=0.60)
    plain(wear, 'belt', WINE, 0.40)
    plain(wear, 'trousers', DARK, 0.62)
    plain(wear, 'strap', DARK, 0.75)
    tights(wear)
    plain(gear, 'clasp', GOLD, 0.22, metal=0.85)
    plain(gear, 'bell', CHERRY, 0.14, metal=0.05, extra=0.30)
    helmet(gear)
    paint_knee_sleeves(wear, WINE, PLUM)
    paint_caps(gear, PLUM, WINE, GOLD)
    paint_gloves(wear, WINE, PLUM)
    paint_scrunchie(wear, WINE, PLUM)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WINE, crease=rgb(0x3A1B2A), counter=GOLD, stay=PLUM, thread=GOLD, badge=IVORY, badge_rim=GOLD,
                                 scuff=rgb(0x4A2436), tongue=IVORY, label=GOLD, sole=rgb(0x120D16), welt=GOLD, heel=rgb(0x120D16),
                                 lace=GOLD, lace_shade=WINE, metal=GOLD, wheel=rgb(0xE85A6E), tread=WINE, ring=IVORY, hub=GOLD,
                                 stopper=WINE, gloss=0.30))
