import type { StageIngredient } from '../../data/placements';
import { STAGE_INGREDIENTS } from '../../data/placements';
import { FULL_LAYER_RADIUS, layerClipPath } from '../../lib/outline';
import { itemAt } from '../shared/dom';
import { isCompact } from '../shared/environment';
import { gsap } from '../shared/gsap';
import type { ProcessElements } from './elements';

/**
 * One function per step of the recipe. Each step lasts two units of the timeline, so the first
 * act starts at 0, the second at 2 and so on.
 */
type Act = (timeline: gsap.core.Timeline, elements: ProcessElements) => void;

const SAUCE_PHASE = 1;
const CHEESE_PHASE = 2;

/** From here the layer reaches the crust and no longer needs a clip. */
const UNCLIPPED_RADIUS = FULL_LAYER_RADIUS - 1;

function clipLayer(layer: HTMLElement, radius: number, phase: number): void {
  layer.style.clipPath =
    radius > UNCLIPPED_RADIUS ? 'none' : layerClipPath(radius, phase * 2 + radius * 0.05);
}

/** Hides what appears later. */
export function setInitialState({ bakedPizza, sauce, cheese }: ProcessElements): void {
  gsap.set(bakedPizza, { opacity: 0 });
  clipLayer(sauce, 0, SAUCE_PHASE);
  clipLayer(cheese, 0, CHEESE_PHASE);
}

const stretchDough: Act = (timeline, { flour, dough, doughShade, table }) => {
  const doughLayers = [dough, doughShade];
  const opening = { radius: 23 };
  timeline
    .fromTo(
      flour,
      { scale: 0.5, opacity: 0.75 },
      { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
      0,
    )
    .fromTo(
      doughLayers,
      { scale: 0.66, rotation: -50 },
      { scale: 1, rotation: 0, duration: 1.5, ease: 'power2.inOut' },
      0.3,
    )
    .fromTo(
      opening,
      { radius: 23 },
      {
        radius: FULL_LAYER_RADIUS,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          for (const layer of doughLayers) {
            layer.style.clipPath = `circle(${opening.radius}% at 50% 50%)`;
          }
        },
      },
      0.3,
    )
    .to(doughShade, { opacity: 0, duration: 0.6 }, 1.15)
    .fromTo(table, { '--shadow-opacity': 0 }, { '--shadow-opacity': 1, duration: 0.8 }, 0.9);
};

/** Offset, in % of its own size, that hides an ingredient behind the middle of the pizza. */
function getHiddenOffset(axis: 'x' | 'y'): (index: number) => number {
  return (index) => {
    const { size, ...position }: StageIngredient = itemAt(STAGE_INGREDIENTS, index);
    return ((50 - position[axis] - size / 2) / size) * 100;
  };
}

const spreadSauce: Act = (timeline, { flour, sauce, ingredients }) => {
  const puddle = { radius: 0 };
  timeline
    .to(flour, { opacity: 0, duration: 0.8 }, 2)
    .to(
      puddle,
      {
        radius: FULL_LAYER_RADIUS,
        duration: 1.3,
        ease: 'power1.inOut',
        onUpdate: () => {
          clipLayer(sauce, puddle.radius, SAUCE_PHASE);
        },
      },
      2.1,
    )
    .fromTo(
      ingredients,
      { xPercent: getHiddenOffset('x'), scale: 0.2, rotation: -200 },
      { xPercent: 0, scale: 1, rotation: 0, duration: 0.9, stagger: 0.06, ease: 'power2.out' },
      2.15,
    )
    .fromTo(
      ingredients,
      { yPercent: getHiddenOffset('y') },
      { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'back.out(2.6)' },
      2.15,
    )
    .to(
      ingredients,
      {
        xPercent: getHiddenOffset('x'),
        yPercent: getHiddenOffset('y'),
        scale: 0.2,
        duration: 0.5,
        stagger: 0.03,
        ease: 'power2.in',
      },
      3.75,
    );
};

const addCheeseAndToppings: Act = (timeline, { cheese, toppingPieces }) => {
  const melt = { radius: 0 };
  timeline
    .to(
      melt,
      {
        radius: FULL_LAYER_RADIUS,
        duration: 0.9,
        ease: 'power1.inOut',
        onUpdate: () => {
          clipLayer(cheese, melt.radius, CHEESE_PHASE);
        },
      },
      4,
    )
    .fromTo(
      toppingPieces,
      {
        y: () => -window.innerHeight * 0.95,
        scale: 2,
        rotation: (i: number) => (i % 2 === 0 ? -200 : 200),
      },
      { y: 0, scale: 1, rotation: 0, duration: 0.55, stagger: 0.06, ease: 'power2.in' },
      4.4,
    );
};

/** The table tips over until the pizza lies flat inside the oven. */
const bake: Act = (timeline, { oven, table, board, heat, pizza, bakedPizza }) => {
  timeline
    .fromTo(
      oven,
      { yPercent: 102, visibility: 'visible' },
      { yPercent: 0, duration: 0.75, ease: 'power3.out' },
      5.9,
    )
    .to(
      board,
      {
        x: () => (isCompact() ? 0 : window.innerWidth * 0.025),
        y: () => window.innerHeight * (isCompact() ? 0.1 : 0.2),
        duration: 0.8,
        ease: 'power2.inOut',
      },
      5.95,
    )
    .to(table, { rotationX: 60, scale: 0.86, duration: 0.8, ease: 'power2.inOut' }, 5.95)
    .to(heat, { opacity: 0.9, duration: 0.5 }, 6.5)
    .to(pizza, { rotationZ: 200, duration: 1.5 }, 6.5)
    .to(bakedPizza, { opacity: 1, duration: 0.7 }, 6.9);
};

const serve: Act = (timeline, elements) => {
  const { heat, oven, toppings, cheese, sauce, board, table, pizza } = elements;
  timeline
    .to(heat, { opacity: 0, duration: 0.4 }, 7.9)
    .to(oven, { yPercent: 102, duration: 0.7, ease: 'power2.in' }, 7.8)
    .set([toppings, cheese, sauce], { opacity: 0 }, 7.8)
    .to(board, { x: 0, y: 0, duration: 0.8, ease: 'power2.inOut' }, 8)
    .to(table, { rotationX: 0, scale: 1.06, duration: 0.8, ease: 'power2.inOut' }, 8)
    .to(pizza, { rotationZ: 360, duration: 1.8, ease: 'power1.out' }, 8)
    // Leaves the finished pizza still for a moment before the page moves on.
    .to({}, { duration: 0.2 }, 9.8);
};

export const ACTS: readonly Act[] = [stretchDough, spreadSauce, addCheeseAndToppings, bake, serve];
