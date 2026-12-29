import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import join_thighs, settle_waist, slim_under_skirt

# Top edge of the thigh-high socks.
SOCK_TOP = 0.668


def build() -> Clothes:
    """Pleated skirt over briefs, thigh-high socks, a tee over striped sleeves, and a headset with cat ears."""
    without_jacket_and_shorts()
    tee = tailor.fitted('tee', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.982)], 0.0075, opening=tailor.short_sleeves, reshape=tailor.wide_sleeves,
                        hips=0.012, slack=0.05, bending=4.0, frames=22)
    seams = [tailor.tape('neck', 'collar', tailor.neckline(tee), np.array([0, -0.35, 0.94]), 0.013)]
    for loop in tailor.loops(tee):
        if abs(loop[:, 0].mean()) > 0.1:
            seams.append(tailor.tape('sleeveHem', 'collar', loop, tailor.arm_axis(loop), 0.016))
    # Pieces without a middle come out for her left side only.
    sleeves = tailor.fitted('sleeves', 'tights', tailor.ARMS, [], 0.0030, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.985), -tailor.short_sleeves(co, 0.26)), frames=0)
    join_thighs(bpy.data.objects['body'])
    briefs, *hems = tailor.briefs('tights')
    socks = tailor.fitted('thighHighs', 'tights', tailor.LEGS, [tailor.below(SOCK_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = [tailor.tape('sockCuff', 'collar', loop, tailor.UP, 0.026, 0.0030) for loop in tailor.loops(socks) if loop[:, 2].mean() > 0.5]
    skirt, bones = tailor.skirt(tee)
    sash = tailor.belt(tee, width=0.040, ease=0.0028)
    buckle = tailor.aim(tailor.heart('buckle', 0.0235, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    chain = tailor.hip_chain(sash, skirt)
    for obj in (sash, buckle):
        sewn_to(tee, [obj], 3)
        settle_waist(obj)
    settle_waist(tee)
    sewn_to(skirt, [chain], 0)
    band, cup = tailor.headset()
    ears = [tailor.cat_ear()]
    mic = tailor.microphone()
    hoop = tailor.nose_ring()
    for obj in (*band, *cup, *ears, *mic, hoop):
        parts.rigid(obj, 'head')
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    clothes = Clothes([tee, *sewn_to(tee, seams), briefs, *sewn_to(briefs, hems), skirt, sash, buckle, chain, *band, *mic, *necklace, hoop],
                      [sleeves, socks, *sewn_to(socks, cuffs), *handwear(guards=False), *cup, *ears], bones, swinging=[skirt, chain], sealed=(rig.UPPER_ARM,))
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
