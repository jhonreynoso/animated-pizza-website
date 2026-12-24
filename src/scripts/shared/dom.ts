type ElementType<T extends Element> = abstract new () => T;

/**
 * Finds the element marked `data-ref="name"` inside a section. Throws when the markup and the
 * scripts no longer agree, instead of failing later with a confusing error.
 */
export function getRef(root: ParentNode, name: string): HTMLElement;
export function getRef<T extends Element>(root: ParentNode, name: string, type: ElementType<T>): T;
export function getRef(
  root: ParentNode,
  name: string,
  type: ElementType<Element> = HTMLElement,
): Element {
  const element = root.querySelector(`[data-ref="${name}"]`);
  if (!element) throw new Error(`Missing element: [data-ref="${name}"]`);
  if (!(element instanceof type)) throw new Error(`[data-ref="${name}"] is not a ${type.name}`);
  return element;
}

export function getRefs(root: ParentNode, name: string): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(`[data-ref="${name}"]`)];
}

export function getSection(name: string): HTMLElement {
  const section = document.querySelector<HTMLElement>(`[data-section="${name}"]`);
  if (!section) throw new Error(`Missing section: ${name}`);
  return section;
}

export function getCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser cannot draw on a canvas');
  return context;
}

/** Copies the only child of the `<template data-template="name">` found inside `root`. */
export function cloneTemplate(root: ParentNode, name: string): HTMLElement {
  const template = root.querySelector<HTMLTemplateElement>(`template[data-template="${name}"]`);
  const content = template?.content.firstElementChild;
  if (!content) throw new Error(`Missing or empty template: ${name}`);
  return document.importNode(content, true) as HTMLElement;
}

export function setPressed(button: Element, isPressed: boolean): void {
  button.setAttribute('aria-pressed', String(isPressed));
}

export function setStyleVariables(element: HTMLElement, variables: Record<string, string>): void {
  for (const [name, value] of Object.entries(variables)) element.style.setProperty(name, value);
}

/** Item at a position that is known to exist. */
export function itemAt<T>(items: ArrayLike<T>, index: number): T {
  const item = items[index];
  if (item === undefined) throw new Error(`No item at position ${index}`);
  return item;
}
