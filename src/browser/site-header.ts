class IgniSiteHeader extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    this.listeners?.abort();
    this.listeners = new AbortController();
    const update = () => this.toggleAttribute('data-scrolled', window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true, signal: this.listeners.signal });
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

customElements.define('igni-site-header', IgniSiteHeader);
