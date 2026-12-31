"""Sand scarf, brass aviator goggles and medallions for both Desert Mirage looks."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
from dressing import sewn_to
from outfits.shared.bodice import helmet_band
from outfits.shared.headwear import helmet_normal


def sand_scarf() -> list[bpy.types.Object]:
    """Cream fabric wound twice around the helmet, knotted with a loose tail trailing down the left side."""
    bands = [helmet_band(share, 0.035, 'frill') for share in (0.43, 0.62, 0.80)]
    az = np.radians(165.0)
    root = gear.helmet_point(np.array(az), np.array(0.62), -0.004)
    out = helmet_normal(np.array(az), np.array(0.62))
    end = root + out * 0.01 + [0, 0, -0.16]
    path = np.array([root + (end - root) * t + np.array([0.012 * np.sin(t * 3), 0.006 * np.sin(t * 3), 0]) for t in np.linspace(0, 1, 10)])
    tail = parts.tube('scarfTail', 'frill', path, lambda t: 0.017 * (1 - 0.45 * t), 0.0035, out, 10)
    return [parts.rigid(obj, 'head') for obj in (*bands, tail)]


def aviator_goggles() -> list[bpy.types.Object]:
    """Round bronze-rimmed lenses pushed up on the front of the helmet, over a wide strap."""
    share = 0.58
    pieces = [helmet_band(share, 0.036, 'strap')]
    for sign in (1.0, -1.0):
        az = np.array(-np.pi / 2 + sign * 0.395)
        point = gear.helmet_point(az, np.array(share), -0.016)
        out = helmet_normal(az, np.array(share))
        frame = tailor.torus('goggleRim', 'clasp', point, out, 0.036, 0.0045, 0.008, 40, 9)
        lens = tailor.aim(tailor.boss('lens', 0.033, 0.033, 0.010, 1.0, 28), point, out)
        parts.label(lens, 'mask')
        pieces.extend([frame, lens])
    bridge = gear.helmet_point(-np.pi / 2 + np.linspace(-0.17, 0.17, 12), share, -0.020)
    pieces.append(parts.tube('bridge', 'metal', bridge, 0.0055, 0.003, np.array([0, -1.0, 0.2]), 8))
    return [parts.rigid(obj, 'head') for obj in pieces]


def sun_medallion(size: float = 0.020) -> bpy.types.Object:
    """A round bronze medallion stamped with sun rays. Reused for the necklace and the belt."""
    return tailor.boss('sunMedallion', size, size, size * 0.32, 1.0, 32)


def sun_necklace(size: float = 0.016) -> list[bpy.types.Object]:
    """The choker band with a small sun medallion hanging at the chest instead of the usual heart."""
    band, old_pendant = tailor.choker()
    bpy.data.objects.remove(old_pendant)
    body = bpy.data.objects['body']
    point, out = tailor.front_of(body, 0.0, 1.303)
    pendant = tailor.aim(sun_medallion(size), point + out * 0.012, out)
    return [parts.rigid(band, 'neck'), *sewn_to(body, [pendant])]
