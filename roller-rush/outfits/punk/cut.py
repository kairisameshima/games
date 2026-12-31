import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, discard, handwear, jacket_and_shorts, jacket_details, legwear, sewn_to
from sew import hold_waist, remove_skin, settle_waist

# Middle of the ribbed hem of the jacket.
WAISTBAND = 0.975
# Where the tartan shorts lie over her hips in every pose.
UNDER_TARTAN = (0.680, 0.985)


def build() -> Clothes:
    """Leather vest, tartan shorts, torn tights and a mohawk."""
    hold_waist(WAISTBAND)
    jacket, shorts = jacket_and_shorts()
    # Cut to fit instead of from the bomber jacket, whose armholes would gape.
    discard([jacket])
    vest = tailor.fitted('vest', 'jacket', tailor.TORSO, [tailor.above(WAISTBAND + 0.027)], 0.0085, opening=lambda co: tailor.armhole(co, 0.113, 0.101), hips=0.015, slack=0.05, bending=9.0, frames=24)
    holes = [tailor.tape('armhole', 'collar', loop, np.array([np.sign(loop[:, 0].mean()) * 0.93, 0, 0.36]), 0.012) for loop in tailor.loops(vest) if abs(loop[:, 0].mean()) > 0.03]
    details = jacket_details(vest, shorts)
    # End the tights well inside the rolled cuffs, before the two legs meet.
    tights = tailor.fitted('tights', 'tights', (rig.BELLY, *tailor.LEGS), [tailor.below(UNDER_TARTAN[0] + 0.065), tailor.above(tailor.BOOT_TOP)], 0.0018, frames=0)
    studs = []
    surface = parts.surface_tree(vest)
    for x in np.linspace(0.056, 0.094, 3):
        for y in (-0.045, -0.018, 0.009, 0.036):
            hit, normal, _, _ = surface.ray_cast(Vector((x, y, 1.6)), Vector((0, 0, -1)))
            if hit is not None and hit.z > 1.2:
                studs.append(tailor.spike(np.array(hit), np.array(normal), 0.0062, 0.0175))
    waistband = parts.surface_tree(next(o for o in details if o.name == 'hem'))
    for angle in np.linspace(0.14, np.pi - 0.1, 14):
        way = Vector((np.sin(angle), -np.cos(angle), 0))
        hit, normal, _, _ = waistband.ray_cast(Vector((0, -0.03, WAISTBAND)) + way * 0.4, -way)
        if hit is not None:
            studs.append(tailor.spike(np.array(hit), np.array(normal), 0.0072, 0.0085))
    studs = parts.join('studs', studs)
    sewn_to(vest, [studs], 0)
    settle_waist(studs)
    crest = [parts.rigid(o, 'head') for o in tailor.crest()]
    clothes = Clothes([vest, shorts, *details, *sewn_to(shorts, trims.shorts_trims(shorts), 1), *sewn_to(vest, holes), tights, *crest],
                      [studs, *legwear(tights), *handwear()])
    remove_skin(lambda co: np.minimum(co[:, 2] - UNDER_TARTAN[0], UNDER_TARTAN[1] - co[:, 2]))
    return clothes
