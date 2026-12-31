"""Shapes shared by Carnaval and its After Dark pair: the feathered, sunburst-badged helmet crest."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
from outfits.shared.uniform import feather

PLUME_ROOT_SHARE = 0.587


def sun_outline(size: float, rays: int, count: int = 96) -> np.ndarray:
    a = np.linspace(0, 2 * np.pi, count, endpoint=False)
    inner, outer = size * 0.42, size
    reach = inner + (outer - inner) * (0.5 + 0.5 * np.cos(rays * a)) ** 2.2
    return np.stack([np.sin(a) * reach, np.cos(a) * reach], 1)


def sun_medallion(name: str, size: float, depth: float, rays: int = 12) -> bpy.types.Object:
    """A flat gold medallion with pointed sun rays, domed a little at its centre."""
    edge = sun_outline(size, rays)
    rows = [np.column_stack([edge * scale, np.full(len(edge), depth * rise)]) for scale, rise in ((1.0, -0.4), (1.0, 0.3), (0.9, 0.6), (0.6, 0.85), (0.1, 1.0))]
    return parts.grid(name, 'clasp', np.array(rows), wrap=True, close_ends=True)


def plumed_helmet() -> list[bpy.types.Object]:
    """Teal and orange feathers standing up from a gold sunburst medallion at the front of the helmet."""
    root = gear.helmet_point(np.array(-np.pi / 2), np.array(PLUME_ROOT_SHARE), -0.004)
    plumes = []
    for i in range(-3, 4):
        start = root + [0.005 * i, 0.0015 * abs(i), 0]
        way = np.array([0.35 * i + 0.15, -0.07, 1.0])
        plume = feather(start, way, np.array([0, 1.0, -0.11]), 0.184 - 0.012 * abs(i), 0.023, 0.76)
        plumes.append(plume)
    out = root - gear.HELMET
    out = out / np.linalg.norm(out)
    medallion = tailor.aim(sun_medallion('crestMedallion', 0.041, 0.009), root + out * 0.008, out)
    return [parts.rigid(obj, 'head') for obj in (parts.join('plumes', plumes), medallion)]
