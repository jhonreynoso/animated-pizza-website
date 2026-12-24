import type { Point } from './math';
import { clamp01, polarPoint, RADIANS_PER_DEGREE } from './math';
import { toClipPath } from './outline';

/** The photo is measured in thousandths of its side. */
const PHOTO_CENTER: Point = { x: 500, y: 500 };
const LEFT_CUT_DEG = -115;
const RIGHT_CUT_DEG = -69;
const PULL_DIRECTION_DEG = -92;
/** Cuts run past the crust so the clip never bites it. */
const CUT_LENGTH = 760;
const CRUST_LENGTH = 820;

const PULL_DISTANCE = 355;
const PULL_ROTATION_DEG = 9;
const PULL_GROWTH = 0.05;
/** The slice stops before the end of the scroll, so the broken cheese can be seen. */
const PULL_END = 0.92;

function pointAt(angleDeg: number, distance: number): Point {
  return polarPoint(PHOTO_CENTER, angleDeg * RADIANS_PER_DEGREE, distance);
}

function toPhotoClipPath(points: readonly Point[]): string {
  return toClipPath(
    points.map(({ x, y }) => ({ x: x / 10, y: y / 10 })),
    '%',
  );
}

/** Keeps only the slice. */
export const SLICE_CLIP_PATH = toPhotoClipPath([
  PHOTO_CENTER,
  pointAt(LEFT_CUT_DEG, CUT_LENGTH),
  pointAt(PULL_DIRECTION_DEG, CRUST_LENGTH),
  pointAt(RIGHT_CUT_DEG, CUT_LENGTH),
]);

/** Keeps everything but the slice. */
export const REST_CLIP_PATH = toPhotoClipPath([
  PHOTO_CENTER,
  pointAt(RIGHT_CUT_DEG, CUT_LENGTH),
  { x: 1300, y: 1300 },
  { x: -300, y: 1300 },
  pointAt(LEFT_CUT_DEG, CUT_LENGTH),
]);

export interface SlicePose {
  /** 0 with the slice in place, 1 fully pulled. */
  pull: number;
  offset: Point;
  rotationDeg: number;
  scale: number;
}

export function getSlicePose(progress: number): SlicePose {
  const pull = clamp01(progress / PULL_END);
  return {
    pull,
    offset: polarPoint(
      { x: 0, y: 0 },
      PULL_DIRECTION_DEG * RADIANS_PER_DEGREE,
      PULL_DISTANCE * pull,
    ),
    rotationDeg: PULL_ROTATION_DEG * pull,
    scale: 1 + PULL_GROWTH * pull,
  };
}

export function toSliceTransform({ offset, rotationDeg, scale }: SlicePose): string {
  return `translate(${offset.x / 10}%,${offset.y / 10}%) rotate(${rotationDeg}deg) scale(${scale})`;
}

/** Where a point of the photo ends up once the slice moves. */
function movePoint(point: Point, { offset, rotationDeg, scale }: SlicePose): Point {
  const angle = rotationDeg * RADIANS_PER_DEGREE;
  const cos = Math.cos(angle) * scale;
  const sin = Math.sin(angle) * scale;
  const fromCenter = { x: point.x - PHOTO_CENTER.x, y: point.y - PHOTO_CENTER.y };
  return {
    x: PHOTO_CENTER.x + fromCenter.x * cos - fromCenter.y * sin + offset.x,
    y: PHOTO_CENTER.y + fromCenter.x * sin + fromCenter.y * cos + offset.y,
  };
}

/**
 * Ends of a cheese strand. `position` runs from -1 (outer end of the left cut) through 0 (tip of
 * the slice) to 1 (outer end of the right cut).
 */
export function getStrandEnds(
  position: number,
  reach: number,
  pose: SlicePose,
): { onSlice: Point; onPizza: Point } {
  const cutDeg = position < 0 ? LEFT_CUT_DEG : RIGHT_CUT_DEG;
  const onPizza = pointAt(cutDeg, Math.abs(position) * reach);
  return { onSlice: movePoint(onPizza, pose), onPizza };
}
