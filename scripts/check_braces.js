const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');

// Check curly brace balance
let open = 0;
const lines = cssResp.split('\n');
lines.forEach((l, i) => {
  for (let ch of l) {
    if (ch === '{') open++;
    if (ch === '}') open--;
  }
  if (i < 250) {
    if (l.includes('@media') || l.includes('cs-mobile-toggle') || l.includes('section-spacing')) {
      console.log(`L${i+1} (open: ${open}): ${l.trim()}`);
    }
  }
});
console.log('Final open brace count:', open);
