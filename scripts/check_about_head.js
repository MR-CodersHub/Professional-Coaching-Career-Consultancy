const fs = require('fs');
const html = fs.readFileSync('about.html', 'utf8');

const start = html.indexOf('<head>');
const end = html.indexOf('</head>');
console.log(html.substring(start, end));
