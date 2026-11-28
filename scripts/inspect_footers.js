const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const hasFooter = content.includes('class="cs-footer"');
  const hasTopGrid = content.includes('footer-top-grid');
  const hasContactCol = content.includes('footer-contact-items') || content.includes('Global Headquarters') || content.includes('Contact Details');
  const hasBottomBar = content.includes('footer-bottom-bar');
  console.log(f.padEnd(22), 'Footer:', hasFooter, '| TopGrid:', hasTopGrid, '| ContactCol:', hasContactCol, '| BottomBar:', hasBottomBar);
});
