import type { PizzaId } from './pizzas';

/** Headlines are lists of lines: each line slides in on its own. */
export const MENU_COPY = {
  headline: ['Seis pizzas.', 'Cero', 'aburridas.'],
  intro:
    'Masa de fermentación lenta, horno de leña y seis maneras muy distintas de quedarse sin palabras.',
  showButton: 'Verla en la portada',
  outro: {
    headline: ['¿Ninguna', 'es la tuya?'],
    text: 'Elige la masa, la salsa, el queso y lo que va encima.',
    button: 'Arma la tuya',
  },
} as const;

export const SLICE_COPY = {
  headline: ['Así', 'se ve', 'un', 'antojo'],
  text: 'Mozzarella que se estira, se afina y se rompe hilo por hilo.',
  scrollHint: 'Sigue bajando',
  imageLabel: 'Una porción de pizza que se levanta y estira hilos de queso',
} as const;

/** Pizza that gets sliced. */
export const SLICE_PIZZA_ID: PizzaId = 'pepperoni';

interface ProcessStep {
  title: string;
  text: string;
}

export const PROCESS_COPY = {
  headline: 'Una buena pizza se toma su tiempo',
} as const;

/** The animation has one act per step, so keep five of them, in this order. */
export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: 'Harina y masa',
    text: 'Agua, harina, sal y tres días de paciencia. Se abre a mano, nunca con rodillo.',
  },
  {
    title: 'Salsa de tomate',
    text: 'Tomate triturado, ajo y albahaca. Del centro hacia afuera, dejando libre el borde.',
  },
  {
    title: 'Queso y toppings',
    text: 'Primero la mozzarella, después lo demás. Sin amontonar.',
  },
  {
    title: 'Horno de leña',
    text: 'Noventa segundos junto a la brasa, y una vuelta a mitad de camino.',
  },
  {
    title: 'Lista',
    text: 'Sale inflada, manchada de fuego y directo a tu mesa.',
  },
];

/** Pizza that comes out of the oven in the last step. */
export const BAKED_PIZZA_ID: PizzaId = 'margherita';

interface Craving {
  /** Giant word in the list. */
  word: string;
  pizzaId: PizzaId;
}

export const CRAVINGS_COPY = {
  headline: '¿Qué se te antoja hoy?',
  showButton: 'Verla en la portada',
} as const;

export const CRAVINGS: readonly [Craving, ...Craving[]] = [
  { word: 'Clásica', pizzaId: 'margherita' },
  { word: 'Picante', pizzaId: 'pepperoni' },
  { word: 'Con mucho queso', pizzaId: 'four-cheese' },
  { word: 'Fresca', pizzaId: 'veggie' },
  { word: 'Ahumada', pizzaId: 'bbq-chicken' },
  { word: 'Elegante', pizzaId: 'mushroom-truffle' },
];

export const CLOSING_COPY = {
  headline: ['La vida', 'sabe mejor', 'con pizza'],
  button: 'Arma la tuya',
  footer: 'Demostración con marca, textos y precios de ejemplo.',
} as const;
