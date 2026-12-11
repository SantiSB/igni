class IgniHeroFilm extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const dialog = this.querySelector('dialog');
    const video = this.querySelector('video');
    const title = dialog?.querySelector('h2');
    if (!dialog || !video || !title || !dialog.showModal) return;

    this.listeners?.abort();
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    let trigger: HTMLAnchorElement | undefined;

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-house-film]');
      if (!link) return;

      event.preventDefault();
      trigger = link;
      if (video.src !== link.href) video.src = link.href;
      title.textContent = link.dataset.houseFilm ?? link.textContent;
      dialog.showModal();
      void video.play().catch(() => {});
    }, { signal });

    dialog.addEventListener('close', () => {
      video.pause();
      trigger?.focus();
    }, { signal });
  }

  disconnectedCallback() {
    this.listeners?.abort();
    this.querySelector('video')?.pause();
  }
}

customElements.define('igni-hero-film', IgniHeroFilm);
