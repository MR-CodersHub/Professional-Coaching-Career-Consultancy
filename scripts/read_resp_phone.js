const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');
const lines = cssResp.split('\n');
console.log('=== LINES 110 - 250 ===');
console.log(lines.slice(110, 250).join('\n'));
