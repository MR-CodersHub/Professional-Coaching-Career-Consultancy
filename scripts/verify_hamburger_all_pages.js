const fs = require('fs');

const pages = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'program-detail.html',
  'coaches.html',
  'services.html',
  'service-detail.html',
  'blog.html',
  'blog-detail.html',
  'contact.html'
];

console.log('=== VERIFYING HAMBURGER BUTTON ACROSS ALL 11 PAGES ===');
let allHaveHamburger = true;
pages.forEach(p => {
  const html = fs.readFileSync(p, 'utf8');
  const hasToggle = html.includes('class="cs-mobile-toggle"');
  console.log(`${p}: ${hasToggle ? 'PASS' : 'FAIL'}`);
  if (!hasToggle) allHaveHamburger = false;
});

if (!allHaveHamburger) {
  process.exit(1);
} else {
  console.log('All 11 pages have cs-mobile-toggle in navbar!');
}
