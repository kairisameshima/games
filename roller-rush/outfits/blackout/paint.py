import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat
from outfits.shared.blackout_paint import CHROME, INK, PLEATS, RED, RED_DEEP, chrome_hardware, eq_bars, lit_edge, visor_tint
from outfits.shared.mainstage_paint import fishnet_paint
from outfits.shared.uniform_paint import plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

SKIN = rgb(0xCB9270)
PLEAT_FACE = 0.58


def paint(wear: Atlas, gear: Atlas) -> None:
    # The vest: matte black leather with the LED equaliser lit on her back.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color = flat(INK, p, 0.05, 90)
    bars = np.where(~f.front, eq_bars(p[:, 0], p[:, 2]), 0.0)
    color = blend(color, RED, bars)
    wear.fill(at, color, creases(p, f, 0.5) * 0.0006 + 0.0006 * bars, 0.38, extra=0.4, light=0.9 * bars)

    # Collar, cuffs and hem: black with a red top edge.
    at, p, n, c = wear.select('collar')
    top_edge = p[:, 2] > 1.26
    color = blend(np.broadcast_to(INK, p.shape), RED, top_edge.astype(float))
    wear.fill(at, color, 0.0003 * np.abs(np.sin(c[:, 0] * 700)), 0.30, extra=0.5)

    # Belt and the crossed utility straps: black webbing with a red centre stripe.
    at, p, n, c = wear.select('belt')
    f = Figure(p, n)
    stripe = lit_edge(c[:, 1] - c[:, 1].max() / 2, 0.0028)
    color = blend(np.broadcast_to(INK, p.shape), RED, stripe)
    wear.fill(at, color, creases(p, f, 0.3) * 0.0004 + 0.0008 * stripe, 0.42, extra=0.4)

    # The kilt: black knife pleats with a ruby inner face and a red bound hem.
    at, p, n, c = wear.select('skirt')
    f = Figure(p, n)
    u, v, around = c.T
    face = ((u / np.maximum(around, 1e-6) * PLEATS) % 1 < PLEAT_FACE).astype(float)
    low = v.max() - v
    color = blend(np.broadcast_to(RED_DEEP, p.shape), np.broadcast_to(INK, p.shape), face)
    hem = edge(0.0065 - low)
    color = blend(color, RED, hem)
    wear.fill(at, color, creases(p, f, 0.4) * 0.0006 + 0.0006 * hem, 0.34, extra=0.5)

    # The hidden panel under the kilt.
    at, p, _, _ = wear.select('trousers')
    wear.fill(at, flat(INK, p, 0.04, 60), 0.0, 0.5, extra=0.3)

    # Fishnet legs.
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
