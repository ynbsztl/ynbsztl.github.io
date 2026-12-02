(() => {
  const storageKey = 'academic-font-theme';
  const root = document.documentElement;

  function savedTheme() {
    try {
      const theme = localStorage.getItem(storageKey);
      return theme === 'serif' || theme === 'system' ? theme : 'sans';
    } catch {
      return null;
    }
  }

  root.dataset.fontTheme = savedTheme() || 'sans';

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('academic-font-theme');
    select.value = root.dataset.fontTheme;
    select.parentElement.hidden = false;

    select.addEventListener('change', () => {
      root.dataset.fontTheme = select.value;
      try {
        localStorage.setItem(storageKey, select.value);
      } catch {
        // The selected font still applies when browser storage is unavailable.
      }
    });

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      const theme = savedTheme();
      if (!theme) return;
      root.dataset.fontTheme = theme;
      select.value = theme;
    });
  });
})();
