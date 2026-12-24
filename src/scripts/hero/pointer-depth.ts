import { canHover, prefersReducedMotion } from '../shared/environment';
import { gsap } from '../shared/gsap';
import type { HeroElements } from './elements';

const RANGE_X_PX = 56;
const RANGE_Y_PX = 40;
const FOLLOW_SEC = 0.9;

/** Ingredients drift away from the mouse; the closer they seem, the farther they move. */
export function initPointerDepth({ root, ingredients }: HeroElements): void {
  if (prefersReducedMotion || !canHover) return;
  root.addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    for (const slot of ingredients.querySelectorAll<HTMLElement>('[data-depth]')) {
      const depth = Number(slot.dataset.depth);
      gsap.to(slot, {
        x: -x * RANGE_X_PX * depth,
        y: -y * RANGE_Y_PX * depth,
        duration: FOLLOW_SEC,
        overwrite: 'auto',
      });
    }
  });
}
