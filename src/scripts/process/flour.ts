import { seededRandom } from '../../lib/math';
import { getCanvasContext } from '../shared/dom';

const DUST_CLOUDS = 70;
const GRAINS = 9000;
const PILE_RADIUS_PX = 350;
/** Slightly more than a full turn: the exact value does not matter for a random angle. */
const TURN_RAD = 7;

/** Soft white and brown patches under the grains. */
function drawDust(context: CanvasRenderingContext2D, center: number): void {
  for (let i = 0; i < DUST_CLOUDS; i++) {
    const angle = seededRandom(i + 90) * TURN_RAD;
    const distance = seededRandom(i + 91) * (PILE_RADIUS_PX / 2);
    const x = center + Math.cos(angle) * distance + 6;
    const y = center + Math.sin(angle) * distance + 8;
    const gradient = context.createRadialGradient(x, y, 0, x, y, 40 + 70 * seededRandom(i + 92));
    gradient.addColorStop(0, i % 3 === 0 ? 'rgb(172 142 98 / 20%)' : 'rgb(255 255 255 / 40%)');
    gradient.addColorStop(1, 'rgb(255 255 255 / 0%)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, context.canvas.width, context.canvas.height);
  }
}

/** Thousands of grains, closer together in the middle, with an uneven star-like edge. */
function drawGrains(context: CanvasRenderingContext2D, center: number): void {
  for (let i = 0; i < GRAINS; i++) {
    const angle = seededRandom(i) * TURN_RAD;
    const edge = 0.72 + 0.28 * Math.sin(angle * 5 + 1) * Math.sin(angle * 3);
    const distance = seededRandom(i + 0.3) ** 1.35 * PILE_RADIUS_PX * edge;
    const radius = 0.6 + seededRandom(i + 0.7) * 2.2;
    const opacity = 0.5 + 0.5 * seededRandom(i + 0.9);
    context.fillStyle = i % 5 === 0 ? 'rgb(170 140 96 / 45%)' : `rgb(255 255 255 / ${opacity})`;
    context.beginPath();
    context.arc(
      center + Math.cos(angle) * distance,
      center + Math.sin(angle) * distance,
      radius,
      0,
      TURN_RAD,
    );
    context.fill();
  }
}

export function drawFlour(canvas: HTMLCanvasElement): void {
  const context = getCanvasContext(canvas);
  const center = canvas.width / 2;
  drawDust(context, center);
  drawGrains(context, center);
}
