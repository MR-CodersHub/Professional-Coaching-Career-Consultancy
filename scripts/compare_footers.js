const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const coachesHtml = fs.readFileSync('coaches.html', 'utf8');

const getFooter = (html) => {
  const start = html.indexOf('<footer');
  const end = html.indexOf('</footer>') + 9;
  return html.substring(start, end);
};

console.log('--- INDEX FOOTER ---');
console.log(getFooter(indexHtml));
console.log('\n--- COACHES FOOTER ---');
console.log(getFooter(coachesHtml));
