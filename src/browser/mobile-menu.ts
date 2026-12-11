class IgniMobileMenu extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const menu = this.querySelector('details');
    if (!menu) return;

    this.listeners = new AbortController();
    const { signal } = this.listeners;

    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.open) return;

      menu.open = false;
      menu.querySelector('summary')?.focus();
    }, { signal });

    menu.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('nav a')) menu.open = false;
    }, { signal });
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

customElements.define('igni-mobile-menu', IgniMobileMenu);
