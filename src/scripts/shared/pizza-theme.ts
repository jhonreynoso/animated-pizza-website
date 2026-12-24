import type { Pizza } from '../../data/pizzas';
import { PIZZAS } from '../../data/pizzas';
import { getColorVariables, getTextureVariables } from '../../lib/pizza-theme';
import { createTexturePixels } from '../../lib/texture';
import { getCanvasContext, setStyleVariables } from './dom';

const TEXTURE_WIDTH_PX = 320;
const TEXTURE_HEIGHT_PX = 200;
const SEED_STEP = 13;

const textureUrls = new Map<string, string>();

function paintTexture(pizza: Pizza): string {
  const canvas = document.createElement('canvas');
  canvas.width = TEXTURE_WIDTH_PX;
  canvas.height = TEXTURE_HEIGHT_PX;
  const seed = PIZZAS.findIndex(({ id }) => id === pizza.id) * SEED_STEP;
  const pixels = createTexturePixels(pizza.texture.kind, seed, canvas.width, canvas.height);
  getCanvasContext(canvas).putImageData(new ImageData(pixels, canvas.width), 0, 0);
  return `url(${canvas.toDataURL()})`;
}

/** Each texture is painted the first time it is needed and then reused. */
function getTextureUrl(pizza: Pizza): string {
  const url = textureUrls.get(pizza.id) ?? paintTexture(pizza);
  textureUrls.set(pizza.id, url);
  return url;
}

/** Colours the element and everything inside it. */
export function applyPizzaColors(element: HTMLElement, pizza: Pizza): void {
  setStyleVariables(element, getColorVariables(pizza.colors));
}

/** Sets the texture of a `PizzaBackdrop`. */
export function applyPizzaTexture(backdrop: HTMLElement, pizza: Pizza): void {
  setStyleVariables(backdrop, {
    ...getTextureVariables(pizza),
    '--texture-image': getTextureUrl(pizza),
  });
}
