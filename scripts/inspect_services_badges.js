const fs = require('fs');

const html = fs.readFileSync('services.html', 'utf8');
const lines = html.split('\n');

lines.forEach((l, i) => {
  if (l.includes('cs-badge') || l.includes('COMPREHENSIVE CAREER SUPPORT')) {
    console.log(`Line ${i+1}: ${l.trim()}`);
  }
});
