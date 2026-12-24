import type { BuilderOption, OptionGroupId, Topping } from '../data/builder';
import {
  BASE_PRICE,
  BUILDER_COPY,
  BUILDER_OPTIONS,
  INITIAL_TOPPING_IDS,
  TOPPINGS,
} from '../data/builder';
import { formatPrice } from './format';

export type PizzaOrder = Record<OptionGroupId, BuilderOption> & {
  /** In the order they were added. */
  toppings: readonly Topping[];
};

export function findById<Item extends { id: string }>(items: readonly Item[], id: string): Item {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Unknown option: ${id}`);
  return item;
}

function firstOption(group: OptionGroupId): BuilderOption {
  const [option] = BUILDER_OPTIONS[group];
  if (!option) throw new Error(`The group "${group}" has no options`);
  return option;
}

export function createInitialOrder(): PizzaOrder {
  return {
    crust: firstOption('crust'),
    sauce: firstOption('sauce'),
    cheese: firstOption('cheese'),
    toppings: INITIAL_TOPPING_IDS.map((id) => findById(TOPPINGS, id)),
  };
}

export function toggleTopping(order: PizzaOrder, topping: Topping): PizzaOrder {
  const toppings = order.toppings.includes(topping)
    ? order.toppings.filter((other) => other !== topping)
    : [...order.toppings, topping];
  return { ...order, toppings };
}

export function getOrderTotal({ crust, sauce, cheese, toppings }: PizzaOrder): number {
  return [crust, sauce, cheese, ...toppings].reduce(
    (total, { price }) => total + price,
    BASE_PRICE,
  );
}

export function describeOrder(order: PizzaOrder): string {
  const layers = [order.crust, order.sauce, order.cheese].map((option) => option.orderText);
  const toppings = order.toppings.map((topping) => topping.label.toLowerCase());
  const pizza = [layers.join(', '), toppings.join(', ')].filter(Boolean).join(' y ');
  const total = formatPrice(getOrderTotal(order));
  return `${BUILDER_COPY.orderIntro} ${pizza}. Total: ${total}. ${BUILDER_COPY.orderNotice}`;
}
