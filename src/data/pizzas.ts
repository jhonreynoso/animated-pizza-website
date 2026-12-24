export type TextureKind = 'marble' | 'embers' | 'smoke';

export interface PizzaColors {
  /** Background at the centre of the glow, behind the pizza. */
  center: string;
  /** Background at the edges of the screen. */
  edge: string;
  /** Text and icons drawn over the background. */
  text: string;
  /** Giant word behind the pizza. */
  word: string;
}

export interface Pizza {
  /** Photo name: `src/assets/images/pizzas/ID.webp` and `ID-mini.webp`, seen from above. */
  id: string;
  /** Giant word behind the pizza. Five to seven letters look best. */
  word: string;
  name: string;
  description: string;
  price: number;
  /** Three short facts shown under the price. */
  facts: readonly [string, string, string];
  colors: PizzaColors;
  /** Files in `src/assets/images` that float around the pizza. */
  ingredients: readonly [string, string, string, string];
  /** Painted by the browser over the background. `strength` goes from 0 to 1. */
  texture: { kind: TextureKind; strength: number };
}

export const PIZZAS = [
  {
    id: 'margherita',
    word: 'Nonna',
    name: 'Margarita de la nonna',
    description: 'Tomate, mozzarella fresca y albahaca. Lo de siempre, bien hecho.',
    price: 480,
    facts: ['72 h de fermentación', 'Tomate triturado a mano', '90 segundos de horno'],
    colors: { center: '#d9142e', edge: '#a80b20', text: '#fdf0df', word: '#f6ead6' },
    ingredients: [
      'ingredients/basil',
      'ingredients/cherry-tomato',
      'ingredients/tomato-slice',
      'ingredients/garlic',
    ],
    texture: { kind: 'smoke', strength: 0.3 },
  },
  {
    id: 'pepperoni',
    word: 'Brava',
    name: 'Pepperoni con miel picante',
    description: 'Pepperoni crujiente, chile fresco y un hilo de miel que pica al final.',
    price: 590,
    facts: ['Miel con chile', 'Pepperoni en copa', 'Pica de verdad'],
    colors: { center: '#a8431a', edge: '#2a100b', text: '#fbe6cc', word: '#e2b877' },
    ingredients: [
      'ingredients/chili',
      'toppings/pepperoni',
      'ingredients/cherry-tomato',
      'ingredients/garlic',
    ],
    texture: { kind: 'embers', strength: 0.8 },
  },
  {
    id: 'four-cheese',
    word: 'Quesota',
    name: 'Cuatro quesos',
    description: 'Mozzarella, parmesano, azul y uno ahumado. Sin salsa y sin culpa.',
    price: 620,
    facts: ['4 quesos, 0 salsa', 'Romero fresco', 'Parmesano al salir'],
    colors: { center: '#f3d489', edge: '#dba948', text: '#3b1d08', word: '#b8651f' },
    ingredients: [
      'ingredients/parmesan',
      'ingredients/blue-cheese',
      'ingredients/rosemary',
      'ingredients/garlic',
    ],
    texture: { kind: 'marble', strength: 0.85 },
  },
  {
    id: 'veggie',
    word: 'Huerto',
    name: 'Verduras y pesto',
    description: 'Pimiento, aceituna, tomate y pesto de albahaca hecho en casa.',
    price: 540,
    facts: ['Pesto del día', '5 verduras', 'Sin carne'],
    colors: { center: '#14715a', edge: '#0a4333', text: '#eaf6e6', word: '#c5e2c4' },
    ingredients: [
      'ingredients/basil',
      'ingredients/olive',
      'ingredients/tomato-slice',
      'ingredients/bell-pepper',
    ],
    texture: { kind: 'smoke', strength: 0.4 },
  },
  {
    id: 'bbq-chicken',
    word: 'Ahumada',
    name: 'Pollo BBQ y cebolla',
    description: 'Pollo a la leña, salsa BBQ oscura y cebolla morada.',
    price: 610,
    facts: ['Pollo a la leña', 'BBQ de la casa', 'Cebolla morada'],
    colors: { center: '#66352b', edge: '#33170f', text: '#f6e9da', word: '#eee0d0' },
    ingredients: [
      'ingredients/onion',
      'ingredients/chili',
      'ingredients/basil',
      'ingredients/garlic',
    ],
    texture: { kind: 'smoke', strength: 0.5 },
  },
  {
    id: 'mushroom-truffle',
    word: 'Bosque',
    name: 'Hongos y trufa',
    description: 'Champiñones dorados, crema suave y aroma de trufa negra.',
    price: 690,
    facts: ['Hongos salteados', 'Aroma de trufa', 'Base blanca'],
    colors: { center: '#333b52', edge: '#151925', text: '#f1e8da', word: '#c3ad8f' },
    ingredients: [
      'ingredients/mushroom',
      'ingredients/rosemary',
      'ingredients/parmesan',
      'ingredients/garlic',
    ],
    texture: { kind: 'marble', strength: 0.7 },
  },
] as const satisfies readonly Pizza[];

export type PizzaId = (typeof PIZZAS)[number]['id'];

/** Pizza shown when the page opens. */
export const FIRST_PIZZA: Pizza = PIZZAS[0];

export function getPizza(id: PizzaId): Pizza {
  const pizza = PIZZAS.find((candidate) => candidate.id === id);
  if (!pizza) throw new Error(`Unknown pizza: ${id}`);
  return pizza;
}
