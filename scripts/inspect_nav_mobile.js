const fs = require('fs');

const cssStyle = fs.readFileSync('css/style.css', 'utf8');
const cssResp = fs.readFileSync('css/responsive.css', 'utf8');

const search = (css, name) => {
  console.log(`=== ${name} MOBILE NAVBAR / NAV-ACTIONS ===`);
  const lines = css.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('cs-nav-actions') || l.includes('cs-mobile-toggle') || l.includes('brand-identity') || l.includes('cs-navbar-inner')) {
      console.log(`L${i+1}: ${l}`);
    }
  });
};

search(cssStyle, 'style.css');
search(cssResp, 'responsive.css');
