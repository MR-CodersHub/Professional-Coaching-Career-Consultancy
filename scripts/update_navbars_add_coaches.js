const fs = require('fs');

const files = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'program-detail.html',
  'services.html',
  'service-detail.html',
  'blog.html',
  'blog-detail.html',
  'contact.html'
];

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  
  // Look for programs nav link
  const programsRegex = /<li><a href="(?:programs\.html|#programs)" class="cs-nav-link([^"]*)">Programs<\/a><\/li>/g;
  
  if (content.includes('coaches.html')) {
    console.log(`${file} already contains coaches.html`);
    return;
  }
  
  if (programsRegex.test(content)) {
    content = content.replace(programsRegex, (match, extraClasses) => {
      return `${match}\n          <li><a href="coaches.html" class="cs-nav-link">Coaches</a></li>`;
    });
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated navbar in ${file} with Coaches link`);
  } else {
    console.warn(`Could not find programs link in ${file}`);
  }
});
