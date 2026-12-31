import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.serafukunight.cut import lantern_sleeves
from outfits.shared.frills import helmet_rose, rose
from outfits.shared.headwear import helmet_normal
from outfits.shared.uniform import covered_briefs, stockings
from outfits.shared.velvet import cuffs, drape, mini, skirt_band
from sew import settle_waist


def watch(point: np.ndarray, out: np.ndarray, radius: float) -> list[bpy.types.Object]:
    centre = point + radius * 0.22 * out
    rim = tailor.torus('watchcase', 'clasp', centre, out, radius * 0.93, radius * 0.095, radius * 0.13, 96, 8,
                       ripple=lambda a, b: radius * 0.095 * (np.cos(16 * a) > 0) * np.maximum(0, np.cos(b)))
    face = tailor.aim(tailor.boss('dial', radius * 0.92, radius * 0.92, radius * 0.092), centre, out)
    parts.label(face, 'mask')
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    dial = centre + radius * 0.123 * out
    ticks = []
    for i in range(12):
        angle = i * np.pi / 6
        ray = radius * (np.cos(angle) * up + np.sin(angle) * side)
        hours = 0.59 if i % 3 == 0 else 0.72
        ticks.append(parts.tube('tick', 'clasp', np.linspace(dial + hours * ray, dial + 0.83 * ray, 3),
                                0.041 * radius, 0.035 * radius, out, 6))
    for bearing, length in ((-1.047, 0.54), (0.58, 0.78)):
        ray = radius * (np.cos(bearing) * up + np.sin(bearing) * side)
        ticks.append(parts.tube('hand', 'clasp', np.linspace(dial - 0.16 * ray, dial + length * ray, 8),
                                lambda t: (0.095 - 0.077 * t) * radius, 0.047 * radius, out, 7))
    pivot = tailor.aim(tailor.boss('ruby', radius * 0.118, radius * 0.118, radius * 0.11, steps=14), dial, out)
    parts.label(pivot, 'bell')
    return [rim, face, parts.join('hands', ticks), pivot]


def millinery() -> list[bpy.types.Object]:
    angle = np.radians(-121)
    centre = gear.helmet_point(angle, 0.60, -0.003)
    normal = helmet_normal(angle, np.array(0.60))
    dial = [parts.rigid(obj, 'head') for obj in watch(centre, normal, 0.047)]
    return [*dial, helmet_rose(-151, 0.54, 0.046), helmet_rose(-157, 0.80, 0.029)]


def opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    waist = np.maximum(z - 0.968, np.abs(x) - 0.2)
    # A scalloped window at the back with a wide bridge between the shoulders.
    arch = np.hypot(x, z - 1.194) - 0.068 - 0.009 * np.cos(6 * np.arctan2(x, z - 1.194))
    return np.minimum.reduce([tailor.sleeve_end(co, 0.94), waist, np.maximum(arch, 0.008 - y)])


def jacket() -> list[bpy.types.Object]:
    bodice = tailor.fitted('velvet', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.008,
                           opening=opening, reshape=lantern_sleeves, frames=0)
    settle_waist(bodice)
    collar = trims.stand_collar(tailor.neckline(bodice), 'collar', [(x, z * 0.94) for x, z in trims.COLLAR])
    sewn_to(bpy.data.objects['body'], [collar])
    flowers = []
    for x, z, size in ((0.087, 1.284, 0.042), (0.053, 1.265, 0.025), (0.107, 1.251, 0.022)):
        point, out = tailor.front_of(bodice, x, z)
        flowers.append(rose(point + 0.004 * out, out, size))
    return [bodice, collar, *cuffs(bodice, 'collar', 0.053), *sewn_to(bodice, flowers)]


def train() -> tuple[list[bpy.types.Object], tailor.Bones]:
    cone = mini(0.556, 0.475, room=0.008)
    turn = np.linspace(0, np.pi * 2, 216, endpoint=False)
    down = np.linspace(0, 1, 26)[:, None]
    length = 0.781 + 0.162 * np.sin(turn) + 0.036 * np.cos(12 * turn) - 0.032 * np.cos(turn)
    gathers = 0.009 + 0.011 * np.cos(24 * turn + 0.64 * down) + 0.005 * np.cos(12 * turn)
    # Where a hand presses the skirt, two separate layers converge on the
    # same surface. Sew the satin facing into the final rows instead.
    apron = down * (length + 0.031)
    tuck = rig.smoothstep(0.94, 1.0, down) * (0.007 + 0.002 * np.cos(36 * turn))
    outer, bones = drape(cone, turn, apron, down * (0.012 + gathers) - tuck)
    sash = skirt_band(cone, 0.046)
    point, out = tailor.front_of(sash, 0.018, 0.969)
    charm = sewn_to(sash, watch(point + out * 0.008, out, 0.037))
    return [outer, sash, *charm], bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top = jacket()
    skirt, bones = train()
    return Clothes([*top, *skirt, *millinery(), *covered_briefs('trousers')],
                   [*stockings('rib'), *handwear(guards=False)], bones, swinging=skirt, sealed=(rig.UPPER_ARM,))
