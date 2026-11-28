const fs = require('fs');

const files = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'services.html',
  'service.html',
  'service-detail.html',
  'services-detail.html',
  'program-detail.html',
  'blog-detail.html'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let content = fs.readFileSync(f, 'utf8');
  let original = content;

  // In navbars:
  // e.g. <li><a href="#blog" class="cs-nav-link">Blog</a></li>
  // or <li><a href="index.html#blog" class="cs-nav-link">Blog</a></li>
  // or <li><a href="home-2.html#insights" class="cs-nav-link">Blog</a></li>
  // or <li><a href="home-2.html#insights" class="cs-nav-link active">Blog</a></li>
  content = content.replace(/<li><a\s+href=["'](?:#blog|index\.html#blog|home-2\.html#insights)["']\s+class=["']cs-nav-link(?:\s+active)?["']([^>]*)>Blog<\/a><\/li>/gi, (m, rest) => {
    const isBlogPage = f.includes('blog');
    const activeClass = isBlogPage ? ' active' : '';
    const aria = isBlogPage ? ' aria-current="page"' : '';
    return `<li><a href="blog.html" class="cs-nav-link${activeClass}"${aria}${rest}>Blog</a></li>`;
  });

  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    console.log(`Updated navbar Blog link in ${f}`);
  } else {
    console.log(`No navbar change needed in ${f}`);
  }
});
