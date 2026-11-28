const fs = require('fs');
const html = fs.readFileSync('coaches.html', 'utf8');

const start = html.indexOf('<div class="cs-nav-actions">');
const end = html.indexOf('</header>');
console.log(html.substring(start, end));
