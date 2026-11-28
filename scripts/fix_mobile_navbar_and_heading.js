const fs = require('fs');

// 1. Update css/responsive.css
let cssResp = fs.readFileSync('css/responsive.css', 'utf8');

const mobileNavbarStyles = `
  /* Mobile Header Top Row: Brand & Top Controls (RTL, Theme, Hamburger) */
  .cs-navbar {
    padding: 0.65rem 0;
  }

  .cs-navbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    width: 100%;
    padding: 0 0.25rem;
  }

  .brand-identity {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-shrink: 0;
    min-width: 0;
    text-decoration: none;
  }

  .brand-emblem {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    flex-shrink: 0;
  }

  .brand-emblem svg {
    width: 20px;
    height: 20px;
  }

  .brand-text-wrap {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* Project Heading / Brand Title in 2 Lines: Line 1 Career, Line 2 Spring with font and color change */
  .brand-name {
    font-size: 1.05rem;
    line-height: 1.05;
    display: flex;
    flex-direction: column;
    letter-spacing: -0.01em;
  }

  .brand-name span {
    display: block;
    color: var(--burnt-terracotta, #DE5A34);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.02rem;
    line-height: 1;
    margin-top: -1px;
  }

  .brand-tagline {
    display: none !important;
  }

  /* Top Right Controls Group: RTL, Theme Toggle, Hamburger Button */
  .cs-nav-actions {
    display: flex !important;
    align-items: center !important;
    gap: 0.4rem !important;
    flex-shrink: 0 !important;
    margin-left: auto;
  }

  .ctrl-btn-pill {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    height: 34px;
    padding: 0 0.55rem;
    font-size: 0.72rem;
    border-radius: 100px;
    flex-shrink: 0;
  }

  .theme-toggle-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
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
    width: 36px;
    height: 36px;
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    gap: 4px;
    padding: 0;
  }

  .cs-mobile-toggle span {
    width: 18px;
    height: 2px;
  }

  .cs-nav-actions .cs-btn {
    display: none !important;
  }
`;

// Insert inside @media (max-width: 992px)
const marker992 = '@media (max-width: 992px) {\n  .section-spacing {';
if (cssResp.includes(marker992)) {
  cssResp = cssResp.replace(marker992, '@media (max-width: 992px) {\n' + mobileNavbarStyles + '\n  .section-spacing {');
  console.log('Successfully injected mobile navbar styles in css/responsive.css (<= 992px)');
} else {
  console.error('Could not find @media (max-width: 992px) in css/responsive.css');
}

// Also add hero title 2-line styling under @media (max-width: 768px)
const heroMobile2Lines = `
  /* Project / Hero Heading in 2 Lines on Mobile with 2nd line font & color styling */
  .hero-title,
  .coaches-hero-title,
  .section-title {
    font-size: clamp(1.65rem, 6.2vw, 2.2rem) !important;
    line-height: 1.2 !important;
  }

  .hero-title .serif-accent,
  .hero-title em,
  .coaches-hero-title .serif-accent,
  .coaches-hero-title em {
    display: inline-block;
    font-family: var(--font-serif);
    font-style: italic;
    color: var(--burnt-terracotta, #DE5A34) !important;
    font-weight: 500;
  }
`;

const marker768 = '@media (max-width: 768px) {\n  .section-spacing {';
if (cssResp.includes(marker768)) {
  cssResp = cssResp.replace(marker768, '@media (max-width: 768px) {\n' + heroMobile2Lines + '\n  .section-spacing {');
  console.log('Successfully injected mobile 2-line hero heading styles in css/responsive.css (<= 768px)');
}

fs.writeFileSync('css/responsive.css', cssResp, 'utf8');

// 2. Also ensure css/coaches.css has mobile styling for coaches-hero-title
let cssCoaches = fs.readFileSync('css/coaches.css', 'utf8');

const coachesHeroMobile = `
@media (max-width: 767px) {
  .coaches-hero-title {
    font-size: clamp(1.65rem, 6.2vw, 2.15rem) !important;
    line-height: 1.2 !important;
  }

  .coaches-hero-title .serif-accent,
  .coaches-hero-title em {
    display: inline-block;
    font-family: var(--font-serif);
    font-style: italic;
    color: var(--burnt-terracotta, #DE5A34) !important;
  }

  .coaches-hero-subtitle {
    font-size: 0.92rem;
    padding: 0 0.5rem;
  }
}
`;

if (!cssCoaches.includes('.coaches-hero-title {\n    font-size: clamp(1.65rem')) {
  cssCoaches += '\n' + coachesHeroMobile;
  fs.writeFileSync('css/coaches.css', cssCoaches, 'utf8');
  console.log('Successfully updated css/coaches.css with mobile 2-line hero title styling');
}
