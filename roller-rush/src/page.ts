/** A part of the page that is always there. */
export function element<E extends Element = HTMLElement>(selector: string): E {
  return document.querySelector<E>(selector)!
}
