const fs = require('fs');

// 1. Update css/responsive.css
let cssResp = fs.readFileSync('css/responsive.css', 'utf8');

// Replace the injected mobile navbar styles in css/responsive.css
const oldBlockStart = cssResp.indexOf('/* Mobile Header Top Row: Brand & Top Controls (RTL, Theme, Hamburger) */');
let oldBlockEnd = -1;
if (oldBlockStart !== -1) {
  oldBlockEnd = cssResp.indexOf('.section-spacing {', oldBlockStart);
}

const newMobileNavbarStyles = `/* Mobile Header Top Row: Brand (Same as Desktop in 1 Line) & Controls (RTL, Theme, Hamburger) */
  .cs-navbar {
    padding: 0.65rem 0;
  }

  .cs-navbar .cs-container {
    padding-left: 0.75rem !important;
    padding-right: 0.75rem !important;
  }

  .cs-navbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    width: 100%;
  }

  /* Logo and CareerSpring SAME as Desktop: In one line */
  .brand-identity {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
    min-width: 0;
    text-decoration: none;
  }

  .brand-emblem {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    flex-shrink: 0;
  }

  .brand-emblem svg {
    width: 18px;
    height: 18px;
  }

  .brand-text-wrap {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 1.15rem;
    line-height: 1.1;
    color: var(--text-primary);
    white-space: nowrap;
    display: inline-block;
    letter-spacing: -0.015em;
  }

  .brand-name span {
    color: var(--burnt-terracotta, #DE5A34);
    display: inline;
    font-family: var(--font-serif);
    font-style: normal;
  }

  .brand-tagline {
    display: none !important;
  }

  /* Top Right Controls Group: RTL, Theme Toggle, Hamburger Button */
  .cs-nav-actions {
    display: flex !important;
    align-items: center !important;
    gap: 0.35rem !important;
    flex-shrink: 0 !important;
    margin-left: auto;
  }

  .ctrl-btn-pill {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    height: 32px;
    padding: 0 0.55rem;
    font-size: 0.72rem;
    font-weight: 700;
    border-radius: 100px;
    flex-shrink: 0;
  }

  .theme-toggle-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .theme-toggle-btn svg {
    width: 16px;
    height: 16px;
  }

  .cs-mobile-toggle {
    display: flex !important;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    gap: 4px;
    padding: 0;
    cursor: pointer;
    position: relative;
    z-index: 1060;
  }

  .cs-mobile-toggle span {
    display: block;
    width: 18px;
    height: 2px;
    background-color: currentColor;
    transition: transform var(--transition-fast), opacity var(--transition-fast);
  }

  .cs-mobile-toggle.active span:nth-child(1) {
    transform: translateY(6px) rotate(45deg);
  }

  .cs-mobile-toggle.active span:nth-child(2) {
    opacity: 0;
  }

  .cs-mobile-toggle.active span:nth-child(3) {
    transform: translateY(-6px) rotate(-45deg);
  }

  .cs-nav-actions .cs-btn {
    display: none !important;
  }

  /* Mobile Navigation Drawer */
  .cs-nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 290px;
    max-width: 85vw;
    height: 100vh;
    background-color: var(--bg-card);
    flex-direction: column;
    align-items: flex-start;
    padding: 5rem 2rem 2.5rem;
    gap: 1.25rem;
    box-shadow: -10px 0 40px rgba(40, 32, 29, 0.35);
    transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 1050;
    overflow-y: auto;
  }

  .cs-nav-links.active {
    right: 0 !important;
  }
`;

if (oldBlockStart !== -1 && oldBlockEnd !== -1) {
  cssResp = cssResp.substring(0, oldBlockStart) + newMobileNavbarStyles + '\n  ' + cssResp.substring(oldBlockEnd);
  console.log('Successfully replaced mobile navbar styles in css/responsive.css');
} else {
  console.log('Old block not found, appending');
}

fs.writeFileSync('css/responsive.css', cssResp, 'utf8');

// 2. Update js/script.js to make mobileToggle robust with active state
let jsScript = fs.readFileSync('js/script.js', 'utf8');

const oldToggleCode = `  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
      });
    });

    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }`;

const newToggleCode = `  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', false);
      });
    });

    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', false);
      }
    });
  }`;

if (jsScript.includes(oldToggleCode)) {
  jsScript = jsScript.replace(oldToggleCode, newToggleCode);
  fs.writeFileSync('js/script.js', jsScript, 'utf8');
  console.log('Successfully updated js/script.js mobile toggle event handlers');
} else {
  console.log('oldToggleCode in js/script.js slightly different, checking snippet');
}
