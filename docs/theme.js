// The light and dark switch for pages built on kit.css.
//
// The reader's system setting decides until they press the switch. Their choice is remembered,
// and choosing the system's own theme again follows the system from then on. The kit's CSS keeps
// their more-contrast setting either way.
//
// Load it in <head> without defer, so a remembered choice applies before the page paints:
//   <script src="theme.js"></script>
// and give the switch data-theme-toggle. It stays hidden until this script runs:
//   <button type="button" data-theme-toggle aria-pressed="false" hidden>Dark theme</button>
(() => {
  const root = document.documentElement, key = 'kit-theme';
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const store = value => { try { if (value) localStorage.setItem(key, value); else localStorage.removeItem(key); } catch {} };
  const apply = choice => { if (choice) root.dataset.theme = choice; else delete root.dataset.theme; };
  if (['light', 'dark'].includes(stored())) apply(stored());
  const isDark = () => (root.dataset.theme ? root.dataset.theme.startsWith('dark') : systemDark.matches);

  function wire() {
    const buttons = [...document.querySelectorAll('[data-theme-toggle]')];
    const sync = () => { for (const button of buttons) button.setAttribute('aria-pressed', String(isDark())); };
    for (const button of buttons) {
      button.hidden = false;
      button.addEventListener('click', () => {
        const next = isDark() ? 'light' : 'dark';
        const followSystem = next === (systemDark.matches ? 'dark' : 'light');
        store(followSystem ? null : next);
        apply(followSystem ? null : next);
        sync();
      });
    }
    systemDark.addEventListener('change', sync);
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
