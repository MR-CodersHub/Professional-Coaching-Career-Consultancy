const fs = require('fs');

['css/about.css', 'css/programs.css', 'css/services.css', 'css/contact.css'].forEach(f => {
  if (fs.existsSync(f)) {
    const content = fs.readFileSync(f, 'utf8');
    console.log('=== ' + f + ' DARK THEME RULES ===');
    const idx = content.indexOf('[data-theme="dark"]');
    if (idx !== -1) {
      console.log(content.substring(idx, idx + 800));
    }
  }
});
