const fs = require('fs');
const html = fs.readFileSync('home-2.html', 'utf8');

console.log('--- Section 1 (Hero) ---');
const lines = html.split('\n');
console.log(lines.slice(110, 125).join('\n'));

console.log('--- Section (Difference) lines 630-645 ---');
console.log(lines.slice(630, 645).join('\n'));

console.log('--- Section (CTA) lines 1010-1025 ---');
console.log(lines.slice(1010, 1025).join('\n'));
