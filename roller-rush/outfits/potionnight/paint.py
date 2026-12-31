import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, flat, line
from outfits.shared.potion_paint import heart_knee_caps, paint_charms
from outfits.shared.uniform_paint import petals, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

MAGENTA, MAGENTA_DEEP = rgb(0xB23569), rgb(0x5E1638)
GOLD, GOLD_DEEP = rgb(0xD4AF37), rgb(0xA6801D)
SHEER_PINK = rgb(0xF0B6D2)
SKIRT_PINK, SKIRT_DEEP = rgb(0xD6568C), rgb(0x7A2E52)
SHELL_DARK = rgb(0x241A28)


def paint_corset(wear: Atlas) -> None:
    """Magenta satin with gold boning seams, laced pale down the spine."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = np.maximum(line(f.ax - 0.040 - 0.14 * np.abs(f.z - 1.06), 0.0015), line(f.x, 0.0012) * f.front)
    color = blend(flat(MAGENTA, p, 0.05, 55), GOLD, seam)
    wear.fill(at, color, creases(p, f, 0.0009) + 0.0006 * seam, 0.26, metal=0.4 * seam, extra=0.55)


def paint_skirt(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skirt')
    f = Figure(p, n)
    wear.fill(at, flat(SKIRT_PINK, p, 0.06, 50), creases(p, f, 0.0006), 0.32, extra=0.6)


def paint_sleeve(wear: Atlas) -> None:
    """The sheer puff: a gauzy pink weave with a gold band at either edge."""
    at, p, _, c = wear.select('cape')
    if not len(p):
        return
    u, v, _ = c.T
    weave = np.abs(np.sin(u * 900)) * np.abs(np.sin(v * 900))
    edge_band = step(0.012, 0.008, np.minimum(v, v.max() - v))
    color = blend(np.broadcast_to(SHEER_PINK, p.shape) * (0.94 + 0.08 * weave)[:, None], GOLD, edge_band)
    wear.fill(at, color, 0.0002 * weave, 0.40, metal=0.3 * edge_band, extra=0.8)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_corset(wear)
    paint_skirt(wear)
    paint_sleeve(wear)
    plain(wear, 'frill', SHEER_PINK, 0.42, extra=0.75)
    plain(wear, 'lining', SKIRT_DEEP, 0.40, extra=0.5)
    petals(wear, SKIRT_DEEP, SHEER_PINK)
    plain(wear, 'collar', GOLD, 0.22, metal=0.85)
    plain(wear, 'belt', GOLD, 0.24, metal=0.8)
    plain(wear, 'trousers', SHELL_DARK, 0.55)
    paint_straps(wear, rgb(0x3A2015), GOLD)
    paint_knee_sleeves(wear, MAGENTA_DEEP, SHEER_PINK)
    plain(gear, 'clasp', GOLD, 0.18, metal=1.0)
    plain(gear, 'stud', rgb(0xD6447A), 0.10, extra=0.8)
    heart_knee_caps(gear, rgb(0x8C5A66), rgb(0x8C5A66), rgb(0xE0577A))
    paint_charms(gear, rgb(0xD6447A), GOLD_DEEP)
    plain_helmet(gear, MAGENTA, GOLD, MAGENTA_DEEP)
    paint_gloves(wear, SHELL_DARK, rgb(0x6A4A3C))
    paint_scrunchie(wear, MAGENTA, MAGENTA_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC24A6A), lids=rgb(0x5C2A48), ink=rgb(0x1A1220), polish=rgb(0xD6447A)))
    paint_skate(gear, SkatePaint(leather=rgb(0xE0A0B0), crease=rgb(0xB06A80), counter=rgb(0xE0A0B0), stay=GOLD_DEEP, thread=GOLD, badge=GOLD, badge_rim=MAGENTA_DEEP,
                                 scuff=rgb(0xB06A80), tongue=rgb(0xE0A0B0), label=MAGENTA_DEEP, sole=SHELL_DARK, welt=GOLD, heel=rgb(0xB06A80), lace=rgb(0xD6447A),
                                 lace_shade=MAGENTA_DEEP, metal=GOLD, wheel=rgb(0x7FE8C9), tread=rgb(0x2C9A80), ring=GOLD, hub=GOLD, stopper=MAGENTA_DEEP, gloss=0.24))
