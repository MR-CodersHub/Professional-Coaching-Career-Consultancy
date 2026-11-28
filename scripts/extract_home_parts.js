const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// 1. Exact Navbar
const navMatch = html.match(/<header class="cs-navbar"[\s\S]*?<\/header>/);
console.log('--- FOUND NAVBAR ---', !!navMatch);

// 2. Exact Footer
const footerMatch = html.match(/<footer class="cs-footer">[\s\S]*?<\/footer>/);
console.log('--- FOUND FOOTER ---', !!footerMatch);

// 3. Exact Modal
const modalMatch = html.match(/<div class="modal-overlay" id="consultation-modal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
console.log('--- FOUND MODAL ---', !!modalMatch);

if (navMatch && footerMatch && modalMatch) {
  fs.writeFileSync('scripts/home_nav.html', navMatch[0], 'utf8');
  fs.writeFileSync('scripts/home_footer.html', footerMatch[0], 'utf8');
  fs.writeFileSync('scripts/home_modal.html', modalMatch[0], 'utf8');
  console.log('Successfully saved navbar, footer, and modal parts!');
}
