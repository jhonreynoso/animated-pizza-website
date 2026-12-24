import type { Pizza } from '../data/pizzas';
import { getPizza } from '../data/pizzas';
import { CRAVINGS } from '../data/sections';
import { formatPrice } from '../lib/format';
import { toClipPath, wavyOutline } from '../lib/outline';
import { getRef, getRefs, getSection, itemAt, setPressed } from './shared/dom';
import { canHover, prefersReducedMotion } from './shared/environment';
import { gsap } from './shared/gsap';
import { requestPizza } from './shared/pizza-request';
import { applyPizzaColors, applyPizzaTexture } from './shared/pizza-theme';

/** Extra radius so the waves of the edge also leave the section. */
const COVER_MARGIN = 1.15;

/** Opens the new background from the plate, over the old ones, and then removes them. */
function openBackdrop(
  section: HTMLElement,
  plate: HTMLElement,
  backdrop: HTMLElement,
  startPhase: number,
): void {
  const oldBackdrops = getRefs(section, 'backdrop').filter((other) => other !== backdrop);
  const sectionBox = section.getBoundingClientRect();
  const plateBox = plate.getBoundingClientRect();
  const center = {
    x: plateBox.x - sectionBox.x + plateBox.width / 2,
    y: plateBox.y - sectionBox.y + plateBox.height / 2,
  };
  const fullRadius = Math.hypot(sectionBox.width, sectionBox.height) * COVER_MARGIN;
  const opening = { progress: 0 };
  gsap.to(opening, {
    progress: 1,
    duration: 0.8,
    ease: 'power2.in',
    onUpdate: () => {
      const radius = opening.progress * fullRadius;
      const phase = opening.progress * 4 + startPhase;
      backdrop.style.clipPath = toClipPath(wavyOutline({ center, radius, phase }));
    },
    onComplete: () => {
      backdrop.style.clipPath = '';
      for (const old of oldBackdrops) old.remove();
    },
  });
}

function swapPhotos(photos: HTMLElement[], photo: HTMLElement): void {
  const others = photos.filter((other) => other !== photo);
  gsap.killTweensOf(photos);
  gsap.to(others, {
    scale: 0.3,
    rotation: 120,
    opacity: 0,
    duration: 0.35,
    ease: 'power2.in',
  });
  gsap.set(others, { zIndex: 0 });
  gsap.set(photo, { zIndex: 1, opacity: 1 });
  gsap.fromTo(
    photo,
    { scale: 0.2, rotation: -220 },
    { scale: 1, rotation: 0, duration: 0.85, ease: 'back.out(1.3)' },
  );
}

/** List of giant words: each one changes the pizza and the colours of the section. */
export function initCravings(): void {
  const section = getSection('cravings');
  const plate = getRef(section, 'plate');
  const photos = getRefs(section, 'photo');
  const words = getRefs(section, 'word');
  const name = getRef(section, 'name');
  const price = getRef(section, 'price');
  let activeIndex = 0;

  const addBackdrop = (pizza: Pizza): HTMLElement => {
    const last = itemAt(getRefs(section, 'backdrop').slice(-1), 0);
    const backdrop = last.cloneNode() as HTMLElement;
    applyPizzaColors(backdrop, pizza);
    applyPizzaTexture(backdrop, pizza);
    if (prefersReducedMotion) {
      last.replaceWith(backdrop);
    } else {
      backdrop.style.clipPath = 'circle(0)';
      last.after(backdrop);
    }
    return backdrop;
  };

  const show = (index: number) => {
    if (index === activeIndex) return;
    activeIndex = index;
    const pizza = getPizza(itemAt(CRAVINGS, index).pizzaId);
    words.forEach((word, i) => {
      setPressed(word, i === index);
    });
    section.style.setProperty('--craving-text', pizza.colors.text);
    name.textContent = pizza.name;
    price.textContent = formatPrice(pizza.price);

    const backdrop = addBackdrop(pizza);
    const photo = itemAt(photos, index);
    if (prefersReducedMotion) {
      gsap.set(photos, { opacity: 0 });
      gsap.set(photo, { opacity: 1 });
      return;
    }
    openBackdrop(section, plate, backdrop, index);
    swapPhotos(photos, photo);
    gsap.fromTo(
      [name, price],
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, delay: 0.2 },
    );
  };

  words.forEach((word, i) => {
    const showThis = () => {
      show(i);
    };
    word.addEventListener('click', showThis);
    word.addEventListener('focus', showThis);
    if (canHover) word.addEventListener('pointerenter', showThis);
  });
  getRef(section, 'show').addEventListener('click', () => {
    requestPizza(itemAt(CRAVINGS, activeIndex).pizzaId);
  });
  applyPizzaTexture(getRef(section, 'backdrop'), getPizza(CRAVINGS[0].pizzaId));
}
