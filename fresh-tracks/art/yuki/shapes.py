import math
from dataclasses import dataclass
from typing import Callable

import bmesh
import bpy
import numpy as np
import openvdb

# A solid as a distance function: negative inside, positive outside, metres.
Shape = Callable[[np.ndarray], np.ndarray]
Vector = tuple[float, float, float]

# Slack around a shape's box so the surface never touches the edge of the grid.
GRID_MARGIN = 3
GRADIENT_STEP = 0.0008
SURFACE_STEPS = 3


@dataclass
class Surface:
    points: np.ndarray
    normals: np.ndarray
    triangles: np.ndarray


def vector(value: Vector | np.ndarray) -> np.ndarray:
    return np.asarray(value, dtype=np.float64)


def unit(value: np.ndarray) -> np.ndarray:
    return value / np.maximum(np.linalg.norm(value, axis=-1, keepdims=True), 1e-9)


def smoothstep(low: float, high: float, value: np.ndarray) -> np.ndarray:
    share = np.clip((value - low) / (high - low), 0.0, 1.0)
    return share * share * (3.0 - 2.0 * share)


def join(first: np.ndarray, second: np.ndarray, blend: float) -> np.ndarray:
    """Union with a fillet `blend` wide."""
    share = np.clip(0.5 + 0.5 * (second - first) / blend, 0.0, 1.0)
    return second * (1.0 - share) + first * share - blend * share * (1.0 - share)


def cut(first: np.ndarray, second: np.ndarray, blend: float) -> np.ndarray:
    """Intersection with a rounded edge."""
    return -join(-first, -second, blend)


def ellipsoid(points: np.ndarray, centre: Vector | np.ndarray, radii: Vector | np.ndarray) -> np.ndarray:
    local = points - vector(centre)
    scaled = np.linalg.norm(local / vector(radii), axis=-1)
    slope = np.linalg.norm(local / vector(radii) ** 2, axis=-1)
    return scaled * (scaled - 1.0) / np.maximum(slope, 1e-6)


def ellipse(across: np.ndarray, along: np.ndarray, across_radius: np.ndarray, along_radius: np.ndarray) -> np.ndarray:
    """Distance to an ellipse whose radii may change from point to point."""
    scaled = np.hypot(across / across_radius, along / along_radius)
    slope = np.hypot(across / across_radius**2, along / along_radius**2)
    return scaled * (scaled - 1.0) / np.maximum(slope, 1e-6)


def share_along(points: np.ndarray, start: Vector | np.ndarray, end: Vector | np.ndarray) -> np.ndarray:
    axis = vector(end) - vector(start)
    return (points - vector(start)) @ axis / (axis @ axis)


def capsule(points: np.ndarray, start: Vector | np.ndarray, end: Vector | np.ndarray, start_radius: float, end_radius: float) -> np.ndarray:
    share = np.clip(share_along(points, start, end), 0.0, 1.0)
    axis = vector(end) - vector(start)
    away = np.linalg.norm(points - vector(start) - share[..., None] * axis, axis=-1)
    return away - (start_radius + (end_radius - start_radius) * share)


def rounded_box(points: np.ndarray, centre: Vector | np.ndarray, half: Vector | np.ndarray, radius: float) -> np.ndarray:
    beyond = np.abs(points - vector(centre)) - vector(half) + radius
    return np.linalg.norm(np.maximum(beyond, 0.0), axis=-1) + np.minimum(beyond.max(axis=-1), 0.0) - radius


def ring(points: np.ndarray, centre: Vector | np.ndarray, axis: Vector | np.ndarray, radius: float, tube: float) -> np.ndarray:
    local = points - vector(centre)
    normal = unit(vector(axis))
    height = local @ normal
    away = np.linalg.norm(local - height[..., None] * normal, axis=-1)
    return np.hypot(away - radius, height) - tube


def tuft(points: np.ndarray, centres: np.ndarray, radii: np.ndarray, blend: float) -> np.ndarray:
    """A row of soft balls, which reads as fleece."""
    distance = np.full(points.shape[:-1], 1.0)
    for centre, radius in zip(centres, radii):
        distance = join(distance, np.linalg.norm(points - centre, axis=-1) - radius, blend)
    return distance


def basis(forward: Vector | np.ndarray, upward: Vector | np.ndarray) -> np.ndarray:
    """Columns x, y, z of a right-handed frame whose x is `forward` and whose y leans toward `upward`."""
    x = unit(vector(forward))
    y = vector(upward)
    y = unit(y - x * (y @ x))
    return np.stack([x, y, np.cross(x, y)], axis=1)


def into(points: np.ndarray, origin: Vector | np.ndarray, frame: np.ndarray) -> np.ndarray:
    """World points in the coordinates of a frame."""
    return (points - vector(origin)) @ frame


class Profile:
    """A smooth curve through a few heights, so an outline is written as a short table."""

    def __init__(self, heights: list[float], values: list[float], softness: float) -> None:
        self.at = np.linspace(heights[0] - 4 * softness, heights[-1] + 4 * softness, 600)
        spacing = self.at[1] - self.at[0]
        reach = max(1, math.ceil(3 * softness / spacing))
        weights = np.exp(-0.5 * (np.arange(-reach, reach + 1) * spacing / softness) ** 2)
        padded = np.pad(np.interp(self.at, heights, values), reach, mode="edge")
        self.smooth = np.convolve(padded, weights / weights.sum(), mode="valid")

    def __call__(self, at: np.ndarray) -> np.ndarray:
        return np.interp(at, self.at, self.smooth)


def gradient(shape: Shape, points: np.ndarray) -> np.ndarray:
    slope = np.empty_like(points)
    for axis in range(3):
        offset = np.zeros(3)
        offset[axis] = GRADIENT_STEP
        slope[:, axis] = (shape(points + offset) - shape(points - offset)) / (2 * GRADIENT_STEP)
    return slope


def settle(shape: Shape, points: np.ndarray, distance: float = 0.0) -> np.ndarray:
    """Moves points onto the surface `distance` outside a shape."""
    points = points.copy()
    for _ in range(SURFACE_STEPS):
        slope = gradient(shape, points)
        points -= slope * ((shape(points) - distance) / np.maximum((slope**2).sum(axis=1), 0.05))[:, None]
    return points


def surface(shape: Shape, low: Vector | np.ndarray, high: Vector | np.ndarray, voxel: float, target: int) -> Surface:
    """Meshes the zero level of `shape` inside a box, then thins it to about `target` triangles."""
    low, high = vector(low), vector(high)
    counts = np.ceil((high - low) / voxel).astype(int) + 1 + 2 * GRID_MARGIN
    origin = low - GRID_MARGIN * voxel
    axes = [origin[axis] + np.arange(counts[axis]) * voxel for axis in range(3)]
    distances = np.empty(counts, dtype=np.float32)
    grid_y, grid_z = np.meshgrid(axes[1], axes[2], indexing="ij")
    for index, x in enumerate(axes[0]):
        layer = np.stack([np.full_like(grid_y, x), grid_y, grid_z], axis=-1)
        distances[index] = shape(layer.reshape(-1, 3)).reshape(grid_y.shape)
    grid = openvdb.FloatGrid(1.0)
    grid.copyFromArray(distances)
    points, triangles, quads = grid.convertToPolygons(0.0, 0.0)
    if len(points) == 0:
        raise ValueError(f"No surface between {low} and {high}")
    split = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]], triangles]).astype(np.int64)
    points = points.astype(np.float64) * voxel + origin
    points, split = thin(points, split, target)
    points = settle(shape, points)
    normals = unit(gradient(shape, points))
    corners = points[split]
    facing = np.cross(corners[:, 1] - corners[:, 0], corners[:, 2] - corners[:, 0])
    backward = (facing * normals[split].mean(axis=1)).sum(axis=1).sum() < 0
    return Surface(points, normals, split[:, ::-1] if backward else split)


def thin(points: np.ndarray, triangles: np.ndarray, target: int) -> tuple[np.ndarray, np.ndarray]:
    if len(triangles) <= target:
        return points, triangles
    mesh = bpy.data.meshes.new("thin")
    mesh.from_pydata(points.tolist(), [], triangles.tolist())
    thing = bpy.data.objects.new("thin", mesh)
    bpy.context.scene.collection.objects.link(thing)
    modifier = thing.modifiers.new("thin", "DECIMATE")
    modifier.ratio = target / len(triangles)
    evaluated = thing.evaluated_get(bpy.context.evaluated_depsgraph_get())
    reduced = evaluated.to_mesh()
    working = bmesh.new()
    working.from_mesh(reduced)
    bmesh.ops.triangulate(working, faces=working.faces)
    working.verts.ensure_lookup_table()
    out_points = np.array([vertex.co[:] for vertex in working.verts], dtype=np.float64)
    out_triangles = np.array([[vertex.index for vertex in face.verts] for face in working.faces], dtype=np.int64)
    working.free()
    evaluated.to_mesh_clear()
    bpy.data.objects.remove(thing)
    bpy.data.meshes.remove(mesh)
    return out_points, out_triangles
