import { toClipPath, wavyOutline } from '../../lib/outline';
import { prefersReducedMotion } from '../shared/environment';
import { gsap, REFRESH_PRIORITY } from '../shared/gsap';
import type { HeroElements } from './elements';

const SCROLL_LENGTH_PX = 1700;
/** The pizza ends slightly larger than the screen, so only toppings are visible. */
const ZOOM_MARGIN = 1.16;

function animateTexts(timeline: gsap.core.Timeline, elements: HeroElements): void {
  const { words, info, side, ingredients, orbit } = elements;
  timeline
    .to(words, { scale: 1.12, transformOrigin: '50% 60%', duration: 0.26 }, 0)
    .to(words, { opacity: 0, duration: 0.18 }, 0.08)
    .to(info, { x: -90, opacity: 0, duration: 0.18 }, 0.02)
    .to(side, { x: 90, opacity: 0, duration: 0.18 }, 0.02)
    .to(ingredients, { scale: 1.5, opacity: 0, transformOrigin: '50% 70%', duration: 0.26 }, 0.02)
    .to(orbit, { autoAlpha: 0, duration: 0.12 }, 0.02);
}

/** Moves the camera into the pizza. */
function animateZoom(timeline: gsap.core.Timeline, { root, zoom, pizza }: HeroElements): void {
  const getPizzaCenterY = () => pizza.offsetTop + pizza.offsetHeight / 2;
  const getScale = () =>
    (ZOOM_MARGIN * Math.hypot(window.innerWidth, root.offsetHeight)) / pizza.offsetWidth;
  timeline.to(
    zoom,
    {
      y: () => root.offsetHeight / 2 - getPizzaCenterY(),
      scale: getScale,
      transformOrigin: () => `50% ${getPizzaCenterY()}px`,
      duration: 0.62,
      ease: 'power1.in',
    },
    0.02,
  );
}

/** Pours a cream stain from the top left corner. It already shows the start of the menu. */
function animateCream(timeline: gsap.core.Timeline, { root, cream }: HeroElements): void {
  const stain = { progress: 0 };
  const drawStain = () => {
    if (stain.progress === 0) {
      cream.style.clipPath = 'circle(0)';
      return;
    }
    const width = window.innerWidth;
    const height = root.offsetHeight;
    const outline = wavyOutline({
      center: { x: width * 0.06, y: -height * 0.04 },
      radius: stain.progress * Math.hypot(width, height) * 1.22,
      phase: stain.progress * 4,
      waviness: 1.3,
    });
    cream.style.clipPath = toClipPath(outline);
  };
  timeline.to(stain, { progress: 1, duration: 0.36, ease: 'power1.in', onUpdate: drawStain }, 0.6);
}

/**
 * Leaving the hero. The menu waits right behind it, so when the stain covers the screen the real
 * menu takes its place and the change is not noticed.
 */
export function initHeroExit(elements: HeroElements, createMenuPreview: () => Node[]): void {
  if (prefersReducedMotion) return;
  const { root, cream } = elements;
  const fillCream = () => {
    cream.replaceChildren(...createMenuPreview());
  };
  fillCream();
  window.addEventListener('resize', fillCream);

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      pin: true,
      scrub: 0.5,
      end: `+=${SCROLL_LENGTH_PX}`,
      invalidateOnRefresh: true,
      refreshPriority: REFRESH_PRIORITY.heroExit,
      onToggle: ({ progress }) => {
        root.style.visibility = progress === 1 ? 'hidden' : '';
      },
    },
  });
  animateTexts(timeline, elements);
  animateZoom(timeline, elements);
  animateCream(timeline, elements);
}
