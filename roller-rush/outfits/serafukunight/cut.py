import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, without_jacket_and_shorts
from outfits.serafuku.cut import sailor_collar
from outfits.shared.bow import puffed, ribbon_outline
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.jewellery import star_charm
from outfits.shared.uniform import press_front, winter_uniform
from outfits.witchnight.cut import crescent


def lantern_sleeves(co: np.ndarray) -> np.ndarray:
    """Round the lower sleeves out over the forearms, gathering them back into the cuffs."""
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    axis = wrist - elbow
    result = co.copy()
    for sign in (-1, 1):
        side = np.array([sign, 1, 1])
        q = co * side - elbow
        t = q @ axis / (axis @ axis)
        arm = (co[:, 0] * sign > 0.2) & (t > 0)
        radial = q[arm] - np.outer(t[arm], axis)
        fold = 1 + 0.14 * np.cos(8 * np.arctan2(radial[:, 1], radial[:, 0]))
        puff = rig.smoothstep(0, 0.56, t[arm]) * rig.smoothstep(0.92, 0.67, t[arm])
        result[arm] += radial * (0.86 * puff * fold)[:, None] * side
    return result


def moon_bow(blouse: bpy.types.Object) -> list[bpy.types.Object]:
    front = np.array([0.0, -1.0, 0.0])
    centre = np.array([0.0, -0.026, 1.211])
    bow = []
    for s in (-1, 1):
        bow.append(puffed('bowWing', 'ribbon', centre, np.array([s, 0, 0.28]), tailor.UP,
                          0.096, 0.045, 0.016, ribbon_outline))
        bow.append(puffed('bowTail', 'ribbon', centre - 0.007 * front, np.array([s * 0.31, 0, -1.]), np.array([s, 0., 0.]),
                          0.143, 0.025, 0.005, lambda t: np.minimum(0.48 + 0.58 * t, 5.4 * (1 - t) + 0.02)))
    setting = centre + 0.017 * front
    slide = tailor.aim(tailor.boss('slide', 0.026, 0.026, 0.009), setting, front)
    stone = tailor.aim(tailor.boss('stone', 0.021, 0.021, 0.006), setting + 0.008 * front, front)
    parts.label(stone, 'mask')
    bow += [slide, stone, tailor.aim(star_charm(0.017, 0.003), setting + 0.015 * front, front)]
    press_front(blouse, bow)
    return bow


def comet() -> tuple[list[bpy.types.Object], tailor.Bones]:
    """A crescent over one temple with two silk streamers flying from its pin."""
    root = gear.helmet_point(np.radians(-37), 0.70, -0.004)
    face = root - gear.HELMET
    face /= np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    moon = tailor.aim(crescent('moon', 0.046, 0.008), root, face)
    star = tailor.aim(star_charm(0.020, 0.006), root + side * 0.014 + face * 0.004, face)
    parts.label(star, 'mask')
    pin = root + side * 0.010 - 0.032 * tailor.UP
    stud = tailor.aim(tailor.boss('pin', 0.011, 0.011, 0.007, steps=16), pin, face)
    pieces = [parts.rigid(obj, 'head') for obj in (moon, star, stud)]
    bones = {}
    for i, (reach, fall) in enumerate(((0.138, 0.135), (0.092, 0.184))):
        t = np.linspace(0, 1, 22)
        path = pin + np.outer(reach * t, side) - np.outer(fall * t ** 1.4, tailor.UP) + np.outer(0.019 * np.sin(np.pi * t), face)
        silk = parts.tube('comet', 'rope', path, lambda u: 0.004 + 0.010 * np.sin(2.95 * u), 0.002, face, 8, power=0.56)
        names = [f'ribbonHead_comet{i}_{j}' for j in (1, 2, 3)]
        bones.update(chain_bones(names, 'head', path))
        chain_weights(silk, path, names)
        pieces.append(silk)
    return pieces, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    blouse = tailor.fitted('winterBlouse', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.966)], 0.011,
                           opening=lambda co: tailor.sleeve_end(co, 0.92), reshape=lantern_sleeves, hips=0.013, slack=0.041, bending=6.0, frames=22)
    neck = tailor.tape('neck', 'lining', tailor.neckline(blouse), np.array([0, -0.35, 0.94]), 0.015)
    clothes = winter_uniform(blouse, [neck, *sailor_collar(blouse), *moon_bow(blouse)], hem=0.698, flare=0.345, socks=0.648)
    ornaments, bones = comet()
    clothes.whole.extend(ornaments)
    clothes.bones.update(bones)
    return clothes
