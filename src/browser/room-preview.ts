class IgniRoomPreview extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const controls = this.querySelector<HTMLElement>('.room-choices');
    if (!controls) return;

    this.listeners?.abort();
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const buttons = [...controls.querySelectorAll('button')];
    const panels = [...this.querySelectorAll<HTMLElement>('figure.room')];
    const status = this.querySelector<HTMLElement>('[data-room-status]');

    for (const [index, button] of buttons.entries()) {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        for (const [position, panel] of panels.entries()) {
          const selected = index === position;
          panel.hidden = !selected;
          panel.toggleAttribute('data-revealed', selected);
          buttons[position].setAttribute('aria-pressed', String(selected));
        }
        if (status) status.textContent = panels[index].querySelector('figcaption')?.textContent ?? '';
      }, { signal });
    }
    controls.hidden = false;
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

customElements.define('igni-room-preview', IgniRoomPreview);
