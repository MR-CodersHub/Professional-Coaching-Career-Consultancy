const fs = require('fs');
const js = fs.readFileSync('js/script.js', 'utf8');

const idx = js.indexOf("mobileToggle.addEventListener('click'");
if (idx !== -1) {
  console.log(js.substring(idx - 100, idx + 600));
} else {
  console.log('not found');
}
