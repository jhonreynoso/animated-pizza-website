/** Lets any section ask the hero to show a pizza, without knowing how the hero works. */
const EVENT_NAME = 'pizza-request';

export function requestPizza(pizzaId: string): void {
  document.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: pizzaId }));
}

export function onPizzaRequest(listener: (pizzaId: string) => void): void {
  document.addEventListener(EVENT_NAME, (event) => {
    if (event instanceof CustomEvent && typeof event.detail === 'string') listener(event.detail);
  });
}
