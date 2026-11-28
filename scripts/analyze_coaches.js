const fs = require('fs');

const html = fs.readFileSync('coaches.html', 'utf8');
console.log('coaches.html total characters:', html.length);

const sectionRegex = /<section[\s\S]*?<\/section>/g;
let match;
let count = 0;
while ((match = sectionRegex.exec(html)) !== null) {
  count++;
  const s = match[0];
  const idMatch = s.match(/id="([^"]+)"/);
  const classMatch = s.match(/class="([^"]+)"/);
  const hMatch = s.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/);
  console.log(`Section ${count}: id="${idMatch ? idMatch[1] : 'none'}" | class="${classMatch ? classMatch[1] : 'none'}"`);
  if (hMatch) {
    console.log(`  Heading: ${hMatch[1].replace(/<[^>]+>/g, '').trim()}`);
  }
}
