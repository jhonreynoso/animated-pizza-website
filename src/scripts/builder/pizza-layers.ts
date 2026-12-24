import type { BuilderOption } from '../../data/builder';
import { FULL_LAYER_RADIUS, layerClipPath } from '../../lib/outline';
import type { PizzaOrder } from '../../lib/pizza-order';
import { getRef } from '../shared/dom';
import { prefersReducedMotion } from '../shared/environment';
import { gsap } from '../shared/gsap';

const RIPPLE_PHASE = 7;

/** Spreads a layer from the centre, or gathers it back. */
function createLayerReveal(layer: HTMLElement): (option: BuilderOption) => void {
  const spread = { radius: FULL_LAYER_RADIUS };
  return ({ look }) => {
    gsap.to(spread, {
      radius: look?.isHidden ? 0 : FULL_LAYER_RADIUS,
      duration: prefersReducedMotion ? 0 : 0.8,
      ease: 'power2.inOut',
      overwrite: true,
      onUpdate: () => {
        const isFull = spread.radius === FULL_LAYER_RADIUS;
        layer.style.clipPath = isFull ? 'none' : layerClipPath(spread.radius, RIPPLE_PHASE);
      },
    });
  };
}

/** Returns a function that makes the photos match the chosen crust, sauce and cheese. */
export function createPizzaLayers(section: HTMLElement): (order: PizzaOrder) => void {
  const preview = getRef(section, 'preview');
  const dough = getRef(section, 'dough');
  const sauce = getRef(section, 'sauce');
  const cheese = getRef(section, 'cheese');
  const revealSauce = createLayerReveal(sauce);
  const revealCheese = createLayerReveal(cheese);

  return (order) => {
    const crustFilter = order.crust.look?.filter ?? '';
    dough.style.filter = crustFilter;
    cheese.style.filter = crustFilter;
    sauce.style.filter = order.sauce.look?.filter ?? '';
    cheese.style.scale = String(order.cheese.look?.scale ?? 1);
    revealSauce(order.sauce);
    revealCheese(order.cheese);
    gsap.to(preview, {
      scale: order.crust.look?.scale ?? 1,
      duration: prefersReducedMotion ? 0 : 0.6,
      ease: 'back.out(1.8)',
    });
  };
}
