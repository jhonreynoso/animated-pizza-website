import { FIRST_PIZZA, PIZZAS } from '../../data/pizzas';
import { getRef } from '../shared/dom';
import { prefersReducedMotion, trackVisibility } from '../shared/environment';
import { onPizzaRequest } from '../shared/pizza-request';
import { applyPizzaTexture } from '../shared/pizza-theme';
import type { HeaderElements } from '../header';
import type { Carousel } from './carousel';
import { createCarousel } from './carousel';
import { getHeroElements } from './elements';
import { initHeroExit } from './exit';
import { createIntro, skipIntroOnScroll, waitForFirstPaint } from './intro';
import { initPointerDepth } from './pointer-depth';
import { createSauceCanvas } from './sauce-canvas';
import { initSpin } from './spin';
import { prepareSpinBlurs } from './spin-blur';

/** Time for the smooth scroll to bring the hero back before the pizza changes. */
const SCROLL_BACK_MS = 900;

function showRequestedPizzas(carousel: Carousel): void {
  onPizzaRequest((pizzaId) => {
    const index = PIZZAS.findIndex(({ id }) => id === pizzaId);
    if (index < 0) return;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setTimeout(
      () => {
        carousel.pick(index);
      },
      prefersReducedMotion ? 0 : SCROLL_BACK_MS,
    );
  });
}

interface HeroOptions {
  header: HeaderElements;
  /** Copies of the first panels of the menu, shown while the hero gives way to it. */
  createMenuPreview: () => Node[];
}

export function initHero({ header, createMenuPreview }: HeroOptions): void {
  const elements = getHeroElements();
  const spin = initSpin(elements, trackVisibility(elements.root));
  const sauce = createSauceCanvas(elements);
  const carousel = createCarousel(elements, { spin, sauce });

  applyPizzaTexture(getRef(elements.root, 'backdrop'), FIRST_PIZZA);
  showRequestedPizzas(carousel);
  initPointerDepth(elements);
  initHeroExit(elements, createMenuPreview);
  if (prefersReducedMotion) return;

  prepareSpinBlurs(elements);
  void waitForFirstPaint(elements).then(() => {
    const intro = createIntro(elements, { header, spin, sauce });
    carousel.startWith(intro);
    skipIntroOnScroll(intro);
  });
}
