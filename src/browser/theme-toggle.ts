import { themeStorageKey, type Theme } from './theme-preference';

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function effectiveTheme(): Theme {
  const selected = document.documentElement.dataset.theme;
  if (selected === 'light' || selected === 'dark') return selected;
  return systemTheme.matches ? 'dark' : 'light';
}

// Astro swaps the document's attributes during a view transition.
document.addEventListener('astro:before-swap', ({ newDocument }) => {
  const selected = document.documentElement.dataset.theme;
  if (selected) newDocument.documentElement.dataset.theme = selected;
});

class IgniThemeToggle extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const button = this.querySelector('button');
    if (!button) return;

    this.listeners = new AbortController();
    const { signal } = this.listeners;
    const updateButton = () => {
      const theme = effectiveTheme();
      const label = theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro';
      button.dataset.mode = theme;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.hidden = false;
    };

    button.addEventListener('click', () => {
      const root = document.documentElement;
      if (root.hasAttribute('data-theme-transition')) return;
      const theme = effectiveTheme() === 'dark' ? 'light' : 'dark';
      const applyTheme = () => {
        root.dataset.theme = theme;
        try {
          localStorage.setItem(themeStorageKey, theme);
        } catch {
          // Keep the selection for this visit when storage is blocked.
        }
        updateButton();
      };

      if (reducedMotion.matches || !document.startViewTransition) {
        applyTheme();
        return;
      }

      root.setAttribute('data-theme-transition', '');
      const transition = document.startViewTransition(applyTheme);
      const clearTransition = () => root.removeAttribute('data-theme-transition');
      void transition.finished.then(clearTransition, clearTransition);
    }, { signal });

    systemTheme.addEventListener('change', updateButton, { signal });
    updateButton();
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

customElements.define('igni-theme-toggle', IgniThemeToggle);
