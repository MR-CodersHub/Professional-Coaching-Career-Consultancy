const fs = require('fs');

['css/style.css', 'css/responsive.css', 'css/coaches.css', 'css/animations.css'].forEach(f => {
  if (fs.existsSync(f)) {
    const css = fs.readFileSync(f, 'utf8');
    const lines = css.split('\n');
    lines.forEach((l, i) => {
      if (l.includes('cs-mobile-toggle') || l.includes('mobile-toggle')) {
        console.log(`${f}:${i+1}: ${l}`);
      }
    });
  }
});
