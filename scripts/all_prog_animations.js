const fs = require('fs');
const progCss = fs.readFileSync('css/programs.css', 'utf8');

const lines = progCss.split('\n');
console.log('=== ALL ANIMATION RULES IN PROGRAMS.CSS ===');
lines.forEach((l, i) => {
  if (l.includes('animation:')) {
    console.log(`L${i+1}: ${l.trim()}`);
  }
});
