import { SITE } from '../data/site';

export function formatPrice(amount: number): string {
  return `${SITE.currencyPrefix} ${amount}`;
}

/** Position in a list as shown on screen: the first item is "01". */
export function formatOrdinal(index: number): string {
  return String(index + 1).padStart(2, '0');
}
