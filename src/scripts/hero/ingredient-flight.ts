import type { Point } from '../../lib/math';
import { getRefs, itemAt } from '../shared/dom';

/** Share of the way to the centre of the pizza, so ingredients stay hidden behind its edge. */
const HIDING_DISTANCE = 0.72;

export interface IngredientFlight {
  pieces: HTMLElement[];
  /** Function-based values for GSAP: offset that hides each piece behind the pizza. */
  x: (index: number) => number;
  y: (index: number) => number;
}

function getOffsetToPizza(piece: HTMLElement, pizza: HTMLElement): Point {
  const slot = piece.offsetParent;
  if (!(slot instanceof HTMLElement)) return { x: 0, y: 0 };
  return {
    x: (pizza.offsetLeft + pizza.offsetWidth / 2 - slot.offsetLeft) * HIDING_DISTANCE,
    y: (pizza.offsetTop + pizza.offsetHeight / 2 - slot.offsetTop) * HIDING_DISTANCE,
  };
}

/** Straight path between the back of the pizza and the place of each ingredient. */
export function getIngredientFlight(group: Element, pizza: HTMLElement): IngredientFlight {
  // The wide and the compact arrangement are both in the page, and one of them is not displayed.
  const pieces = getRefs(group, 'ingredient').filter((piece) => piece.offsetParent !== null);
  return {
    pieces,
    x: (index) => getOffsetToPizza(itemAt(pieces, index), pizza).x,
    y: (index) => getOffsetToPizza(itemAt(pieces, index), pizza).y,
  };
}
