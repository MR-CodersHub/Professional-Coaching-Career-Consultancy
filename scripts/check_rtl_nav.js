const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');

const lines = cssResp.split('\n');
console.log('=== RTL NAV-LINKS IN RESPONSIVE.CSS ===');
lines.forEach((l, i) => {
  if (l.includes('nav-links') || l.includes('mobile-toggle')) {
    console.log(`L${i+1}: ${l}`);
  }
});
