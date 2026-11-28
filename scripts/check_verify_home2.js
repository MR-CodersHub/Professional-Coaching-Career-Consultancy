const fs = require('fs');
const v = fs.readFileSync('verify.js', 'utf8');

const start = v.indexOf('=== VERIFYING HOME 2');
const end = v.indexOf('=== VERIFYING BLOG DETAIL');
console.log(v.substring(start, end));
