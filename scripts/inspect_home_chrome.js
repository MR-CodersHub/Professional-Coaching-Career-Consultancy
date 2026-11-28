const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const navStart = html.indexOf('<header');
const navEnd = html.indexOf('</header>') + 9;
console.log('=== NAVBAR in index.html ===');
console.log(html.substring(navStart, navEnd));

const footerStart = html.indexOf('<footer');
const footerEnd = html.indexOf('</footer>') + 9;
console.log('\n=== FOOTER in index.html ===');
console.log(html.substring(footerStart, footerEnd));

const modalStart = html.indexOf('id="consultation-modal"');
if (modalStart !== -1) {
  const modalDivStart = html.lastIndexOf('<div', modalStart);
  const modalDivEnd = html.indexOf('<!-- Structured Data', modalDivStart) !== -1 ? html.indexOf('<!-- Structured Data', modalDivStart) : modalDivStart + 2500;
  console.log('\n=== MODAL in index.html ===');
  console.log(html.substring(modalDivStart, modalDivEnd));
}
