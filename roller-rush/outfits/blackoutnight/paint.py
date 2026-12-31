import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, line, flat
from outfits.shared.blackout_paint import CHROME, INK, RED, RED_DEEP, chrome_hardware, visor_tint
from outfits.shared.mainstage_paint import fishnet_paint
from outfits.shared.uniform_paint import plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

SKIN = rgb(0xCB9270)


def paint(wear: Atlas, gear: Atlas) -> None:
    # The crop top: black vinyl with a faint gloss.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color = flat(INK, p, 0.03, 90)
    wear.fill(at, color, creases(p, f, 0.5) * 0.0005, 0.14, extra=0.8)

    # Collar bucket: its black vinyl edges.
    at, p, n, c = wear.select('collar')
    wear.fill(at, flat(INK, p, 0.04, 90), 0.0002 * np.abs(np.sin(c[:, 0] * 700)), 0.18, extra=0.6)

    # Belt bucket: black choker and O-ring belt, a red band on each thigh.
    at, p, n, _ = wear.select('belt')
    f = Figure(p, n)
    thigh = p[:, 2] < 0.760
    color = np.where(thigh[:, None], np.broadcast_to(RED, p.shape), np.broadcast_to(INK, p.shape))
    wear.fill(at, color, creases(p, f, 0.3) * 0.0004, np.where(thigh, 0.3, 0.2), extra=0.5)

    # Shorts: black vinyl with a red diagonal wrap.
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    diagonal = line(np.abs(f.turn) * f.reach - 0.013, 0.005)
    color = blend(np.broadcast_to(INK, p.shape), RED, diagonal)
    wear.fill(at, color, creases(p, f, 0.3) * 0.0005 + 0.0006 * diagonal, 0.18, extra=0.7)

    # Fishnet sleeve and legs.
    fishnet_paint(wear, SKIN, INK)

    paint_knee_sleeves(wear, INK, RED)
    paint_caps(gear, cap=INK, plate=INK, emblem=RED)
    paint_straps(wear, INK, RED)
    chrome_hardware(gear, 'clasp', CHROME)
    plain_helmet(gear, INK, RED, INK)
    visor_tint(gear)
    chrome_hardware(gear, 'bell', CHROME)
    chrome_hardware(gear, 'stud', CHROME)
    paint_gloves(wear, INK, RED_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9C1E3A), lids=rgb(0x241820), ink=INK, polish=rgb(0x7A1020)))
    paint_skate(gear, SkatePaint(leather=INK, crease=rgb(0x201C26), counter=INK, stay=RED, thread=RED, badge=RED, badge_rim=INK,
                                 scuff=rgb(0x302A36), label=RED, tongue=INK, sole=INK, welt=RED, heel=INK, lace=RED, lace_shade=RED_DEEP,
                                 wheel=rgb(0xE31C3B), tread=rgb(0x6E1024), ring=CHROME, hub=CHROME, stopper=INK, gloss=0.4))
