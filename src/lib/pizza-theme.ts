import type { Pizza, PizzaColors } from '../data/pizzas';

/** CSS custom properties that carry the colours of a pizza. Components read them with `var()`. */
export function getColorVariables(colors: PizzaColors): Record<`--pizza-${string}`, string> {
  return {
    '--pizza-center': colors.center,
    '--pizza-edge': colors.edge,
    '--pizza-text': colors.text,
  };
}

export function getTextureVariables({ texture }: Pizza): Record<`--texture-${string}`, string> {
  return {
    '--texture-blend': texture.kind === 'embers' ? 'screen' : 'soft-light',
    '--texture-strength': String(texture.strength),
  };
}
