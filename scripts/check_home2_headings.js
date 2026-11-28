const fs = require('fs');
const html = fs.readFileSync('home-2.html', 'utf8');

console.log('=== HEADINGS IN HOME-2.HTML ===');
const lines = html.split('\n');
lines.forEach((l, i) => {
  if (l.includes('<h1') || l.includes('<h2') || l.includes('Strategic Career Guidance') || l.includes('Your Next Career Move') || l.includes('Build a Career That')) {
    console.log(`L${i+1}: ${l}`);
  }
});
