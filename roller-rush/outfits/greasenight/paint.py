import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import edge
from outfits.shared.grease_paint import paint_grease_helmet, winged_gear
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, denim, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

STEEL = rgb(0x9CA0A8)
WING, SHELL, RIM = rgb(0xE8862A), rgb(0x273A52), rgb(0xF6CA65)
MUSTARD, MUSTARD_DEEP = rgb(0xE8B23C), rgb(0xB07E1C)
TEAL_SASH = rgb(0x2C5850)
TANK = rgb(0xF4EBD8)
WAIST = 1.004


def paint_top(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    rib = 0.5 + 0.5 * np.sin(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 46)
    color = np.broadcast_to(TANK, p.shape) * (0.90 + 0.14 * rib)[:, None]
    wear.fill(at, color, 0.0005 * rib, 0.56, extra=0.5)


def paint_belt(wear: Atlas) -> None:
    """Mustard braces, but the knotted sash at the waist is dark teal."""
    at, p, _, _ = wear.select('belt')
    sash = np.abs(p[:, 2] - WAIST) < 0.040
    color = np.where(sash[:, None], np.broadcast_to(TEAL_SASH, p.shape), np.broadcast_to(MUSTARD, p.shape))
    color = color * (0.9 + 0.2 * fractal(p, 200, 2))[:, None]
    wear.fill(at, color, 0.0004 * fractal(p, 300, 2), 0.55, extra=0.5)


def paint_skirt(wear: Atlas) -> None:
    """A gored denim mini, paler toward the raw hem, with the winged-gear badge on each back pocket."""
    at, p, _, _ = wear.select('skirt')
    panels = np.arctan2(p[:, 0], -p[:, 1] - 0.018) * (3 / np.pi)
    share = panels % 1
    boundary = np.minimum(share, 1 - share) * 0.18
    fade = np.clip(0.16 + 0.10 * np.sin(np.floor(panels) * 2.4) + 0.38 * np.clip((1.0 - p[:, 2]) / 0.29, 0, 1), 0, 1)
    color, height = denim(p, fade)
    seam = edge(0.0020 - boundary)
    color *= [0.42, 0.46, 0.47]
    seam = np.maximum(seam, edge(0.0027 - np.abs(p[:, 2] - 0.725)))
    color = blend(color, MUSTARD, 0.72 * seam)
    on_pocket = (p[:, 1] > 0.02) & (np.abs(np.abs(p[:, 0]) - 0.075) < 0.05) & (p[:, 2] > 0.76) & (p[:, 2] < 0.92)
    bu = np.where(on_pocket, p[:, 0] - np.sign(p[:, 0]) * 0.075, 9.0)
    bv = np.where(on_pocket, p[:, 2] - 0.84, 9.0)
    badge = winged_gear(bu, bv, 0.032)
    color = blend(color, np.broadcast_to(WING, p.shape), badge)
    wear.fill(at, color, height + 0.0010 * seam + 0.0010 * badge, 0.62, extra=0.55)


def paint_bandana(wear: Atlas) -> None:
    at, p, _, _ = wear.select('ribbon')
    fold = fractal(p * [1, 1, 0.4], 70, 3)
    color = blend(np.broadcast_to(MUSTARD, p.shape), MUSTARD_DEEP, np.clip(0.5 * fold, 0, 1))
    wear.fill(at, color, 0.0008 * fold, 0.5, extra=0.6)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_belt(wear)
    paint_skirt(wear)
    paint_bandana(wear)
    plain(wear, 'collar', TANK, 0.55)
    plain(wear, 'trousers', rgb(0x201C2C), 0.65)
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
