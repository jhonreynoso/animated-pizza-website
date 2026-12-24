import { expect, test } from 'vitest';

import { BUILDER_OPTIONS, TOPPINGS } from '../data/builder';
import {
  createInitialOrder,
  describeOrder,
  findById,
  getOrderTotal,
  toggleTopping,
} from './pizza-order';

const olive = findById(TOPPINGS, 'olive');

test('starts with the first options and the initial toppings', () => {
  const order = createInitialOrder();
  expect(order.toppings.map((topping) => topping.id)).toEqual(['pepperoni', 'basil']);
  expect(getOrderTotal(order)).toBe(490);
});

test('options and toppings add to the total', () => {
  const order = {
    ...toggleTopping(createInitialOrder(), olive),
    crust: findById(BUILDER_OPTIONS.crust, 'whole-wheat'),
    cheese: findById(BUILDER_OPTIONS.cheese, 'double'),
  };
  expect(getOrderTotal(order)).toBe(490 + 40 + 40 + 70);
});

test('toggling twice removes the topping and leaves the original order alone', () => {
  const order = createInitialOrder();
  const withOlive = toggleTopping(order, olive);
  expect(withOlive.toppings.at(-1)).toBe(olive);
  expect(toggleTopping(withOlive, olive)).toEqual(order);
  expect(order.toppings).toHaveLength(2);
});

test('describes the order as a sentence', () => {
  expect(describeOrder(createInitialOrder())).toBe(
    'Quiero una pizza de masa clásica, salsa de tomate, mozzarella y pepperoni, albahaca. Total: RD$ 490. (Demostración: no se envió nada.)',
  );
});

test('leaves the toppings out when there are none', () => {
  const plain = { ...createInitialOrder(), toppings: [] };
  expect(describeOrder(plain)).toContain('mozzarella. Total: RD$ 390.');
});

test('rejects options that do not exist', () => {
  expect(() => findById(TOPPINGS, 'pineapple')).toThrow('pineapple');
});
