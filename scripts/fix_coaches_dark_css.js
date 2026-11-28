const fs = require('fs');

let css = fs.readFileSync('css/coaches.css', 'utf8');

// Replace any occurrence of background: var(--bg-primary) with explicit light mode colors:
css = css.replace('.coaches-hero-section {\n  position: relative;\n  padding: 5.8rem 0 1.5rem;\n  background: var(--bg-primary);',
                  '.coaches-hero-section {\n  position: relative;\n  padding: 5.8rem 0 1.5rem;\n  background-color: var(--warm-ivory);');

css = css.replace('.coaches-roster-section {\n  background: var(--bg-primary);',
                  '.coaches-roster-section {\n  background-color: var(--warm-ivory);');

css = css.replace('.coaches-stories-section {\n  background: var(--bg-section-warm);',
                  '.coaches-stories-section {\n  background-color: var(--warm-ivory-light);');

css = css.replace('.coaches-programs-section {\n  background: var(--bg-primary);',
                  '.coaches-programs-section {\n  background-color: var(--warm-ivory);');

css = css.replace('.coaches-final-cta-section {\n  padding: 5.5rem 0;\n  background: var(--bg-primary);',
                  '.coaches-final-cta-section {\n  padding: 5.5rem 0;\n  background-color: var(--warm-ivory);');

// Now find where dark mode styles start (usually /* ========================================================================== \n DARK THEME )
const darkMarker = '/* ==========================================================================\n   DARK THEME';
const darkIdx = css.indexOf(darkMarker);

const comprehensiveDarkModeCSS = `/* ==========================================================================
   DARK THEME PALETTE & VISIBILITY FIXES
   ========================================================================== */
[data-theme="dark"] .coaches-page-body {
  background-color: var(--deep-espresso-dark, #120E0D) !important;
  color: var(--text-primary);
}

/* Section 01 Hero in Dark Theme */
[data-theme="dark"] .coaches-hero-section {
  background-color: var(--deep-espresso, #16110F) !important;
  border-bottom-color: rgba(255, 255, 255, 0.08) !important;
}

[data-theme="dark"] .coaches-hero-title {
  color: #FFFFFF !important;
}

[data-theme="dark"] .coaches-hero-title .serif-accent,
[data-theme="dark"] .coaches-hero-title em {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

[data-theme="dark"] .coaches-hero-subtitle {
  color: #D4CBBE !important;
}

[data-theme="dark"] .coaches-eyebrow {
  background: rgba(222, 90, 52, 0.16) !important;
  border-color: rgba(222, 90, 52, 0.35) !important;
  color: #E9A847 !important;
}

[data-theme="dark"] .eyebrow-wing-line {
  background: linear-gradient(90deg, rgba(233, 168, 71, 0.05), rgba(233, 168, 71, 0.45)) !important;
}

[data-theme="dark"] .eyebrow-wing-line.right {
  background: linear-gradient(90deg, rgba(233, 168, 71, 0.45), rgba(233, 168, 71, 0.05)) !important;
}

[data-theme="dark"] .coaches-sun-backdrop {
  background: radial-gradient(circle at 50% 50%, rgba(222, 90, 52, 0.28) 0%, rgba(233, 168, 71, 0.12) 50%, transparent 75%) !important;
}

[data-theme="dark"] .coaches-corner-shape {
  opacity: 0.15 !important;
}

[data-theme="dark"] .coaches-dot-grid {
  opacity: 0.25 !important;
}

[data-theme="dark"] .coaches-orbit-svg ellipse {
  stroke: #E9A847 !important;
  opacity: 0.55 !important;
}

[data-theme="dark"] .coaches-orbit-svg circle {
  fill: #E9A847 !important;
}

[data-theme="dark"] .coaches-milestone-card {
  background: #25201D !important;
  border-color: rgba(222, 90, 52, 0.35) !important;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45) !important;
}

[data-theme="dark"] .coaches-milestone-card:hover {
  border-color: #E9A847 !important;
  box-shadow: 0 16px 36px rgba(233, 168, 71, 0.25), 0 4px 10px rgba(0, 0, 0, 0.4) !important;
}

[data-theme="dark"] .milestone-step-title {
  color: #FFFFFF !important;
}

[data-theme="dark"] .milestone-step-desc {
  color: #D4CBBE !important;
}

[data-theme="dark"] .milestone-badge-icon {
  background: rgba(222, 90, 52, 0.2) !important;
  color: #E9A847 !important;
}

/* Section 02 Coaches Roster in Dark Theme */
[data-theme="dark"] .coaches-roster-section {
  background-color: var(--deep-espresso-dark, #120E0D) !important;
  border-bottom-color: rgba(255, 255, 255, 0.08) !important;
}

[data-theme="dark"] .coaches-roster-section .section-title,
[data-theme="dark"] .coaches-programs-section .section-title,
[data-theme="dark"] .coaches-stories-section .section-title {
  color: #FFFFFF !important;
}

[data-theme="dark"] .section-title .serif-accent {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

[data-theme="dark"] .section-subtitle {
  color: #D4CBBE !important;
}

[data-theme="dark"] .active-slide-badge {
  background: rgba(233, 168, 71, 0.12) !important;
  border-color: rgba(233, 168, 71, 0.28) !important;
  color: #E9A847 !important;
}

[data-theme="dark"] .carousel-arrow-btn {
  background: #25201D !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
  color: #FFFFFF !important;
}

[data-theme="dark"] .carousel-arrow-btn:hover:not(:disabled) {
  background: var(--burnt-terracotta) !important;
  border-color: var(--burnt-terracotta) !important;
  color: #FFFFFF !important;
}

[data-theme="dark"] .coach-profile-card {
  background: #25201D !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45) !important;
}

[data-theme="dark"] .coach-profile-card:hover {
  border-color: rgba(233, 168, 71, 0.45) !important;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.6) !important;
}

[data-theme="dark"] .coach-card-name {
  color: #FFFFFF !important;
}

[data-theme="dark"] .coach-card-designation {
  color: #D4CBBE !important;
}

[data-theme="dark"] .coach-tag {
  background: rgba(233, 168, 71, 0.1) !important;
  border-color: rgba(233, 168, 71, 0.25) !important;
  color: #E9A847 !important;
}

[data-theme="dark"] .carousel-step-pip {
  background: rgba(255, 255, 255, 0.2) !important;
}

[data-theme="dark"] .carousel-step-pip.active {
  background: #E9A847 !important;
}

/* Section 03 Success Stories in Dark Theme */
[data-theme="dark"] .coaches-stories-section {
  background-color: #1A1412 !important;
  border-bottom-color: rgba(255, 255, 255, 0.08) !important;
}

[data-theme="dark"] .story-editorial-card {
  background: #25201D !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5) !important;
}

[data-theme="dark"] .story-editorial-card:hover {
  border-color: rgba(233, 168, 71, 0.4) !important;
}

[data-theme="dark"] .story-student-name {
  color: #FFFFFF !important;
}

[data-theme="dark"] .story-student-origin {
  color: #D4CBBE !important;
}

[data-theme="dark"] .story-quote {
  color: #E6DFD7 !important;
}

[data-theme="dark"] .story-quote-mark {
  color: rgba(233, 168, 71, 0.18) !important;
}

[data-theme="dark"] .story-meta-item strong {
  color: #FFFFFF !important;
}

[data-theme="dark"] .story-meta-label {
  color: #A69D92 !important;
}

[data-theme="dark"] .story-coach-chip,
[data-theme="dark"] .story-program-chip {
  background: #1F1B19 !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  color: #D4CBBE !important;
}

[data-theme="dark"] .story-coach-chip strong,
[data-theme="dark"] .story-program-chip strong {
  color: #FFFFFF !important;
}

/* Section 04 Explore Our Programs in Dark Theme */
[data-theme="dark"] .coaches-programs-section {
  background-color: var(--deep-espresso-dark, #120E0D) !important;
  border-bottom-color: rgba(255, 255, 255, 0.08) !important;
}

[data-theme="dark"] .program-quad-card {
  background: #25201D !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45) !important;
}

[data-theme="dark"] .program-quad-card:hover {
  border-color: rgba(233, 168, 71, 0.45) !important;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.6) !important;
}

[data-theme="dark"] .program-quad-title {
  color: #FFFFFF !important;
}

[data-theme="dark"] .program-quad-desc {
  color: #D4CBBE !important;
}

[data-theme="dark"] .program-meta-strip {
  border-color: rgba(255, 255, 255, 0.1) !important;
  color: #A69D92 !important;
}

[data-theme="dark"] .program-meta-strip span {
  color: #D4CBBE !important;
}

[data-theme="dark"] .program-coach-link-chip {
  background: #1F1B19 !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  color: #D4CBBE !important;
}

[data-theme="dark"] .program-coach-link-chip strong {
  color: #FFFFFF !important;
}

/* Section 05 Final CTA in Dark Theme */
[data-theme="dark"] .coaches-final-cta-section {
  background-color: var(--deep-espresso, #16110F) !important;
}

[data-theme="dark"] .coaches-final-cta-card {
  background: linear-gradient(135deg, #251E1B 0%, #1A1513 100%) !important;
  border: 1.5px solid rgba(222, 90, 52, 0.35) !important;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6) !important;
}

[data-theme="dark"] .final-cta-heading {
  color: #FFFFFF !important;
}

[data-theme="dark"] .final-cta-lead {
  color: #D4CBBE !important;
}

[data-theme="dark"] .final-cta-trust-note {
  color: #A69D92 !important;
}

[data-theme="dark"] .final-cta-action-group .cs-btn-outline {
  background: rgba(255, 255, 255, 0.05) !important;
  border-color: rgba(255, 255, 255, 0.25) !important;
  color: #FFFFFF !important;
}

[data-theme="dark"] .final-cta-action-group .cs-btn-outline:hover {
  background: rgba(255, 255, 255, 0.15) !important;
  border-color: #FFFFFF !important;
  color: #FFFFFF !important;
}
`;

const responsiveMarker = '/* ==========================================================================\n   RESPONSIVE BREAKPOINTS';
const respIdx = css.indexOf(responsiveMarker);

if (darkIdx !== -1 && respIdx !== -1) {
  const beforeDark = css.substring(0, darkIdx);
  const afterResp = css.substring(respIdx);
  css = beforeDark + comprehensiveDarkModeCSS + '\n' + afterResp;
} else {
  css += '\n' + comprehensiveDarkModeCSS;
}

fs.writeFileSync('css/coaches.css', css, 'utf8');
console.log('Successfully updated css/coaches.css with comprehensive dark theme visibility rules and section backgrounds!');
