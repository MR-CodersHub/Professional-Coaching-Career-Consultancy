const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');
const lines = cssResp.split('\n');
console.log('=== LINES 250 - 350 ===');
console.log(lines.slice(250, 350).join('\n'));
