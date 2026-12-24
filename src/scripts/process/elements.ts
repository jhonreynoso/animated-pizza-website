import { getRef, getRefs, getSection } from '../shared/dom';

export function getProcessElements() {
  const root = getSection('process');
  return {
    root,
    stage: getRef(root, 'stage'),
    steps: getRefs(root, 'step'),
    marks: getRefs(root, 'mark'),
    table: getRef(root, 'table'),
    board: getRef(root, 'board'),
    /** Everything that turns together inside the oven. */
    pizza: getRef(root, 'pizza'),
    flour: getRef(root, 'flour', HTMLCanvasElement),
    dough: getRef(root, 'dough'),
    doughShade: getRef(root, 'dough-shade'),
    sauce: getRef(root, 'sauce'),
    cheese: getRef(root, 'cheese'),
    toppings: getRef(root, 'toppings'),
    toppingPieces: [...getRef(root, 'toppings').querySelectorAll('[data-topping-piece]')],
    bakedPizza: getRef(root, 'baked-pizza'),
    heat: getRef(root, 'heat'),
    oven: getRef(root, 'oven'),
    ingredients: getRefs(root, 'stage-ingredient'),
  };
}

export type ProcessElements = ReturnType<typeof getProcessElements>;
