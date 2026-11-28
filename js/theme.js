/**
 * CAREERSPRING – THEME CONTROLLER
 * 100% Independent Light / Dark Theme switching with LocalStorage persistence.
 * Does NOT touch or modify RTL direction.
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'careerspring_theme';
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-toggle-icon');

  function getSavedTheme() {
    return localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);

    if (themeIcon) {
      if (theme === 'dark') {
        // Show Sun icon to switch to light
        themeIcon.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('title', 'Switch to Light Theme');
          themeToggleBtn.setAttribute('aria-label', 'Switch to Light Theme');
        }
      } else {
        // Show Moon icon to switch to dark
        themeIcon.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('title', 'Switch to Dark Theme');
          themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Theme');
        }
      }
    }
  }

  // Initialize theme on load
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  // Bind click listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
})();
