const fs = require('fs');

// 1. Read files
let coachesHtml = fs.readFileSync('coaches.html', 'utf8');
const indexHtml = fs.readFileSync('index.html', 'utf8');

// 2. Extract Home page footer
const idxFooterStart = indexHtml.indexOf('<footer');
const idxFooterEnd = indexHtml.indexOf('</footer>') + 9;
let homeFooter = indexHtml.substring(idxFooterStart, idxFooterEnd);

// In the home footer, ensure navigation links point to the actual site pages when on coaches.html:
homeFooter = homeFooter
  .replace('<li><a href="#hero">Home</a></li>', '<li><a href="index.html">Home</a></li>')
  .replace('<li><a href="#executive-immersion">Home 2 (Executive Suite)</a></li>', '<li><a href="home-2.html">Home 2</a></li>')
  .replace('<li><a href="#about">About Us</a></li>', '<li><a href="about.html">About Us</a></li>')
  .replace('<li><a href="#programs">Programs</a></li>', '<li><a href="programs.html">Programs</a></li>')
  .replace('<li><a href="#services">Specialized Services</a></li>', '<li><a href="coaches.html">Coaches</a></li>\n            <li><a href="services.html">Specialized Services</a></li>')
  .replace('<li><a href="#blog">Editorial Blog</a></li>', '<li><a href="blog.html">Editorial Blog</a></li>')
  .replace('<li><a href="#contact">Contact Advisory</a></li>', '<li><a href="contact.html">Contact Advisory</a></li>');

// Replace footer in coaches.html
const coachesFooterStart = coachesHtml.indexOf('<footer');
const coachesFooterEnd = coachesHtml.indexOf('</footer>') + 9;

if (coachesFooterStart !== -1 && coachesFooterEnd !== -1) {
  // Also remove everything between </footer> and <script src="js/theme.js"> (the exposed section after footer)
  const scriptStart = coachesHtml.indexOf('<script src="js/theme.js">');
  
  const beforeFooter = coachesHtml.substring(0, coachesFooterStart);
  const afterScripts = coachesHtml.substring(scriptStart);
  
  // Replace footer and remove section after footer
  coachesHtml = beforeFooter + homeFooter + '\n\n  ' + afterScripts;
  
  fs.writeFileSync('coaches.html', coachesHtml, 'utf8');
  console.log('Successfully updated coaches.html footer to match home page and removed section after footer!');
} else {
  console.error('Could not find footer in coaches.html');
  process.exit(1);
}
