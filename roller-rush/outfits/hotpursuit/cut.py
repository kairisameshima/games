import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.fire.cut import shield_outline
from outfits.shared.arms import bracers
from outfits.shared.bow import puffed
from outfits.shared.jewellery import star_charm
from outfits.shared.suits import on_skin, sweetheart
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import FRONT, drape, lined_top, mini, skirt_band
from outfits.sincity.cut import buckle
from sew import settle_waist


def badge(centre: np.ndarray, out: np.ndarray, size: float) -> list[bpy.types.Object]:
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    rim = puffed('badge', 'clasp', centre + size * 0.48 * up, -up, side, size, 0.45 * size, 0.006, shield_outline)
    face = tailor.aim(tailor.boss('roundel', 0.29 * size, 0.29 * size, 0.002), centre + 0.007 * out, out)
    parts.label(face, 'mask')
    star = tailor.aim(star_charm(0.255 * size, 0.002), centre + 0.010 * out, out)
    return [rim, face, star]


def service_cap() -> list[bpy.types.Object]:
    a = np.linspace(0, 2 * np.pi, 80, endpoint=False)
    x, y = np.cos(a), np.sin(a)
    # The taller front keeps the badge off the glossy bill. The back rolls
    # down towards the hair tie rather than covering the tail joint.
    profile = [(1.009, 0.022, 0.008), (1.037, 0.023, 0.008), (1.045, 0.051, 0.010),
               (1.135, 0.055, 0.010), (1.207, 0.081, 0.022), (1.208, 0.104, 0.032),
               (1.106, 0.125, 0.037), (0.88, 0.140, 0.035), (0.50, 0.144, 0.020), (0.05, 0.145, 0.002)]
    rows = [gear.HELMET + np.stack([x * 0.121 * radius, y * 0.139 * radius, z - y * slope], 1)
            for radius, z, slope in profile]
    band = parts.grid('hatband', 'peak', np.array(rows[:3]), wrap=True)
    cap = parts.grid('crown', 'lining', np.array(rows[2:]), wrap=True, close_ends=True)
    visor = tailor.peak()
    points = rig.positions(visor.data)
    points[:, 2] += 0.012 - 0.014 * rig.smoothstep(-0.157, -0.225, points[:, 1])
    rig.place(visor.data, points)
    t = np.linspace(-1.17, 1.17, 43)
    arc = gear.HELMET + np.stack([0.129 * np.sin(t), -0.148 * np.cos(t), 0.035 + 0.013 * t ** 2], 1)
    cord = parts.tube('hatCord', 'clasp', arc, 0.0038, 0.0025, tailor.UP, 8)
    pin = badge(gear.HELMET + [0, -0.171, 0.105], FRONT, 0.078)
    return [parts.rigid(piece, 'head') for piece in [band, cap, visor, cord, *pin]]


def aviators() -> list[bpy.types.Object]:
    pieces = []
    for z, span in ((1.513, 0.012), (1.526, 0.023)):
        arch = parts.spline([[-span, -0.141, z], [0, -0.145, z + 0.003], [span, -0.141, z]], 12)
        pieces.append(parts.tube('bridge', 'clasp', arch, 0.0018, 0.0015, FRONT, 8))
    a = np.linspace(0, 2 * np.pi, 52, endpoint=False)
    # A flat brow and the low outside corner of a teardrop lens.
    u, v = np.cos(a), np.sin(a)
    x = 0.041 + 0.033 * (u - 0.11 * v)
    z = 1.507 + 0.026 * v - 0.005 * u - 0.005 * np.maximum(v, 0) ** 2
    edge = np.stack([x, -0.141 + 0.022 * (x / 0.075) ** 2, z], 1)
    for sign in (1, -1):
        rim = edge * [sign, 1, 1]
        centre = rim.mean(0)
        rows = [centre + (rim - centre) * t + 0.004 * (1 - t ** 2) * FRONT for t in np.linspace(0, 1, 8)]
        lens = parts.grid('aviator', 'lens', np.array(rows), wrap=True)
        tailor.weld(lens)
        frame = parts.tube('rim', 'clasp', np.vstack([rim, rim[:1]]), 0.002, 0.0016, FRONT, 8, caps=False)
        path = parts.spline([rim[0], [sign * 0.085, -0.091, 1.509], [sign * 0.092, -0.027, 1.495]], 18)
        temple = parts.tube('arm', 'clasp', path, 0.0022, 0.0017, np.array([sign, 0, 0]), 8)
        pieces.extend([lens, frame, temple])
    return [parts.rigid(piece, 'head') for piece in pieces]


def crop(co: np.ndarray) -> np.ndarray:
    return np.minimum(sweetheart(co) - 0.039 * rig.smoothstep(-0.03, 0.04, co[:, 1]), co[:, 2] - 1.088)


def warrant(top: bpy.types.Object) -> list[bpy.types.Object]:
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    cord = []
    for sign in (-1, 1):
        path = parts.spline([[0, -0.142, 1.202], [0.036, -0.112, 1.288], [0.063, -0.024, 1.339],
                             [0.055, 0.048, 1.337], [0, 0.071, 1.33]], 45) * [sign, 1, 1]
        centres, normals = on_skin(tree, path, 0.0055)
        cord.append(parts.tube('lanyard', 'rope', centres, 0.0026, 0.0018, normals, 6))
    point, out = tailor.front_of(top, 0, 1.194)
    return [*sewn_to(bpy.data.objects['body'], cord), *sewn_to(top, badge(point + 0.011 * out, out, 0.055))]


def duty_belt(cone: tailor.Cone) -> list[bpy.types.Object]:
    band = skirt_band(cone, 0.033, 'belt')
    clips = []
    for sign in (-1, 1):
        point, out = tailor.front_of(band, 0.121 * sign, 0.964)
        clips.append(tailor.torus('beltRing', 'clasp', point + 0.009 * out - 0.012 * tailor.UP, out, 0.014, 0.003, 0.003, 24, 8))
        loop = tailor.aim(tailor.boss('keeper', 0.007, 0.015, 0.006, 0.37, 16), point + 0.008 * out, out)
        parts.label(loop, 'peak')
        clips.append(loop)
    return [band, *buckle(band), *sewn_to(band, clips)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, *trim = lined_top(crop)
    yoke = tailor.fitted('yoke', 'coat', tailor.TORSO, [tailor.above(0.969), tailor.below(1.026)], 0.0068,
                         opening=lambda p: 1.021 + 0.005 * np.cos(21 * np.arctan2(p[:, 0], -p[:, 1])) - p[:, 2], frames=0)
    settle_waist(yoke)
    cone = mini(0.747, -0.127, room=0.0045)
    turn = np.linspace(0, 2 * np.pi, 176, endpoint=False)
    down = np.linspace(0, 1, 26)[:, None]
    splits = np.maximum(0, 1 - 9 * np.abs(np.abs(np.arctan2(np.cos(turn), -np.sin(turn))) - 0.56))
    length = 0.972 - 0.28 * splits - 0.016 * np.sin(turn * 3)
    ripple = 0.0024 * down * np.cos(23 * down + 2 * np.cos(3 * turn))
    skirt, bones = drape(cone, turn, down * length, ripple)
    skirt_set = [skirt, *duty_belt(cone)]
    return Clothes([top, *trim, *warrant(top), yoke, *skirt_set, *aviators(), *service_cap(), *covered_briefs('trousers')],
                   [*bracers(), *handwear(guards=False)], bones, swinging=skirt_set)
