import garments as tailor
import parts
import trims
from dressing import SUITED, Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist


def build() -> Clothes:
    """Stunt rider's leathers with a cape."""
    without_jacket_and_shorts()
    suit = tailor.fitted('leathers', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0065,
                         opening=lambda co: tailor.sleeve_end(co, 0.985), hips=0.014, legs=0.013, slack=0.04, bending=6.0)
    collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a, b * 1.12) for a, b in trims.COLLAR])
    sash = tailor.belt(suit, width=0.05)
    buckle = tailor.aim(tailor.boss('buckle', 0.040, 0.029, 0.008, 0.62), *tailor.front_of(sash, 0.0, tailor.WAIST))
    clasps = [tailor.aim(tailor.boss('clasp', 0.0145, 0.0145, 0.006, steps=28), *tailor.front_of(suit, x, 1.302)) for x in (0.062, -0.062)]
    for obj in (sash, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    cape, bones = tailor.cape(suit)
    gauntlet = tailor.gauntlet(suit)
    sewn_to(suit, [gauntlet], 3)
    visor = parts.rigid(tailor.peak(), 'head')
    return Clothes([suit, *sewn_to(suit, [collar, *clasps]), sash, buckle, cape, visor], [*handwear(guards=False), gauntlet], bones, sealed=SUITED)
