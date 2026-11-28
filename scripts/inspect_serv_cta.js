const fs = require('fs');
const servHtml = fs.readFileSync('services.html', 'utf8');

const ctaIdx = servHtml.indexOf('cta-monument-banner');
if (ctaIdx !== -1) {
  console.log(servHtml.substring(ctaIdx - 100, ctaIdx + 1200));
} else {
  const lastSection = servHtml.lastIndexOf('<section');
  console.log(servHtml.substring(lastSection, lastSection + 800));
}
