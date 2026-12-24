/**
 * Where the decorative photos sit. Positions are percentages of their container and sizes are
 * percentages of the viewport width (vw), unless a field says otherwise.
 */

export interface HeroIngredientSlot {
  /** Which of the four ingredients of the pizza goes here. */
  ingredient: 0 | 1 | 2 | 3;
  x: number;
  y: number;
  size: number;
  /** How much it follows the mouse: above 1 feels closer, below 1 feels farther. */
  depth: number;
  /** Blur in px. Sharp ingredients get a shadow instead. */
  blur: number;
}

export const HERO_SLOTS: readonly HeroIngredientSlot[] = [
  { ingredient: 0, x: 11, y: 29, size: 11, depth: 1, blur: 0 },
  { ingredient: 1, x: 88, y: 27, size: 9.5, depth: 1.1, blur: 0 },
  { ingredient: 2, x: 3.5, y: 47, size: 10, depth: 1.9, blur: 5 },
  { ingredient: 3, x: 95, y: 47, size: 8, depth: 1.7, blur: 3 },
  { ingredient: 1, x: 24.5, y: 45, size: 6, depth: 0.5, blur: 0 },
  { ingredient: 0, x: 76, y: 43, size: 8, depth: 0.6, blur: 0 },
  { ingredient: 3, x: 31, y: 14, size: 4, depth: 0.4, blur: 0 },
  { ingredient: 2, x: 67, y: 14, size: 4.6, depth: 0.4, blur: 0 },
  { ingredient: 0, x: 99, y: 9, size: 15, depth: 2.4, blur: 8 },
  { ingredient: 2, x: 0, y: 11, size: 9, depth: 2, blur: 6 },
];

/** Phones and small tablets. The last two are hidden on short screens. */
export const HERO_SLOTS_COMPACT: readonly HeroIngredientSlot[] = [
  { ingredient: 0, x: 9, y: 20, size: 20, depth: 1, blur: 0 },
  { ingredient: 1, x: 92, y: 22, size: 17, depth: 1, blur: 0 },
  { ingredient: 2, x: 4, y: 40, size: 19, depth: 1.8, blur: 3 },
  { ingredient: 3, x: 97, y: 44, size: 16, depth: 1.6, blur: 2 },
  { ingredient: 0, x: 90, y: 64, size: 15, depth: 0.7, blur: 0 },
  { ingredient: 1, x: 8, y: 63, size: 14, depth: 0.6, blur: 0 },
];

interface Placement {
  x: number;
  y: number;
}

interface SizedPlacement extends Placement {
  size: number;
}

/** First three ingredients of each menu panel. Here `x` is also in vw. */
export const MENU_INGREDIENT_PLACEMENTS: readonly {
  ingredient: 0 | 1 | 2;
  wide: SizedPlacement;
  compact: SizedPlacement;
}[] = [
  { ingredient: 0, wide: { x: 35, y: 8, size: 7 }, compact: { x: 4, y: 64, size: 14 } },
  { ingredient: 1, wide: { x: 42.5, y: 19, size: 8.5 }, compact: { x: 63, y: 49, size: 13 } },
  { ingredient: 2, wide: { x: 49, y: 6, size: 6.5 }, compact: { x: 8, y: 83, size: 12 } },
];

export interface StageIngredient extends SizedPlacement {
  /** File in `src/assets/images`. */
  image: string;
}

/** Ingredients that jump out from under the pizza while the sauce spreads. Size in % too. */
export const STAGE_INGREDIENTS: readonly StageIngredient[] = [
  { image: 'ingredients/tomato-slice', x: -13, y: 16, size: 21 },
  { image: 'ingredients/cherry-tomato', x: 101, y: 8, size: 14 },
  { image: 'ingredients/garlic', x: -9, y: 74, size: 14 },
  { image: 'ingredients/cherry-tomato', x: -20, y: 46, size: 12 },
  { image: 'ingredients/tomato-slice', x: 99, y: 72, size: 18 },
  { image: 'ingredients/basil', x: 104, y: 40, size: 17 },
];

/** Centre of each pizza around the closing headline, in the order of the menu. */
export const CLOSING_RING: readonly { wide: Placement; compact: Placement }[] = [
  { wide: { x: 1, y: 50 }, compact: { x: -2, y: 30 } },
  { wide: { x: 21, y: 3 }, compact: { x: 24, y: 5 } },
  { wide: { x: 79, y: 3 }, compact: { x: 86, y: 7 } },
  { wide: { x: 99, y: 50 }, compact: { x: 102, y: 72 } },
  { wide: { x: 79, y: 97 }, compact: { x: 78, y: 95 } },
  { wide: { x: 21, y: 97 }, compact: { x: 12, y: 90 } },
];
