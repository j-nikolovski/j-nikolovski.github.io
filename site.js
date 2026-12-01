(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const label = document.querySelector('.theme-label');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'academic-site-theme';
  let selectedTheme;

  // Storage may be unavailable in a private window or a local file preview.
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'light' || stored === 'dark') selectedTheme = stored;
  } catch (_) {}

  function applyTheme() {
    const theme = selectedTheme || (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    label.textContent = nextTheme === 'dark' ? 'Dark' : 'Light';
  }

  applyTheme();
  button.hidden = false;

  button.addEventListener('click', () => {
    selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try { localStorage.setItem(storageKey, selectedTheme); } catch (_) {}
  });

  systemTheme.addEventListener('change', () => {
    if (!selectedTheme) applyTheme();
  });

  // Only the decorative drawing moves; all text and the portrait stay still.
  const field = document.querySelector('.line-field');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');

  function moveField(event) {
    const x = (event.clientX / window.innerWidth - 0.5) * 20;
    const y = (event.clientY / window.innerHeight - 0.5) * 16;
    field.style.setProperty('--field-x', `${x.toFixed(1)}px`);
    field.style.setProperty('--field-y', `${y.toFixed(1)}px`);
  }

  function resetField() {
    field.style.removeProperty('--field-x');
    field.style.removeProperty('--field-y');
  }

  function configureMotion() {
    window.removeEventListener('pointermove', moveField);
    window.removeEventListener('blur', resetField);
    document.documentElement.removeEventListener('pointerleave', resetField);
    resetField();
    if (!motion.matches) return;
    window.addEventListener('pointermove', moveField, { passive: true });
    window.addEventListener('blur', resetField);
    document.documentElement.addEventListener('pointerleave', resetField);
  }

  configureMotion();
  motion.addEventListener('change', configureMotion);
})();
