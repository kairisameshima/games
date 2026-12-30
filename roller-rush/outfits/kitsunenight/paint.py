import numpy as np
from scipy.interpolate import PchipInterpolator

from atlas import EYE, Atlas, blend, fractal, rgb, step
from designs import Figure, creases, edge, flat, line, rim_line
from outfits.kitsune.paint import stroke, tail_fraction, tomoe_field
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

INK = rgb(0x15110E)
INK_DEEP = rgb(0x0A0806)
VERMILION = rgb(0xE23A12)
VERMILION_DEEP = rgb(0x8E200A)
GOLD = rgb(0xE2B23C)
GOLD_LIGHT = rgb(0xFFE6A2)
FUR_BASE = rgb(0xF4EADC)
FUR_MID = rgb(0xE2793A)
FUR_TIP = rgb(0x241714)
LIP = rgb(0xB23022)
# Where the bodice's crossed fold runs, from garments.py / cut.py.
FOLD = PchipInterpolator([1.09, 1.15, 1.21, 1.27, 1.33], [-0.010, 0.012, 0.040, 0.066, 0.092])
# Most of the hem sits here; cut.py dips one flyaway point lower still.
SKIRT_SHORT_HEM = 0.773


def paint_top(wear: Atlas) -> None:
    """Ink-black silk with a vermilion crossed fold and thin gold piping."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    x, y, z = p.T
    weave = np.sin(z * 1900) * np.sin((x + y) * 1900)
    color = flat(INK, p, 0.06) * (1 + 0.03 * weave)[:, None]
    height = creases(p, f, 0.0010) + 0.00005 * weave

    front = y < -0.02
    inner = np.minimum(FOLD(np.clip(z, 1.09, 1.33)), 0.052)
    fold = edge(0.017 - np.abs(x - inner)) * front
    color = blend(color, VERMILION, fold)
    color = blend(color, GOLD, fold * np.maximum(line(x - inner - 0.0032, 0.0011), line(x - inner - 0.015, 0.0011)))
    height += 0.0009 * fold
    wear.fill(at, color, height, 0.42, metal=0.25 * fold, extra=0.45)


def paint_streamers(wear: Atlas) -> None:
    """A pair of mitsudomoe emblems over a vermilion dip-dye."""
    at, p, _, _ = wear.select('ribbon')
    x = np.abs(p[:, 0])
    center = (x.min() + x.max()) * 0.5
    rise = p[:, 2] - p[:, 2].min()
    crest = edge(tomoe_field(x - center, rise - 0.074, 0.036))
    thread = np.maximum(crest, line(rise - 0.016, 0.0022))
    color = blend(flat(INK, p, 0.07), VERMILION, step(0.182, 0.026, rise))
    wear.fill(at, blend(color, GOLD, thread), 0.0008 * thread, 0.36, metal=thread)


def paint_skirt(wear: Atlas) -> None:
    """A double border following the long point, with gilt flames rising above it."""
    at, p, _, _ = wear.select('skirt')
    x, y, z = p.T
    turn = np.arctan2(y + 0.015, x)
    delta = (turn - np.radians(205) + np.pi) % (2 * np.pi) - np.pi
    point = np.clip(1 - np.abs(delta) / np.radians(55), 0, 1) ** 2.2
    rise = z - SKIRT_SHORT_HEM + (SKIRT_SHORT_HEM - 0.560) * point
    wave = (0.5 + 0.5 * np.sin(18 * turn + 1.8 * np.sin(32 * rise))) ** 2
    ember = edge(0.036 + 0.043 * wave - rise) * step(0.024, 0.031, rise)
    color = blend(flat(INK, p, 0.07, 40), VERMILION_DEEP, ember)
    color = blend(color, VERMILION, edge(0.010 - np.abs(rise - 0.016)))
    gold = np.maximum(line(rise - 0.027, 0.0018), line(rise - 0.006, 0.0016))
    wear.fill(at, blend(color, GOLD, gold), 0.0005 * gold, 0.44, metal=gold, extra=0.5)


def paint_sash(wear: Atlas) -> None:
    """A narrow gold obi with a dark cord down its middle."""
    at, p, _, c = wear.select('belt')
    u, v, _ = c.T
    middle = v - v.max() / 2
    weave = np.sin(u * 820) * np.sin(middle * 1400)
    color = blend(flat(GOLD, p, 0.08, 90), GOLD_LIGHT, 0.5 * step(0.3, 0.7, weave))
    cord = edge(0.0028 - np.abs(middle))
    color = blend(color, INK, cord)
    wear.fill(at, color, 0.0004 * weave + 0.0012 * cord, 0.32, metal=0.55 * (1 - cord), extra=0.4)


def paint_trim(wear: Atlas) -> None:
    """Gold binding: the bodice's edges, the arm cuffs and the stocking bands."""
    at, p, _, _ = wear.select('collar')
    wear.fill(at, flat(GOLD, p, 0.10, 90), 0.0003 * fractal(p, 180, 2), 0.26, metal=0.85, extra=0.3)


def paint_stockings(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    rib = np.abs(np.sin(np.arctan2(p[:, 1] + 0.02, np.abs(p[:, 0]) - 0.075) * 34))
    color = flat(INK, p, 0.04, 80) * (0.92 + 0.08 * rib)[:, None]
    wear.fill(at, color, 0.0002 * rib, 0.55, extra=0.6)


def paint_strap(wear: Atlas) -> None:
    """The helmet's chin webbing, in the same dark leather as the boots."""
    at, p, _, _ = wear.select('strap')
    wear.fill(at, flat(INK_DEEP, p, 0.06, 70), 0.0002 * fractal(p, 220, 2), 0.5, extra=0.4)


def paint_face(wear: Atlas) -> None:
    """A vermilion liner wing at the outer corner of each eye."""
    at, p, _, _ = wear.select('skin')
    q = np.stack([np.abs(p[:, 0]), p[:, 2]], 1)
    front = (p[:, 1] < -0.055) & (p[:, 2] > 1.42)
    corner = np.array([EYE[0] + 0.019, EYE[2] - 0.001])
    wing = stroke(q, corner, corner + np.array([0.019, 0.013]), 0.0028)
    wear.color[at] = blend(wear.color[at], VERMILION, 0.9 * wing * front)


def paint_tail(wear: Atlas) -> None:
    """Fades from cream at the root through fox-orange to a near-black tip."""
    at, p, n, _ = wear.select('fur')
    along = tail_fraction(p)
    color = blend(np.broadcast_to(FUR_BASE, p.shape), FUR_MID, step(0.25, 0.55, along))
    color = blend(color, FUR_TIP, step(0.78, 0.96, along))
    shade = 0.6 + 0.4 * (0.5 + 0.5 * n[:, 1])
    color = color * shade[:, None]
    wear.fill(at, color, 0.0004 * fractal(p, 260, 2), 0.5)


def paint_ear(gear: Atlas) -> None:
    """Fox-orange outside, cream inside, like the tail's own gradient."""
    at, p, n, _ = gear.select('headset')
    color = blend(flat(FUR_MID, p, 0.12, 200), FUR_BASE, step(-0.64, -0.91, n[:, 1]))
    color = blend(color, FUR_TIP, step(0.035, 0.016, p[:, 2].max() - p[:, 2]))
    gear.fill(at, color, 0.0003 * fractal(p, 220, 2), 0.5)


def paint_helmet(gear: Atlas) -> None:
    """Ink lacquer with a vermilion rim and a thin gold line above it."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    color = flat(INK, p, 0.03)
    color = blend(color, VERMILION, edge(0.013 - rim))
    gold = edge(0.0014 - np.abs(rim - 0.018))
    color = blend(color, GOLD, gold)
    fill_shell(gear, color, 0.0003 * gold, 0.18, metal=gold)
    paint_helmet_lining(gear, VERMILION_DEEP)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_streamers(wear)
    paint_skirt(wear)
    paint_sash(wear)
    paint_trim(wear)
    paint_stockings(wear)
    paint_strap(wear)
    paint_scrunchie(wear, INK_DEEP, VERMILION)
    paint_skin(wear, look=MakeUp(lips=LIP, lids=rgb(0x3A1410), ink=INK, polish=LIP))
    paint_face(wear)
    paint_tail(wear)
    paint_ear(gear)
    paint_helmet(gear)
    paint_skate(gear, SkatePaint(leather=INK, crease=rgb(0x2E241D), counter=INK_DEEP, stay=VERMILION, thread=GOLD, badge=VERMILION, badge_rim=GOLD,
                                 scuff=rgb(0x251D18), tongue=INK, label=GOLD, sole=INK_DEEP, welt=GOLD, heel=INK, lace=VERMILION,
                                 lace_shade=VERMILION_DEEP, metal=GOLD, wheel=INK_DEEP, tread=rgb(0x120F0C), ring=GOLD, hub=GOLD_LIGHT,
                                 stopper=INK_DEEP, gloss=0.22, shine=0.18))
