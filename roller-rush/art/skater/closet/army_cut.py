import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.bodice import helmet_band
from closet.bow import leaf_outline, puffed
from closet.gym_cut import bra_opening
from closet.spy_cut import visor
from closet.tide_cut import on_skin
from closet.uniform import bind_edges
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import remove_skin, settle_waist, stiffen

# How far the webbing straps stand clear of whatever lies beneath, so they never sink into the tank top's cloth.
STRAP_LIFT = 0.0095


def web_strap(tree: BVHTree, points: list[tuple[float, float, float]], half: float) -> bpy.types.Object:
    """A flat webbing strap along a line on the body, standing proud of the cloth it crosses."""
    path, normals = on_skin(tree, parts.spline(np.array(points), 48), STRAP_LIFT)
    for _ in range(6):
        path[1:-1] = path[1:-1] * 0.5 + 0.25 * (path[:-2] + path[2:])
        path = parts.clear(path, tree, STRAP_LIFT)
    return parts.tube('webStrap', 'belt', path, half, 0.0020, normals, 8)


# High-waisted, close at the hip and seat; cut off at the boot top, the thigh and shin left roomy.
TROUSER_TOP = tailor.WAIST + 0.028
# How far skin reaches under the waistband.
SKIN_MARGIN = 0.040
# The crop top ends 6 cm above the waistband, baring a strip of midriff.
TOP_HEM = TROUSER_TOP + 0.060
# Where the roomy leg draws in to a soft gathered roll, just above the boot.
ROLL_BOTTOM, ROLL_TOP = tailor.BOOT_TOP, tailor.BOOT_TOP + 0.090
# One big cargo pocket on the outside of each thigh, with a flap.
POCKET_BOTTOM, POCKET_HEIGHT, POCKET_WIDTH, POCKET_DEPTH = 0.600, 0.130, 0.110, 0.009
FLAP_LENGTH, FLAP_DEPTH = 0.048, 0.007
# Shares of the way from the crown (0) to the rim (1): the elastic band over the cloth cover, and the goggle strap.
COVER_BAND, GOGGLE_BAND = 0.56, 0.80


def bloused_leg(co: np.ndarray) -> np.ndarray:
    """Draws the roomy cargo leg in just above the boot, gathered into a soft puffed roll."""
    knee, ankle = np.array(rig.joints()['shinL'][1]), np.array(rig.joints()['footL'][1])
    out = co.copy()
    for sign in (1.0, -1.0):
        leg = (co[:, 0] * sign > 0) & (co[:, 2] < knee[2]) & (co[:, 2] > ROLL_BOTTOM - 0.006)
        x, y, z = co[leg].T
        t = np.clip((knee[2] - z) / (knee[2] - ROLL_BOTTOM), 0, 1)
        centre = (knee[:2] + np.outer(t, ankle[:2] - knee[:2])) * [sign, 1]
        offset = np.stack([x, y], 1) - centre
        radius = np.linalg.norm(offset, axis=1)
        way = offset / radius[:, None]
        band = np.clip((z - ROLL_BOTTOM) / (ROLL_TOP - ROLL_BOTTOM), 0, 1)
        cuff = (1 - band) ** 2.2
        puff = np.sin(np.pi * np.clip((band - 0.08) / 0.55, 0, 1)) ** 1.3
        out[leg, :2] = centre + way * np.maximum(radius - 0.026 * cuff + 0.016 * puff, 0.024)[:, None]
    return out


def cargo_trousers() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Camouflage cargo trousers down to the boots: close at the hip and seat, roomy from the thigh down."""
    trousers = tailor.fitted('trousers', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(TROUSER_TOP), tailor.above(tailor.BOOT_TOP)], 0.0075,
                             reshape=bloused_leg, hips=0.008, legs=0.026, slack=0.016, bending=7.0, frames=26)
    edges = []
    for loop in tailor.loops(trousers):
        if loop[:, 2].mean() > 0.9:
            edges.append(tailor.tape('waistband', 'trousers', loop, tailor.UP, 0.016, 0.0032))
        else:
            edges.append(tailor.tape('cuff', 'trousers', loop, tailor.UP, 0.012, 0.0040))
    return trousers, sewn_to(trousers, edges)


def pocket_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of a patch pocket: a plain rectangle, just rounded at its bottom corners."""
    return 1.0 - 0.16 * np.clip(1 - share / 0.08, 0, 1) ** 2


def flap_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of a pocket flap: full at the hinge, a little narrower at its free edge."""
    return 1.0 - 0.22 * share ** 2


def cargo_pocket(trousers: bpy.types.Object, sign: float, bottom: float = POCKET_BOTTOM) -> list[bpy.types.Object]:
    """A big patch pocket with a flap, standing out on the outside of the thigh."""
    tree = parts.surface_tree(trousers)
    hit, normal, _, _ = tree.ray_cast(Vector((sign * 0.34, -0.015, bottom)), Vector((-sign, 0, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit)
    pocket = puffed('cargoPocket', 'trousers', root, along, across, POCKET_HEIGHT, POCKET_WIDTH / 2, POCKET_DEPTH, pocket_outline)
    flap_root = root + along * (POCKET_HEIGHT - 0.004) + out * (POCKET_DEPTH + 0.003)
    flap = puffed('cargoFlap', 'trousers', flap_root, -along, -across, FLAP_LENGTH, POCKET_WIDTH / 2 * 1.06, FLAP_DEPTH, flap_outline, bend=0.012)
    for obj in (pocket, flap):
        stiffen(obj)
    return sewn_to(trousers, [pocket, flap], 0)


def webbing(trousers: bpy.types.Object, top: bpy.types.Object) -> list[bpy.types.Object]:
    """A wide belt with a square buckle and two pouches at the back, and braces climbing to a Y between her shoulder blades."""
    body = bpy.data.objects['body']
    for obj in (trousers, top):
        parts.face_outward(obj)
    tree = parts.surface_tree(trousers, top, body)
    belt = tailor.belt(trousers, width=0.058, ease=0.0045)
    buckle = tailor.aim(tailor.boss('buckle', 0.028, 0.024, 0.009, 0.30), *tailor.front_of(belt, 0.0, tailor.WAIST))
    pouches = []
    for sign in (1.0, -1.0):
        hit, normal, _, _ = tree.ray_cast(Vector((sign * 0.058, 0.5, tailor.WAIST - 0.055)), Vector((0, -1, 0)), 0.5)
        pouch = tailor.aim(tailor.boss('pouch', 0.032, 0.040, 0.020, 0.50), np.array(hit), np.array(normal))
        parts.label(pouch, 'belt')
        pouches.append(pouch)
    for obj in (belt, buckle, *pouches):
        sewn_to(trousers, [obj], 3)
        settle_waist(obj)
    stem = web_strap(tree, [(0.0, 0.085, 1.205), (0.0, 0.065, tailor.WAIST + 0.010)], 0.0125)
    branches = []
    for sign in (1.0, -1.0):
        shoulder = (sign * 0.076, -0.015, 1.302)
        branches.append(web_strap(tree, [(sign * 0.045, -0.060, tailor.WAIST + 0.020), (sign * 0.064, -0.130, 1.225), shoulder], 0.0110))
        branches.append(web_strap(tree, [shoulder, (sign * 0.065, 0.045, 1.250), (sign * 0.015, 0.095, 1.205)], 0.0110))
    return [belt, buckle, *pouches, *sewn_to(body, [stem, *branches], 2)]


def goggles() -> list[bpy.types.Object]:
    """Dust goggles pushed up on the front of the helmet, their thick strap around the back, and a few leaves tucked into the band."""
    lens = visor()
    cover = helmet_band(COVER_BAND, 0.028, 'strap')
    strap_band = helmet_band(GOGGLE_BAND, 0.030, 'strap')
    leaves = []
    for azimuth in (1.15, 1.45, 1.75):
        root = gear.helmet_point(np.array(azimuth), np.array(COVER_BAND), -0.006)
        tip = gear.helmet_point(np.array(azimuth), np.array(COVER_BAND - 0.14), -0.006)
        leaves.append(puffed('leaf', 'frill', root, tip - root, np.array([np.cos(azimuth), np.sin(azimuth), 0.3]), 0.092, 0.027, 0.0050, leaf_outline, 0.018))
    return [lens, cover, strap_band, *(parts.rigid(leaf, 'head') for leaf in leaves)]


def dog_tags() -> list[bpy.types.Object]:
    """A chain at the neck with two steel tags over the chest."""
    band, heart_charm = tailor.choker()
    bpy.data.objects.remove(heart_charm)
    point, out = tailor.front_of(bpy.data.objects['body'], 0.0, 1.145)
    tags = [tailor.aim(tailor.boss('tag', 0.0115, 0.019, 0.0022, 0.3), point + out * 0.006 + np.array([0.006 * sign, 0, -0.004 * i]), out)
            for i, sign in enumerate((1.0, -1.0))]
    for tag in tags:
        parts.label(tag, 'metal')
    return [parts.rigid(obj, 'neck') for obj in (band, *tags)]


def tank_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A cropped, ribbed tank top with a scoop neck, ending above the waistband."""
    top = tailor.fitted('tankTop', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0046, opening=bra_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.016)


def build() -> Clothes:
    without_jacket_and_shorts()
    trousers, trouser_edges = cargo_trousers()
    pockets = [*cargo_pocket(trousers, 1.0), *cargo_pocket(trousers, -1.0)]
    top, top_edges = tank_top()
    clothes = Clothes([trousers, *trouser_edges, *pockets, top, *top_edges, *webbing(trousers, top), *dog_tags(), *goggles()],
                      handwear(guards=False), sealed=(rig.THIGH, rig.SHIN))
    # The seat belongs to the same region as her bare waist, so it cannot be sealed.
    remove_skin(lambda co: TROUSER_TOP - SKIN_MARGIN - co[:, 2])
    return clothes
