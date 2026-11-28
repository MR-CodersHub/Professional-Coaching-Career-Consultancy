const fs = require('fs');

const html = fs.readFileSync('blog-detail.html', 'utf8');
console.log('blog-detail.html total characters:', html.length);
const lines = html.split('\n');
console.log('Total lines:', lines.length);

lines.forEach((l, i) => {
  if (l.includes('<section') || l.includes('</section>') || l.includes('<article') || l.includes('id="') || l.includes('class="blog-detail')) {
    console.log(`${i+1}: ${l.trim().substring(0, 100)}`);
  }
});
