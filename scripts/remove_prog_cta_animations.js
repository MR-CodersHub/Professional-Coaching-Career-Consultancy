const fs = require('fs');

// 1. Update programs.html
let progHtml = fs.readFileSync('programs.html', 'utf8');

// Find the floating icons block in programs.html CTA section
const iconBlockStart = progHtml.indexOf('<!-- Floating Coaching & Consulting Concept Icons -->');
const iconBlockEnd = progHtml.indexOf('<div class="cta-banner-content text-center">');

if (iconBlockStart !== -1 && iconBlockEnd !== -1) {
  progHtml = progHtml.substring(0, iconBlockStart) + progHtml.substring(iconBlockEnd);
  fs.writeFileSync('programs.html', progHtml, 'utf8');
  console.log('Successfully removed floating icon badges from programs.html CTA section');
} else {
  console.log('Floating icon block not found in programs.html');
}

// 2. Update css/programs.css
let progCss = fs.readFileSync('css/programs.css', 'utf8');

// Disable all animations on CTA corner floats and icons
progCss = progCss.replace(
  `.cta-corner-float.corner-left {\n  top: 35px;\n  left: 35px;\n  width: 105px;\n  height: 105px;\n  animation: floatSlow 6s ease-in-out infinite;\n}`,
  `.cta-corner-float.corner-left {\n  top: 35px;\n  left: 35px;\n  width: 105px;\n  height: 105px;\n  animation: none !important;\n  transform: none !important;\n}`
);

progCss = progCss.replace(
  `.cta-corner-float.corner-right {\n  bottom: 35px;\n  right: 35px;\n  width: 110px;\n  height: 110px;\n  animation: floatSlowReverse 6.5s ease-in-out infinite;\n}`,
  `.cta-corner-float.corner-right {\n  bottom: 35px;\n  right: 35px;\n  width: 110px;\n  height: 110px;\n  animation: none !important;\n  transform: none !important;\n}`
);

// Add rule to ensure .cta-float-icon and cta-corner-float have no animations
const ctaNoAnimRule = `
/* CTA Animations Disabled */
.cta-corner-float,
.cta-corner-float.corner-left,
.cta-corner-float.corner-right {
  animation: none !important;
  transform: none !important;
}

.cta-float-icon {
  display: none !important;
  animation: none !important;
}
`;

if (!progCss.includes('/* CTA Animations Disabled */')) {
  progCss += '\n' + ctaNoAnimRule;
}

fs.writeFileSync('css/programs.css', progCss, 'utf8');
console.log('Successfully updated css/programs.css to remove CTA animations');
