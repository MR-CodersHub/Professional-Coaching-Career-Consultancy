const fs = require('fs');

console.log('--- Inspecting index.html nav links and sections ---');
const indexHtml = fs.readFileSync('index.html', 'utf8');
const navMatch = indexHtml.match(/<nav[\s\S]*?<\/nav>/);
if (navMatch) console.log(navMatch[0]);

const sectionMatches = indexHtml.match(/<section[^>]*id=["'][^"']+["']/g);
console.log('Sections with ID in index.html:', sectionMatches);

console.log('--- Checking js/script.js ---');
const scriptJs = fs.readFileSync('js/script.js', 'utf8');
console.log('Contains scrollspy logic?');
const lines = scriptJs.split('\n');
lines.forEach((l, i) => {
  if (l.includes('updateActiveNavOnScroll') || l.includes('setActiveNavLink') || l.includes('IntersectionObserver')) {
    console.log(`${i+1}: ${l}`);
  }
});
