import type { Topping } from '../../data/builder';
import { cloneTemplate, getRef } from '../shared/dom';
import { prefersReducedMotion } from '../shared/environment';
import { gsap } from '../shared/gsap';

const PIECE_DELAY_SEC = 0.045;
const FALL_SEC = 0.55;

export interface ToppingPiles {
  has: (topping: Topping) => boolean;
  drop: (topping: Topping, delaySec?: number) => void;
  remove: (topping: Topping) => void;
}

function animateFall(pieces: Element[], delaySec: number): void {
  gsap.fromTo(
    pieces,
    {
      y: () => -window.innerHeight * 0.55,
      scale: 1.9,
      rotation: (i: number) => (i % 2 === 0 ? -140 : 120),
      opacity: 0,
    },
    {
      y: 0,
      scale: 1,
      rotation: 0,
      duration: FALL_SEC,
      stagger: PIECE_DELAY_SEC,
      delay: delaySec,
      ease: 'power2.in',
    },
  );
  gsap.to(pieces, { opacity: 1, duration: 0.15, stagger: PIECE_DELAY_SEC, delay: delaySec });
  // Small bounce on landing. It goes on the photo because the piece is still moving.
  gsap.fromTo(
    pieces.map((piece) => piece.firstElementChild),
    { scale: 1 },
    {
      scale: 1.14,
      duration: 0.09,
      stagger: PIECE_DELAY_SEC,
      delay: delaySec + FALL_SEC,
      yoyo: true,
      repeat: 1,
    },
  );
}

function animateLeave(pieces: Element[], onComplete: () => void): void {
  gsap.killTweensOf(pieces);
  gsap.to(pieces, {
    x: (i: number) => (i % 2 === 0 ? -1 : 1) * window.innerWidth * 0.12,
    y: -90,
    scale: 0,
    rotation: 200,
    duration: 0.4,
    stagger: 0.02,
    ease: 'power2.in',
    onComplete,
  });
}

/** Toppings on the pizza of the builder. Each one is a pile of pieces that falls and leaves. */
export function createToppingPiles(section: HTMLElement): ToppingPiles {
  const container = getRef(section, 'piles');
  const piles = new Map<Topping, HTMLElement>();
  return {
    has: (topping) => piles.has(topping),
    drop: (topping, delaySec = 0) => {
      const pile = cloneTemplate(section, `pile-${topping.id}`);
      piles.set(topping, pile);
      container.append(pile);
      if (!prefersReducedMotion) animateFall([...pile.children], delaySec);
    },
    remove: (topping) => {
      const pile = piles.get(topping);
      if (!pile) return;
      piles.delete(topping);
      const discard = () => {
        pile.remove();
      };
      if (prefersReducedMotion) discard();
      else animateLeave([...pile.children], discard);
    },
  };
}
