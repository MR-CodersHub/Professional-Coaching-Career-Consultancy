/**
 * CAREERSPRING – RTL/LTR DIRECTION CONTROLLER
 * 100% Independent Layout Direction switching with LocalStorage persistence.
 * Does NOT touch or modify theme.
 */

(function () {
  'use strict';

  const RTL_STORAGE_KEY = 'careerspring_direction';
  const rtlToggleBtn = document.getElementById('rtl-toggle-btn');
  const rtlLabel = document.getElementById('rtl-toggle-label');

  function getSavedDirection() {
    return localStorage.getItem(RTL_STORAGE_KEY) || 'ltr';
  }

  function applyDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(RTL_STORAGE_KEY, dir);

    if (rtlLabel) {
      rtlLabel.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
    }

    if (rtlToggleBtn) {
      const isRtl = dir === 'rtl';
      rtlToggleBtn.setAttribute('title', isRtl ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
      rtlToggleBtn.setAttribute('aria-label', isRtl ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
    }
  }

  // Initialize direction on load
  const initialDir = getSavedDirection();
  applyDirection(initialDir);

  // Bind click listener
  if (rtlToggleBtn) {
    rtlToggleBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const current = document.documentElement.getAttribute('dir') || 'ltr';
      const next = current === 'rtl' ? 'ltr' : 'rtl';
      applyDirection(next);
    });
  }
})();
