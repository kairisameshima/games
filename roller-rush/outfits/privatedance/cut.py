import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.angelnight.cut import thigh_boots
from outfits.jazz.cut import pearls
from outfits.shared.frills import on_cone
from outfits.shared.jewellery import bangles
from outfits.shared.rave import halter_edge
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, lined_top, mini, skirt_band


def link(point: np.ndarray, along: np.ndarray, side: np.ndarray, out: np.ndarray) -> bpy.types.Object:
    # Two open-sided bevels instead of a solid oval. The centre of each link
    # remains open when the adjacent links slide over it during a kick.
    arc = np.linspace(0, 2 * np.pi, 8, endpoint=False)
    loop = 0.012 * np.outer(np.cos(arc), along) + 0.0075 * np.outer(np.sin(arc), side)
    rows = [point + size * loop + high * out for size, high in ((1.0, 0.0), (0.77, 0.0019), (0.51, 0.0))]
    return parts.grid('link', 'frill', np.array(rows), wrap=True)


def fringe(cone: tailor.Cone) -> bpy.types.Object:
    count = 38
    turn = np.arange(count) * 2 * np.pi / count
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(count)], 1)
    down = np.broadcast_to(np.linspace(0.065, 0.988, 20)[:, None], (20, count))
    tracks = on_cone(cone, turn, down) + (0.010 + 0.008 * down)[..., None] * out
    ornaments = []
    for i, angle in enumerate(turn):
        across = np.cross(tailor.UP, out[i])
        length = 0.95 - 0.29 * np.abs(np.sin(3 * angle + 0.4)) - 0.12 * (i % 2)
        path = parts.spline(tracks[:round(20 * length), i], round(18 * length))
        way = np.gradient(path, axis=0)
        way /= np.linalg.norm(way, axis=1, keepdims=True)
        for j, point in enumerate(path):
            side = across if j % 2 else 0.62 * across + 0.78 * np.cross(across, way[j])
            ornaments.append(link(point, way[j], side, np.cross(way[j], side)))
        tip = path[-1] + 0.017 * way[-1]
        facets = np.array([tip - way[-1] * 0.012, tip + across * 0.008, tip + way[-1] * 0.015, tip - across * 0.008])
        ornaments.append(parts.grid('drop', 'frill', np.array([facets, tip + 0.28 * (facets - tip) + out[i] * 0.0045]), wrap=True))
    piece = parts.join('fringe', ornaments)
    x, y, z = rig.positions(piece.data).T
    share = np.clip((cone.z[0] - z) / (cone.z[0] - cone.z[-1]), 0, 1)
    tailor.swing(piece, cone, np.arctan2(y - tailor.SKIRT_AXIS[1], x), share)
    return piece


def build() -> Clothes:
    without_jacket_and_shorts()
    top = lined_top(halter_edge)
    gems = sewn_to(bpy.data.objects['body'], [pearls(top[0])], 1)
    cone = mini(0.661, 0.275, room=0.008)
    band = skirt_band(cone, 0.031)
    turn = np.linspace(0, 2 * np.pi, 120, endpoint=False)
    hem = 0.40 + 0.077 * np.cos(6 * turn + 0.8)
    silk, bones = drape(cone, turn, np.linspace(0, 1, 12)[:, None] * hem, 0.0)
    chains = fringe(cone)
    boots = thigh_boots()
    parts.label(boots[0], 'tights')
    return Clothes([*top, *gems, silk, band, chains, *covered_briefs('trousers')], [*boots, *bangles()], bones,
                   swinging=[silk, band, chains])
