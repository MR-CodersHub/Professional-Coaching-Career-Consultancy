const fs = require('fs');
const html = fs.readFileSync('home-2.html', 'utf8');
const lines = html.split('\n');

console.log('--- Section 2 (lines 225-240) ---');
console.log(lines.slice(225, 240).join('\n'));

console.log('--- Section 3 (lines 340-355) ---');
console.log(lines.slice(340, 355).join('\n'));

console.log('--- Section 5 (lines 755-770) ---');
console.log(lines.slice(755, 770).join('\n'));

console.log('--- Section 6 (lines 880-895) ---');
console.log(lines.slice(880, 895).join('\n'));
