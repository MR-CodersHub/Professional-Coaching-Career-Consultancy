const fs = require('fs');
const cssCoaches = fs.readFileSync('css/coaches.css', 'utf8');

const lines = cssCoaches.split('\n');
console.log('=== MATCHES IN COACHES.CSS ===');
lines.forEach((l, i) => {
  if (l.includes('toggle') || l.includes('nav') || l.includes('hamburger') || l.includes('brand')) {
    console.log(`L${i+1}: ${l}`);
  }
});
