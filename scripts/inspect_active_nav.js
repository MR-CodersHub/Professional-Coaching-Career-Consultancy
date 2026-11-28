const fs = require('fs');

const coaches = fs.readFileSync('coaches.html', 'utf8');
const script = fs.readFileSync('js/script.js', 'utf8');

console.log('--- coaches.html nav links ---');
const navMatch = coaches.match(/<ul class="cs-nav-links">[\s\S]*?<\/ul>/);
console.log(navMatch ? navMatch[0] : 'not found');

console.log('--- script.js active nav / scrollspy logic ---');
const lines = script.split('\n');
lines.forEach((l, i) => {
  if (l.includes('active') || l.includes('scrollspy') || l.includes('cs-nav-link') || l.includes('navLinks')) {
    console.log(`${i+1}: ${l}`);
  }
});
