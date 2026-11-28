const fs = require('fs');

// Test toggle script logic
const scriptJs = fs.readFileSync('js/script.js', 'utf8');

console.log('--- CHECKING TOGGLE LISTENER IN script.js ---');
const idx = scriptJs.indexOf('mobileToggle.addEventListener');
console.log(scriptJs.substring(idx - 50, idx + 400));
