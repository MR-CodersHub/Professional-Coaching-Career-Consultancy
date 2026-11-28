const fs = require('fs');
const cssHome2 = fs.readFileSync('css/home-2.css', 'utf8');

const idx = cssHome2.indexOf('.section-title');
if (idx !== -1) {
  console.log(cssHome2.substring(idx - 50, idx + 400));
} else {
  console.log('not found in home-2.css');
}
