const fs = require('fs');
const cssStyle = fs.readFileSync('css/style.css', 'utf8');

const idx = cssStyle.indexOf('.section-title');
if (idx !== -1) {
  console.log(cssStyle.substring(idx - 50, idx + 400));
} else {
  console.log('not found in style.css');
}
