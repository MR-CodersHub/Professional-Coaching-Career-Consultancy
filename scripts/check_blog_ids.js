const fs = require('fs');

const js = fs.readFileSync('js/blog-detail.js', 'utf8');
const idMatches = js.match(/['"]?(\d+)['"]?:\s*\{\s*id:\s*['"](\d+)['"]/g);
console.log('Found IDs in blog-detail.js:', idMatches);
