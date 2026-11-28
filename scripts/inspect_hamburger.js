const fs = require('fs');

const coachesHtml = fs.readFileSync('coaches.html', 'utf8');
const scriptJs = fs.readFileSync('js/script.js', 'utf8');

console.log('=== HAMBURGER BUTTON IN COACHES.HTML ===');
const hIdx = coachesHtml.indexOf('cs-mobile-toggle');
console.log(coachesHtml.substring(hIdx - 50, hIdx + 250));

console.log('=== SCRIPT.JS MOBILE TOGGLE LISTENER ===');
const sIdx = scriptJs.indexOf('mobileToggle');
console.log(scriptJs.substring(sIdx - 20, sIdx + 500));
