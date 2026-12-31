import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases, line
from outfits.shared.inkrush_paint import charcoal_denim, paint_inkrush_helmet, paint_tattoo
from outfits.shared.uniform_paint import plain
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

TANK = rgb(0xF4EBD8)
CHROME = rgb(0xCDD2D8)
ROSE, ROSE_DARK, LEAF, INK = rgb(0xC21F34), rgb(0x7A1222), rgb(0x2F6B45), rgb(0x171019)
SHELL, RIM = rgb(0x1E3B3A), rgb(0xC21F34)
ZIP_TAPE = rgb(0x121018)


def paint_top(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    rib = 0.5 + 0.5 * np.sin(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 46)
    color = np.broadcast_to(TANK, p.shape) * (0.90 + 0.14 * rib)[:, None]
    wear.fill(at, color, 0.0005 * rib, 0.56, extra=0.5)


def paint_bib(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    fade = np.clip(0.18 + 0.4 * (fractal(p, 30, 3) - 0.5), 0, 1)
    color, height = charcoal_denim(p, fade)
    wear.fill(at, color, height + creases(p, f, 0.0007), 0.60, extra=0.5)


def paint_trim(wear: Atlas) -> None:
    at, p, _, _ = wear.select('denim_trim')
    color, height = charcoal_denim(p, np.full(len(p), 0.55))
    wear.fill(at, color, height, 0.64, extra=0.55)


def paint_skirt(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skirt')
    f = Figure(p, n)
    fade = np.clip(0.16 + 0.35 * (fractal(p, 24, 3) - 0.5) + 0.20 * np.clip((1.00 - p[:, 2]) / 0.26, 0, 1), 0, 1)
    color, height = charcoal_denim(p, fade)
    turn = np.arctan2(f.x, -f.y - 0.015)
    topstitch = line(np.abs(np.cos(6 * turn)) - 0.10, 0.042, 0.028)
    hem = line(np.abs(f.z - 0.739) - 0.006, 0.0017)
    color = blend(color, CHROME, 0.56 * np.maximum(topstitch, hem))
    wear.fill(at, color, height + creases(p, f, 0.0006), 0.60, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_bib(wear)
    paint_trim(wear)
    paint_skirt(wear)
    plain(wear, 'ribbon', ROSE, 0.55)
    plain(wear, 'belt', CHROME, 0.22, 0.85)
    plain(gear, 'clasp', CHROME, 0.22, 0.9)
    at, p, _, c = wear.select('zip')
    u, v, _ = c.T
    middle = u - u.max() / 2
    teeth = (np.abs(middle) < 0.0033).astype(float)
    color = blend(np.broadcast_to(ZIP_TAPE, p.shape), np.broadcast_to(CHROME, p.shape), teeth)
    wear.fill(at, color, 0.0010 * teeth, 0.4, teeth * 0.8)
    paint_knee_sleeves(wear, rgb(0x1A1A20), ROSE)
    paint_caps(gear, rgb(0x1A1A20), rgb(0x1A1A20), ROSE)
    paint_straps(wear, rgb(0x1A1A20), ROSE)
    paint_gloves(wear, rgb(0x201C20), rgb(0x8C6A55))
    plain(wear, 'collar', TANK, 0.42)
    paint_inkrush_helmet(gear, SHELL, ROSE, RIM, rgb(0x14201F))
    paint_skin(wear, look=MakeUp(lips=rgb(0xB0203C), lids=rgb(0x4A2030), ink=rgb(0x171019), polish=rgb(0x9A1830)))
    paint_tattoo(wear, INK, ROSE, ROSE_DARK, LEAF, back=False)
    paint_skate(gear, SkatePaint(leather=rgb(0x14131A), crease=rgb(0x2A2830), counter=rgb(0x0C0B10), stay=ROSE, thread=CHROME, badge=ROSE, badge_rim=rgb(0x0C0B10),
                                 scuff=rgb(0x3A3640), tongue=rgb(0x14131A), label=CHROME, sole=rgb(0x0C0B10), welt=rgb(0x2A2830), heel=rgb(0x0C0B10), lace=rgb(0xC21F34),
                                 lace_shade=rgb(0x5A0E18), metal=CHROME, wheel=rgb(0x56EBC1), tread=rgb(0x0C0B10), ring=CHROME, hub=CHROME, stopper=rgb(0x0C0B10), gloss=0.12))
