const fs = require('fs');

const cssCoaches = fs.readFileSync('css/coaches.css', 'utf8');
const cssStyle = fs.readFileSync('css/style.css', 'utf8');

console.log('--- DARK THEME IN STYLE.CSS ---');
let idx = 0;
while ((idx = cssStyle.indexOf('[data-theme="dark"]', idx)) !== -1) {
  console.log(cssStyle.substring(idx, idx + 400));
  console.log('--------------------------------');
  idx += 19;
  if (idx > 1000) break;
}

console.log('--- DARK THEME IN COACHES.CSS ---');
let cidx = 0;
while ((cidx = cssCoaches.indexOf('[data-theme="dark"]', cidx)) !== -1) {
  console.log(cssCoaches.substring(cidx, cidx + 300));
  console.log('--------------------------------');
  cidx += 19;
  if (cidx > 3000) break;
}
