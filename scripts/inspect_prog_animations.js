const fs = require('fs');
const progCss = fs.readFileSync('css/programs.css', 'utf8');

console.log('=== CTA FLOAT ICONS CSS (lines 484-585) ===');
const lines = progCss.split('\n');
console.log(lines.slice(483, 585).join('\n'));

console.log('\n=== CTA CORNER FLOAT CSS (lines 1869-1900) ===');
console.log(lines.slice(1868, 1905).join('\n'));
