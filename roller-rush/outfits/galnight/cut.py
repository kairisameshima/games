import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.headwear import helmet_normal
from outfits.shared.jewellery import bangles, waist_chain
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import SHORTS_MARGIN, fluff, leg_warmers, tight_shorts
from sew import remove_skin

SHORTS_TOP, SHORTS_HEM = 0.952, 0.809
WARMER_TOP, WARMER_EASE, WARMER_FLUFF = 0.460, 0.0130, 0.0190


def fluffy_top() -> list[bpy.types.Object]:
    """Leopard print cups rimmed in a thick fluffy trim, tied behind the neck, with a crystal heart between them."""
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0040, opening=top_edges, frames=0)
    trim = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        trim.append(fluff('topFur', loop, axis, 0.0085))
    point, out = tailor.front_of(top, 0.0, 1.150)
    heart = tailor.aim(tailor.heart('heartCharm', 0.0160, 0.0062), point + out * 0.0045, out)
    parts.label(heart, 'stud')
    return [top, *sewn_to(top, trim), *straps(), *sewn_to(top, [heart], 0)]


def heart_charm() -> list[bpy.types.Object]:
    """A crystal heart charm resting on the hip, hung from the waist chain."""
    body = bpy.data.objects['body']
    point, out = tailor.front_of(body, 0.088, 0.966)
    heart = tailor.aim(tailor.heart('hipHeart', 0.0200, 0.0072), point + out * 0.004, out)
    parts.label(heart, 'stud')
    return sewn_to(body, [heart], 2)


def heart_clip() -> bpy.types.Object:
    """A rhinestone heart clip in her hair, above the left temple."""
    az, t = np.array(np.radians(-56.0)), np.array(0.60)
    point = gear.helmet_point(az, t, -0.004)
    normal = helmet_normal(az, t)
    clip = tailor.aim(tailor.heart('hairClip', 0.0220, 0.0085), point, normal)
    parts.label(clip, 'stud')
    return parts.rigid(clip, 'head')


def hoop_earring() -> bpy.types.Object:
    """A chunky hoop set with rhinestones, below the left side of the helmet."""
    hoop = tailor.torus('hoop', 'stud', np.array([0.099, -0.036, 1.424]), np.array([0.97, -0.24, 0]), 0.0205, 0.0026, 0.0026, 36, 10)
    return parts.rigid(hoop, 'head')


def build() -> Clothes:
    """Leopard print cups in a fluffy trim, denim microshorts, tall fluffy leg warmers, and heart and rhinestone accessories."""
    without_jacket_and_shorts()
    top = fluffy_top()
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM, 0.20)
    warmers = leg_warmers(WARMER_TOP, WARMER_EASE)
    cuffs = sewn_to(warmers, [fluff('legFur', loop, tailor.UP, WARMER_FLUFF) for loop in tailor.loops(warmers) if loop[:, 2].mean() > 0.3])
    band, pendant = tailor.choker()
    parts.label(band, 'lining')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([*top, *shorts, waist_chain(), *necklace, *heart_charm()],
                      [warmers, *cuffs, *bangles(), hoop_earring(), heart_clip(), *handwear(guards=False)])
    # Less overlap at this close-fitting low waist; keep the full margin at the leg tape.
    remove_skin(lambda co: np.minimum(co[:, 2] - SHORTS_HEM - SHORTS_MARGIN, SHORTS_TOP - 0.018 - co[:, 2]))
    return clothes
