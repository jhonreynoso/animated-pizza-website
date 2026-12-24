import type { OptionGroupId, Topping } from '../../data/builder';
import { BUILDER_OPTIONS, TOPPINGS } from '../../data/builder';
import { formatPrice } from '../../lib/format';
import {
  createInitialOrder,
  describeOrder,
  findById,
  getOrderTotal,
  toggleTopping,
} from '../../lib/pizza-order';
import { getRef, getSection, setPressed } from '../shared/dom';
import { prefersReducedMotion } from '../shared/environment';
import { gsap, REFRESH_PRIORITY, ScrollTrigger } from '../shared/gsap';
import { createPizzaLayers } from './pizza-layers';
import { createToppingPiles } from './topping-piles';

const FIRST_DROP_DELAY_SEC = 0.35;
/** A surprise waits for the old toppings to leave and then adds one topping after another. */
const SURPRISE_DELAY_SEC = 0.35;
const SURPRISE_STEP_SEC = 0.3;
const SURPRISE_TOPPINGS = { min: 2, max: 4 };

function isOptionGroup(name: string | undefined): name is OptionGroupId {
  return name !== undefined && name in BUILDER_OPTIONS;
}

function pickSurpriseToppings(): Topping[] {
  const count = gsap.utils.random(SURPRISE_TOPPINGS.min, SURPRISE_TOPPINGS.max, 1);
  return gsap.utils.shuffle([...TOPPINGS]).slice(0, count);
}

/** A surprise always has sauce and cheese. */
function pickSurpriseLayers() {
  const pickFrom = (group: OptionGroupId) =>
    gsap.utils.random(BUILDER_OPTIONS[group].filter(({ look }) => !look?.isHidden));
  return { crust: pickFrom('crust'), sauce: pickFrom('sauce'), cheese: pickFrom('cheese') };
}

export function initBuilder(): void {
  const section = getSection('builder');
  const buttons = [...section.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const total = getRef(section, 'total');
  const summary = getRef(section, 'summary');
  const piles = createToppingPiles(section);
  const paintLayers = createPizzaLayers(section);
  let order = createInitialOrder();

  const isSelected = ({ dataset, value }: HTMLButtonElement) =>
    isOptionGroup(dataset.group)
      ? order[dataset.group].id === value
      : order.toppings.some(({ id }) => id === value);

  const update = (nextOrder: typeof order) => {
    order = nextOrder;
    for (const button of buttons) setPressed(button, isSelected(button));
    total.textContent = formatPrice(getOrderTotal(order));
    summary.textContent = '';
    paintLayers(order);
  };

  const switchTopping = (topping: Topping) => {
    if (order.toppings.includes(topping)) piles.remove(topping);
    else piles.drop(topping);
    update(toggleTopping(order, topping));
  };

  const surprise = () => {
    order.toppings.forEach(piles.remove);
    const toppings = pickSurpriseToppings();
    toppings.forEach((topping, i) => {
      piles.drop(topping, SURPRISE_DELAY_SEC + i * SURPRISE_STEP_SEC);
    });
    update({ ...pickSurpriseLayers(), toppings });
  };

  for (const button of buttons) {
    const { group } = button.dataset;
    button.addEventListener('click', () => {
      if (isOptionGroup(group)) {
        update({ ...order, [group]: findById(BUILDER_OPTIONS[group], button.value) });
      } else {
        switchTopping(findById(TOPPINGS, button.value));
      }
    });
  }
  getRef(section, 'surprise').addEventListener('click', surprise);
  getRef(section, 'order').addEventListener('click', () => {
    summary.textContent = describeOrder(order);
  });

  const dropMissingToppings = () => {
    order.toppings
      .filter((topping) => !piles.has(topping))
      .forEach((topping, i) => {
        piles.drop(topping, i * FIRST_DROP_DELAY_SEC);
      });
  };
  if (prefersReducedMotion) {
    dropMissingToppings();
    return;
  }
  ScrollTrigger.create({
    trigger: getRef(section, 'preview'),
    start: 'top 60%',
    once: true,
    refreshPriority: REFRESH_PRIORITY.reveal,
    onEnter: dropMissingToppings,
  });
}
