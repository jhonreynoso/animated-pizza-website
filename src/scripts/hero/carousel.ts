import { PIZZAS } from '../../data/pizzas';
import { itemAt } from '../shared/dom';
import { prefersReducedMotion } from '../shared/environment';
import type { Autoplay } from './autoplay';
import { createAutoplay, isAtHeroTop } from './autoplay';
import type { HeroElements } from './elements';
import { markThumbnail, showPizzaDetails } from './pizza-details';
import type { SauceCanvas } from './sauce-canvas';
import type { Spin } from './spin';
import { addPizzaLayers, playTransition } from './transition';

/** Speed of the running animation when the visitor asks for another pizza before it ends. */
const HURRY_SPEED = 2.2;
/** With less than this left to play, the running animation simply jumps to its end. */
const SKIPPABLE_SEC = 0.6;

export interface Carousel {
  /** Shows a pizza chosen by the visitor, which also stops autoplay. */
  pick: (index: number) => void;
  /** Takes over the opening animation: picks made during it wait for its end. */
  startWith: (intro: gsap.core.Timeline) => void;
}

function wrapIndex(index: number): number {
  return (index + PIZZAS.length) % PIZZAS.length;
}

/** Without animation: swaps everything at once. */
function swapPizza(elements: HeroElements, from: number, to: number): void {
  const pizza = itemAt(PIZZAS, to);
  const { oldWord, oldIngredients } = addPizzaLayers(elements, pizza);
  oldWord.remove();
  oldIngredients.remove();
  itemAt(elements.photos, from).style.opacity = '0';
  itemAt(elements.photos, to).style.opacity = '1';
  showPizzaDetails(elements, pizza, to);
}

export function createCarousel(
  elements: HeroElements,
  { spin, sauce }: { spin: Spin; sauce: SauceCanvas },
): Carousel {
  let currentIndex = 0;
  let queuedIndex: number | null = null;
  let running: gsap.core.Timeline | null = null;
  // Until the intro ends, picks are only remembered.
  let isReady = prefersReducedMotion;

  const goTo = (requestedIndex: number) => {
    const index = wrapIndex(requestedIndex);
    if (running || !isReady) {
      queuedIndex = index;
      hurryRunning();
      return;
    }
    if (index === currentIndex) return;
    const from = currentIndex;
    currentIndex = index;
    markThumbnail(elements, index);
    autoplay.reset();
    if (prefersReducedMotion) {
      swapPizza(elements, from, index);
      settle();
      return;
    }
    const change = { from, to: index, pizza: itemAt(PIZZAS, index) };
    running = playTransition(elements, change, { spin, sauce, onComplete: settle });
  };

  const hurryRunning = () => {
    if (!running) return;
    if (running.duration() - running.time() < SKIPPABLE_SEC) running.progress(1);
    else running.timeScale(HURRY_SPEED);
  };

  /** After any animation: goes on with the last pick, or waits for the next pizza. */
  const settle = () => {
    running = null;
    isReady = true;
    const nextIndex = queuedIndex;
    queuedIndex = null;
    if (nextIndex !== null && nextIndex !== currentIndex) goTo(nextIndex);
    else autoplay.restart();
  };

  const autoplay: Autoplay = createAutoplay(elements, {
    canCount: () => isReady && !running,
    onElapsed: () => {
      goTo(currentIndex + 1);
    },
  });

  const pick = (index: number) => {
    autoplay.setOn(false);
    goTo(index);
  };
  bindControls(elements, pick, () => queuedIndex ?? currentIndex);

  return {
    pick,
    startWith: (intro) => {
      running = intro;
      intro.eventCallback('onComplete', settle);
      if (queuedIndex !== null) hurryRunning();
    },
  };
}

function bindControls(
  { nextButton, previousButton, thumbnails }: HeroElements,
  pick: (index: number) => void,
  getTargetIndex: () => number,
): void {
  const step = (direction: 1 | -1) => {
    pick(getTargetIndex() + direction);
  };
  nextButton.addEventListener('click', () => {
    step(1);
  });
  previousButton.addEventListener('click', () => {
    step(-1);
  });
  thumbnails.forEach((button, i) => {
    button.addEventListener('click', () => {
      pick(i);
    });
  });
  window.addEventListener('keydown', ({ key }) => {
    if (!isAtHeroTop()) return;
    if (key === 'ArrowRight') step(1);
    if (key === 'ArrowLeft') step(-1);
  });
}
