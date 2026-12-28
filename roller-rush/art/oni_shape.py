import math
from collections.abc import Sequence

Points = list[tuple[float, float]]

# Millimetres. The picture is as large as the wall it stands on, with the origin at its top left.
WIDTH, HEIGHT = 2200, 3800
MIDDLE = WIDTH / 2
# The backdrop ends below the horns, which stand out against the sky.
SCENERY_TOP = 520
# The round board with the cross that he holds.
BOARD_Y, BOARD_RADIUS = 2660, 600
# His left hand, seen from the front on the right. It is a layer of its own, because it reaches over the board.
HAND_LEFT, HAND_TOP, HAND_SIZE = 1430, 2330, 640

# Where he and his hand are cut out, clockwise: offsets from the middle and heights. His right half is the mirror image.
CUT = [
    (0, 470), (62, 560), (150, 630), (235, 600), (330, 430), (380, 270), (400, 90), (520, 30), (610, 170), (640, 340), (600, 530),
    (560, 640), (690, 560), (720, 680), (850, 700), (840, 850), (950, 910), (900, 1060), (1000, 1160), (930, 1280), (1000, 1420),
    (900, 1500), (930, 1640), (860, 1700), (960, 1790), (1050, 1930), (1080, 2120), (1066, 2300), (1088, 2480), (1060, 2690),
    (980, 2850), (850, 2930), (700, 2920), (640, 2990), (860, 3010), (1020, 3120), (1070, 3260), (1030, 3400), (930, 3500), (900, 3600),
    (1010, 3680), (1040, 3796), (0, 3796),
]
HAND_CUT = [
    (806, 2420), (850, 2426), (884, 2530), (902, 2662), (882, 2800), (850, 2888), (810, 2896), (766, 2884), (740, 2866), (640, 2850), (560, 2844),
    (440, 2830), (382, 2802), (394, 2776), (412, 2734), (360, 2716), (372, 2692), (410, 2646), (364, 2632), (376, 2606), (430, 2556), (386, 2536),
    (396, 2512), (470, 2466), (600, 2452), (700, 2446), (764, 2432),
]


def curve(points: Sequence[tuple[float, float]], closed: bool = False, step: float = 14) -> Points:
    """A smooth line through all points."""
    count = len(points)
    line: Points = []
    for i in range(count if closed else count - 1):
        p0, p1, p2, p3 = (points[(i + k) % count] if closed else points[min(max(i + k, 0), count - 1)] for k in (-1, 0, 1, 2))
        steps = max(2, round(math.dist(p1, p2) / step))
        for k in range(steps):
            t = k / steps
            line.append(tuple(
                0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
                for a, b, c, d in zip(p0, p1, p2, p3)))
    if not closed:
        line.append(tuple(points[-1]))
    return line


def mirrored(half: Sequence[tuple[float, float]]) -> Points:
    """The whole outline from its right half, which runs from the middle to the middle."""
    right = [(MIDDLE + x, y) for x, y in half]
    return right + [(MIDDLE - x, y) for x, y in reversed(half) if x > 0]


def dense(points: Sequence[tuple[float, float]], step: float = 8) -> Points:
    """The same closed outline with corners, as many short steps."""
    line: Points = []
    for (ax, ay), (bx, by) in zip(points, [*points[1:], points[0]]):
        steps = max(1, round(math.dist((ax, ay), (bx, by)) / step))
        line += [(ax + (bx - ax) * k / steps, ay + (by - ay) * k / steps) for k in range(steps)]
    return line


def figure_outline() -> Points:
    return mirrored(CUT)


def hand_outline() -> Points:
    return [(MIDDLE + x, y) for x, y in HAND_CUT]
