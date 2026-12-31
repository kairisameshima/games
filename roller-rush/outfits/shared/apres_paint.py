"""Shared palette and motifs for Winter Chalet and its After Dark pair: the frosty base, the
pink-purple-mint chevron, the puffer's channel quilting, the mini's diamond quilting, and the
single embroidered snowflake that sits on the back of both."""
import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, flat, line
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin
from outfits.shared.uniform_paint import plain, plain_helmet

BASE = rgb(0xF5F1FB)
NAVY = rgb(0x191F49)
PURPLE = rgb(0x8760E0)
MINT = rgb(0x65F4D5)
ROSE = rgb(0xE0609C)
SILVER = rgb(0xDAD7E8)


def chevron(color: np.ndarray, f: Figure, apex: float, spread: float = 0.80, band: float = 0.024) -> np.ndarray:
    """A rose-purple-mint V down the middle of the chest and the back, point at `apex`."""
    rise = f.z - (apex + f.ax * spread)
    color = blend(color, MINT, line(rise, band * 2.5, 0.004))
    color = blend(color, PURPLE, line(rise, band * 1.5, 0.004))
    return blend(color, ROSE, line(rise, band * 0.6, 0.004))


def channel_quilt(f: Figure, pitch: float = 0.034) -> tuple[np.ndarray, np.ndarray]:
    """Horizontal baffles of a puffer jacket: a bulge per channel and a stitched seam between them."""
    local = (f.z % pitch) / pitch
    bulge = np.sin(np.pi * local) ** 0.55
    seam = step(0.07, 0.015, np.minimum(local, 1 - local))
    return bulge, seam


def diamond_quilt(u: np.ndarray, v: np.ndarray, pitch: float = 0.062) -> tuple[np.ndarray, np.ndarray]:
    """A diamond-stitched panel: one puff per diamond and the pressed seam around it."""
    a, b = ((u + v) / pitch) % 1 - 0.5, ((u - v) / pitch) % 1 - 0.5
    seam = np.minimum(np.abs(a), np.abs(b))
    bulge = np.cos(a * np.pi) * np.cos(b * np.pi)
    return np.clip(bulge, 0, 1), seam


def single_snowflake(x: np.ndarray, y: np.ndarray, cx: float, cy: float, size: float) -> np.ndarray:
    """One six-armed snowflake, centred at (`cx`, `cy`) and `size` across."""
    a, b = x - cx, y - cy
    reach, turn = np.hypot(a, b) / size, np.arctan2(b, a)
    fold = np.abs((turn + np.pi / 6) % (np.pi / 3) - np.pi / 6)
    along, side = reach * np.cos(fold), reach * np.sin(fold)
    twigs = np.minimum(np.abs(side - (along - 0.42) * 0.9), np.abs(side - (along - 0.68) * 0.9))
    return np.maximum(step(0.10, 0.05, side), step(0.09, 0.04, twigs) * step(0.40, 0.44, along) * step(0.34, 0.28, side)) * step(1.0, 0.95, along)


def frosted(tint: np.ndarray, p: np.ndarray, wear: float = 0.05) -> np.ndarray:
    return flat(tint, p, wear, 70)


def paint_fur(atlas: Atlas) -> None:
    """Thick white fur at the collar, cuffs and the fluffy warmers."""
    at, p, _, _ = atlas.select('fur')
    strands = np.abs(np.sin(p[:, 2] * 540) + np.sin((p[:, 0] + p[:, 1]) * 420)) / 2
    fur = np.broadcast_to(rgb(0xF5F0FF), p.shape)
    atlas.fill(at, blend(fur, SILVER, 0.30 * strands), 0.0012 * strands, 0.88, extra=0.9)


def ski_kit(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'belt', ROSE, 0.30, extra=0.5)
    plain(gear, 'clasp', SILVER, 0.14, metal=0.9)
    plain(wear, 'strap', ROSE, 0.35, extra=0.4)
    at, p, _, _ = gear.select('lens')
    u = (p[:, 0] + 1.25 * (p[:, 2] - p[:, 2].mean())) / 0.14
    color = blend(np.broadcast_to(PURPLE, p.shape), ROSE, step(-0.8, 0.3, u))
    color = blend(color, MINT, step(0.42, 0.88, u))
    gear.fill(at, color, 0.0, 0.12, metal=0.75, light=0.10)
    plain_helmet(gear, BASE, ROSE, NAVY)
    paint_knee_sleeves(wear, SILVER, ROSE)
    paint_caps(gear, PURPLE, SILVER, ROSE)
    paint_gloves(wear, rgb(0xE9E6F4), ROSE)
    paint_scrunchie(wear, ROSE, PURPLE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xCE6F8E), lids=PURPLE, ink=rgb(0x201C34), polish=MINT))
    paint_skate(gear, SkatePaint(leather=BASE, crease=SILVER, counter=ROSE, stay=ROSE, thread=SILVER, badge=MINT, badge_rim=NAVY, scuff=SILVER, tongue=ROSE, label=NAVY, sole=NAVY,
                                 welt=SILVER, heel=SILVER, lace=ROSE, lace_shade=PURPLE, metal=SILVER, wheel=MINT, tread=NAVY, ring=BASE, hub=SILVER, stopper=NAVY, gloss=0.22))
