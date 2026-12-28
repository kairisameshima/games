import math

import numpy as np
from mathutils import Matrix

from shapes import unit, vector

# The game's rider space: the board runs along z with its nose at +z, and the rider faces +x with her right side to the nose.
RIGHT = 1.0
LEFT = -1.0
SIDES = ((RIGHT, "right"), (LEFT, "left"))

DECK = 0.03
STANCE = 0.26
ANKLE = 0.165
ANKLE_SETBACK = -0.04
BOOT_ANGLES = {RIGHT: 0.3, LEFT: -0.16}

THIGH = 0.365
SHIN = 0.355
UPPER_ARM = 0.235
FOREARM = 0.215
HIP_WIDTH = 0.088
SHOULDER_WIDTH = 0.152

# She is modelled half crouched with bent elbows, so no pose in the game is far from the shape she was built in.
HIPS = vector((-0.075, 0.745, 0.0))
SPINE_BASE = HIPS + vector((0.0, 0.05, 0.0))
CHEST = SPINE_BASE + vector((0.0, 0.12, 0.0))
HEAD = SPINE_BASE + vector((0.012, 0.4, 0.0))
SHOULDER_HEIGHT = 0.302
HAND_REACH = vector((0.14, 0.12, 0.47))
KNEE_SPREAD = 0.12

TAIL_LINKS = 4


def solve_joint(start: np.ndarray, end: np.ndarray, upper: float, lower: float, pole: np.ndarray) -> np.ndarray:
    """The same two-bone solution as `solveJoint` in the game's rig.ts."""
    along = end - start
    distance = min(float(np.linalg.norm(along)), (upper + lower) * 0.999)
    along = unit(along)
    bend = unit(pole - along * (pole @ along))
    reach = (upper**2 + distance**2 - lower**2) / (2 * distance)
    return start + along * reach + bend * math.sqrt(max(0.0, upper**2 - reach**2))


def limb_frame(start: np.ndarray, end: np.ndarray, pole: np.ndarray) -> np.ndarray:
    """The same frame as `aimBone` in rig.ts: y runs down the limb and x turns toward the pole."""
    along = unit(end - start)
    front = unit(pole - along * (pole @ along))
    return np.stack([front, along, np.cross(front, along)], axis=1)


def halfway(upper: np.ndarray, lower: np.ndarray) -> np.ndarray:
    """The turn between two limb frames, which the game gives the helper bone at a knee or elbow."""
    middle = Matrix(upper.tolist()).to_quaternion().slerp(Matrix(lower.tolist()).to_quaternion(), 0.5)
    return np.array(middle.to_matrix())


class Skeleton:
    def __init__(self) -> None:
        self.names: list[str] = []
        self.origins: dict[str, np.ndarray] = {}
        self.frames: dict[str, np.ndarray] = {}
        self.parents: dict[str, str | None] = {}
        self.add("hips", HIPS)
        self.add("waist", SPINE_BASE)
        self.add("chest", CHEST)
        self.add("head", HEAD)
        for side, name in SIDES:
            self.add_leg(side, name)
            self.add_arm(side, name)

    def add(self, name: str, origin: np.ndarray, frame: np.ndarray | None = None, parent: str | None = None) -> None:
        self.names.append(name)
        self.origins[name] = np.asarray(origin, dtype=np.float64)
        self.frames[name] = np.eye(3) if frame is None else frame
        self.parents[name] = parent

    def add_leg(self, side: float, name: str) -> None:
        angle = BOOT_ANGLES[side]
        hip = HIPS + vector((0.0, -0.02, side * HIP_WIDTH))
        ankle = vector((ANKLE_SETBACK, DECK + ANKLE, side * STANCE))
        pole = vector((math.cos(angle), 0.15, math.sin(angle) + side * KNEE_SPREAD))
        knee = solve_joint(hip, ankle, THIGH, SHIN, pole)
        self.add(f"{name}Thigh", hip, limb_frame(hip, knee, pole))
        self.add(f"{name}Shin", knee, limb_frame(knee, ankle, pole))
        self.add(f"{name}Knee", knee, halfway(self.frames[f"{name}Thigh"], self.frames[f"{name}Shin"]))
        turn = np.array([[math.cos(angle), 0, -math.sin(angle)], [0, 1, 0], [math.sin(angle), 0, math.cos(angle)]])
        self.add(f"{name}Boot", vector((0.0, DECK, side * STANCE)), turn)

    def add_arm(self, side: float, name: str) -> None:
        shoulder = SPINE_BASE + vector((0.0, SHOULDER_HEIGHT, side * SHOULDER_WIDTH))
        wrist = HIPS + HAND_REACH * vector((1.0, 1.0, side))
        pole = vector((-0.75, -0.55, side * 0.55))
        elbow = solve_joint(shoulder, wrist, UPPER_ARM, FOREARM, pole)
        wrist = elbow + unit(wrist - elbow) * FOREARM
        self.add(f"{name}UpperArm", shoulder, limb_frame(shoulder, elbow, pole))
        self.add(f"{name}Forearm", elbow, limb_frame(elbow, wrist, pole))
        self.add(f"{name}Elbow", elbow, halfway(self.frames[f"{name}UpperArm"], self.frames[f"{name}Forearm"]))
        self.add(f"{name}Hand", wrist, limb_frame(elbow, wrist, pole))

    def add_chain(self, name: str, points: np.ndarray, parent: str) -> None:
        """Bones from each point to the next, each hanging from the one before."""
        for link in range(len(points) - 1):
            frame = limb_frame(points[link], points[link + 1], vector((1.0, 0.0, 0.0)))
            self.add(f"{name}{link}", points[link], frame, f"{name}{link - 1}" if link else parent)

    def end(self, name: str, length: float) -> np.ndarray:
        """The point `length` down a limb."""
        return self.origins[name] + self.frames[name][:, 1] * length

    def matrix(self, name: str) -> np.ndarray:
        world = np.eye(4)
        world[:3, :3] = self.frames[name]
        world[:3, 3] = self.origins[name]
        return world

    def local_matrix(self, name: str) -> np.ndarray:
        parent = self.parents[name]
        return self.matrix(name) if parent is None else np.linalg.inv(self.matrix(parent)) @ self.matrix(name)
