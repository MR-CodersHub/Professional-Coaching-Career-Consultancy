const fs = require('fs');

['about.html', 'programs.html', 'services.html'].forEach(p => {
  const html = fs.readFileSync(p, 'utf8');
  const start = html.indexOf('<div class="cs-nav-actions">');
  const end = html.indexOf('</header>', start);
  console.log(`=== ${p} NAV-ACTIONS ===`);
  console.log(html.substring(start, end));
});
