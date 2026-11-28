const fs = require('fs');
const v = fs.readFileSync('verify.js', 'utf8');

const idx = v.indexOf('Final CTA Clean Without Grad Cap Decoration');
if (idx !== -1) {
  console.log(v.substring(idx - 100, idx + 400));
}
