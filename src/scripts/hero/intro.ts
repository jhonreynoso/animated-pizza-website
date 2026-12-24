import { itemAt } from '../shared/dom';
import { gsap } from '../shared/gsap';
import type { HeaderElements } from '../header';
import type { HeroElements } from './elements';
import { getIngredientFlight } from './ingredient-flight';
import type { SauceCanvas } from './sauce-canvas';
import type { Spin } from './spin';

/** The intro starts even if the font or the first photo have not arrived by then. */
const MAX_WAIT_MS = 1500;
/** Visitors who are already scrolling do not have to wait for the intro. */
const SKIP_SCROLL_PX = 40;

interface IntroOptions {
  header: HeaderElements;
  spin: Spin;
  sauce: SauceCanvas;
}

export async function waitForFirstPaint({ photos }: HeroElements): Promise<void> {
  const photo = itemAt(photos, 0);
  const assets = Promise.allSettled([
    document.fonts.load('80px Anton'),
    photo instanceof HTMLImageElement ? photo.decode() : undefined,
  ]);
  const timeout = new Promise((resolve) => {
    setTimeout(resolve, MAX_WAIT_MS);
  });
  await Promise.race([assets, timeout]);
}

/** Movement that takes the giant brand name to the logo in the navigation. */
function getLogoFlight(brand: HTMLElement, logo: HTMLElement) {
  const from = brand.getBoundingClientRect();
  const to = logo.getBoundingClientRect();
  return { x: to.left - from.left, y: to.top - from.top, scale: to.height / from.height };
}

function animateScene(
  timeline: gsap.core.Timeline,
  { night, sauceCanvas, pizza, ingredients }: HeroElements,
  { spin, sauce }: IntroOptions,
): void {
  const flight = getIngredientFlight(ingredients, pizza);
  const ribbon = { progress: 0 };
  timeline
    .fromTo(pizza, { yPercent: 75 }, { yPercent: 36, duration: 0.6, ease: 'power3.out' }, 0)
    .fromTo(
      flight.pieces,
      { x: flight.x, y: flight.y, scale: 0.15, rotation: -160 },
      { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.85, stagger: 0.03, ease: 'back.out(1.3)' },
      0.25,
    )
    .to(
      ribbon,
      {
        progress: 1,
        duration: 1.15,
        ease: 'power1.inOut',
        onUpdate: () => {
          sauce.drawRibbon(ribbon.progress);
        },
      },
      0.8,
    )
    .to(pizza, { yPercent: 0, duration: 1, ease: 'power3.inOut' }, 0.85)
    .from(spin, { boostDeg: -260, duration: 1.9, ease: 'power2.out' }, 0)
    .set(night, { visibility: 'hidden' }, 1.95)
    .to(sauceCanvas, { opacity: 0, duration: 0.35 }, 1.95)
    .call(sauce.clear, [], 2.3)
    .set(sauceCanvas, { opacity: 1 }, 2.3);
}

function animateTexts(
  timeline: gsap.core.Timeline,
  elements: HeroElements,
  { logo, links }: HeaderElements,
): void {
  const { brand, words, detailsAndControls, orbit } = elements;
  timeline
    .set([logo, ...links, ...detailsAndControls, orbit], { opacity: 0 }, 0)
    .from(brand, { opacity: 0, duration: 0.35 }, 0)
    .to(brand, { ...getLogoFlight(brand, logo), duration: 0.8, ease: 'power3.inOut' }, 1.05)
    .set(brand, { visibility: 'hidden' }, 1.86)
    .set(logo, { opacity: 1 }, 1.86)
    .from(
      itemAt(words.children, 0).children,
      {
        y: () => words.offsetHeight * 1.02,
        duration: 0.7,
        stagger: 0.075,
        ease: 'power4.out',
      },
      1.6,
    )
    .to([...links, orbit], { opacity: 1, duration: 0.4 }, 2)
    .fromTo(
      detailsAndControls,
      { y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
      2.05,
    );
}

/** A dark kitchen, the brand in giant letters and a ribbon of sauce that paints the hero. */
export function createIntro(elements: HeroElements, options: IntroOptions): gsap.core.Timeline {
  gsap.set([elements.night, elements.brand], { visibility: 'visible' });
  const timeline = gsap.timeline();
  animateTexts(timeline, elements, options.header);
  animateScene(timeline, elements, options);
  return timeline;
}

export function skipIntroOnScroll(intro: gsap.core.Timeline): void {
  const skip = () => {
    if (window.scrollY <= SKIP_SCROLL_PX) return;
    window.removeEventListener('scroll', skip);
    intro.progress(1);
  };
  window.addEventListener('scroll', skip, { passive: true });
  skip();
}
