import { getRef, getSection } from './shared/dom';
import { prefersReducedMotion } from './shared/environment';

/** Scroll at which the hero has stopped being the background of the navigation. */
const PILL_SCROLL_PX = 1230;
const PILL_SCROLL_STILL = 0.8;

export interface HeaderElements {
  logo: HTMLElement;
  links: HTMLElement[];
}

/** Turns the navigation into a dark pill once the hero is gone. */
export function initHeader(): HeaderElements {
  const header = getSection('header');
  const updatePill = () => {
    const limit = prefersReducedMotion ? window.innerHeight * PILL_SCROLL_STILL : PILL_SCROLL_PX;
    header.classList.toggle('is-pill', window.scrollY > limit);
  };
  window.addEventListener('scroll', updatePill, { passive: true });
  updatePill();
  return { logo: getRef(header, 'logo'), links: [...header.querySelectorAll('a')] };
}
