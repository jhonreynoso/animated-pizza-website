import type { Pizza } from '../../data/pizzas';
import { cloneTemplate, itemAt } from '../shared/dom';
import { gsap } from '../shared/gsap';
import type { HeroElements } from './elements';
import { getIngredientFlight } from './ingredient-flight';
import { showPizzaDetails } from './pizza-details';
import type { SauceCanvas } from './sauce-canvas';
import type { Spin } from './spin';

/** The timeline below is written at a comfortable pace and played a little faster. */
const PLAYBACK_SPEED = 1.3;
/** The background, colours and texts change here, while the sauce covers the screen. */
const COVERED_AT_SEC = 0.53;
const SPIN_DEG = 400;

export interface PizzaChange {
  from: number;
  to: number;
  pizza: Pizza;
}

interface HeroLayers {
  oldWord: Element;
  newWord: HTMLElement;
  oldIngredients: Element;
  newIngredients: HTMLElement;
}

/** Adds the word and the ingredients of a pizza next to the ones already there. */
export function addPizzaLayers(
  { root, words, ingredients }: HeroElements,
  { id }: Pizza,
): HeroLayers {
  const layers = {
    oldWord: itemAt(words.children, words.children.length - 1),
    newWord: cloneTemplate(root, `word-${id}`),
    oldIngredients: itemAt(ingredients.children, ingredients.children.length - 1),
    newIngredients: cloneTemplate(root, `ingredients-${id}`),
  };
  words.append(layers.newWord);
  ingredients.append(layers.newIngredients);
  return layers;
}

function animateOldLayers(
  timeline: gsap.core.Timeline,
  { pizza, details }: HeroElements,
  { oldWord, oldIngredients }: HeroLayers,
): void {
  const flight = getIngredientFlight(oldIngredients, pizza);
  timeline
    .to(oldWord.children, { yPercent: -118, duration: 0.3, stagger: 0.032, ease: 'power2.in' }, 0)
    .to(details, { opacity: 0, y: -14, duration: 0.2, stagger: 0.02 }, 0)
    .to(
      flight.pieces,
      { x: flight.x, y: flight.y, scale: 0.3, duration: 0.4, stagger: 0.012, ease: 'power2.in' },
      0,
    );
}

/** Speeds up the pizza until it blurs, and swaps one photo for the other behind the blur. */
function animatePizza(
  timeline: gsap.core.Timeline,
  { pizza, photos, blurs }: HeroElements,
  { from, to }: PizzaChange,
  spin: Spin,
): void {
  const [oldPhoto, newPhoto] = [itemAt(photos, from), itemAt(photos, to)];
  const [oldBlur, newBlur] = [itemAt(blurs, from), itemAt(blurs, to)];
  timeline
    .to(spin, { boostDeg: `+=${SPIN_DEG}`, duration: 1.25, ease: 'power2.inOut' }, 0)
    .to(pizza, { scale: 0.93, duration: 0.45, ease: 'sine.inOut' }, 0.05)
    .to(pizza, { scale: 1, duration: 0.6, ease: 'back.out(2)' }, 0.5)
    .to(oldBlur, { opacity: 1, duration: 0.18 }, 0.22)
    .to(newBlur, { opacity: 1, duration: 0.2 }, 0.46)
    .set(newPhoto, { opacity: 1 }, 0.66)
    .set([oldBlur, oldPhoto], { opacity: 0 }, 0.67)
    .to(newBlur, { opacity: 0, duration: 0.24 }, 0.72);
}

function animateSauce(timeline: gsap.core.Timeline, sauce: SauceCanvas, { to }: PizzaChange): void {
  const wave = { cover: 0, opening: 0 };
  const onUpdate = () => {
    // Each pizza starts from another phase, so no two waves look the same.
    const phase = (to + 1) * 0.4 + wave.cover * 0.5 + wave.opening * 0.4;
    sauce.drawWave({ ...wave, phase });
  };
  timeline
    .to(wave, { cover: 1, duration: 0.46, ease: 'power1.in', onUpdate }, 0.06)
    .to(wave, { opening: 1, duration: 0.5, ease: 'power2.in', onUpdate }, COVERED_AT_SEC);
}

function animateNewLayers(
  timeline: gsap.core.Timeline,
  { pizza, words, details }: HeroElements,
  { newWord, newIngredients }: HeroLayers,
): void {
  const flight = getIngredientFlight(newIngredients, pizza);
  gsap.set(newIngredients, { visibility: 'hidden' });
  timeline
    .from(
      newWord.children,
      {
        y: () => words.offsetHeight * 1.02,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power3.out',
      },
      0.56,
    )
    .fromTo(
      flight.pieces,
      { x: flight.x, y: flight.y, scale: 0.2, rotation: -140 },
      {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.75,
        stagger: 0.022,
        ease: 'back.out(1.25)',
      },
      0.6,
    )
    .set(newIngredients, { visibility: 'visible' }, 0.6)
    .fromTo(
      details,
      { y: 18 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, immediateRender: false },
      0.85,
    );
}

interface TransitionTools {
  spin: Spin;
  sauce: SauceCanvas;
  onComplete: () => void;
}

export function playTransition(
  elements: HeroElements,
  change: PizzaChange,
  { spin, sauce, onComplete }: TransitionTools,
): gsap.core.Timeline {
  const layers = addPizzaLayers(elements, change.pizza);
  const timeline = gsap.timeline({
    onComplete: () => {
      sauce.clear();
      layers.oldWord.remove();
      layers.oldIngredients.remove();
      onComplete();
    },
  });
  animateOldLayers(timeline, elements, layers);
  animatePizza(timeline, elements, change, spin);
  timeline.add(() => {
    showPizzaDetails(elements, change.pizza, change.to);
  }, COVERED_AT_SEC);
  animateSauce(timeline, sauce, change);
  animateNewLayers(timeline, elements, layers);
  return timeline.timeScale(PLAYBACK_SPEED);
}
