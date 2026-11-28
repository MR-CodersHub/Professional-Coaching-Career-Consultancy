const fs = require('fs');

const css = fs.readFileSync('css/blog.css', 'utf8');

const checks = [
  { name: 'Mobile mag-cover active-center transform has -50%, -50%', test: css.includes('transform: translate3d(-50%, -50%, 0)') },
  { name: 'Mobile mag-cover has left: 50%', test: css.includes('left: 50% !important;') },
  { name: 'Mobile mag-cover has top: 50%', test: css.includes('top: 50% !important;') },
  { name: 'Mobile blog-hero-magazine-stage margin auto', test: css.includes('margin-left: auto !important;') },
  { name: 'Mobile magazine-cover-stack margin 0 auto', test: css.includes('margin: 0 auto !important;') },
  { name: 'Mobile hero-cover-controls margin auto', test: css.includes('margin: 1.2rem auto 0 !important;') },
  { name: 'RTL mag-cover transform support', test: css.includes('[dir="rtl"] .mag-cover.mag-cover-left') }
];

console.log('Mobile Centering Verification Results:');
let allPass = true;
checks.forEach(c => {
  if (c.test) {
    console.log('[PASS] ' + c.name);
  } else {
    console.log('[FAIL] ' + c.name);
    allPass = false;
  }
});

if (!allPass) {
  process.exit(1);
} else {
  console.log('\nAll mobile centering checks successfully passed!');
}
