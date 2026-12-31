import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, edge, flat, line
from outfits.shared.potion_paint import heart_knee_caps, paint_charms
from outfits.shared.uniform_paint import petals, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

WINE, WINE_DEEP = rgb(0x4A1F42), rgb(0x2C1227)
GOLD, GOLD_DEEP = rgb(0xD4AF37), rgb(0xA6801D)
IVORY = rgb(0xF4E9DA)
LEATHER, LEATHER_DARK = rgb(0x5C3522), rgb(0x3A2015)
PETAL, PETAL_DEEP = rgb(0xD6447A), rgb(0x7A1F45)
SHELL_DARK = rgb(0x241A28)
SOCK_WHITE = rgb(0xF2ECE0)


def paint_vest(wear: Atlas) -> None:
    # A single cloth surface avoids fighting where the fitted vest meets the puffed shirt.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    v = f.ax - 0.48 * (f.z - 1.155)
    arm = 0.116 - 0.29 * (f.z - 1.2) - f.ax
    cloth = np.minimum(np.maximum(arm, 1.138 - f.z), np.where(f.front, v, 1))
    seam = line(f.ax - 0.040 - 0.16 * np.abs(f.z - 1.02), 0.0020)
    vest = blend(flat(WINE, p, 0.05, 55), WINE_DEEP, seam)
    color = blend(flat(IVORY, p, 0.05, 70), vest, edge(cloth))
    gold = np.maximum(line(cloth, 0.003), line(f.x, 0.0018) * f.front * edge(cloth))
    wear.fill(at, blend(color, GOLD, gold), creases(p, f, 0.00085) + 0.0007 * gold, 0.4, metal=gold * 0.72, extra=0.45)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    turn = np.arctan2(p[:, 1], p[:, 0])
    hem = 0.990 - 0.292 * (0.82 + 0.18 * (0.5 + 0.5 * np.sin(turn))**1.3)
    up = p[:, 2] - hem
    petal = step(0.044, 0.042, up - 0.012 * np.cos(16 * turn))
    band = line(up - 0.040 - 0.012 * np.cos(16 * turn), 0.0019)
    color = blend(flat(WINE, p, 0.05, 50), PETAL_DEEP, petal)
    wear.fill(at, blend(color, GOLD, band), 0.0008 * band, 0.36 - 0.1 * band, band * 0.6, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_vest(wear)
    paint_skirt(wear)
    plain(wear, 'frill', PETAL, 0.42, extra=0.6)
    plain(wear, 'lining', PETAL_DEEP, 0.40, extra=0.5)
    petals(wear, PETAL_DEEP, PETAL)
    plain(wear, 'collar', GOLD, 0.22, metal=0.85)
    plain(wear, 'belt', LEATHER, 0.46)
    plain(wear, 'trousers', SHELL_DARK, 0.55)
    paint_straps(wear, LEATHER_DARK, GOLD)
    paint_knee_sleeves(wear, SHELL_DARK, PETAL)
    plain(wear, 'sock', SOCK_WHITE, 0.55)
    plain(gear, 'clasp', GOLD, 0.18, metal=1.0)
    plain(gear, 'stud', PETAL, 0.10, extra=0.8)
    heart_knee_caps(gear, SHELL_DARK, SHELL_DARK, GOLD)
    paint_charms(gear, PETAL, GOLD_DEEP)
    plain_helmet(gear, WINE, GOLD, WINE_DEEP)
    paint_gloves(wear, SHELL_DARK, rgb(0x6A4A3C))
    paint_scrunchie(wear, PETAL, PETAL_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC24A6A), lids=rgb(0x5C2A48), ink=rgb(0x1A1220), polish=PETAL))
    paint_skate(gear, SkatePaint(leather=rgb(0xE0A0B0), crease=rgb(0xB06A80), counter=rgb(0xE0A0B0), stay=GOLD_DEEP, thread=GOLD, badge=GOLD, badge_rim=WINE_DEEP,
                                 scuff=rgb(0xB06A80), tongue=rgb(0xE0A0B0), label=WINE_DEEP, sole=SHELL_DARK, welt=GOLD, heel=rgb(0xB06A80), lace=GOLD,
                                 lace_shade=GOLD_DEEP, metal=GOLD, wheel=rgb(0x7FE8C9), tread=rgb(0x2C9A80), ring=GOLD, hub=GOLD, stopper=WINE_DEEP, gloss=0.22))
