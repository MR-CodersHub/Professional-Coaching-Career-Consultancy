const fs = require('fs');

const js = fs.readFileSync('js/blog-detail.js', 'utf8');
const titles = js.match(/title:\s*['"]([^'"]+)['"]/g);
console.log('Titles in blog-detail.js:');
titles.forEach(t => console.log('  ' + t));
