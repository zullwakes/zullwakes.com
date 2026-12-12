/*
  DARK / LIGHT MODE
  -----------------
  This file is loaded in <head>, BEFORE the page is shown, so readers who
  use dark mode don't see a white "flash".

  How it works:
  - The choice is saved in localStorage (a small store in the reader's browser),
    so it is remembered across pages and future visits.
  - The choice is set as an attribute on <html>: data-theme="dark" or "light".
  - The CSS (section 1 of css/style.css) reads that attribute and swaps colours.
  - Light is the default.
  - The button text comes from the dictionary in js/i18n.js (loaded before this file).
*/

const THEME_STORAGE_KEY = 'theme'; // the localStorage "drawer" name

// Read the saved choice. try/catch: some browsers block localStorage.
function getTheme() {
  try { return localStorage.getItem(THEME_STORAGE_KEY) || 'light'; } catch (e) { return 'light'; }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;   // <html data-theme="...">
  try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch (e) { /* ignore */ }
  // Update the button text (if the button exists yet)
  const button = document.getElementById('theme-toggle');
  if (button) {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', isDark);
    // t() comes from js/i18n.js: 'Gelap'/'Terang' or 'Dark'/'Light'
    button.querySelector('span').textContent = isDark ? t('theme.light') : t('theme.dark');
  }
}

// 1. Apply the theme as soon as this file is read
setTheme(getTheme());

// 2. Once the HTML has loaded, wire up the button
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme-toggle');
  setTheme(getTheme()); // fill in the button text
  button.addEventListener('click', () => {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
});
