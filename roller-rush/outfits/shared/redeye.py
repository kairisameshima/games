"""Shared cut helpers for Redeye and its After Dark pair: the folded lapels, the gold wings on her
chest, back and helmet, the side-pleated skirt both models share, and the belt's hanging travel tag."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import sewn_to
from outfits.shared.bodice import behind
from outfits.shared.headwear import helmet_normal
from outfits.shared.uniform import press_front, skirt_cone


def lapels(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Fold two notched lapels over the jacket, with a stand collar behind them."""
    across = np.linspace(0, 1, 11)
    profile = [(1.305, 0.040, 0.066), (1.293, 0.037, 0.080), (1.275, 0.034, 0.088), (1.268, 0.032, 0.064),
               (1.262, 0.031, 0.094), (1.233, 0.025, 0.078), (1.188, 0.017, 0.051), (1.156, 0.009, 0.024), (1.139, 0.004, 0.006)]
    fold = -0.006 - 0.005 * np.sin(across * np.pi)
    panel = np.array([np.column_stack([low + (high - low) * across, fold, np.full_like(across, z)]) for z, low, high in profile])
    lapel = parts.grid('lapelL', 'collar', panel, flip=True)
    pieces = [lapel, parts.mirrored(lapel, 'lapelR')]
    press_front(top, pieces)
    return [trims.stand_collar(tailor.neckline(top), 'collar', [(x, z * 0.62) for x, z in trims.COLLAR]), *pieces]


def pencil_skirt(under: bpy.types.Object, hem: float) -> tuple[bpy.types.Object, tailor.Bones]:
    """A single skirt with two kick pleats, recessed at the front and widening toward the hem."""
    cone = skirt_cone(under, hem, 0.095, room=0.003)
    turn = np.linspace(-np.pi / 2, np.pi * 1.5, 180, endpoint=False)
    down = np.linspace(0, 1, len(cone.z))
    rows = cone.at(turn)
    front = np.abs(np.angle(np.exp(1j * (turn + np.pi / 2))))
    edge = np.abs(front - 0.77)[None, :] - 0.20 * np.clip((down[:, None] - 0.37) / 0.63, 0, 1)
    fold = (0.008 * np.exp(-(edge / 0.046)**2) - 0.002 * np.clip(-edge / 0.04, 0, 1)) * down[:, None]
    rows[..., :2] += fold[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    skirt = parts.grid('kickPleats', 'skirt', rows, wrap=True, flip=True)
    return skirt, tailor.swing(skirt, cone, np.tile(turn, len(down)), np.repeat(down, len(turn)))


def luggage_tag(root: np.ndarray, out: np.ndarray) -> list[bpy.types.Object]:
    """A small travel tag hanging from the belt at her hip."""
    tag = tailor.aim(tailor.boss('tag', 0.016, 0.026, 0.004, 0.4), root, out)
    parts.label(tag, 'belt')
    ring = tailor.torus('tagRing', 'clasp', root + [0.0, 0.004, 0.030], out, 0.0048, 0.0014, 0.0014, 16, 8)
    return [tag, ring]


def belt_tag(belt: bpy.types.Object) -> list[bpy.types.Object]:
    root = behind(belt, 0.090, tailor.WAIST - 0.004)
    return sewn_to(belt, luggage_tag(root, np.array([0.0, 1.0, 0.0])), 0)


def wing_outline(count: int = 60) -> np.ndarray:
    """Half the pattern: wingtip to wingtip, feathered along the top edge, pinched at the centre."""
    x = np.linspace(-1, 1, count)
    lobe = np.abs(x)
    top = 0.009 + 0.029 * lobe**0.75 + 0.006 * np.exp(-(x / 0.15)**2)
    bottom = -0.016 + 0.046 * lobe**1.5 + 0.006 * np.sin(5 * np.pi * lobe)**2
    return np.concatenate([np.stack([x * 0.080, top], 1), np.stack([(x * 0.080)[::-1], bottom[::-1]], 1)])


def wing_emblem(scale: float = 1.0, depth: float = 0.0026) -> bpy.types.Object:
    """Flat gold wings, embossed like a plate."""
    outline = wing_outline() * scale
    rows = [np.column_stack([outline * s, np.full(len(outline), depth * rise)]) for s, rise in ((0.3, -0.9), (1.0, -0.3), (1.0, 0.3), (0.3, 0.9))]
    return parts.grid('wingBadge', 'clasp', np.array(rows), wrap=True, close_ends=True)


def chest_wing(top: bpy.types.Object) -> bpy.types.Object:
    point, normal = tailor.front_of(top, 0.061, 1.204)
    badge = tailor.aim(wing_emblem(0.32), point + 0.011 * normal, normal)
    return sewn_to(top, [badge], 1)[0]


def back_wing(top: bpy.types.Object) -> bpy.types.Object:
    badge = wing_emblem(1.31)
    tree = parts.surface_tree(top)
    x, height, thick = rig.positions(badge.data).T
    z = 1.222 + height
    y = np.array([tree.ray_cast((u, 0.5, v), (0, -1, 0))[0].y for u, v in zip(x, z)])
    rig.place(badge.data, np.column_stack([-x, y + 0.005 + thick, z]))
    return sewn_to(top, [badge], 1)[0]


def helmet_wings() -> list[bpy.types.Object]:
    feathers = []
    for j in range(3):
        az = np.radians(np.linspace(-51, 12 - 12 * j, 21))
        share = 0.779 - 0.095 * j - np.linspace(0, 0.13, len(az))**0.94
        path = gear.helmet_point(az, share, -0.009)
        feather = parts.tube('wingFeather', 'clasp', path, lambda t: 0.001 + 0.009 * np.sin(t * np.pi)**0.67,
                             0.003, helmet_normal(az, share), 8)
        feathers.extend([feather, parts.mirrored(feather, 'starboard')])
    return [parts.rigid(obj, 'head') for obj in feathers]


def airplane_buckle() -> bpy.types.Object:
    """A small side-on aeroplane silhouette, nose up, for the belt."""
    outline = np.array([
        (0.0, 0.021), (0.006, 0.013), (0.005, 0.004), (0.019, 0.004), (0.019, -0.001), (0.006, -0.003),
        (0.006, -0.014), (0.011, -0.019), (0.011, -0.021), (0.0, -0.017),
        (-0.011, -0.021), (-0.011, -0.019), (-0.006, -0.014), (-0.006, -0.003), (-0.019, -0.001), (-0.019, 0.004),
        (-0.005, 0.004), (-0.006, 0.013),
    ])
    rows = [np.column_stack([outline * s, np.full(len(outline), 0.0048 * rise)]) for s, rise in ((0.3, -0.9), (1.0, -0.3), (1.0, 0.3), (0.3, 0.9))]
    return parts.grid('planeBuckle', 'clasp', np.array(rows), wrap=True, close_ends=True)
