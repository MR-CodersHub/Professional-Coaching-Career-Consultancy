const fs = require('fs');
const css = fs.readFileSync('css/coaches.css', 'utf8');

const targets = [
  'milestone-orbit-card',
  'coaches-sun-backdrop',
  'orbit-path-svg',
  'coaches-corner-shape',
  'coaches-dot-grid',
  'coaches-hero-eyebrow-container',
  'coaches-eyebrow'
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
