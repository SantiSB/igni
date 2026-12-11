class IgniPanelPicker extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const controls = this.querySelector<HTMLElement>('[data-panel-controls]');
    if (!controls) return;

    const buttons = [...controls.querySelectorAll<HTMLButtonElement>('button[aria-controls]')];
    const choices = buttons.flatMap((button) => {
      const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
      return panel && this.contains(panel) ? [{ button, panel }] : [];
    });
    if (choices.length < 2) return;

    this.listeners?.abort();
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const status = this.querySelector('[data-panel-status]');

    const select = (id: string, announce = false) => {
      for (const { button, panel } of choices) {
        const active = panel.id === id;
        panel.hidden = !active;
        panel.toggleAttribute('data-panel-revealed', active && announce);
        button.setAttribute('aria-pressed', String(active));
        if (active && announce && status) {
          status.textContent = panel.querySelector('[data-panel-title]')?.textContent?.trim() ?? '';
        }
      }
    };
    const selectHash = () => {
      const id = location.hash.slice(1);
      if (choices.some(({ panel }) => panel.id === id)) select(id);
    };

    for (const { button, panel } of choices) {
      button.addEventListener('click', () => {
        if (panel.hidden) select(panel.id, true);
      }, { signal });
    }
    window.addEventListener('hashchange', selectHash, { signal });
    document.addEventListener('astro:page-load', selectHash, { signal });

    select(choices[0].panel.id);
    selectHash();
    controls.hidden = false;
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

customElements.define('igni-panel-picker', IgniPanelPicker);
