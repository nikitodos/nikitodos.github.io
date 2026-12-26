/* Synchronous head script: apply saved preference before first paint. */
(() => {
  'use strict';
  const key = 'gnd-color-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'light' || value === 'dark';
  const read = () => {
    try { const value = localStorage.getItem(key); return valid(value) ? value : null; }
    catch (_) { return null; }
  };
  let preference = read();
  const effective = () => preference || (system.matches ? 'dark' : 'light');
  const apply = () => {
    if (preference) root.setAttribute('data-theme', preference);
    else root.removeAttribute('data-theme');
    const theme = effective();
    const next = theme === 'dark' ? 'light' : 'dark';
    const toggle = document.getElementById('theme-toggle');
    const reset = document.getElementById('theme-reset');
    if (!toggle || !reset) return;
    toggle.querySelector('[data-theme-label]').textContent = next === 'dark' ? 'Dark' : 'Light';
    toggle.querySelector('[data-theme-icon="sun"]').toggleAttribute('hidden', next !== 'light');
    toggle.querySelector('[data-theme-icon="moon"]').toggleAttribute('hidden', next !== 'dark');
    toggle.setAttribute('aria-label', `Switch to ${next} theme (current: ${theme}${preference ? '' : ', system'})`);
    toggle.title = `Switch to ${next} theme`;
    reset.hidden = !preference;
    toggle.closest('.theme-controls').hidden = false;
  };
  const set = value => {
    preference = valid(value) ? value : null;
    try {
      if (preference) localStorage.setItem(key, preference);
      else localStorage.removeItem(key);
    } catch (_) { /* Private browsing or disabled storage: current tab still works. */ }
    apply();
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const reset = document.getElementById('theme-reset');
    toggle?.addEventListener('click', () => set(effective() === 'dark' ? 'light' : 'dark'));
    reset?.addEventListener('click', () => { set(null); toggle?.focus(); });
    apply();
  });
  const onSystem = () => { if (!preference) apply(); };
  if (system.addEventListener) system.addEventListener('change', onSystem);
  else system.addListener(onSystem);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { preference = read(); apply(); }
  });
})();
