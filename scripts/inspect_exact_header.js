const fs = require('fs');
const html = fs.readFileSync('coaches.html', 'utf8');

const start = html.indexOf('<header');
const end = html.indexOf('</header>') + 9;
console.log(html.substring(start, end));
