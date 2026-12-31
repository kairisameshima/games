import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases
from outfits.shared.inkrush_paint import charcoal_denim, paint_inkrush_helmet, paint_tattoo
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

LEATHER, CORD = rgb(0x1C1416), rgb(0xC21F34)
CHROME = rgb(0xCDD2D8)
ROSE, ROSE_DARK, LEAF, INK = rgb(0xC21F34), rgb(0x7A1222), rgb(0x2F6B45), rgb(0x171019)
SHELL, RIM = rgb(0x1E3B3A), rgb(0xC21F34)


def paint_halter(wear: Atlas) -> None:
    """Laced leather, the cord criss-crossing the gap down the front."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    grain = fractal(p, 300, 3)
    color = np.broadcast_to(LEATHER, p.shape) * (0.86 + 0.26 * grain)[:, None]
    near_centre = np.abs(p[:, 0]) < 0.048
    front = n[:, 1] < -0.25
    rung = np.abs(np.sin((p[:, 2] - 1.13) * 82 + 0.4))
    cross = np.abs(np.sin(p[:, 0] * 32))
    lace = (np.abs(rung - cross) < 0.135) & near_centre & front
    color = blend(color, np.broadcast_to(CORD, p.shape), lace.astype(float))
    wear.fill(at, color, creases(p, f, 0.0006) + 0.0010 * lace, 0.50, extra=0.35)


def paint_shorts(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    fade = np.clip(0.16 + 0.4 * (fractal(p, 30, 3) - 0.5), 0, 1)
    color, height = charcoal_denim(p, fade)
    wear.fill(at, color, height + creases(p, f, 0.0008), 0.60, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_halter(wear)
    paint_shorts(wear)
    plain(wear, 'belt', LEATHER, 0.45)
    plain(gear, 'chain', CHROME, 0.20, 0.9)
    paint_knee_sleeves(wear, rgb(0x1A1A20), ROSE)
    paint_caps(gear, rgb(0x1A1A20), rgb(0x1A1A20), ROSE)
    paint_straps(wear, rgb(0x1A1A20), ROSE)
    paint_gloves(wear, rgb(0x201C20), rgb(0x8C6A55))
    plain(wear, 'collar', INK, 0.42)
    paint_inkrush_helmet(gear, SHELL, ROSE, RIM, rgb(0x14201F))
    paint_skin(wear, look=MakeUp(lips=rgb(0xB0203C), lids=rgb(0x4A2030), ink=rgb(0x171019), polish=rgb(0x9A1830)))
    paint_tattoo(wear, INK, ROSE, ROSE_DARK, LEAF, back=True)
    paint_skate(gear, SkatePaint(leather=rgb(0x14131A), crease=rgb(0x2A2830), counter=rgb(0x0C0B10), stay=ROSE, thread=CHROME, badge=ROSE, badge_rim=rgb(0x0C0B10),
                                 scuff=rgb(0x3A3640), tongue=rgb(0x14131A), label=CHROME, sole=rgb(0x0C0B10), welt=rgb(0x2A2830), heel=rgb(0x0C0B10), lace=rgb(0xC21F34),
                                 lace_shade=rgb(0x5A0E18), metal=CHROME, wheel=rgb(0x56EBC1), tread=rgb(0x0C0B10), ring=CHROME, hub=CHROME, stopper=rgb(0x0C0B10), gloss=0.12))
