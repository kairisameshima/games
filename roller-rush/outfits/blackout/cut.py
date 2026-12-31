"""Blackout: a buckled moto vest over a pleated tech kilt with utility straps, red piping and an
LED equaliser printed on her back, goggles pushed up under a red-striped helmet."""
import bpy

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.rave import shades
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves
from sew import settle_waist, stiffen

JACKET_HEM = tailor.WAIST - 0.029
SKIRT_HEM, SKIRT_FLARE = 0.700, 0.30
FISHNET_TOP = 0.680


def jacket_and_collar() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    jacket = tailor.fitted('racerJacket', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.0085,
                           opening=lambda co: tailor.sleeve_end(co, 0.97), hips=0.010, legs=0.0, slack=0.014, bending=8.0, frames=18)
    collar = trims.stand_collar(tailor.neckline(jacket), 'collar', trims.COLLAR)
    edges = [collar]
    for loop in tailor.loops(jacket):
        mid = loop.mean(0)
        if abs(mid[0]) > 0.15:
            edges.append(tailor.tape('cuff', 'collar', loop, tailor.arm_axis(loop), 0.020, 0.0034))
        elif mid[2] < 1.1:
            edges.append(tailor.tape('jacketHem', 'collar', loop, tailor.UP, 0.010, 0.0030))
    return jacket, sewn_to(jacket, edges, 3)


def clasps(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    pieces = []
    for z in (1.215, 1.165, 1.115):
        point, normal = tailor.front_of(jacket, 0.0, z)
        pieces.append(tailor.aim(tailor.boss('clasp', 0.031, 0.009, 0.005, 0.5, 20), point + normal * 0.0065, normal))
    for obj in pieces:
        stiffen(obj)
    return sewn_to(jacket, pieces, 1)


def belt_and_buckle(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    belt = tailor.belt(jacket, width=0.044, ease=0.0030)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.016, 0.006, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(jacket, [belt], 3)
    settle_waist(belt)
    sewn_to(belt, [buckle], 0)
    return [belt, buckle]


def utility_hardware(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    """Two crossed straps from the chest to the belt, each anchored with a chrome D-ring."""
    tree = parts.surface_tree(jacket, bpy.data.objects['body'])
    pieces = []
    for sign in (1.0, -1.0):
        line = strap(tree, [(sign * 0.075, -0.055, 1.205), (sign * 0.086, -0.028, 1.100), (sign * 0.068, -0.040, 0.995)], 0.009)
        pieces.append(line)
        point, normal = tailor.front_of(jacket, sign * 0.075, 1.205)
        ring = tailor.torus('dRing', 'clasp', point + normal * 0.006, normal, 0.013, 0.0022, 0.0015, 16, 10)
        pieces.append(ring)
    return sewn_to(jacket, pieces, 1)


def build() -> Clothes:
    without_jacket_and_shorts()
    jacket, jacket_trim = jacket_and_collar()
    settle_waist(jacket)
    hardware = [*clasps(jacket), *belt_and_buckle(jacket), *utility_hardware(jacket)]
    skirt, bones = tailor.skirt(jacket, hem=SKIRT_HEM, flare=SKIRT_FLARE)
    panties = covered_briefs('trousers')
    fishnets = tailor.fitted('fishnetTights', 'tights', tailor.LEGS, [tailor.below(FISHNET_TOP), tailor.above(tailor.BOOT_TOP - 0.03)], 0.0018, frames=0)
    goggles = [parts.rigid(obj, 'head') for obj in shades()]
    clothes = Clothes(
        [jacket, *jacket_trim, *hardware, skirt, *panties, *goggles],
        [fishnets, *legwear(fishnets, socks=False), *handwear(guards=False)],
        bones, swinging=[skirt], sealed=(rig.UPPER_ARM,), braids=bob(0.005),
    )
    remove_skin_under_sleeves()
    return clothes
