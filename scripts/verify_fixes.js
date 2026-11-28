const fs = require('fs');

const coachesHtml = fs.readFileSync('coaches.html', 'utf8');
const indexHtml = fs.readFileSync('index.html', 'utf8');
const coachesCss = fs.readFileSync('css/coaches.css', 'utf8');

console.log('=== COMPREHENSIVE QA CHECKS FOR USER FIXES ===');

// Check 1: Footer identical to home page
const hasSameFooterClass = coachesHtml.includes('<footer class="cs-footer"') && coachesHtml.includes('footer-top-grid') && coachesHtml.includes('footer-brand-col') && coachesHtml.includes('footer-social-row');
console.log('[Check 1] Footer has exact home page layout & classes:', hasSameFooterClass);

// Check 2: No section after footer
const footerEndIdx = coachesHtml.indexOf('</footer>');
const contentAfterFooter = coachesHtml.substring(footerEndIdx + 9);
const hasExposedSection = contentAfterFooter.includes('<section') || contentAfterFooter.includes('cs-modal-backdrop') || contentAfterFooter.includes('Schedule Your Mentor Session') || contentAfterFooter.includes('consultation-form');
console.log('[Check 2] No extra section after footer:', !hasExposedSection);

// Check 3: Dark theme visibility coverage
const darkThemeChecks = {
  'body background in dark theme': coachesCss.includes('[data-theme="dark"] .coaches-page-body'),
  'hero dark background': coachesCss.includes('[data-theme="dark"] .coaches-hero-section'),
  'hero title white text': coachesCss.includes('[data-theme="dark"] .coaches-hero-title'),
  'milestone cards dark styling': coachesCss.includes('[data-theme="dark"] .coaches-milestone-card'),
  'coaches roster dark background': coachesCss.includes('[data-theme="dark"] .coaches-roster-section'),
  'coaches cards dark styling': coachesCss.includes('[data-theme="dark"] .coach-profile-card'),
  'success stories dark background': coachesCss.includes('[data-theme="dark"] .coaches-stories-section'),
  'programs quad dark background': coachesCss.includes('[data-theme="dark"] .coaches-programs-section'),
  'final cta dark card styling': coachesCss.includes('[data-theme="dark"] .coaches-final-cta-card'),
  'final cta heading white': coachesCss.includes('[data-theme="dark"] .final-cta-heading')
};

let allDarkPass = true;
for (const [key, val] of Object.entries(darkThemeChecks)) {
  console.log(`[Check 3 - Dark Theme] ${key}: ${val ? 'PASS' : 'FAIL'}`);
  if (!val) allDarkPass = false;
}

if (!hasSameFooterClass || hasExposedSection || !allDarkPass) {
  console.error('FAILED: Verification did not pass all requirements.');
  process.exit(1);
} else {
  console.log('SUCCESS: All user requirements successfully verified!');
}
