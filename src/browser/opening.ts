const openingStorageKey = 'igni-opening-seen';

class IgniOpening extends HTMLElement {
  private listeners?: AbortController;
  private timeout?: number;

  connectedCallback() {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    try {
      if (sessionStorage.getItem(openingStorageKey)) return;
      sessionStorage.setItem(openingStorageKey, '1');
    } catch {
      // Leave the content immediately visible when the intro cannot be limited to one visit.
      return;
    }

    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const finish = () => {
      this.hidden = true;
      this.clearAnimation();
    };

    this.addEventListener('animationend', (event) => {
      if (event.target instanceof HTMLElement && event.target.hasAttribute('data-opening-end')) finish();
    }, { signal });

    motion.addEventListener('change', finish, { signal });
    document.addEventListener('pointerdown', finish, { capture: true, signal });
    document.addEventListener('keydown', finish, { capture: true, signal });
    document.addEventListener('astro:before-swap', finish, { signal });
    this.timeout = window.setTimeout(finish, 900);
    this.parentElement?.setAttribute('data-entering', '');
    this.hidden = false;
  }

  disconnectedCallback() {
    this.clearAnimation();
  }

  private clearAnimation() {
    this.listeners?.abort();
    window.clearTimeout(this.timeout);
  }
}

customElements.define('igni-opening', IgniOpening);
