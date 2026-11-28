const fs = require('fs');

const cssHome2 = fs.readFileSync('css/home-2.css', 'utf8');

const lines = cssHome2.split('\n');
console.log('=== MATCHES FOR serif-accent IN home-2.css ===');
lines.forEach((l, i) => {
  if (l.includes('serif-accent') || l.includes('section-title') || l.includes('final-cta-heading')) {
    console.log(`L${i+1}: ${l}`);
  }
});
