const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');

console.log('=== START OF RESPONSIVE.CSS ===');
const lines = cssResp.split('\n');
console.log(lines.slice(0, 45).join('\n'));
