"""Shared palette and motifs for Low Battery and its After Dark pair: the lilac loungewear base,
the deep violet bottoms, the lime gamer accents, the pixel battery gauge on the back and the
little equalizer bars on the headset."""
import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import flat
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin

BASE = rgb(0xC7B8E6)
DEEP = rgb(0x332350)
LIME = rgb(0xC3F24E)
SILVER = rgb(0xD9D4E8)
INK = rgb(0x15101F)


def heather(tint: np.ndarray, p: np.ndarray, wear: float = 0.07) -> np.ndarray:
    return flat(tint, p, wear, 55)


def battery_icon(x: np.ndarray, y: np.ndarray, cx: float, cy: float, size: float = 0.080) -> tuple[np.ndarray, np.ndarray]:
    """A pixel-style battery gauge with just one bar lit, low on charge. Returns the outline and the lit bar."""
    u, v = (x - cx) / size, (y - cy) / size
    hw, hh, border = 0.46, 0.26, 0.055
    body = step(hw, hw - 0.02, np.abs(u)) * step(hh, hh - 0.02, np.abs(v))
    nub = step(hh * 0.5, hh * 0.42, np.abs(v)) * step(hw - 0.03, hw - 0.01, u) * step(hw + 0.09, hw + 0.07, u)
    shell = np.maximum(body, nub)
    inner = step(hw - border, hw - border - 0.02, np.abs(u)) * step(hh - border, hh - border - 0.02, np.abs(v))
    rim = np.clip(shell - inner, 0, 1)
    lit = inner * step(-hw + border + 0.24, -hw + border + 0.17, u)
    return rim, lit


def eq_bars(x: np.ndarray, y: np.ndarray, pitch: float = 0.011) -> np.ndarray:
    """Five vertical equalizer bars of random height, like a paused visualizer on the ear cup."""
    column = np.rint(x / pitch).astype(int)
    heights = np.array([0.009, 0.014, 0.019, 0.012, 0.007])
    height = heights[np.clip(column + 2, 0, 4)]
    within = step(0.36, 0.27, np.abs(x / pitch - column))
    return within * (np.abs(column) <= 2) * step(height, height - 0.0014, np.abs(y))


def paint_headset(gear: Atlas, band: np.ndarray = DEEP, cup: np.ndarray = BASE, lit: np.ndarray = LIME) -> None:
    at, p, _, _ = gear.select('headset')
    x, y, z = p.T
    cup_region = np.abs(x) > 0.129
    face = (np.abs(x) > 0.134) & (np.hypot(y + 0.016, z - 1.514) < 0.032)
    bars = eq_bars(y + 0.016, z - 1.514) * face
    color = np.where((cup_region & ~face)[:, None], cup, band)
    gear.fill(at, blend(color, lit, bars), 0.0006 * bars, 0.30, metal=0.2, light=0.65 * bars)


def kit(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'rope', LIME, 0.55)
    plain(wear, 'strap', DEEP, 0.55, extra=0.4)
    plain(gear, 'stud', LIME, 0.30, metal=0.1)
    paint_headset(gear)
    purple = rgb(0x5A3D86)
    plain_helmet(gear, purple, LIME, INK)
    paint_gloves(wear, DEEP, rgb(0x6C5C92))
    paint_knee_sleeves(wear, DEEP, LIME)
    paint_caps(gear, DEEP, purple, LIME)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB15C86), lids=rgb(0x6C5C92), ink=rgb(0x1C1A28), polish=LIME))
    paint_skate(gear, SkatePaint(leather=purple, crease=DEEP, counter=LIME, stay=DEEP, thread=SILVER, badge=LIME, badge_rim=INK, scuff=DEEP, tongue=DEEP, label=LIME, sole=INK,
                                 welt=LIME, heel=DEEP, lace=LIME, lace_shade=DEEP, metal=SILVER, wheel=LIME, tread=INK, ring=BASE, hub=SILVER, stopper=INK, gloss=0.18))
