/** How an option changes the photo of its layer. Everything left out stays as it is. */
export interface LayerLook {
  isHidden?: boolean;
  /** CSS filter, to tint the photo. */
  filter?: string;
  scale?: number;
}

export interface BuilderOption {
  id: string;
  /** Text of the button. */
  label: string;
  /** How the option is written in the order summary. */
  orderText: string;
  /** Added to the base price. */
  price: number;
  look?: LayerLook;
}

export interface Topping {
  /** Photo name in `src/assets/images/toppings`. */
  id: string;
  label: string;
  price: number;
  /** How many pieces fall on the pizza. */
  pieceCount: number;
  /** Width of a piece, as a percentage of the pizza. */
  pieceSizePercent: number;
}

/** Price of a pizza before adding anything. */
export const BASE_PRICE = 390;

const CRUSTS: readonly BuilderOption[] = [
  { id: 'classic', label: 'Clásica', orderText: 'masa clásica', price: 0 },
  { id: 'thin', label: 'Fina', orderText: 'masa fina', price: 0, look: { scale: 0.94 } },
  {
    id: 'whole-wheat',
    label: 'Integral',
    orderText: 'masa integral',
    price: 40,
    look: { filter: 'brightness(0.86) saturate(0.85)' },
  },
];

const SAUCES: readonly BuilderOption[] = [
  { id: 'tomato', label: 'Tomate', orderText: 'salsa de tomate', price: 0 },
  {
    id: 'spicy',
    label: 'Picante',
    orderText: 'salsa picante',
    price: 20,
    look: { filter: 'hue-rotate(-8deg) saturate(1.3) brightness(0.82)' },
  },
  {
    id: 'none',
    label: 'Sin salsa',
    orderText: 'sin salsa',
    price: 0,
    look: { isHidden: true },
  },
];

const CHEESES: readonly BuilderOption[] = [
  { id: 'mozzarella', label: 'Mozzarella', orderText: 'mozzarella', price: 0 },
  {
    id: 'double',
    label: 'Doble queso',
    orderText: 'doble queso',
    price: 70,
    look: { scale: 1.03 },
  },
  {
    id: 'none',
    label: 'Sin queso',
    orderText: 'sin queso',
    price: 0,
    look: { isHidden: true },
  },
];

/** The first option of each group is the one selected at the start. */
export const BUILDER_OPTIONS = { crust: CRUSTS, sauce: SAUCES, cheese: CHEESES } as const;

export type OptionGroupId = keyof typeof BUILDER_OPTIONS;

export const TOPPINGS: readonly Topping[] = [
  { id: 'pepperoni', label: 'Pepperoni', price: 70, pieceCount: 11, pieceSizePercent: 15 },
  { id: 'mushroom', label: 'Champiñón', price: 50, pieceCount: 10, pieceSizePercent: 12 },
  { id: 'olive', label: 'Aceituna', price: 40, pieceCount: 13, pieceSizePercent: 7 },
  { id: 'basil', label: 'Albahaca', price: 30, pieceCount: 8, pieceSizePercent: 13 },
  { id: 'onion', label: 'Cebolla', price: 30, pieceCount: 9, pieceSizePercent: 14 },
  { id: 'jalapeno', label: 'Jalapeño', price: 35, pieceCount: 11, pieceSizePercent: 8.5 },
  { id: 'cherry-tomato', label: 'Tomatito', price: 45, pieceCount: 9, pieceSizePercent: 10 },
  { id: 'bell-pepper', label: 'Pimiento', price: 40, pieceCount: 9, pieceSizePercent: 12 },
];

/** Toppings already on the pizza when the visitor reaches the section. */
export const INITIAL_TOPPING_IDS: readonly string[] = ['pepperoni', 'basil'];

export const BUILDER_COPY = {
  headline: ['Tu masa.', 'Tus reglas.'],
  groupLabels: { crust: 'Masa', sauce: 'Salsa', cheese: 'Queso', toppings: 'Toppings' },
  orderButton: 'Pedir esta pizza',
  surpriseButton: 'Sorpréndeme',
  previewLabel: 'Así va quedando tu pizza',
  orderIntro: 'Quiero una pizza de',
  orderNotice: '(Demostración: no se envió nada.)',
} as const;
