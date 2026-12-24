import type { Pizza } from '../../data/pizzas';
import { formatOrdinal, formatPrice } from '../../lib/format';
import { getRef, getRefs, itemAt, setPressed } from '../shared/dom';
import { applyPizzaColors, applyPizzaTexture } from '../shared/pizza-theme';
import type { HeroElements } from './elements';

/** Writes the texts and paints the page with the colours of the pizza. */
export function showPizzaDetails(
  { root, pizza }: HeroElements,
  details: Pizza,
  index: number,
): void {
  // The navigation sits over the hero, so the colours go on the whole document.
  applyPizzaColors(document.documentElement, details);
  applyPizzaTexture(getRef(root, 'backdrop'), details);

  getRef(root, 'ordinal').textContent = formatOrdinal(index);
  getRef(root, 'name').textContent = details.name;
  getRef(root, 'description').textContent = details.description;
  getRef(root, 'price').textContent = formatPrice(details.price);
  getRefs(root, 'fact').forEach((fact, i) => {
    fact.textContent = itemAt(details.facts, i);
  });
  pizza.setAttribute('aria-label', `${details.name}, vista desde arriba`);
}

export function markThumbnail({ thumbnails }: HeroElements, activeIndex: number): void {
  thumbnails.forEach((button, i) => {
    setPressed(button, i === activeIndex);
  });
}
