/** A setting with more than two choices. Each has a button of its own, so that a tap does what the button says. */
export class Selector<T extends string> {
  private readonly buttons: readonly (readonly [T, HTMLButtonElement])[]

  /** `names` are what the buttons say, in their order. */
  constructor(row: HTMLElement, names: Readonly<Record<T, string>>, choose: (choice: T) => void) {
    this.buttons = (Object.keys(names) as T[]).map(choice => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = names[choice]
      button.addEventListener('click', () => choose(choice))
      return [choice, button]
    })
    row.querySelector('i')!.append(...this.buttons.map(([, button]) => button))
  }

  show(chosen: T): void {
    for (const [choice, button] of this.buttons) button.setAttribute('aria-pressed', String(choice === chosen))
  }
}
