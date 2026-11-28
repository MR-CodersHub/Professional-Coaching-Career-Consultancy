const fs = require('fs');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');

const idx = cssResp.indexOf('/* Mobile Header Top Row: Brand (Same as Desktop in 1 Line)');
console.log(cssResp.substring(idx, idx + 1500));
