const fs = require('fs');

const pages = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'coaches.html',
  'services.html',
  'blog.html',
  'contact.html'
];

pages.forEach(p => {
  const content = fs.readFileSync(p, 'utf8');
  if (content.includes('EMPOWERING STUDENTS') || content.includes('ABOUT CAREERSPRING')) {
    console.log(`Found in: ${p}`);
  }
});
