import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.kitsune.cut import fox_ear
from outfits.shared.cheongsam import neckpiece
from outfits.shared.grease import shop_braid
from outfits.shared.jewellery import bangles
from outfits.shared.suits import on_skin, strap
from outfits.shared.uniform import covered_briefs, stockings
from outfits.shared.velvet import drape, mini, transparent
from sew import settle_waist


def opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.004, -0.061, y)
    peak = 0.114 * rig.smoothstep(0.0, 0.062, np.abs(x))
    neck = 1.146 + (peak - 0.079 * rig.smoothstep(0.067, 0.105, np.abs(x))) * front
    # The front and back panels remain joined above and below the side laces.
    window = np.hypot((y + 0.012) / 0.048, (z - 1.061) / 0.075)
    keyhole = np.hypot(x / 0.039, (z - 1.057) / 0.072)
    return np.minimum.reduce([neck - z, z - 0.970, 0.062 * (window - 1), np.maximum(y + 0.04, 0.04 * (keyhole - 1))])


def lacing(body: bpy.types.Object, top: bpy.types.Object) -> list[bpy.types.Object]:
    tree = parts.surface_tree(body, top)
    edge = parts.surface_tree(top)
    pieces = []
    for sign in (-1, 1):
        guides = [(0.075, -0.123, 1.221), (0.079, -0.109, 1.258), (0.060, -0.079, 1.304),
                  (0.015, -0.046, 1.340), (-0.046, 0.014, 1.344), (-0.025, 0.069, 1.289), (0.070, 0.092, 1.137)]
        pieces.append(strap(tree, [(sign * x, y, z) for x, y, z in guides], 0.012))
        eyelets = []
        for z in np.linspace(1.011, 1.111, 5):
            span = 0.008 + 0.048 * np.sqrt(1 - ((z - 1.061) / 0.075) ** 2)
            pair = []
            for y in (-0.012 - span, -0.012 + span):
                # The same depth can be past the back at the narrowest row.
                # Fit the eyelets to the cloth, not to the skin in the opening.
                point, out, _, _ = edge.find_nearest((sign * 0.105, y, z))
                root = np.array(point) + 0.0048 * np.array(out)
                pieces.append(tailor.torus('eye', 'clasp', root, np.array(out), 0.0043, 0.0013, 0.0005, 14, 6))
                pair.append(root)
            eyelets.append(pair)
        for a, b in zip(eyelets, eyelets[1:]):
            for side in (0, 1):
                guide = np.linspace(a[side], b[1 - side], 21)
                guide[:, 0] += sign * 0.033 * np.sin(np.linspace(0, np.pi, len(guide)))
                points, out = on_skin(tree, guide, 0.0046 + 0.003 * side)
                pieces.append(parts.tube('lace', 'rope', points, 0.003, 0.0017, out, 6))
    for z in (1.038, 1.074, 1.108):
        width = 0.043 * np.sqrt(1 - ((z - 1.057) / 0.072) ** 2)
        guide = parts.spline([(-width, -0.16, z), (0, -0.16, z - 0.022), (width, -0.16, z)], 23)
        points, normals = on_skin(tree, guide, 0.0048)
        pieces.append(parts.tube('cord', 'rope', points, 0.0026, 0.0020, normals, 7))
    return sewn_to(body, pieces)


def white_ear() -> bpy.types.Object:
    ear = fox_ear()
    p = rig.positions(ear.data)
    p = (p - p.mean(0)) * [1.34, 1.27, 0.84] + p.mean(0) + [0.020, -0.019, 0.004]
    p[:, 0] += 0.019 * rig.smoothstep(1.66, 1.76, p[:, 2])
    rig.place(ear.data, p)
    parts.label(ear, 'fur')
    return parts.rigid(ear, 'head')


def hip_cords(cone: tailor.Cone) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    cords = []
    for side in (0, np.pi):
        t = np.linspace(0, 1, 41)
        turn = side + (2 * t - 1) * (np.pi / 2 - 0.69)
        rings = cone.at(turn)
        radial = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
        for near, far in ((0.908, 0.936), (0.865, 0.900), (0.838, 0.862)):
            z = near + (far - near) * t + 0.042 * np.sin(np.pi * t)
            points = np.stack([[np.interp(level, cone.z[::-1], rings[::-1, i, axis]) for axis in range(3)]
                               for i, level in enumerate(z)])
            cords.append(transparent(parts.tube('hipLace', 'rope', points + 0.004 * radial, 0.0028, 0.0023, radial, 7)))
    return sewn_to(body, cords)


def maple_clip() -> list[bpy.types.Object]:
    base = gear.helmet_point(np.radians(-31), 0.61, -0.004)
    out = base - gear.HELMET
    out /= np.linalg.norm(out)
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    middle = base + out * 0.014
    points = []
    for a, radius in zip(np.linspace(-2.12, 2.12, 13), (0.52, 0.32, 0.84, 0.42, 0.91, 0.47, 1, 0.47, 0.91, 0.42, 0.84, 0.32, 0.52)):
        points.append(radius * 0.059 * (np.cos(a) * up + np.sin(a) * side))
    points.append(-0.006 * up)
    rows = [middle + np.array(points) * scale + out * thick for scale, thick in [(0.15, -0.005), (1.0, -0.002), (1.0, 0.001), (0.25, 0.005)]]
    maple = parts.grid('maple', 'mask', np.array(rows), wrap=True, close_ends=True)
    parts.face_outward(maple)
    pin = tailor.aim(tailor.boss('pin', 0.008, 0.008, 0.006, steps=18), middle + out * 0.006, out)
    stick = parts.tube('stick', 'clasp', np.stack([middle - up * 0.063, middle, middle + up * 0.074]), 0.002, 0.002, out, 8)
    return [parts.rigid(piece, 'head') for piece in (maple, pin, stick)]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top = tailor.fitted('maple', 'suit', tailor.TORSO, [], 0.0055, opening=opening, frames=0)
    settle_waist(top)
    ties = lacing(body, top)
    cone = mini(0.584, 0.037, room=0.006)
    across = np.linspace(-1, 1, 79)
    down = np.linspace(0, 1, 27)[:, None]
    panels = hip_cords(cone)
    for sign, drop in ((-1, 0.967), (1, 0.84)):
        turn = sign * np.pi / 2 + across * 0.735
        length = drop - 0.068 * across ** 6 - 0.029 * across
        fall = 0.004 * down * (1 + np.cos(11 * across + 1.7 * down))
        panel, bones = drape(cone, turn, length * down, fall, closed=False)
        panels.append(transparent(panel))
    plait, braid_bones = shop_braid()
    return Clothes([top, *ties, *neckpiece(), *maple_clip(), *panels, *covered_briefs('trousers')],
                   [white_ear(), *bangles(), *stockings('rib')], {**bones, **braid_bones}, swinging=panels, braids=plait)
