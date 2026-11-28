const fs = require('fs');
const cssStyle = fs.readFileSync('css/style.css', 'utf8');

const lines = cssStyle.split('\n');
console.log('=== MATCHES FOR serif-accent IN style.css ===');
lines.forEach((l, i) => {
  if (l.includes('serif-accent')) {
    console.log(`L${i+1}: ${l}`);
  }
});
