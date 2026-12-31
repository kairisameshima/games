import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import leaf_outline, loop_outline, puffed
from outfits.shared.frills import tier
from outfits.shared.jewellery import star_charm
from outfits.shared.sugarcircuit import heart_applique, heart_goggles, twintails
from outfits.shared.suits import top_edges
from outfits.shared.uniform import covered_briefs, leg_warmers, skirt_cone, smooth_skirt
from sew import settle_waist

SKIRT_HEM, SKIRT_FLARE = 0.790, 0.80
# Start, height, depth, waves, phase and room for each of the three tiers of net.
LAYERS = ((0.00, 0.34, 0.016, 22, 0.0, 0.000), (0.26, 0.36, 0.020, 18, 1.8, 0.020), (0.56, 0.42, 0.026, 14, 3.4, 0.044))

WING_UPPER = (0.137, 0.052, 0.015)
WING_LOWER = (0.095, 0.036, 0.010)

LEG_WARMER_TOP, LEG_WARMER_EASE = 0.420, 0.0110


def bustier() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('bustier', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0038, opening=top_edges, frames=0)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(top, [tailor.tape('edge', 'collar', loop, axis, 0.0060, 0.0024, 96)])
    return top, edges


def _wing(top: bpy.types.Object, sign: float, along_dir: np.ndarray, spec: tuple[float, float, float], outline, name: str) -> bpy.types.Object:
    hit, _ = tailor.front_of(top, sign * 0.009, 1.167)
    root = hit + np.array([0.0, -0.012, 0.0])
    along = along_dir * [sign, 1.0, 1.0]
    along = along / np.linalg.norm(along)
    across = np.cross(np.array([0, -1.0, 0]), along)
    wing = puffed(name, 'cape', root, along, across, *spec, outline, 0.007)
    co = rig.positions(wing.data)
    co[:, 1] += 0.014 * rig.smoothstep(0.089, 0.147, np.abs(co[:, 0]))
    rig.place(wing.data, parts.clear(co, parts.surface_tree(top), 0.005))
    return sewn_to(top, [wing], 2)[0]


def butterfly_wings(top: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    for sign in (1.0, -1.0):
        side = 'L' if sign > 0 else 'R'
        out.append(_wing(top, sign, np.array([0.85, 0, 0.55]), WING_UPPER, leaf_outline, f'wingUpper{side}'))
        out.append(_wing(top, sign, np.array([0.70, 0, -0.55]), WING_LOWER, loop_outline, f'wingLower{side}'))
    point, face = tailor.front_of(top, 0, 1.167)
    jewel = tailor.aim(tailor.boss('brooch', 0.014, 0.024, 0.012, steps=24), point + face * 0.018, face)
    return [*out, *sewn_to(top, [jewel])]


def arm_puff(body: bpy.types.Object) -> list[bpy.types.Object]:
    """Inflated organza from below the elbow to the edge of the glove."""
    elbow = np.array(rig.joints()['foreL'][1])
    delta = np.array(rig.joints()['handL'][1]) - elbow
    length = np.linalg.norm(delta)
    axis = delta / length
    profile = [(ease, share * length) for ease, share in ((0.002, 0.15), (0.006, 0.19), (0.020, 0.23),
               (0.031, 0.36), (0.036, 0.52), (0.033, 0.66), (0.020, 0.77), (0.005, 0.82), (0.002, 0.86))]
    puff = tailor.wrap('organza', 'ribbon', body, elbow, axis, profile, 48, 0.038, 0.09)
    attr = puff.data.attributes.new('sheer', 'FLOAT', 'POINT')
    attr.data.foreach_set('value', np.ones(len(puff.data.vertices), dtype=np.float32))
    cuffs = [tailor.tape('beadCuff', 'belt', loop, axis, 0.016, 0.005) for loop in tailor.loops(puff)]
    return sewn_to(body, [puff, *cuffs], 2)


def back_heart(top: bpy.types.Object) -> list[bpy.types.Object]:
    hit, normal, _, _ = parts.surface_tree(top).ray_cast(Vector((0, 0.5, 1.125)), Vector((0, -1, 0)))
    patch = tailor.aim(heart_applique(0.032, 0.009), np.array(hit) + np.array(normal) * 0.002, np.array(normal))
    return sewn_to(top, [patch])


def tutu(under: bpy.types.Object) -> tuple[bpy.types.Object, list[bpy.types.Object], tailor.Bones]:
    base, bones = smooth_skirt(under, SKIRT_HEM, SKIRT_FLARE)
    turn = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    tiers = []
    for start, height, depth, waves, shift, room in LAYERS:
        layer_cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, room)
        tiers += tier(layer_cone, np.ones(len(turn)), turn, start, height, depth, waves, shift)
    body = bpy.data.objects['body']
    stars = []
    for sign in (1.0, -1.0):
        hit, normal, _, _ = parts.surface_tree(body).ray_cast(Vector((sign * 0.30, -0.05, 0.955)), Vector((-sign, 0, 0)))
        stars.append(tailor.aim(star_charm(0.020, 0.0075), np.array(hit) + np.array(normal) * 0.003, np.array(normal)))
    return base, [*tiers, *sewn_to(base, stars)], bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bustier()
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=0.032, ease=0.0040)
    sewn_to(body, [sash], 3)
    settle_waist(sash)
    briefs = covered_briefs('trousers')
    base, tiers, bones = tutu(briefs[0])
    band, pendant = tailor.choker()
    parts.label(band, 'belt')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    twins, twin_bones = twintails()
    warmers = leg_warmers(LEG_WARMER_TOP, LEG_WARMER_EASE)
    return Clothes([top, *edges, *butterfly_wings(top), *back_heart(top), sash, base, *tiers, *necklace, *heart_goggles(), *briefs],
                   [*arm_puff(body), warmers, *legwear(body, socks=False), *handwear(guards=False)], {**bones, **twin_bones}, swinging=[base, *tiers], braids=twins)
