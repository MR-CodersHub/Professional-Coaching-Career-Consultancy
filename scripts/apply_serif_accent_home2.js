const fs = require('fs');

// 1. Update home-2.html
let htmlHome2 = fs.readFileSync('home-2.html', 'utf8');

// Ensure section-title has serif-accent in Measurable Professional Growth.
const oldWhyTitle = `<h2 class="section-title">
          Strategic Career Guidance.<br>
          <span class="serif-accent">Measurable Professional Growth.</span>
        </h2>`;

if (!htmlHome2.includes(oldWhyTitle)) {
  htmlHome2 = htmlHome2.replace(
    /Strategic Career Guidance\.[\s\S]*?Measurable Professional Growth\.[\s\S]*?<\/h2>/,
    `Strategic Career Guidance.<br>\n          <span class="serif-accent">Measurable Professional Growth.</span>\n        </h2>`
  );
}

// Update final CTA heading in home-2.html
htmlHome2 = htmlHome2.replace(
  `<h2 class="final-cta-heading">\n              Your Next Career Move Starts Here.\n            </h2>`,
  `<h2 class="final-cta-heading">\n              Your Next Career Move<br>\n              <span class="serif-accent">Starts Here.</span>\n            </h2>`
);

fs.writeFileSync('home-2.html', htmlHome2, 'utf8');
console.log('Successfully updated home-2.html headings');

// 2. Update css/home-2.css
let cssHome2 = fs.readFileSync('css/home-2.css', 'utf8');

const serifAccentRuleHome2 = `
/* Global & Section Accent Typography (Distinct Font & Brand Accent Color) */
.serif-accent,
.section-title .serif-accent,
.final-cta-heading .serif-accent,
.home2-hero-title .serif-accent,
h1 .serif-accent,
h2 .serif-accent,
h3 .serif-accent {
  font-family: var(--font-serif) !important;
  font-style: italic !important;
  color: var(--burnt-terracotta, #DE5A34) !important;
}

[data-theme="dark"] .serif-accent,
[data-theme="dark"] .section-title .serif-accent,
[data-theme="dark"] .final-cta-heading .serif-accent,
[data-theme="dark"] .home2-hero-title .serif-accent,
[data-theme="dark"] h1 .serif-accent,
[data-theme="dark"] h2 .serif-accent,
[data-theme="dark"] h3 .serif-accent {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}
`;

if (!cssHome2.includes('.final-cta-heading .serif-accent')) {
  cssHome2 += '\n' + serifAccentRuleHome2;
  fs.writeFileSync('css/home-2.css', cssHome2, 'utf8');
  console.log('Successfully updated css/home-2.css with .serif-accent styling');
}

// 3. Update css/style.css to ensure global support
let cssStyle = fs.readFileSync('css/style.css', 'utf8');
if (!cssStyle.includes('.final-cta-heading .serif-accent')) {
  cssStyle += '\n' + serifAccentRuleHome2;
  fs.writeFileSync('css/style.css', cssStyle, 'utf8');
  console.log('Successfully updated css/style.css with global .serif-accent styling');
}
