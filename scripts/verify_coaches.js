const fs = require('fs');

const html = fs.readFileSync('coaches.html', 'utf8');
const css = fs.readFileSync('css/coaches.css', 'utf8');
const js = fs.readFileSync('js/coaches.js', 'utf8');

const checks = [
  { name: 'Section 01 Hero present and untouched (id="hero")', test: html.includes('id="hero"') && html.includes('coaches-hero-section') },
  { name: 'Section 02 Meet Our Expert Coaches present (id="coaches-roster")', test: html.includes('id="coaches-roster"') },
  { name: 'Section 02 4-card desktop carousel track', test: html.includes('coach-carousel-track') },
  { name: 'Section 02 View Programs button with query param', test: html.includes('program-detail.html?slug=') },
  { name: 'Section 03 Success Stories present (id="success-stories")', test: html.includes('id="success-stories"') },
  { name: 'Section 03 Testimonial carousel present', test: html.includes('stories-carousel-track') },
  { name: 'Section 04 Explore Our Programs present (id="programs-overview")', test: html.includes('id="programs-overview"') },
  { name: 'Section 04 Four program cards', test: (
      html.includes('Full Stack Development') &&
      html.includes('Interview Preparation') &&
      html.includes('Career Strategy') &&
      html.includes('Skill Development')
    )
  },
  { name: 'Section 05 Final CTA Heading matches', test: html.includes('Ready to Start Your Career Journey?') },
  { name: 'Section 05 Contact Us links to contact.html', test: html.includes('href="contact.html"') },
  { name: 'Section 05 Book a Consultation links to contact.html', test: html.includes('href="contact.html#contact-form"') },
  { name: 'CSS has styling for Sections 02-05', test: css.includes('.coaches-roster-section') && css.includes('.coaches-stories-section') && css.includes('.coaches-programs-section') && css.includes('.coaches-final-cta-section') },
  { name: 'JS has carousel controls logic', test: js.includes('coachTrack') && js.includes('storyTrack') }
];

console.log('--- COACHES PAGE VERIFICATION ---');
let allPassed = true;
checks.forEach(c => {
  console.log(`[${c.test ? 'PASS' : 'FAIL'}] ${c.name}`);
  if (!c.test) allPassed = false;
});

if (!allPassed) {
  process.exit(1);
} else {
  console.log('All coaches page checks passed successfully!');
}
