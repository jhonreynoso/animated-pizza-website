import { RADIANS_PER_DEGREE } from '../../lib/math';
import { getCanvasContext, itemAt } from '../shared/dom';
import type { HeroElements } from './elements';

const BLUR_STEPS = 18;
const STEP_ANGLE_DEG = 2.6;

/**
 * Averages the photo over several angles, which is how a fast spin looks. It is done once per
 * photo because blurring in every frame would be too slow.
 */
function drawSpinBlur(canvas: HTMLCanvasElement, photo: HTMLImageElement): void {
  const context = getCanvasContext(canvas);
  const radius = canvas.width / 2;
  context.translate(radius, radius);
  for (let step = 0; step < BLUR_STEPS; step++) {
    // Falling opacity gives every angle the same weight in the average.
    context.globalAlpha = 1 / (step + 1);
    context.rotate(STEP_ANGLE_DEG * RADIANS_PER_DEGREE);
    context.drawImage(photo, -radius, -radius, canvas.width, canvas.height);
  }
}

export function prepareSpinBlurs({ photos, blurs }: HeroElements): void {
  photos.forEach((photo, i) => {
    const canvas = itemAt(blurs, i);
    if (!(photo instanceof HTMLImageElement && canvas instanceof HTMLCanvasElement)) return;
    const draw = () => {
      drawSpinBlur(canvas, photo);
    };
    if (photo.complete && photo.naturalWidth > 0) draw();
    else photo.addEventListener('load', draw, { once: true });
  });
}
