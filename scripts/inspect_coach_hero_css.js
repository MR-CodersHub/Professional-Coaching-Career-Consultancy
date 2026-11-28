const fs = require('fs');
const css = fs.readFileSync('css/coaches.css', 'utf8');

const lines = css.split('\n');
console.log('=== COACHES HERO TITLE RULES ===');
lines.forEach((l, i) => {
  if (l.includes('coaches-hero-title') || l.includes('coaches-hero')) {
    console.log(`L${i+1}: ${l}`);
  }
});
