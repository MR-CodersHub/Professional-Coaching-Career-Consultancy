const fs = require('fs');

const files = ['index.html', 'home-2.html', 'about.html', 'programs.html', 'services.html', 'blog-detail.html'];
files.forEach(f => {
  if (fs.existsSync(f)) {
    const html = fs.readFileSync(f, 'utf8');
    const matches = html.match(/<a[^>]*href=["'][^"']*blog[^"']*["'][^>]*>[\s\S]*?<\/a>/gi);
    console.log(`${f}:`, matches ? matches.map(m => m.replace(/\s+/g, ' ').trim()) : 'none');
  }
});

console.log('\n--- Checking blog-detail.html content ---');
if (fs.existsSync('blog-detail.html')) {
  const bd = fs.readFileSync('blog-detail.html', 'utf8');
  console.log('blog-detail.html length:', bd.length);
  const title = bd.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  console.log('Title in blog-detail.html:', title ? title[1].trim() : 'no h1');
}
