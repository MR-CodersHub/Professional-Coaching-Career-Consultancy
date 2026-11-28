const fs = require('fs');
const css = fs.readFileSync('css/coaches.css', 'utf8');

const targets = [
  'coaches-page-body',
  'coaches-hero-section',
  'coaches-roster-section',
  'coaches-stories-section',
  'coaches-programs-section',
  'coaches-final-cta-section',
  'coaches-final-cta-card',
  'coaches-hero-title',
  'section-title',
  'final-cta-heading'
];

targets.forEach(t => {
  let idx = 0;
  console.log(`=== MATCHES FOR ${t} ===`);
  while ((idx = css.indexOf(t, idx)) !== -1) {
    const start = Math.max(0, css.lastIndexOf('\n', idx - 20));
    const end = Math.min(css.length, css.indexOf('}', idx) + 1);
    console.log(css.substring(start, end));
    console.log('---');
    idx += t.length;
  }
});
