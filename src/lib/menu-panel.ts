import type { Point } from './math';
import { clamp01 } from './math';

/** Panels farther than this from the centre, in screens, are not repainted. */
const VISIBLE_RANGE = 1.2;
/** Screens a panel travels while its cover shrinks. */
const REVEAL_DISTANCE = 0.46;
/** Offset from the centre at which the cover starts to shrink. */
const REVEAL_START_WIDE = 0.03;
const REVEAL_START_COMPACT = -0.04;
const COVER_EASE_POWER = 0.8;
/** Makes the first circle slightly larger than the panel, so its corners stay covered. */
const COVER_MARGIN = 1.02;

interface PanelBox {
  left: number;
  width: number;
}

/** Distance from the centre of the screen to the centre of the panel, in screens. */
export function getPanelOffset(panel: PanelBox, scrollX: number, viewportWidth: number): number {
  return (panel.left - scrollX + panel.width / 2) / viewportWidth - 0.5;
}

export function isPanelNear(offset: number): boolean {
  return Math.abs(offset) <= VISIBLE_RANGE;
}

/** 0 while the colour covers the panel, 1 once it has shrunk away. */
export function getRevealProgress(offset: number, isCompact: boolean): number {
  const start = isCompact ? REVEAL_START_COMPACT : REVEAL_START_WIDE;
  return clamp01((start - offset) / REVEAL_DISTANCE);
}

/** The colour closes as a circle over the centre of the pizza. */
export function getCoverClipPath(pizzaCenter: Point, progress: number): string {
  if (progress === 0) return 'none';
  const fullRadius = Math.hypot(pizzaCenter.x, pizzaCenter.y) * COVER_MARGIN;
  const radius = fullRadius * (1 - progress ** COVER_EASE_POWER);
  return `circle(${radius.toFixed(1)}px at ${pizzaCenter.x}px ${pizzaCenter.y}px)`;
}
