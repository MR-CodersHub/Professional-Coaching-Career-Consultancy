const fs = require('fs');
const progHtml = fs.readFileSync('programs.html', 'utf8');
const progCss = fs.readFileSync('css/programs.css', 'utf8');

const start = progHtml.indexOf('id="cta"');
const end = progHtml.indexOf('</section>', start);
console.log('=== programs.html CTA SECTION HTML ===');
console.log(progHtml.substring(start - 40, end + 10));

console.log('=== CSS RULES FOR CTA FLOATING / ANIMATIONS ===');
const cssLines = progCss.split('\n');
cssLines.forEach((line, i) => {
  if (line.includes('animation') || line.includes('float') || line.includes('cta-floating') || line.includes('floating-badge')) {
    console.log(`L${i+1}: ${line}`);
  }
});
