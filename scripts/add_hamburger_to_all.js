const fs = require('fs');

const pages = [
  'about.html',
  'programs.html',
  'program-detail.html',
  'services.html',
  'service-detail.html'
];

const toggleHtml = `
        <!-- Mobile Hamburger Toggle -->
        <button class="cs-mobile-toggle" aria-label="Toggle Navigation Menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>`;

pages.forEach(p => {
  let html = fs.readFileSync(p, 'utf8');
  if (!html.includes('class="cs-mobile-toggle"')) {
    // Find the consultation button in header
    const searchTarget = '</button>\n      </div>\n    </div>\n  </header>';
    const searchTarget2 = '</button>\r\n      </div>\r\n    </div>\r\n  </header>';
    
    // Or locate <div class="cs-nav-actions">
    const actionsIdx = html.indexOf('<div class="cs-nav-actions">');
    if (actionsIdx !== -1) {
      const actionsEnd = html.indexOf('</div>', actionsIdx);
      // Insert before this </div>
      html = html.substring(0, actionsEnd) + toggleHtml + '\n      ' + html.substring(actionsEnd);
      fs.writeFileSync(p, html, 'utf8');
      console.log(`Added cs-mobile-toggle to ${p}`);
    } else {
      console.error(`Could not find cs-nav-actions in ${p}`);
    }
  } else {
    console.log(`${p} already has cs-mobile-toggle`);
  }
});
