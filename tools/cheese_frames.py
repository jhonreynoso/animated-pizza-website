"""Turn a photo of stretched cheese on a black background into the 18 frames of the page.

The strands get thinner in every frame until they break in the middle.

Usage:     python3 tools/cheese_frames.py cheese.jpg src/assets/images/cheese-strands.webp
Requires:  pip install pillow numpy scipy opencv-python-headless

The frame size and the grid must match the constants in src/scripts/slice/cheese.ts.
"""

import argparse
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage

FRAME_WIDTH = 360
FRAME_HEIGHT = 480
FRAMES_PER_ROW = 6
ROWS = 3
FRAME_COUNT = FRAMES_PER_ROW * ROWS
# Frames are computed at twice their size and then reduced, for smooth edges.
SUPERSAMPLING = 2

# Brightness at which a pixel starts to be cheese, and how much more makes it opaque.
BLACK_LEVEL = 26
OPAQUE_RANGE = 95
SHADOW_COLOR = np.array([250, 232, 196])
WARM_TINT = np.array([1.04, 1.0, 0.95])


def load_photo(path: Path) -> np.ndarray:
    size = (FRAME_WIDTH * SUPERSAMPLING, FRAME_HEIGHT * SUPERSAMPLING)
    with Image.open(path) as photo:
        resized = photo.convert("RGB").resize(size, Image.Resampling.LANCZOS)
    return np.asarray(resized).astype(np.float32)


def recolor_cheese(photo: np.ndarray, brightness: np.ndarray) -> np.ndarray:
    """Brighten the dark edges of the strands, which would look dirty without the black."""
    target = np.clip(brightness * 1.08, 205, 255)[..., None]
    lit = np.clip(photo / np.maximum(brightness[..., None], 1) * target * WARM_TINT, 0, 255)
    shadow_amount = np.clip((170 - brightness) / 120, 0, 1)[..., None]
    return lit * (1 - shadow_amount) + SHADOW_COLOR * target / 255 * shadow_amount


def get_erosion(progress: float, x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Return how many pixels each point has lost. Strands break near the middle, unevenly."""
    break_height = 0.5 + 0.06 * np.sin(x * 23) + 0.05 * np.sin(x * 51 + 1)
    strength = 1 + 0.35 * np.sin(x * 37 + 2) + 0.25 * np.sin(x * 71)
    near_break = np.exp(-(((y - break_height) / (0.07 + 0.2 * progress)) ** 2))
    in_the_middle = np.clip(1 - np.abs(y - 0.5) / 0.33, 0, 1)
    local = progress**1.5 * 30 / np.maximum(strength, 0.45) * near_break
    return local + progress**2.2 * 5 * in_the_middle


def drop_loose_pieces(alpha: np.ndarray) -> np.ndarray:
    """Keep only the cheese that still hangs from the top or the bottom edge."""
    pieces, piece_count = ndimage.label(alpha > 0.12)
    is_attached = np.zeros(piece_count + 1, dtype=bool)
    is_attached[pieces[0]] = True
    is_attached[pieces[-1]] = True
    is_attached[0] = True
    return alpha * is_attached[pieces]


def create_sheet(photo: np.ndarray) -> Image.Image:
    brightness = photo.max(axis=2)
    alpha = np.clip((brightness - BLACK_LEVEL) / OPAQUE_RANGE, 0, 1)
    color = recolor_cheese(photo, brightness)
    thickness = cv2.distanceTransform((alpha > 0.35).astype(np.uint8), cv2.DIST_L2, 5)

    height, width = alpha.shape
    rows, columns = np.mgrid[:height, :width]
    x, y = columns / width, rows / height
    end_fade = np.clip((1 - y) / 0.05, 0, 1) * np.clip(y / 0.03, 0, 1)

    sheet = Image.new("RGBA", (FRAME_WIDTH * FRAMES_PER_ROW, FRAME_HEIGHT * ROWS))
    for index in range(FRAME_COUNT):
        progress = index / (FRAME_COUNT - 1)
        # The first frame is the photo as it is.
        remaining = np.clip(thickness - get_erosion(progress, x, y) + 1, 0, 1) if index else 1
        frame_alpha = drop_loose_pieces(alpha * remaining) * end_fade
        pixels = np.dstack([color, frame_alpha * 255]).astype(np.uint8)
        frame = Image.fromarray(pixels).resize(
            (FRAME_WIDTH, FRAME_HEIGHT), Image.Resampling.LANCZOS
        )
        row, column = divmod(index, FRAMES_PER_ROW)
        sheet.paste(frame, (column * FRAME_WIDTH, row * FRAME_HEIGHT))
    return sheet


def main() -> None:
    parser = argparse.ArgumentParser(description="Create the frames of the stretched cheese.")
    parser.add_argument("photo", type=Path, help="cheese on a black background")
    parser.add_argument("output", type=Path, help="where to save the .webp sheet")
    arguments = parser.parse_args()

    sheet = create_sheet(load_photo(arguments.photo))
    arguments.output.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(arguments.output, quality=82, alpha_quality=85, method=6)
    print(f"{arguments.output}: done")


if __name__ == "__main__":
    main()
