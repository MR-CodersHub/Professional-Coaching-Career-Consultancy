const fs = require('fs');

const comprehensiveMobileNavCSS = `
/* ==========================================================================
   MOBILE NAVBAR & HAMBURGER NAVIGATION DRAWER (ROCK-SOLID COMPACT FIT)
   ========================================================================== */
@media (max-width: 991px) {
  .cs-navbar {
    padding: 0.6rem 0 !important;
    overflow-x: clip !important;
  }

  .cs-navbar .cs-navbar-inner,
  .cs-navbar-inner.cs-container,
  .cs-navbar .cs-container {
    padding-left: 10px !important;
    padding-right: 10px !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  /* Logo & CareerSpring: Exactly the same as desktop in ONE horizontal line */
  .brand-identity {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 1 !important;
    min-width: 0 !important;
    text-decoration: none !important;
  }

  .brand-emblem {
    width: 32px !important;
    height: 32px !important;
    border-radius: 8px !important;
    flex-shrink: 0 !important;
  }

  .brand-emblem svg {
    width: 18px !important;
    height: 18px !important;
  }

  .brand-text-wrap {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    min-width: 0 !important;
  }

  .brand-name {
    font-family: var(--font-serif) !important;
    font-size: 1.12rem !important;
    line-height: 1.1 !important;
    color: var(--text-primary) !important;
    white-space: nowrap !important;
    display: inline-block !important;
    letter-spacing: -0.015em !important;
  }

  .brand-name span {
    color: var(--burnt-terracotta, #DE5A34) !important;
    display: inline !important;
    font-family: var(--font-serif) !important;
    font-style: normal !important;
  }

  .brand-tagline {
    display: none !important;
  }

  /* Right Controls: RTL, Theme, and Hamburger Toggle ALL Visible in Top Row */
  .cs-nav-actions {
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
    flex-shrink: 0 !important;
    margin-left: auto !important;
  }

  .ctrl-btn-pill {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 3px !important;
    height: 32px !important;
    padding: 0 7px !important;
    font-size: 0.72rem !important;
    font-weight: 700 !important;
    border-radius: 100px !important;
    flex-shrink: 0 !important;
  }

  .theme-toggle-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 32px !important;
    height: 32px !important;
    padding: 0 !important;
    border-radius: 50% !important;
    flex-shrink: 0 !important;
  }

  .theme-toggle-btn svg {
    width: 15px !important;
    height: 15px !important;
  }

  /* Hamburger Button - Guaranteed on-screen and fully clickable */
  .cs-mobile-toggle {
    display: flex !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 34px !important;
    height: 34px !important;
    border-radius: 8px !important;
    align-items: center !important;
    justify-content: center !important;
    flex-direction: column !important;
    gap: 4px !important;
    padding: 0 !important;
    flex-shrink: 0 !important;
    cursor: pointer !important;
    position: relative !important;
    z-index: 1060 !important;
    background: var(--bg-card) !important;
    border: 1px solid var(--border-subtle) !important;
    color: var(--text-primary) !important;
  }

  .cs-mobile-toggle span {
    display: block !important;
    width: 18px !important;
    height: 2px !important;
    background-color: currentColor !important;
    border-radius: 2px !important;
    transition: transform var(--transition-fast), opacity var(--transition-fast) !important;
  }

  .cs-mobile-toggle.active span:nth-child(1) {
    transform: translateY(6px) rotate(45deg) !important;
  }

  .cs-mobile-toggle.active span:nth-child(2) {
    opacity: 0 !important;
  }

  .cs-mobile-toggle.active span:nth-child(3) {
    transform: translateY(-6px) rotate(-45deg) !important;
  }

  .cs-nav-actions .cs-btn {
    display: none !important;
  }

  /* Mobile Drawer Menu (Slides open when hamburger is clicked) */
  .cs-nav-links {
    position: fixed !important;
    top: 0 !important;
    right: -100% !important;
    width: 280px !important;
    max-width: 85vw !important;
    height: 100vh !important;
    background-color: var(--bg-card) !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    padding: 5rem 1.8rem 2.5rem !important;
    gap: 1.1rem !important;
    box-shadow: -10px 0 40px rgba(0, 0, 0, 0.4) !important;
    transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
    z-index: 1050 !important;
    overflow-y: auto !important;
    display: flex !important;
    list-style: none !important;
    margin: 0 !important;
  }

  .cs-nav-links.active {
    right: 0 !important;
  }

  .cs-nav-links .cs-nav-link {
    font-size: 1.12rem !important;
    font-weight: 600 !important;
    color: var(--text-primary) !important;
    display: block !important;
    width: 100% !important;
    padding: 0.65rem 0 !important;
    border-bottom: 1px solid var(--border-subtle) !important;
    text-decoration: none !important;
  }

  .cs-nav-links .cs-nav-link.active,
  .cs-nav-links .cs-nav-link:hover {
    color: var(--burnt-terracotta, #DE5A34) !important;
  }

  /* RTL Support for Mobile Drawer */
  [dir="rtl"] .cs-nav-links {
    right: auto !important;
    left: -100% !important;
    box-shadow: 10px 0 40px rgba(0, 0, 0, 0.4) !important;
    transition: left 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  [dir="rtl"] .cs-nav-links.active {
    left: 0 !important;
  }
}
`;

// Append to both responsive.css and coaches.css so nothing overrides it
let cssResp = fs.readFileSync('css/responsive.css', 'utf8');
if (!cssResp.includes('MOBILE NAVBAR & HAMBURGER NAVIGATION DRAWER (ROCK-SOLID COMPACT FIT)')) {
  cssResp += '\n' + comprehensiveMobileNavCSS;
  fs.writeFileSync('css/responsive.css', cssResp, 'utf8');
  console.log('Successfully appended comprehensive mobile navbar CSS to css/responsive.css');
}

let cssCoaches = fs.readFileSync('css/coaches.css', 'utf8');
if (!cssCoaches.includes('MOBILE NAVBAR & HAMBURGER NAVIGATION DRAWER (ROCK-SOLID COMPACT FIT)')) {
  cssCoaches += '\n' + comprehensiveMobileNavCSS;
  fs.writeFileSync('css/coaches.css', cssCoaches, 'utf8');
  console.log('Successfully appended comprehensive mobile navbar CSS to css/coaches.css');
}
