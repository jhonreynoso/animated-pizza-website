import type { Point } from '../../lib/math';
import {
  getCoverClipPath,
  getPanelOffset,
  getRevealProgress,
  isPanelNear,
} from '../../lib/menu-panel';
import { getRef, getRefs, getSection } from '../shared/dom';
import { isCompact, prefersReducedMotion, WIDE_QUERY } from '../shared/environment';
import { gsap, REFRESH_PRIORITY } from '../shared/gsap';
import { requestPizza } from '../shared/pizza-request';

/** Turn of the pizza for each screen the panel travels. */
const PIZZA_TURN_DEG = 210;
/** Panels copied into the hero: the introduction and the first pizza. */
const PREVIEW_COUNT = 2;
/** Vertical scroll needed for each pixel the track moves sideways. */
const SCROLL_RATIO = 1.15;

interface MenuPanel {
  left: number;
  width: number;
  pizzaCenter: Point;
  cover: HTMLElement;
  pizza: HTMLElement;
  ingredients: HTMLElement[];
}

function measurePanel(panel: HTMLElement): MenuPanel {
  const pizza = getRef(panel, 'panel-pizza');
  return {
    left: panel.offsetLeft,
    width: panel.offsetWidth,
    pizzaCenter: {
      x: pizza.offsetLeft + pizza.offsetWidth / 2,
      y: pizza.offsetTop + pizza.offsetHeight / 2,
    },
    cover: getRef(panel, 'panel-cover'),
    pizza,
    ingredients: getRefs(panel, 'panel-ingredient'),
  };
}

function floatIngredient(ingredient: HTMLElement, index: number, offset: number): void {
  const x = offset * (60 + index * 70);
  const y = Math.sin(offset * 3 + index) * 18;
  const rotation = offset * (index % 2 === 0 ? 120 : -90);
  ingredient.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rotation.toFixed(1)}deg)`;
}

function paintPanel(panel: MenuPanel, scrollX: number): void {
  const offset = getPanelOffset(panel, scrollX, window.innerWidth);
  if (!isPanelNear(offset)) return;
  const progress = getRevealProgress(offset, isCompact());
  panel.cover.style.clipPath = getCoverClipPath(panel.pizzaCenter, progress);
  panel.cover.style.visibility = progress < 1 ? '' : 'hidden';
  panel.pizza.style.transform = `rotate(${(-offset * PIZZA_TURN_DEG).toFixed(2)}deg)`;
  panel.ingredients.forEach((ingredient, i) => {
    floatIngredient(ingredient, i, offset);
  });
}

interface MenuTrack {
  measure: () => void;
  paint: (scrollX: number) => void;
}

function createMenuTrack(track: HTMLElement): MenuTrack {
  const elements = getRefs(track, 'panel');
  let panels: MenuPanel[] = [];
  return {
    measure: () => {
      panels = elements.map(measurePanel);
    },
    paint: (scrollX) => {
      for (const panel of panels) paintPanel(panel, scrollX);
    },
  };
}

/** On wide screens the menu is pinned and the vertical scroll moves it sideways. */
function scrollSideways(section: HTMLElement, track: HTMLElement, { measure, paint }: MenuTrack) {
  const getDistance = () => track.scrollWidth - window.innerWidth;
  const scroll = { x: 0 };
  gsap.to(scroll, {
    x: getDistance,
    ease: 'none',
    onUpdate: () => {
      track.style.transform = `translateX(${-scroll.x}px)`;
      paint(scroll.x);
    },
    scrollTrigger: {
      trigger: section,
      pin: true,
      scrub: 0.6,
      end: () => `+=${getDistance() * SCROLL_RATIO}`,
      invalidateOnRefresh: true,
      refreshPriority: REFRESH_PRIORITY.menu,
      onRefresh: () => {
        measure();
        paint(scroll.x);
      },
    },
  });
  return () => {
    track.style.transform = '';
    measure();
    paint(section.scrollLeft);
  };
}

function createPreview(track: HTMLElement): Node[] {
  return [...track.children].slice(0, PREVIEW_COUNT).map((panel) => panel.cloneNode(true));
}

export function initMenu(): { createPreview: () => Node[] } {
  const section = getSection('menu');
  const track = getRef(section, 'track');
  const menuTrack = createMenuTrack(track);

  menuTrack.measure();
  menuTrack.paint(0);
  // On phones, and without animations, the menu is swiped sideways.
  section.addEventListener(
    'scroll',
    () => {
      menuTrack.paint(section.scrollLeft);
    },
    { passive: true },
  );
  window.addEventListener('resize', () => {
    // On wide screens ScrollTrigger already measures again.
    if (!isCompact() && !prefersReducedMotion) return;
    menuTrack.measure();
    menuTrack.paint(section.scrollLeft);
  });
  for (const panel of getRefs(track, 'panel')) {
    getRef(panel, 'show').addEventListener('click', () => {
      requestPizza(panel.dataset.pizza ?? '');
    });
  }
  if (!prefersReducedMotion) {
    gsap.matchMedia().add(WIDE_QUERY, () => scrollSideways(section, track, menuTrack));
  }
  return { createPreview: () => createPreview(track) };
}
