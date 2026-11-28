const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');
const lines = cssResp.split('\n');
console.log(lines.slice(50, 110).join('\n'));
