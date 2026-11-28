const fs = require('fs');

const html = fs.readFileSync('service-detail.html', 'utf8');
const sections = ['hero', 'achieve', 'included', 'how-it-works', 'coach', 'pricing', 'faq', 'service-cta'];

console.log('--- Checking 8 Sections in service-detail.html ---');
sections.forEach(id => {
  const has = html.includes(`id="${id}"`);
  console.log(`Section #${id}: ${has ? 'FOUND' : 'MISSING'}`);
});

console.log('--- Checking CSS and JS Links ---');
console.log('Includes css/service-detail.css:', html.includes('css/service-detail.css'));
console.log('Includes js/service-detail.js:', html.includes('js/service-detail.js'));
console.log('Includes data-open-modal="consultation":', html.includes('data-open-modal="consultation"'));
console.log('Includes coach link to about.html#our-people:', html.includes('about.html#our-people'));
