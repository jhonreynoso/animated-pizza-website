import { polarPoint, RADIANS_PER_DEGREE } from './math';

/** Arc over the hero pizza, in the units of its 1000 x 1000 viewBox. */
const ARC_CENTER = { x: 500, y: 500 };
const ARC_RADIUS = 490;
const ARC_START_DEG = -152;
const ARC_END_DEG = -28;

function arcPoint(angleDeg: number): string {
  const { x, y } = polarPoint(ARC_CENTER, angleDeg * RADIANS_PER_DEGREE, ARC_RADIUS);
  return `${x} ${y}`;
}

export const ARC_PATH = `M${arcPoint(ARC_START_DEG)}A${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${arcPoint(ARC_END_DEG)}`;

/** Turns the dot, drawn at three o'clock, to the end of the filled arc. */
export function getArcDotTransform(progress: number): string {
  const angle = ARC_START_DEG + (ARC_END_DEG - ARC_START_DEG) * progress;
  return `rotate(${angle} ${ARC_CENTER.x} ${ARC_CENTER.y})`;
}
