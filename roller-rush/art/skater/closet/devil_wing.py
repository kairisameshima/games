import numpy as np

# The left wing, drawn flat: metres away from her spine, and up from where it leaves her back.
ROOT = np.array([0.034, 1.062])
ELBOW, WRIST, CLAW = (0.085, 0.100), (0.170, 0.245), (0.176, 0.318)
FINGER_TIPS = ((0.470, 0.310), (0.505, 0.105), (0.395, -0.075), (0.215, -0.150))
# How far the middle of each finger bows out.
BOWS = ((0.020, 0.075), (0.030, 0.050), (0.035, 0.010), (0.030, -0.010))
# Where the skin of the wing ends on her back, below the arm.
FOOT = (0.004, -0.040)
SAMPLES = 24
# The wing points backward by this angle.
SWEEP = np.radians(33)


def bowed(start: tuple[float, float], end: tuple[float, float], bow: tuple[float, float]) -> np.ndarray:
    t = np.linspace(0, 1, SAMPLES)[:, None]
    return np.array(start) * (1 - t) + np.array(end) * t + np.array(bow) * np.sin(np.pi * t) * (1 - 0.25 * t)


def along(points: list[tuple[float, float]], count: int) -> np.ndarray:
    """Evenly spaced points on a line through `points`."""
    path = np.array(points)
    way = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))])
    return np.stack([np.interp(np.linspace(0, way[-1], count), way, path[:, i]) for i in range(2)], 1)


FINGERS = [bowed(WRIST, tip, bow) for tip, bow in zip(FINGER_TIPS, BOWS)]
# From the wrist back to the body. The last piece of skin hangs between this and the last finger.
ARM = along([WRIST, ELBOW, (0.0, 0.0), FOOT], SAMPLES)


def spread(points: np.ndarray, back: float) -> np.ndarray:
    """Puts flat points into the room behind her, whose surface lies `back` metres behind her spine. The tips curl a little further back."""
    out, up = points.T
    return np.stack([ROOT[0] + out * np.cos(SWEEP), back + out * np.sin(SWEEP) + 0.22 * out ** 2, ROOT[1] + up], 1)


def flatten(p: np.ndarray) -> np.ndarray:
    """The other way round, for the painter."""
    return np.stack([(np.abs(p[:, 0]) - ROOT[0]) / np.cos(SWEEP), p[:, 2] - ROOT[1]], 1)
