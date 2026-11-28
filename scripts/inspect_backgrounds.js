const fs = require('fs');

const cssCoaches = fs.readFileSync('css/coaches.css', 'utf8');

console.log('--- ALL BACKGROUND RULES IN COACHES.CSS ---');
const lines = cssCoaches.split('\n');
lines.forEach((line, i) => {
  if (line.includes('background') && (line.includes('section') || line.includes('body') || line.includes('cta-card') || line.includes('backdrop') || line.includes('hero'))) {
    console.log(`L${i+1}: ${line.trim()}`);
  }
});
