const fs = require('fs');

const coachesHtml = fs.readFileSync('coaches.html', 'utf8');

const brandIdx = coachesHtml.indexOf('class=\"brand-identity\"');
console.log('=== BRAND IDENTITY IN COACHES.HTML ===');
console.log(coachesHtml.substring(brandIdx, brandIdx + 500));
