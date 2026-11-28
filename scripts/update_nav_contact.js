const fs = require('fs');

const files = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'services.html',
  'service.html',
  'blog.html',
  'service-detail.html',
  'services-detail.html',
  'program-detail.html',
  'blog-detail.html'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let content = fs.readFileSync(f, 'utf8');
  let original = content;

  // Replace Contact link in navbars:
  // e.g. <li><a href="#contact" class="cs-nav-link">Contact</a></li>
  // or <li><a href="index.html#contact" class="cs-nav-link">Contact</a></li>
  // or <li><a href="home-2.html#contact" class="cs-nav-link">Contact</a></li>
  content = content.replace(/<li><a\s+href=["'](?:#contact|index\.html#contact|home-2\.html#contact)["']\s+class=["']cs-nav-link(?:\s+active)?["']([^>]*)>Contact<\/a><\/li>/gi, (m, rest) => {
    return `<li><a href="contact.html" class="cs-nav-link"${rest}>Contact</a></li>`;
  });

  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    console.log(`Updated navbar Contact link in ${f}`);
  } else {
    console.log(`No navbar Contact change in ${f}`);
  }
});
