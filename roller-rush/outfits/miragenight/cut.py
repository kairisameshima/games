import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.jewellery import bangles
from outfits.shared.mirage import aviator_goggles, sand_scarf, sun_medallion, sun_necklace
from outfits.shared.rave_hair import braids
from outfits.shared.suits import bra_opening
from outfits.shared.uniform import bind_edges, coins, covered_briefs, hanging_panel, skirt_cone, smooth_skirt
from sew import settle_waist

TOP_HEM = 1.145
LACE_GAP = 0.011
SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM = 0.656, 0.34, 0.006
STREAMER_HEM, STREAMER_FLARE = 0.555, 0.40
STREAMERS = (7.0, 173.0)


def laced_back(co: np.ndarray) -> np.ndarray:
    """A scoop neck in front; a narrow laced gap up the spine behind."""
    back_gap = np.where(co[:, 1] > 0.02, np.abs(co[:, 0]) - LACE_GAP, 1.0)
    return np.minimum(bra_opening(co), back_gap)


def bando_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A woven sunburst crop top, laced up the spine."""
    top = tailor.fitted('bando', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0046, opening=laced_back, hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.010)


def lace_cords(top: bpy.types.Object) -> bpy.types.Object:
    """Crossed cords zigzag up the laced gap at her spine."""
    rows = np.linspace(TOP_HEM + 0.006, 1.297, 8)
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    cords = []
    for i in range(len(rows) - 1):
        for sign in (1.0, -1.0):
            x = np.linspace(sign * 0.032, -sign * 0.032, 8)
            z = np.linspace(rows[i], rows[i + 1], 8)
            y = [tree.ray_cast((u, 0.5, v), (0, -1, 0))[0].y + 0.0065 for u, v in zip(x, z)]
            path = np.stack([x, y, z], 1)
            cords.append(parts.tube(f'lace{i}{int(sign)}', 'metal', path, 0.0018, 0.0012, np.array([0, -1.0, 0]), 6))
    cord = parts.join('laceCords', cords)
    return sewn_to(top, [cord], 2)[0]


def sheer(cloth: bpy.types.Object) -> bpy.types.Object:
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(cloth.data.vertices), dtype=np.float32))
    return cloth


def petal_skirt(briefs: bpy.types.Object) -> tuple[list[bpy.types.Object], dict]:
    """Scalloped lace petals in two tones, uneven at the hem like gathered crochet."""
    cone = skirt_cone(briefs, SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM)
    backing, _ = smooth_skirt(briefs, 0.760, 0.285)
    petals = [backing]
    for i in range(12):
        length = 0.867 + 0.065 * np.cos(i * np.pi)
        petal, bones = hanging_panel(cone, np.pi * i / 6, np.radians(19), length, 0.30, 19)
        parts.label(petal, 'frill' if i % 2 == 0 else 'skirt')
        petals.append(petal)
    return petals, bones


def gauze_streamers(briefs: bpy.types.Object) -> tuple[list[bpy.types.Object], dict]:
    """Two sheer gauze streamers trailing from the belt past the skirt."""
    cone = skirt_cone(briefs, STREAMER_HEM, STREAMER_FLARE, 0.008)
    streamers, bones = [], {}
    for middle in STREAMERS:
        streamer, streamer_bones = hanging_panel(cone, np.radians(middle), np.radians(19.0), 1.0, 0.24, 17)
        parts.label(streamer, 'ribbon')
        sheer(streamer)
        streamers.append(streamer)
        bones.update(streamer_bones)
    return streamers, bones


def arm_cuff() -> bpy.types.Object:
    """A gold band around the left upper arm."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    ring = tailor.wrap('armCuff', 'clasp', body, shoulder + (elbow - shoulder) * 0.58, axis,
                       [(0.0002, -0.008), (0.0034, -0.007), (0.0044, 0), (0.0034, 0.007), (0.0002, 0.008)], 44, 0.045, 0.08)
    return sewn_to(body, [ring], 1)[0]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top, top_edges = bando_top()
    cords = lace_cords(top)
    briefs = covered_briefs('trousers')
    petals, petal_bones = petal_skirt(briefs[0])
    streamers, streamer_bones = gauze_streamers(briefs[0])
    locks, hair_bones = braids(False)
    bones = {**streamer_bones, **petal_bones, **hair_bones}
    belt = tailor.belt(body, width=0.032, ease=0.0060)
    low = min(tailor.loops(belt), key=lambda loop: loop[:, 2].mean())
    belt_coins = coins(belt, low, 50, 0.0075)
    medallion = tailor.aim(sun_medallion(0.026), *tailor.front_of(belt, 0.0, tailor.WAIST))
    swag = tailor.hip_chain(belt, petals[0])
    for obj in (belt, belt_coins, medallion, swag):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    kneepads = legwear(body, socks=False)
    clothes = Clothes([top, *top_edges, cords, *petals, *streamers, belt, belt_coins, medallion, swag, *briefs,
                       *sun_necklace(), *sand_scarf(), *aviator_goggles()],
                      [arm_cuff(), *bangles(), *kneepads, *handwear(guards=False)],
                      bones, swinging=[*petals, *streamers], braids=locks)
    return clothes
