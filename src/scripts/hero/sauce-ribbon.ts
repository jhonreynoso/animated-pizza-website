import type { Point } from '../../lib/math';
import { clamp01, polarPoint, smoothstep } from '../../lib/math';
import type { SauceArea } from './sauce-wave';
import { tracePath } from './sauce-wave';

/** Delay of each band, from the pizza outwards. Uneven, so they look poured by hand. */
const BAND_DELAYS = [0.12, 0.34, 0, 0.22, 0.42, 0.08, 0.3, 0.18, 0.46, 0.26, 0.38];
const BAND_COLORS = ['#c01024', '#d9222b', '#b00c22', '#cb1128', '#e4332d'];
/** Scales the timeline so the most delayed band also finishes. */
const TIME_SCALE = 1.5;
const BAND_DURATION = 1.02;

const START_RAD = Math.PI * 0.9;
const SWEEP_RAD = Math.PI * 1.3;
/** Length of the tapered tip of the brushstroke. */
const TIP_RAD = 0.75;
const STROKE_SEGMENTS = 70;

/** Lines along each band: distance from its middle, thickness in px and colour. */
const HIGHLIGHTS: readonly [offset: number, width: number, color: string][] = [
  [-0.3, 3, '#5e000c50'],
  [0.1, 1.5, '#ffc2a050'],
  [0.34, 2.5, '#ffc2a066'],
];

interface Band {
  index: number;
  /** 0-1, already eased. */
  progress: number;
  radius: number;
  width: number;
}

/** Outline of a brushstroke, wide at the back and pointed at the front. */
function getBandOutline(center: Point, { index, progress, radius, width }: Band): Point[] {
  const endAngle = START_RAD + SWEEP_RAD * progress;
  const tip = Math.min(TIP_RAD, endAngle - START_RAD);
  const closingTip = progress > 0.98 ? 1 : 0;
  const outer: Point[] = [];
  const inner: Point[] = [];
  for (let i = 0; i <= STROKE_SEGMENTS; i++) {
    const angle = START_RAD + ((endAngle - START_RAD) * i) / STROKE_SEGMENTS;
    const taper = Math.sqrt(clamp01((endAngle - angle) / tip + closingTip));
    const halfWidth = width * 0.62 * taper * (1 + 0.05 * Math.sin(angle * 9 + index * 2));
    outer.push(polarPoint(center, angle, radius + halfWidth));
    inner.push(polarPoint(center, angle, radius - halfWidth));
  }
  return [...outer, ...inner.reverse()];
}

function drawBand(context: CanvasRenderingContext2D, center: Point, band: Band): void {
  tracePath(context, getBandOutline(center, band));
  context.fillStyle = BAND_COLORS[band.index % BAND_COLORS.length] ?? '';
  context.fill();

  const sweep = SWEEP_RAD * band.progress;
  const highlightEnd = START_RAD + Math.max(0, sweep - Math.min(TIP_RAD, sweep) * 0.55);
  for (const [offset, width, color] of HIGHLIGHTS) {
    context.beginPath();
    context.arc(center.x, center.y, band.radius + band.width * offset, START_RAD, highlightEnd);
    context.lineWidth = width;
    context.strokeStyle = color;
    context.stroke();
  }
}

/** Bands of sauce that spin around the pizza, each at its own pace, until the hero is red. */
export function drawSauceRibbon(
  context: CanvasRenderingContext2D,
  area: SauceArea,
  progress: number,
): void {
  context.clearRect(0, 0, area.width, area.height);
  if (progress <= 0) return;
  const start = area.pizzaRadius * 0.7;
  const width = (area.fullRadius * 1.04 - start) / BAND_DELAYS.length;
  context.lineCap = 'round';
  BAND_DELAYS.forEach((delay, index) => {
    const bandProgress = smoothstep(clamp01((progress * TIME_SCALE - delay) / BAND_DURATION));
    if (bandProgress === 0) return;
    const radius = start + width * (index + 0.5);
    drawBand(context, area.center, { index, progress: bandProgress, radius, width });
  });
  context.lineCap = 'butt';
}
