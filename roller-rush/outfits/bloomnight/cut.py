import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

import garments as tailor
import parts
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bloom import back_of, flower, mesh_shrug, ruffled_skirt, thigh_strap
from outfits.shared.jewellery import star_charm
from outfits.shared.rave import finish, halter_edge
from outfits.shared.suits import strap, straps
from outfits.shared.uniform import bind_edges, covered_briefs
from sew import settle_waist

RING_Z, FRONT_LOW_Z, BACK_HIGH_Z, BACK_LOW_Z = 1.128, 0.985, 1.315, 0.985


def cross_straps(tree: BVHTree, body: bpy.types.Object) -> list[bpy.types.Object]:
    """Two cords from the outer foot of each cup, crossing below the bust, to the far hip."""
    lines = []
    for sign in (1.0, -1.0):
        lines.append(strap(tree, [(sign * 0.072, -0.065, 1.118), (sign * 0.018, -0.095, RING_Z - 0.006), (-sign * 0.014, -0.075, 1.060), (-sign * 0.092, -0.045, FRONT_LOW_Z)], 0.0046))
    return sewn_to(body, lines, 2)


def back_cross(tree: BVHTree, body: bpy.types.Object) -> list[bpy.types.Object]:
    """The same cross on her back, meeting at an orange flower instead of a ring."""
    lines = []
    for sign in (1.0, -1.0):
        lines.append(strap(tree, [(sign * 0.048, 0.055, BACK_HIGH_Z), (sign * 0.020, 0.093, 1.224), (-sign * 0.012, 0.092, 1.163), (-sign * 0.086, 0.055, BACK_LOW_Z)], 0.0046))
    point, normal = back_of(body, 0.0, 1.198)
    petals, bud = flower('backCross', 0.028, 0.008)
    flowers = [tailor.aim(obj, point + normal * 0.009, normal) for obj in (petals, bud)]
    return sewn_to(body, [*lines, *flowers], 2)


def waist_studs() -> list[bpy.types.Object]:
    """A fine chain around the waist, star charms along it, and one flower on her left hip."""
    body = bpy.data.objects['body']
    sash = tailor.belt(body, 0.023, 0.014)
    chain, stars = [], []
    ring = parts.resample(max(tailor.loops(sash), key=lambda loop: loop[:, 2].mean()), 64, 3)
    centre = ring.mean(0)
    for i, point in enumerate(ring):
        out = point - centre
        out /= np.linalg.norm(out)
        along = ring[(i + 1) % len(ring)] - ring[i - 1]
        along /= np.linalg.norm(along)
        at = point + 0.009 * out - [0, 0, 0.014]
        chain.append(tailor.chain_link(at, along, out if i % 2 else np.cross(along, out), 0.008, 0.004, 0.0014))
        if i % 4 == 0:
            stars.append(tailor.aim(star_charm(0.010, 0.003), at + out * 0.008 - [0, 0, 0.010], out))
    point, out = tailor.front_of(sash, 0.100, tailor.WAIST)
    pin = [tailor.aim(obj, point + out * 0.024 - [0, 0, 0.021], out) for obj in flower('hipStud', 0.030, 0.008)]
    ornaments = sewn_to(body, [sash, parts.join('chain', chain), parts.join('stars', stars), *pin], 2)
    for obj in ornaments:
        settle_waist(obj)
    return ornaments


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    cups = tailor.fitted('cups', 'suit', tailor.TORSO, [], 0.0040, opening=halter_edge, frames=0)
    edges = bind_edges(cups, 0.009)
    point, normal = tailor.front_of(cups, 0.0, RING_Z)
    ring = tailor.torus('ring', 'clasp', point + normal * 0.006, normal, 0.016, 0.0032, 0.0032, 36, 10)
    sewn_to(cups, [ring], 2)
    tree = parts.surface_tree(body)
    front = cross_straps(tree, body)
    back = back_cross(tree, body)
    necktie = straps()
    briefs = covered_briefs('trousers')
    skirt, bones = ruffled_skirt(night=True)
    studs = waist_studs()
    legs = thigh_strap()
    sleeves, cuffs = mesh_shrug()
    clothes = Clothes([cups, *edges, ring, *front, *back, *necktie, *briefs, *skirt, *studs, *legs],
                      [sleeves, *cuffs], bones, swinging=skirt)
    return finish(clothes, bloom=True)
