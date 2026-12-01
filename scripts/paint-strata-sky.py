"""Original procedural stratosphere / Milky Way backdrop. Not a photograph."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1] / "app" / "public" / "img"
SIZE = 1800
RNG = np.random.default_rng(19)


def save(image: Image.Image, name: str) -> None:
    ROOT.mkdir(parents=True, exist_ok=True)
    image.save(ROOT / name, "WEBP", quality=78, method=6)


def fbm(size: int, octaves: int = 5) -> np.ndarray:
    acc = np.zeros((size, size))
    amp = 1.0
    total = 0.0
    scale = 5
    for _ in range(octaves):
        grid = RNG.random((scale, scale))
        layer = np.array(
            Image.fromarray((grid * 255).astype(np.uint8), "L").resize((size, size), Image.Resampling.BICUBIC)
        ) / 255
        acc += layer * amp
        total += amp
        amp *= 0.55
        scale = min(size, scale * 2)
    return acc / total


def sky() -> None:
    y, x = np.mgrid[0:SIZE, 0:SIZE]
    nx = x / (SIZE - 1)
    ny = y / (SIZE - 1)
    dust = fbm(SIZE, 6)
    grain = fbm(SIZE, 4)
    along = nx * 0.78 + ny * 0.48 - 0.52
    width = 0.16 + (dust - 0.5) * 0.05
    core = np.exp(-0.5 * (along / width) ** 2)
    lanes = np.clip((dust * 0.62 + grain * 0.38 - 0.28) / 0.5, 0.12, 1)
    carved = core * (0.28 + 0.72 * lanes)
    base = np.zeros((SIZE, SIZE, 3))
    base[:] = (0.012, 0.016, 0.03)
    cream = np.array([0.95, 0.88, 0.74])
    violet = np.array([0.48, 0.24, 0.58])
    teal = np.array([0.16, 0.42, 0.48])
    colour = cream * carved[:, :, None] * 0.72
    colour += violet * np.exp(-0.5 * ((along - 0.22) ** 2) / 0.08)[:, :, None] * (0.15 + 0.35 * dust)[:, :, None]
    colour += teal * np.exp(-0.5 * ((along + 0.18) ** 2) / 0.1)[:, :, None] * (0.12 + 0.3 * grain)[:, :, None]
    image = np.clip(base + colour, 0, 1)
    count = 4200
    yy = RNG.integers(0, SIZE, count)
    xx = RNG.integers(0, SIZE, count)
    bright = 0.18 + 0.82 * RNG.random(count) ** 1.6
    image[yy, xx] = np.clip(image[yy, xx] + bright[:, None], 0, 1)
    bright_i = np.flatnonzero(bright > 0.86)[:18]
    for i in bright_i:
        y0, x0 = int(yy[i]), int(xx[i])
        span = 14
        fade = 1 - np.abs(np.arange(-span, span + 1)) / span
        ys = np.clip(y0 + np.arange(-span, span + 1), 0, SIZE - 1)
        xs = np.clip(x0 + np.arange(-span, span + 1), 0, SIZE - 1)
        image[ys, x0] = np.clip(image[ys, x0] + (0.45 * fade)[:, None], 0, 1)
        image[y0, xs] = np.clip(image[y0, xs] + (0.45 * fade)[:, None], 0, 1)
    out = Image.fromarray((image * 255).astype(np.uint8), "RGB").filter(ImageFilter.GaussianBlur(radius=0.35))
    save(out, "strata-sky.webp")


def planet(name: str, body: tuple[float, float, float], air: tuple[float, float, float], rings: bool = False) -> None:
    px = 640
    y, x = np.mgrid[0:px, 0:px]
    centre = (px - 1) / 2
    radius = px * 0.34
    nx = (x - centre) / radius
    ny = (y - centre) / radius
    height = 1 - nx * nx - ny * ny
    disc = height >= 0
    nz = np.sqrt(np.clip(height, 0, 1))
    light = np.array([-0.42, -0.58, 0.7])
    light /= np.linalg.norm(light)
    shade = np.clip(nx * light[0] + ny * light[1] + nz * light[2], 0, 1)
    lit = 0.05 + 0.95 * (shade ** 0.65)
    mottled = RNG.random((180, 180))
    grain = np.array(
        Image.fromarray((mottled * 255).astype(np.uint8), "L").resize((px, px), Image.Resampling.BICUBIC)
    ) / 255
    bands = 0.93 + 0.07 * np.sin(ny * 6.2 + grain * 0.6)
    image = np.zeros((px, px, 4))
    pigment = np.array(body)
    colour = pigment * (lit * bands * (0.9 + 0.1 * grain))[:, :, None]
    image[:, :, :3] = colour
    image[:, :, 3] = disc.astype(float)
    dist = np.sqrt((x - centre) ** 2 + (y - centre) ** 2)
    rim = np.exp(-0.5 * ((dist - radius) / (radius * 0.028)) ** 2)
    rim *= (dist > radius * 0.98) & (dist < radius * 1.06)
    glow = np.array(air)
    image[:, :, :3] = np.where(disc[:, :, None], image[:, :, :3], 0)
    image[:, :, :3] = np.clip(image[:, :, :3] + glow * rim[:, :, None] * 0.7, 0, 1)
    image[:, :, 3] = np.clip(np.where(disc, 1, 0) + rim * 0.55, 0, 1)
    if rings:
        ry = (y - centre) / (radius * 0.42)
        rx = (x - centre) / (radius * 1.55)
        ring = np.abs(rx * rx + ry * ry - 1) < 0.08
        front = ring & (y > centre)
        back = ring & (y <= centre) & ~disc
        image[back, :3] = np.clip(image[back, :3] * 0.4 + np.array([0.86, 0.78, 0.62]) * 0.7, 0, 1)
        image[back, 3] = np.maximum(image[back, 3], 0.75)
        image[front, :3] = np.clip(image[front, :3] * 0.35 + np.array([0.93, 0.86, 0.7]), 0, 1)
        image[front, 3] = np.maximum(image[front, 3], 0.9)
    save(Image.fromarray((np.clip(image, 0, 1) * 255).astype(np.uint8), "RGBA"), name)


if __name__ == "__main__":
    sky()
    planet("planet-ring.webp", (0.72, 0.62, 0.46), (0.95, 0.86, 0.62), rings=True)
    planet("planet-teal.webp", (0.2, 0.46, 0.5), (0.55, 0.9, 0.86))
    planet("planet-sand.webp", (0.62, 0.4, 0.28), (0.95, 0.72, 0.45))
    planet("planet-violet.webp", (0.36, 0.24, 0.5), (0.72, 0.55, 0.9))
    planet("planet-ice.webp", (0.55, 0.62, 0.7), (0.85, 0.92, 0.98))
