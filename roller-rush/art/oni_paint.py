import math
import random
from collections.abc import Callable, Sequence

from PIL import Image, ImageChops, ImageDraw, ImageFilter

from oni_shape import HAND_LEFT, HAND_SIZE, HAND_TOP, HEIGHT, MIDDLE, SCENERY_TOP, WIDTH, Points, curve, dense, mirrored

Color = tuple[int, int, int]
Half = Sequence[tuple[float, float]]

INK = (30, 14, 22)
PAPER = (252, 240, 210)
SKIN, SKIN_LIGHT, SKIN_DEEP = (216, 44, 32), (250, 112, 62), (134, 14, 30)
HAIR, HAIR_LIGHT = (34, 24, 46), (92, 92, 158)
GOLD, GOLD_LIGHT, GOLD_DEEP = (250, 184, 40), (255, 232, 138), (196, 96, 18)
IVORY, IVORY_DEEP = (255, 246, 218), (214, 168, 104)
MOUTH, TONGUE = (74, 6, 20), (232, 92, 92)
NIGHT, NIGHT_LIGHT = (24, 30, 82), (44, 84, 150)
FLAMES = ((198, 34, 30), (246, 104, 26), (255, 184, 48), (255, 238, 156))
CONTOUR = 13


class Sheet:
    """A sheet of paper that is painted on in millimetres."""

    def __init__(self, left: float, top: float, width: int, height: int, color: Color) -> None:
        self.left, self.top = left, top
        self.image = Image.new('RGB', (width, height), color)
        self.draw = ImageDraw.Draw(self.image)

    def place(self, points: Sequence[tuple[float, float]]) -> Points:
        return [(x - self.left, y - self.top) for x, y in points]

    def mask(self, points: Sequence[tuple[float, float]]) -> Image.Image:
        mask = Image.new('L', self.image.size, 0)
        ImageDraw.Draw(mask).polygon(self.place(points), fill=255)
        return mask

    def glaze(self, color: Color, mask: Image.Image, strength: float = 1) -> None:
        """Lays colour over the sheet where the mask is white."""
        self.image.paste(color, (0, 0), mask.point(lambda v: round(v * strength)))

    def brush(self, points: Sequence[tuple[float, float]], radius: Callable[[float], float], color: Color, inside: Image.Image | None = None) -> None:
        """One stroke through the points. `radius` gives half its width for the share of the way, from 0 to 1."""
        line = self.place(curve(points, step=4))
        target = self.draw
        layer = None
        if inside:
            layer = Image.new('L', self.image.size, 0)
            target = ImageDraw.Draw(layer)
        for i, (x, y) in enumerate(line):
            r = radius(i / (len(line) - 1))
            if r > 0.3:
                target.ellipse((x - r, y - r, x + r, y + r), fill=255 if inside else color)
        if layer and inside:
            self.glaze(color, ImageChops.multiply(layer, inside))

    def contour(self, outline: Sequence[tuple[float, float]], width: float) -> None:
        """An ink line around a form, heavier below it, as if the light came from above."""
        line = self.place(outline)
        count = len(line)
        turn = 1 if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(line, line[1:] + line[:1])) > 0 else -1
        for i, (x, y) in enumerate(line):
            (ax, ay), (bx, by) = line[i - 2], line[(i + 2) % count]
            down = -turn * (ax - bx) / (math.dist((ax, ay), (bx, by)) or 1)
            r = width * (1 + 0.55 * down)
            for share in (0, 0.5):
                nx, ny = line[(i + 1) % count]
                px, py = x + (nx - x) * share, y + (ny - y) * share
                self.draw.ellipse((px - r, py - r, px + r, py + r), fill=INK)

    def form(self, points: Sequence[tuple[float, float]], base: Color, light: Color, deep: Color, depth: float = 60, ink: float = CONTOUR,
             smooth: bool = True) -> Image.Image:
        """A shape with an ink line, brighter above and darker below. Returns its mask."""
        outline = curve(points, closed=True, step=8) if smooth else dense(points)
        self.contour(outline, ink)
        mask = self.mask(outline)
        self.glaze(base, mask)
        soft = ImageFilter.GaussianBlur(depth * 0.55)
        for color, shift, strength in ((deep, -depth, 0.95), (light, depth, 0.8)):
            moved = ImageChops.offset(mask, 0, round(shift)).filter(soft)
            self.glaze(color, ImageChops.multiply(mask, ImageChops.invert(moved)), strength)
        return mask


def taper(width: float, start: float = 0.0, end: float = 0.0) -> Callable[[float], float]:
    """Full in the middle, thin towards both ends."""
    return lambda t: width * (start + (1 - start) * min(1, t / 0.35) ** 0.7 if t < 0.35 else end + (1 - end) * min(1, (1 - t) / 0.65) ** 0.8)


def lock(width: float) -> Callable[[float], float]:
    """Wide at the root, a point at the tip."""
    return lambda t: width * (1 - t) ** 0.75


def sides(half: Half) -> tuple[Points, Points]:
    return [(MIDDLE + x, y) for x, y in half], [(MIDDLE - x, y) for x, y in half]


def paint_mane(sheet: Sheet) -> None:
    """Wild hair around the head: root, bend and tip of every lock."""
    locks = [
        ((0, 840), (0, 700), (0, 540)),
        ((120, 820), (120, 700), (62, 600)), ((260, 840), (330, 700), (240, 640)), ((420, 860), (560, 740), (668, 600)),
        ((470, 900), (680, 800), (812, 728)), ((520, 980), (760, 940), (912, 922)), ((540, 1080), (800, 1110), (962, 1170)),
        ((540, 1200), (780, 1300), (964, 1412)), ((530, 1320), (740, 1450), (896, 1630)), ((480, 1440), (640, 1600), (742, 1790)),
        ((420, 1520), (520, 1680), (560, 1850)),
    ]
    for width, color in ((128, INK), (112, HAIR)):
        for half in locks:
            for points in sides(half):
                sheet.brush(points, lock(width), color)
    for shift, width in ((-34, 13), (22, 9)):
        for root, bend, tip in locks:
            moved = [(root[0] + 40, root[1] + shift), (bend[0], bend[1] + shift * 0.8), (tip[0] * 0.95, tip[1] + (bend[1] - tip[1]) * 0.12)]
            for points in sides(moved):
                sheet.brush(points, taper(width), HAIR_LIGHT)


def paint_horns(sheet: Sheet) -> None:
    half = [(150, 800), (232, 660), (340, 500), (410, 330), (440, 130), (505, 90), (572, 210), (590, 380), (540, 560), (440, 720), (390, 820)]
    rings = [((210, 700), (330, 690), (462, 700)), ((290, 580), (410, 560), (536, 580)), ((352, 460), (460, 430), (574, 455)), ((396, 340), (490, 310), (590, 330))]
    for side in (0, 1):
        mask = sheet.form(sides(half)[side], GOLD, GOLD_LIGHT, GOLD_DEEP, 90)
        for ring in rings:
            sheet.brush(sides(ring)[side], taper(12, 0.5, 0.5), GOLD_DEEP, mask)
            sheet.brush([(x, y - 20) for x, y in sides(ring)[side]], taper(7, 0.4, 0.4), GOLD_LIGHT, mask)
        sheet.brush(sides([(300, 640), (430, 470), (480, 250)])[side], taper(13), IVORY, mask)


def paint_ears(sheet: Sheet) -> None:
    half = [(440, 1110), (560, 1010), (720, 900), (800, 880), (770, 1020), (690, 1190), (570, 1310), (460, 1320)]
    inner = [(520, 1170), (620, 1080), (722, 966), (672, 1110), (590, 1220), (520, 1250)]
    ring = [(690, 1200), (735, 1235), (730, 1300), (680, 1320), (645, 1280), (655, 1220)]
    for side in (0, 1):
        sheet.form(sides(half)[side], SKIN, SKIN_LIGHT, SKIN_DEEP, 60)
        sheet.form(sides(inner)[side], SKIN_DEEP, SKIN_DEEP, INK, 40, ink=5)
        sheet.form(sides(ring)[side], GOLD, GOLD_LIGHT, GOLD_DEEP, 26, ink=9)
        hole = [(690, 1240), (708, 1258), (702, 1286), (680, 1290), (670, 1268)]
        sheet.draw.polygon(sheet.place(curve(sides(hole)[side], closed=True)), fill=HAIR)


def paint_face(sheet: Sheet) -> None:
    face = [(0, 770), (190, 775), (360, 830), (480, 950), (520, 1090), (500, 1210), (548, 1330), (520, 1480), (420, 1620), (270, 1720), (0, 1765)]
    mask = sheet.form(mirrored(face), SKIN, SKIN_LIGHT, SKIN_DEEP, 110, ink=16)
    # The old makeup of the kabuki stage: stripes that follow the muscles.
    for half, width in (
        (((150, 1190), (300, 1250), (420, 1210), (505, 1090)), 17), (((250, 1300), (390, 1310), (490, 1240)), 14), (((420, 1420), (480, 1370), (530, 1300)), 13),
        (((90, 850), (200, 870), (330, 930)), 12), (((60, 905), (150, 925), (240, 975)), 11), (((390, 1590), (450, 1520), (480, 1440)), 12),
    ):
        for points in sides(half):
            sheet.brush(points, taper(width), SKIN_DEEP, mask)
    for half, width in ((((300, 1360), (390, 1365), (455, 1330)), 15), (((110, 800), (210, 815), (300, 850)), 10)):
        for points in sides(half):
            sheet.brush(points, taper(width), SKIN_LIGHT, mask)
    # The frown between the brows.
    for half in (((34, 960), (46, 1010), (30, 1070)), ((78, 980), (96, 1030), (74, 1080))):
        for points in sides(half):
            sheet.brush(points, taper(9), INK, mask)


def paint_eyes(sheet: Sheet) -> None:
    eye = [(96, 1166), (160, 1108), (280, 1066), (392, 1052), (450, 1074), (420, 1146), (330, 1196), (200, 1206)]
    brow = [(40, 1112), (64, 1030), (170, 1010), (300, 930), (360, 806), (404, 872), (450, 784), (470, 864), (540, 804), (520, 934), (440, 1010),
            (300, 1062), (180, 1114), (100, 1152)]
    for side, sign in ((0, 1), (1, -1)):
        socket = sheet.mask(curve([(MIDDLE + sign * (x * 1.06 - 12), 1115 + (y - 1115) * 1.38) for x, y in eye], closed=True))
        sheet.glaze(SKIN_DEEP, socket.filter(ImageFilter.GaussianBlur(16)))
        mask = sheet.form(sides(eye)[side], IVORY, IVORY, GOLD, 34, ink=15)
        x, y = MIDDLE + sign * 256, 1130
        for radius, color in ((64, INK), (55, GOLD), (37, (232, 70, 24)), (24, INK)):
            disc = curve([(x + radius * math.cos(a), y + radius * math.sin(a)) for a in (k * math.pi / 8 for k in range(16))], closed=True)
            sheet.glaze(color, ImageChops.multiply(sheet.mask(disc), mask))
        sheet.brush([(x - 28, y - 24), (x - 18, y - 28)], lambda t: 10, IVORY, mask)
        sheet.brush(sides([(90, 1172), (156, 1104), (278, 1062), (398, 1046), (476, 1062)])[side], taper(24, 0.6, 0.2), INK)
        sheet.form(sides(brow)[side], HAIR, HAIR_LIGHT, INK, 36, ink=10)


def paint_nose(sheet: Sheet) -> None:
    nose = [(0, 1080), (52, 1120), (66, 1200), (110, 1240), (176, 1262), (196, 1318), (160, 1364), (90, 1360), (44, 1386), (0, 1392)]
    sheet.form(mirrored(nose), SKIN, SKIN_LIGHT, SKIN_DEEP, 60, ink=12)
    for points in sides([(66, 1346), (100, 1322), (140, 1338)]):
        sheet.brush(points, taper(15, 0.5, 0.4), INK)
    sheet.brush([(MIDDLE - 40, 1256), (MIDDLE, 1240), (MIDDLE + 40, 1256)], taper(15), (255, 190, 140))
    sheet.brush([(MIDDLE - 2, 1130), (MIDDLE + 2, 1200)], taper(9), SKIN_LIGHT)


def paint_mouth(sheet: Sheet) -> None:
    lips = [(0, 1424), (120, 1416), (260, 1398), (390, 1350), (452, 1372), (440, 1470), (360, 1580), (220, 1668), (0, 1696)]
    gape = [(0, 1456), (130, 1450), (270, 1432), (384, 1388), (414, 1404), (396, 1470), (324, 1556), (200, 1630), (0, 1654)]
    sheet.form(mirrored(lips), (176, 18, 34), (240, 84, 66), INK, 40, ink=13)
    mask = sheet.form(mirrored(gape), MOUTH, INK, MOUTH, 50, ink=8)
    tongue = mirrored([(0, 1560), (90, 1540), (190, 1572), (220, 1640), (0, 1700)])
    sheet.glaze(TONGUE, ImageChops.multiply(sheet.mask(curve(tongue, closed=True)), mask))
    sheet.brush([(MIDDLE, 1566), (MIDDLE, 1650)], taper(9), (170, 40, 56), mask)
    upper = [((0, 1440), (76, 1440), (74, 1512), (0, 1518)), ((78, 1438), (152, 1432), (146, 1500), (84, 1512)), ((290, 1420), (346, 1398), (338, 1456), (298, 1474))]
    lower = [((0, 1670), (60, 1666), (58, 1606), (0, 1602)), ((62, 1666), (122, 1652), (112, 1594), (66, 1604)), ((124, 1652), (180, 1630), (164, 1576), (120, 1592))]
    for tooth in upper + lower:
        for points in sides(tooth):
            shape = ImageChops.multiply(sheet.mask(points), mask)
            sheet.glaze(INK, ImageChops.multiply(shape.filter(ImageFilter.MaxFilter(9)), mask))
            sheet.glaze(IVORY, shape.filter(ImageFilter.MinFilter(5)))
    # Fangs reach over the lips.
    for half in ([(158, 1426), (222, 1424), (280, 1410), (262, 1500), (212, 1604), (172, 1510)], [(222, 1650), (262, 1560), (308, 1462), (336, 1550), (330, 1610)]):
        for points in sides(half):
            sheet.form(points, IVORY, IVORY, IVORY_DEEP, 40, ink=9)


def paint_beard(sheet: Sheet) -> None:
    tufts = [((60, 1730), (70, 1830), (24, 1930)), ((150, 1720), (190, 1820), (150, 1910)), ((250, 1700), (310, 1780), (300, 1870)), ((350, 1650), (430, 1730), (440, 1820))]
    for width, color in ((66, INK), (54, HAIR)):
        for half in tufts:
            for points in sides(half):
                sheet.brush(points, lock(width), color)
    for (x0, y0), (x1, y1), (x2, y2) in tufts:
        for points in sides([(x0, y0 + 30), (x1 - 8, y1), (x2, y2 - 20)]):
            sheet.brush(points, taper(8), HAIR_LIGHT)


def paint_body(sheet: Sheet) -> None:
    leg = [(200, 2980), (560, 2960), (820, 3030), (980, 3140), (1020, 3260), (980, 3370), (870, 3460), (830, 3560), (870, 3640), (980, 3720), (990, 3830),
           (520, 3830), (560, 3640), (600, 3480), (460, 3400), (200, 3360)]
    torso = [(0, 1660), (420, 1690), (700, 1800), (740, 2050), (690, 2400), (620, 2700), (620, 3040), (0, 3100)]
    cloth = [(0, 2960), (560, 2950), (668, 3060), (690, 3230), (640, 3380), (590, 3300), (540, 3470), (470, 3340), (400, 3530), (310, 3380), (220, 3570), (110, 3410), (0, 3600)]
    for points in sides(leg):
        mask = sheet.form(points, SKIN, SKIN_LIGHT, SKIN_DEEP, 90)
        sign = 1 if points[0][0] > MIDDLE else -1
        for half, width in ((((820, 3230), (900, 3290), (960, 3250)), 13), (((700, 3400), (780, 3420), (850, 3390)), 12), (((700, 3500), (715, 3580), (700, 3650)), 12)):
            sheet.brush([(MIDDLE + sign * x, y) for x, y in half], taper(width), SKIN_DEEP, mask)
    mask = sheet.form(mirrored(torso), SKIN, SKIN_LIGHT, SKIN_DEEP, 120)
    for half, width in ((((40, 2010), (220, 2090), (430, 2060), (580, 1950)), 20), (((90, 1880), (260, 1890), (420, 1840)), 13), (((640, 2320), (600, 2240), (560, 2200)), 12)):
        for points in sides(half):
            sheet.brush(points, taper(width), SKIN_DEEP, mask)
    sheet.brush([(MIDDLE, 1900), (MIDDLE, 2100)], taper(14), SKIN_DEEP, mask)
    mask = sheet.form(mirrored(cloth), GOLD, GOLD_LIGHT, GOLD_DEEP, 60, smooth=False)
    for half in (((690, 3130), (610, 3150), (560, 3110)), ((680, 3240), (590, 3270), (520, 3240)), ((590, 3420), (560, 3350), (500, 3330)), ((400, 3560), (410, 3440), (360, 3370)),
                 ((225, 3580), (240, 3470), (190, 3380)), ((470, 3360), (440, 3300), (380, 3290)), ((310, 3400), (290, 3330), (230, 3310)), ((20, 3600), (30, 3480), (60, 3400)), ((110, 3420), (90, 3340), (40, 3310))):
        for points in sides(half):
            sheet.brush(points, taper(27, 0.6), INK, mask)


def paint_arms(sheet: Sheet) -> None:
    arm = [(470, 1760), (660, 1735), (840, 1790), (970, 1920), (1026, 2100), (1008, 2290), (1034, 2470), (1006, 2660), (930, 2800), (810, 2872), (680, 2850),
           (600, 2800), (600, 2560), (690, 2520), (752, 2430), (742, 2320), (690, 2190), (600, 2080), (520, 1960)]
    band = [(706, 2196), (850, 2230), (1030, 2180), (1026, 2290), (850, 2340), (738, 2310)]
    muscles = [(((560, 1960), (650, 2040), (800, 2060), (900, 1990)), 16), (((960, 2060), (930, 2120), (860, 2150)), 13), (((800, 2420), (830, 2540), (780, 2640)), 14),
               (((960, 2480), (930, 2600), (850, 2700)), 13), (((700, 2690), (770, 2740), (850, 2740)), 12)]
    lights = [(((700, 1810), (820, 1850), (900, 1930)), 18), (((950, 2420), (960, 2500), (930, 2580)), 14)]
    for side in (0, 1):
        mask = sheet.form(sides(arm)[side], SKIN, SKIN_LIGHT, SKIN_DEEP, 90)
        for lines, color in ((muscles, SKIN_DEEP), (lights, SKIN_LIGHT)):
            for half, width in lines:
                sheet.brush(sides(half)[side], taper(width), color, mask)
        sheet.form(sides(band)[side], GOLD, GOLD_LIGHT, GOLD_DEEP, 40, ink=11)
        for x in (780, 850, 920, 985):
            stud = [(x + 17 * math.cos(a), 2268 + 17 * math.sin(a)) for a in (k * math.pi / 4 for k in range(8))]
            sheet.form(sides(stud)[side], SKIN, SKIN_LIGHT, SKIN_DEEP, 10, ink=5)


def paint_figure() -> Image.Image:
    sheet = Sheet(0, 0, WIDTH, HEIGHT, PAPER)
    # What shows between his arms and his sides, and between his legs, lies in the dark.
    sheet.glaze(INK, sheet.mask(mirrored([(0, 1900), (660, 1900), (800, 2200), (780, 2700), (600, 3000), (640, 3796), (0, 3796)])))
    paint_body(sheet)
    paint_arms(sheet)
    paint_mane(sheet)
    paint_ears(sheet)
    paint_beard(sheet)
    paint_face(sheet)
    paint_horns(sheet)
    paint_nose(sheet)
    paint_mouth(sheet)
    paint_eyes(sheet)
    return handmade(sheet.image, 1)


def paint_hand() -> Image.Image:
    """Four fingers with claws that reach over the edge of the board, and a cuff at the wrist."""
    sheet = Sheet(HAND_LEFT, HAND_TOP, HAND_SIZE, HAND_SIZE, INK)
    back = [(610, 2470), (700, 2456), (800, 2480), (850, 2560), (858, 2680), (830, 2800), (740, 2856), (630, 2840), (590, 2660)]
    sheet.form([(MIDDLE + x, y) for x, y in back], SKIN, SKIN_LIGHT, SKIN_DEEP, 60, ink=11)
    for top, tip, slope in ((2466, 440, 18), (2560, 418, 6), (2654, 414, -4), (2746, 434, -16)):
        claw = [(tip + 44, top + slope + 12), (tip - 6, top + slope + 22), (tip - 48, top + slope + 58), (tip + 6, top + slope + 68), (tip + 48, top + slope + 72)]
        sheet.form([(MIDDLE + x, y) for x, y in claw], GOLD, GOLD_LIGHT, GOLD_DEEP, 20, ink=8)
        finger = [(tip + 30, top + slope + 6), (tip + 120, top + slope * 0.6 - 6), (690, top), (730, top + 40), (700, top + 88), (tip + 120, top + slope * 0.6 + 88),
                  (tip + 34, top + slope + 78), (tip + 8, top + slope + 42)]
        mask = sheet.form([(MIDDLE + x, y) for x, y in finger], SKIN, SKIN_LIGHT, SKIN_DEEP, 34, ink=10)
        for x in (tip + 128, tip + 146):
            sheet.brush([(MIDDLE + x, top + 14), (MIDDLE + x + 8, top + 40), (MIDDLE + x, top + 66)], taper(6), SKIN_DEEP, mask)
    cuff = [(770, 2440), (850, 2436), (890, 2660), (850, 2880), (770, 2876), (800, 2660)]
    sheet.form([(MIDDLE + x, y) for x, y in cuff], GOLD, GOLD_LIGHT, GOLD_DEEP, 50, ink=11)
    return handmade(sheet.image, 2)


def paint_scenery() -> Image.Image:
    """Night, a fire behind his back and rolling clouds at his feet."""
    sheet = Sheet(0, SCENERY_TOP, WIDTH, HEIGHT - SCENERY_TOP, NIGHT)
    glow = sheet.mask(curve(mirrored([(0, 700), (700, 900), (1000, 1700), (980, 2600), (700, 3300), (0, 3600)]), closed=True))
    sheet.glaze(NIGHT_LIGHT, glow.filter(ImageFilter.GaussianBlur(160)))
    # Root, two bends and tip, from the lowest to the highest. Only what is beside him can be seen.
    tongues = [((700, 3200), (930, 2980), (1010, 2760), (1070, 2420)), ((720, 2800), (960, 2520), (1010, 2260), (1080, 1900)), ((700, 2300), (960, 2000), (1000, 1760), (1074, 1440)),
               ((640, 1900), (900, 1600), (960, 1360), (1064, 1010)), ((560, 1500), (860, 1200), (900, 980), (1030, 640)), ((500, 1200), (720, 960), (740, 800), (850, 556)),
               ((60, 1100), (190, 860), (150, 720), (214, 545))]
    for color, width, short in zip((INK, *FLAMES), (190, 174, 128, 84, 40), (0, 0.03, 0.14, 0.3, 0.5)):
        for root, bend, sway, tip in tongues:
            end = (tip[0] + (sway[0] - tip[0]) * short, tip[1] + (sway[1] - tip[1]) * short)
            for points in sides([root, bend, sway, end]):
                sheet.brush(points, lock(width), color)
    for x, y, size in ((1010, 3260, 170), (860, 3390, 190), (1060, 3480, 200), (640, 3560, 200), (900, 3660, 210), (380, 3640, 190), (120, 3600, 180)):
        for sign in (1, -1):
            for radius, color in ((size + 16, INK), (size, PAPER), (size * 0.74, (150, 196, 208)), (size * 0.6, PAPER), (size * 0.36, (72, 140, 170)), (size * 0.24, PAPER)):
                cx, cy = MIDDLE + sign * x, y - SCENERY_TOP
                sheet.draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=color)
    sheet.draw.rectangle((0, 0, WIDTH - 1, HEIGHT - SCENERY_TOP - 1), outline=INK, width=52)
    sheet.draw.rectangle((0, 0, WIDTH - 1, HEIGHT - SCENERY_TOP - 1), outline=GOLD_DEEP, width=38)
    return handmade(sheet.image, 3)


def handmade(image: Image.Image, seed: int) -> Image.Image:
    """Uneven poster paint: broad strokes that cover the board a little more or less."""
    rng = random.Random(seed)
    grain = Image.new('L', (image.width // 8, image.height // 8), 128)
    draw = ImageDraw.Draw(grain)
    for _ in range(900):
        x, y, length = rng.uniform(0, grain.width), rng.uniform(0, grain.height), rng.uniform(10, 40)
        draw.line((x, y, x + length, y + rng.uniform(-3, 3)), fill=128 + rng.randint(-26, 26), width=rng.randint(1, 4))
    grain = grain.filter(ImageFilter.GaussianBlur(0.8)).resize(image.size, Image.Resampling.BICUBIC)
    return ImageChops.overlay(image, Image.merge('RGB', (grain, grain, grain)))
