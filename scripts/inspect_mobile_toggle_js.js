const fs = require('fs');
const scriptJs = fs.readFileSync('js/script.js', 'utf8');

let idx = 0;
while ((idx = scriptJs.indexOf('mobileToggle', idx)) !== -1) {
  console.log('Match at ' + idx + ':');
  console.log(scriptJs.substring(idx - 20, idx + 250));
  idx += 12;
}
