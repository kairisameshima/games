"""Wet vinyl, reflective edge tape and protective gear for Acid Rain Rave."""
import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, edge, flat
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

DARK, INK = rgb(0x12163A), rgb(0x0A0C24)
LIME, DEEP_LIME = rgb(0xD4FF3D), rgb(0x9CC420)
CYAN, DEEP_CYAN = rgb(0x3DE8FF), rgb(0x1C9CC4)
CLEAR, SILVER = rgb(0xE8F8FA), rgb(0xC8D0DC)


def vinyl(wear: Atlas, coat: str) -> None:
    at, p, n, _ = wear.select(coat)
    f = Figure(p, n)
    # Offset rows of beads; a thin, short rivulet runs up from each one.
    u = (f.turn * 2.9 + 0.5 * (np.floor(f.z * 28) % 2)) % 1 - 0.5
    v = (f.z * 28) % 1 - 0.5
    bead = step(0.155, 0.075, np.hypot(u, v))
    streak = step(0.046, 0.019, np.abs(u)) * step(0, 0.07, v) * step(0.48, 0.15, v)
    drop = np.maximum(bead, 0.7 * streak)
    color = blend(flat(DEEP_CYAN, p, 0.04, 48), CLEAR, 0.28 + 0.60 * drop)
    wear.fill(at, color, 0.0016 * drop + creases(p, f, 0.0003), 0.17 - 0.10 * drop, extra=0.9)


def wet_kit(wear: Atlas, gear: Atlas, *, night: bool) -> None:
    vinyl(wear, 'coat')
    vinyl(wear, 'tights')
    plain(wear, 'collar', LIME, 0.23, metal=0.10)
    plain(wear, 'belt', DEEP_LIME, 0.29)
    plain(gear, 'stud', LIME, 0.16, metal=0.38)
    paint_straps(wear, INK, LIME)
    _, p, _, _ = gear.select('shell')
    scatter = step(0.69, 0.74, fractal(p, 70, 1, 3))
    if night:
        # A raised lightning flash on each temple; the reflective pinstripe circles the brim.
        x, y, z = p.T
        turn = np.arctan2(np.abs(x), -y - 0.014)
        u, v = (turn - 1.18) * 0.132, z - 1.603
        bolt = np.minimum(0.051 - np.abs(v), 0.012 - np.abs(u - 0.69 * v + np.sign(v) * 0.010))
        flash = edge(bolt)
        piping = edge(0.003 - np.abs(z - 1.569))
        color = blend(flat(DARK, p, 0.03, 75), DEEP_CYAN, np.maximum(scatter, edge(1.562 - z)))
        color = blend(color, CYAN, np.maximum(piping, edge(bolt + 0.005)))
        color = blend(color, LIME, flash)
        fill_shell(gear, color, 0.00045 * scatter + 0.0019 * flash + 0.0007 * piping, 0.14, 0.26, light=0.54 * flash + 0.36 * piping)
    else:
        color = blend(flat(DARK, p, 0.04, 80), CYAN, np.maximum(scatter, edge(1.582 - p[:, 2])))
        fill_shell(gear, color, 0.00045 * scatter, 0.18)
    paint_helmet_lining(gear, CYAN if night else DARK)
    paint_knee_sleeves(wear, INK, CYAN)
    paint_caps(gear, cap=DEEP_CYAN if night else DARK, plate=DARK, emblem=LIME, lit=night)
    paint_gloves(wear, INK, DEEP_CYAN)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC45A78), lids=rgb(0x5878C4), ink=rgb(0x1C2038), polish=CYAN))
    paint_skate(gear, SkatePaint(leather=DARK if night else CLEAR, crease=INK if night else SILVER, counter=DEEP_CYAN if night else DARK,
                                 stay=CYAN, thread=DEEP_CYAN, badge=LIME, badge_rim=SILVER, scuff=SILVER, tongue=DARK, label=LIME, sole=DARK,
                                 welt=CYAN, heel=INK, lace=LIME if night else CYAN, lace_shade=DEEP_LIME if night else DEEP_CYAN,
                                 wheel=LIME, tread=DEEP_LIME, ring=CLEAR, hub=DARK, stopper=CYAN))
