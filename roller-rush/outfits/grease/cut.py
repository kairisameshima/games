import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import trims
from dressing import SUITED, Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import puffed
from outfits.shared.grease import hair_tie, hanging_wrench, shop_braid
from outfits.shared.pockets import cargo_pocket, flap_outline, pocket_outline
from outfits.shared.uniform import remove_skin_under_sleeves
from sew import settle_waist


def zip_front(suit: bpy.types.Object, top: float, bottom: float) -> bpy.types.Object:
    """A metal zip down the centre front, from the collar to the belt."""
    surface = parts.surface_tree(suit)
    heights = np.linspace(top, bottom, 48)
    across = np.array([-0.0105, -0.0098, -0.005, 0.0, 0.005, 0.0098, 0.0105])
    rows = []
    for z in heights:
        row = []
        for x in across:
            hit, normal, _, _ = surface.ray_cast(Vector((x, -0.4, z)), Vector((0, 1, 0)))
            row.append(np.array(hit) + np.array(normal) * 0.0025)
        rows.append(row)
    return parts.grid('zip', 'zip', np.array(rows))


def chest_pocket(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """A single buttoned chest pocket, over her left breast."""
    tree = parts.surface_tree(suit)
    hit, normal, _, _ = tree.ray_cast(Vector((0.074, -0.4, 1.205)), Vector((0, 1, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit) + out * 0.005
    pocket = puffed('chestPocket', 'trousers', root, along, across, 0.050, 0.032, 0.007, pocket_outline)
    flap = puffed('chestFlap', 'denim_trim', root + along * 0.046 + out * 0.009, -along, -across, 0.020, 0.034, 0.006, flap_outline, bend=0.01)
    button = tailor.aim(tailor.boss('button', 0.0048, 0.0048, 0.0022, steps=14), root + along * 0.030 + out * 0.012, out)
    return sewn_to(suit, [pocket, flap, button], 0)


def tool_belt(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """A leather belt with a pouch on one hip and a wrench hanging from a ring at the front."""
    sash = tailor.belt(suit, width=0.050, ease=0.006)
    buckle = tailor.aim(tailor.boss('buckle', 0.026, 0.021, 0.008, 0.40), *tailor.front_of(sash, 0.0, tailor.WAIST))
    tree = parts.surface_tree(suit)
    hit, normal, _, _ = tree.ray_cast(Vector((0.115, -0.4, tailor.WAIST - 0.02)), Vector((0, 1, 0)))
    pouch = tailor.aim(tailor.boss('pouch', 0.028, 0.040, 0.017, 0.40), np.array(hit) + np.array(normal) * 0.006, np.array(normal))
    parts.label(pouch, 'sheath')
    ring_point, ring_normal = tailor.front_of(sash, 0.067, tailor.WAIST - 0.006)
    ring = tailor.chain_link(ring_point + ring_normal * 0.006, tailor.UP, ring_normal, 0.010, 0.007, 0.0017)
    wrench = hanging_wrench(ring_point + ring_normal * 0.024 - np.array([0, 0, 0.010]), ring_normal, 0.085)
    pieces = sewn_to(suit, [sash, buckle, pouch, ring, wrench], 3)
    for obj in pieces:
        settle_waist(obj)
    return pieces


def build() -> Clothes:
    """Mechanic's canvas coveralls over a work shirt, a leather tool belt, and a bandanna in her braid."""
    without_jacket_and_shorts()
    suit = tailor.fitted('jumpsuit', 'trousers', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.011,
                         opening=lambda co: tailor.sleeve_end(co, 0.27), hips=0.013, legs=0.018, slack=0.03, bending=7.0, frames=18)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.2:
            edges.append(tailor.tape('rolledSleeve', 'denim_trim', loop, tailor.arm_axis(loop), 0.049, 0.0090))
        elif middle[2] < 0.3:
            edges.append(tailor.tape('cuffHem', 'denim_trim', loop, tailor.UP, 0.016, 0.0050))
    cuffs = sewn_to(suit, edges)
    zip_tape = zip_front(suit, 1.150, tailor.WAIST - 0.01)
    hit, out = tailor.front_of(suit, 0.0, 1.154)
    pull = parts.tube('zipPull', 'metal', hit + 0.008 * out + np.outer(np.linspace(0, 1, 6), [0.009, -0.005, -0.033]),
                      0.005, 0.002, out, 8)
    neck_collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a * 0.72, b * 0.70) for a, b in trims.COLLAR])
    pocket = chest_pocket(suit)
    belt_pieces = tool_belt(suit)
    pockets = [*cargo_pocket(suit, 1.0), *cargo_pocket(suit, -1.0)]
    locks, bones = shop_braid()
    clothes = Clothes([suit, *cuffs, *sewn_to(suit, [zip_tape, pull], 2), *sewn_to(suit, [neck_collar]), *pocket, *belt_pieces, *pockets, *hair_tie()],
                      [*legwear(suit, socks=False), *handwear(guards=False)], bones, sealed=SUITED, braids=locks)
    remove_skin_under_sleeves()
    return clothes
