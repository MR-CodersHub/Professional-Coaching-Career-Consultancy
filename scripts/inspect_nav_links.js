const fs = require('fs');

['index.html', 'coaches.html', 'programs.html'].forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const start = html.indexOf('class="cs-nav-links"');
  const end = html.indexOf('</ul>', start);
  console.log(`=== ${f} CS-NAV-LINKS ===`);
  console.log(html.substring(start - 10, end + 5));
});
