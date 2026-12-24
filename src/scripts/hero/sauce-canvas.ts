import { getCanvasContext } from '../shared/dom';
import type { HeroElements } from './elements';
import { drawSauceRibbon } from './sauce-ribbon';
import type { SauceArea, SauceWave } from './sauce-wave';
import { drawSauceWave } from './sauce-wave';

/** Extra radius so the waves of the edge also leave the screen. */
const COVER_MARGIN = 1.13;

export interface SauceCanvas {
  drawWave: (wave: SauceWave) => void;
  drawRibbon: (progress: number) => void;
  /** Empties the canvas and frees its memory. */
  clear: () => void;
}

export function createSauceCanvas({ root, pizza, sauceCanvas }: HeroElements): SauceCanvas {
  const context = getCanvasContext(sauceCanvas);

  const measure = (): SauceArea => {
    const width = root.offsetWidth;
    const height = root.offsetHeight;
    const center = { x: width / 2, y: pizza.offsetTop + pizza.offsetHeight / 2 };
    const farthestY = Math.max(center.y, height - center.y);
    return {
      width,
      height,
      center,
      pizzaRadius: pizza.offsetWidth / 2,
      fullRadius: Math.hypot(center.x, farthestY) * COVER_MARGIN,
    };
  };

  const prepare = (): SauceArea => {
    const area = measure();
    // Assigning a size clears the canvas, even when it is the same one.
    if (sauceCanvas.width !== area.width) sauceCanvas.width = area.width;
    if (sauceCanvas.height !== area.height) sauceCanvas.height = area.height;
    return area;
  };

  return {
    drawWave: (wave) => {
      drawSauceWave(context, prepare(), wave);
    },
    drawRibbon: (progress) => {
      drawSauceRibbon(context, prepare(), progress);
    },
    clear: () => {
      sauceCanvas.width = 0;
    },
  };
}
