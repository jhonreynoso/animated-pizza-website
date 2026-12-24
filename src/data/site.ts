interface NavLink {
  label: string;
  /** Anchor of a section on this page. */
  href: `#${string}`;
}

export const SITE = {
  name: 'Brasa',
  /** Browser tab title, also read by screen readers as the main heading of the page. */
  title: 'Brasa, pizza a la leña',
  /** Text shown by search engines and when the link is shared. */
  description:
    'Demo de página web animada para una pizzería inventada. Portada con una pizza gigante que gira y cambia con una ola de salsa, carta horizontal cuyos fondos se encogen en un círculo, porción que estira hilos de queso, armador de pizza con toppings que caen y el proceso de la masa al horno. Hecha con GSAP.',
  language: 'es',
  locale: 'es_DO',
  /** Written before every price. */
  currencyPrefix: 'RD$',
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Carta', href: '#menu' },
  { label: 'Proceso', href: '#process' },
];

/** Highlighted button at the end of the navigation. */
export const NAV_ACTION: NavLink = { label: 'Pedir', href: '#builder' };
