const fs = require('fs');
const v = fs.readFileSync('verify.js', 'utf8');

const start = v.indexOf('=== VERIFYING PROGRAMS PAGE');
const end = v.indexOf('=== VERIFYING SERVICES PAGE');
console.log(v.substring(start, end));
