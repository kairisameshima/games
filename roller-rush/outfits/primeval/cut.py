import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import puffed
from outfits.shared.pockets import cargo_pocket, flap_outline, pocket_outline
from outfits.shared.primeval import bando_top, cat_eye_glasses, cat_necklace, jaguar_badge
from outfits.shared.uniform import leg_warmers, remove_skin_under_cutoffs, remove_skin_under_sleeves, tight_shorts
from sew import settle_waist, stiffen

JACKET_HEM = 1.000
SLEEVE_SHARE = 0.35
SHORTS_TOP, SHORTS_HEM = 0.975, 0.775
SOCK_TOP = 0.380


def jacket_opening(co: np.ndarray) -> np.ndarray:
    """Open all the way down the front, a little wider toward the cropped hem. Rolled to just past the elbow."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - 0.058 - 0.16 * np.clip(1.25 - co[:, 2], 0, 1), 1.0)
    return np.minimum(front, tailor.sleeve_end(co, SLEEVE_SHARE))


def jacket() -> tuple[list[bpy.types.Object], bpy.types.Object]:
    """An open safari bomber, cropped at the waist, with a folded notch collar and rolled sleeves,
    both lined in a jungle leaf print."""
    coat = tailor.fitted('safariBomber', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.0085,
                         opening=jacket_opening, hips=0.011, slack=0.006, bending=8.0, frames=18)
    edges = [tailor.tape('coatEdge', 'lining', loop, np.array([0, -0.3, 0.95]) if abs(loop[:, 0].mean()) < 0.08 else tailor.arm_axis(loop), 0.012, 0.0032, 140)
             for loop in tailor.loops(coat)]
    cuffs = [tailor.tape('cuff', 'lining', loop, tailor.arm_axis(loop), 0.040, 0.0075) for loop in tailor.loops(coat) if abs(loop[:, 0].mean()) > 0.1]
    lapel = tailor.lapel(coat)
    parts.label(lapel, 'lining')
    sewn_to(coat, [lapel], 4)
    return [coat, *sewn_to(coat, [*edges, *cuffs])], lapel


def chest_pocket(coat: bpy.types.Object, sign: float) -> list[bpy.types.Object]:
    """A patch pocket with a flap, snapped shut on the chest."""
    tree = parts.surface_tree(coat)
    hit, normal, _, _ = tree.ray_cast(Vector((sign * 0.095, -0.35, 1.145)), Vector((0, 1, 0)))
    out, root = np.array(normal), np.array(hit)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    pocket = puffed('chestPocket', 'coat', root, along, across, 0.068, 0.038, 0.0055, pocket_outline)
    flap = puffed('chestFlap', 'coat', root + along * 0.062 + out * 0.007, -along, -across, 0.024, 0.042, 0.0040, flap_outline, bend=0.010)
    for obj in (pocket, flap):
        stiffen(obj)
    return sewn_to(coat, [pocket, flap], 0)


def sleeve_patch() -> bpy.types.Object:
    """A small jaguar patch on the upper left sleeve of the jacket."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    mid = shoulder + (elbow - shoulder) * 0.40
    out = np.array([0.35, -0.90, 0.10])
    out /= np.linalg.norm(out)
    patch = tailor.aim(jaguar_badge(0.014), mid + out * 0.040, out)
    return parts.rigid(patch, 'armL')


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_edges = bando_top()
    coat_parts, lapel = jacket()
    coat = coat_parts[0]
    pockets = [*chest_pocket(coat, 1.0), *chest_pocket(coat, -1.0)]
    patch = sleeve_patch()
    shorts, *shorts_trim = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    thigh_pockets = [*cargo_pocket(shorts, 1.0, 0.830), *cargo_pocket(shorts, -1.0, 0.830)]
    belt = tailor.belt(shorts, width=0.040, ease=0.0050)
    buckle = tailor.aim(jaguar_badge(0.021), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(shorts, [obj], 3)
        settle_waist(obj)
    socks = leg_warmers(SOCK_TOP, 0.0095)
    parts.label(socks, 'tights')
    kneepads = legwear(bpy.data.objects['body'], socks=False)
    clothes = Clothes([top, *top_edges, *coat_parts, patch, *pockets, shorts, *shorts_trim, *thigh_pockets, belt, buckle,
                       *cat_necklace(), *cat_eye_glasses()],
                      [lapel, socks, *kneepads, *handwear(guards=False)])
    remove_skin_under_sleeves()
    remove_skin_under_cutoffs(SHORTS_TOP, SHORTS_HEM)
    return clothes
