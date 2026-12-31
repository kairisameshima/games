import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import puffed
from outfits.shared.jewellery import star_charm
from outfits.shared.uniform import press_front, winter_uniform
from sew import stiffen


def beret() -> list[bpy.types.Object]:
    """A soft crown rolling over a leather band, higher over the brass cockade."""
    angle = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    x, y = np.cos(angle), np.sin(angle)
    fold = 0.002 * np.cos(8 * angle + 0.7) + 0.0017 * np.sin(5 * angle)
    rows = []
    # The band sits just above the visor line; the wool spills over it to one side.
    for scale, height, drift, tilt in ((0.95, 0.025, 0, 0.007), (1.013, 0.026, 0, 0.007), (1.02, 0.043, 0, 0.007),
                                        (1.03, 0.045, 0, 0.008), (1.16, 0.042, -0.012, 0.022), (1.22, 0.054, -0.015, 0.032),
                                        (1.21, 0.078, -0.015, 0.032), (1.09, 0.108, -0.011, 0.024), (0.80, 0.133, -0.008, 0.015),
                                        (0.51, 0.145, -0.006, 0.007), (0.22, 0.150, -0.004, 0.003), (0.05, 0.152, -0.004, 0)):
        ripple = fold if scale > 1.03 else 0.0
        rows.append(gear.HELMET + np.column_stack([drift + x * (0.121 * scale + ripple), y * (0.139 * scale + ripple), height + tilt * x + ripple]))
    band = parts.grid('beretBand', 'rope', np.array(rows[:4]), wrap=True)
    wool = parts.grid('beret', 'coat', np.array(rows[3:]), wrap=True, close_ends=True)
    root = rows[6][80]
    normal = np.array([0.45, -0.87, 0.20])
    mount = tailor.aim(tailor.boss('cockade', 0.029, 0.029, 0.006), root, normal)
    enamel = tailor.aim(tailor.boss('enamel', 0.024, 0.024, 0.005), root + 0.005 * normal, normal)
    parts.label(enamel, 'mask')
    pin = tailor.aim(star_charm(0.021, 0.004), root + normal * 0.011, normal)
    return [parts.rigid(obj, 'head') for obj in (band, wool, mount, enamel, pin)]


def lapels(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Fold two notched lapels over the shirt and slip a striped tie between them."""
    across = np.linspace(0, 1, 11)
    profile = [(1.305, 0.042, 0.069), (1.293, 0.039, 0.084), (1.277, 0.036, 0.093), (1.270, 0.034, 0.068),
               (1.265, 0.033, 0.100), (1.236, 0.027, 0.083), (1.190, 0.018, 0.054), (1.157, 0.010, 0.025), (1.139, 0.004, 0.006)]
    fold = -0.006 - 0.005 * np.sin(across * np.pi)
    panel = np.array([np.column_stack([low + (high - low) * across, fold, np.full_like(across, z)]) for z, low, high in profile])
    lapel = parts.grid('lapelL', 'collar', panel, flip=True)
    centre = np.array([0.0, -0.011, 1.307])
    tie = puffed('tie', 'ribbon', centre, -tailor.UP, np.array([1., 0., 0.]), 0.176, 0.021, 0.005,
                 lambda t: np.minimum(0.45 + 0.63 * t, 7.0 * (1 - t) + 0.02))
    path = centre + np.column_stack([np.zeros(8), np.linspace(-0.003, -0.009, 8), np.linspace(0.022, -0.012, 8)])
    knot = parts.tube('windsor', 'ribbon', path, lambda t: 0.023 - 0.011 * t, 0.008, np.array([0, -1., 0]), 16, power=0.62)
    pieces = [lapel, parts.mirrored(lapel, 'lapelR'), tie, knot]
    for sign in (-1, 1):
        pieces.append(puffed('shirtPoint', 'frill', centre + [sign * 0.023, -0.002, 0.016], np.array([sign * 0.12, 0, -1.]),
                             np.array([sign, 0., 0.]), 0.063, 0.019, 0.004, lambda t: np.minimum(0.95 + t, 1.35 * (1 - t) + 0.02)))
    press_front(top, pieces)
    return [trims.stand_collar(tailor.neckline(top), 'frill', [(x, z * 0.64) for x, z in trims.COLLAR]), *pieces]


def build() -> Clothes:
    without_jacket_and_shorts()
    jacket = tailor.fitted('blazer', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.966)], 0.011,
                           opening=lambda co: tailor.sleeve_end(co, 0.89), hips=0.014, slack=0.029, bending=9.0, frames=22)
    clothes = winter_uniform(jacket, lapels(jacket), hem=0.725, flare=0.36, socks=0.665)
    for side in (-1, 1):
        for x, z in ((0.051, 1.145), (0.044, 1.098), (0.037, 1.051)):
            button = tailor.aim(tailor.boss('button', 0.011, 0.011, 0.006, steps=18), *tailor.front_of(jacket, side * x, z))
            sewn_to(jacket, [button], 1)
            stiffen(button)
            clothes.whole.append(button)
    clothes.whole.extend(beret())
    return clothes
