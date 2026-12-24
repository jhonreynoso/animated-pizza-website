import { clamp01 } from '../../lib/math';
import type { SlicePose } from '../../lib/slice-geometry';
import { getStrandEnds } from '../../lib/slice-geometry';

/** `cheese-strands.webp`: the same strands in 18 frames, thinner and thinner until they break. */
const FRAME_WIDTH = 360;
const FRAME_HEIGHT = 480;
const FRAMES_PER_ROW = 6;
const FRAME_COUNT = 18;
/** Scroll progress at which the cheese starts to thin, and how long it takes to break. */
const THINNING_START = 0.52;
const THINNING_LENGTH = 0.46;

/** Position of the canvas over the photo, in thousandths of the photo. */
const CANVAS_OFFSET_X = 150;
const CANVAS_OFFSET_Y = -450;

/** Length of the cuts that has cheese, in thousandths of the photo. */
const CHEESE_REACH = 395;
/** Strands start a little inside the topping, so their ends are not seen. */
const OVERLAP_ON_SLICE = 10;
const OVERLAP_ON_PIZZA = 16;
/** Columns overlap their neighbours, so no gaps show between them. */
const COLUMN_OVERLAP = 2.6;
const COLUMN_SHIFT = 0.8;
const COLUMN_WIDTH = ((CHEESE_REACH * 2) / FRAME_WIDTH) * 0.42 * COLUMN_OVERLAP;

function getFrameOrigin(progress: number): { x: number; y: number } {
  const thinning = clamp01((progress - THINNING_START) / THINNING_LENGTH);
  const frame = Math.round(thinning * (FRAME_COUNT - 1));
  return {
    x: (frame % FRAMES_PER_ROW) * FRAME_WIDTH,
    y: Math.floor(frame / FRAMES_PER_ROW) * FRAME_HEIGHT,
  };
}

/**
 * Stretches a real photo of cheese between the slice and the pizza. It is drawn one pixel column
 * at a time, and each column is slanted to join its two ends.
 */
export function drawCheese(
  context: CanvasRenderingContext2D,
  strands: HTMLImageElement,
  pose: SlicePose,
  progress: number,
): void {
  const frame = getFrameOrigin(progress);
  for (let column = 0; column < FRAME_WIDTH; column++) {
    const position = ((column + 0.5) / FRAME_WIDTH) * 2 - 1;
    const { onSlice, onPizza } = getStrandEnds(position, CHEESE_REACH, pose);
    const top = { x: onSlice.x, y: onSlice.y - OVERLAP_ON_SLICE };
    const bottom = { x: onPizza.x, y: onPizza.y + OVERLAP_ON_PIZZA };
    context.setTransform(
      1,
      0,
      (bottom.x - top.x) / FRAME_HEIGHT,
      (bottom.y - top.y) / FRAME_HEIGHT,
      top.x - CANVAS_OFFSET_X,
      top.y - CANVAS_OFFSET_Y,
    );
    context.drawImage(
      strands,
      frame.x + Math.max(0, column - COLUMN_SHIFT),
      frame.y,
      COLUMN_OVERLAP,
      FRAME_HEIGHT,
      -COLUMN_WIDTH / 2,
      0,
      COLUMN_WIDTH,
      FRAME_HEIGHT,
    );
  }
}
