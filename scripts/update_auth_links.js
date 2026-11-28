const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
  let html = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Replace data-open-auth="login" with direct link to login.html
  if (html.includes('data-open-auth="login"') || html.includes('href="#login"')) {
    html = html.replace(/href="#login"\s+class="profile-dropdown-item"\s+data-open-auth="login"/g, 'href="login.html" class="profile-dropdown-item"');
    html = html.replace(/href="#login"\s+class="cs-nav-link cs-nav-auth-link"\s+data-open-auth="login"/g, 'href="login.html" class="cs-nav-link cs-nav-auth-link"');
    html = html.replace(/href="#login"/g, 'href="login.html"');
    changed = true;
  }

  // Replace data-open-auth="signup" with direct link to register.html
  if (html.includes('data-open-auth="signup"') || html.includes('href="#signup"')) {
    html = html.replace(/href="#signup"\s+class="profile-dropdown-item"\s+data-open-auth="signup"/g, 'href="register.html" class="profile-dropdown-item"');
    html = html.replace(/href="#signup"\s+class="cs-nav-link cs-nav-auth-link signup-highlight"\s+data-open-auth="signup"/g, 'href="register.html" class="cs-nav-link cs-nav-auth-link signup-highlight"');
    html = html.replace(/href="#signup"/g, 'href="register.html"');
    changed = true;
  }

  // Remove any stray data-open-auth attribute
  if (html.includes('data-open-auth')) {
    html = html.replace(/\s*data-open-auth="[^"]*"/g, '');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, html, 'utf8');
    console.log(`Updated auth links in: ${file}`);
  }
});

console.log('All HTML files updated with direct login.html and register.html links!');
