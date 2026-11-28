const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const footerMatch = content.match(/<h4 class="footer-col-heading">Navigation<\/h4>[\s\S]*?<\/ul>/);
  if (footerMatch) {
    console.log(f.padEnd(22), footerMatch[0].replace(/\s+/g, ' '));
  }
});
