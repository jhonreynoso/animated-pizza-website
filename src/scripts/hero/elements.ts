import { getRef, getRefs, getSection } from '../shared/dom';

export function getHeroElements() {
  const root = getSection('hero');
  return {
    root,
    /** Dark kitchen seen only during the intro. */
    night: getRef(root, 'night'),
    sauceCanvas: getRef(root, 'sauce', HTMLCanvasElement),
    brand: getRef(root, 'brand'),
    words: getRef(root, 'words'),
    ingredients: getRef(root, 'ingredients'),
    zoom: getRef(root, 'zoom'),
    pizza: getRef(root, 'pizza'),
    disc: getRef(root, 'disc'),
    photos: getRefs(root, 'photo'),
    blurs: getRefs(root, 'blur'),
    orbit: getRef(root, 'orbit', SVGSVGElement),
    arc: getRef(root, 'arc', SVGPathElement),
    arcDot: getRef(root, 'arc-dot', SVGGElement),
    info: getRef(root, 'info'),
    side: getRef(root, 'side'),
    /** Texts that screen readers announce when the visitor changes the pizza. */
    announcement: getRef(root, 'announcement'),
    previousButton: getRef(root, 'previous', HTMLButtonElement),
    nextButton: getRef(root, 'next', HTMLButtonElement),
    autoplayButton: getRef(root, 'autoplay', HTMLButtonElement),
    thumbnails: getRefs(root, 'thumbnail'),
    /** Everything about the pizza that changes with it, in reading order. */
    details: [...root.querySelectorAll<HTMLElement>('[data-hero-detail]')],
    /** The details and the buttons, in reading order. */
    detailsAndControls: [
      ...root.querySelectorAll<HTMLElement>('[data-hero-detail], [data-hero-control]'),
    ],
    cream: getRef(root, 'cream'),
  };
}

export type HeroElements = ReturnType<typeof getHeroElements>;
