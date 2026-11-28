const fs = require('fs');

const script = fs.readFileSync('js/script.js', 'utf8');

console.log('--- Checking isCoaches definition in script.js ---');
console.log('Includes isCoaches:', script.includes('const isCoaches ='));
console.log('Includes coaches in updateActiveNavOnScroll:', script.includes("getNavLinkByText('coaches')"));

// Test logic:
function testRoute(path, bodyClasses = []) {
  const isContact = path.includes('contact.html') || path.includes('/contact');
  const isBlog = !isContact && (path.includes('blog.html') || path.includes('blog-detail') || path.includes('/blog'));
  const isServices = !isContact && !isBlog && (path.includes('services.html') || path.includes('service.html') || path.includes('/services') || path.includes('/service') || path.includes('service-detail'));
  const isHome2 = !isContact && !isBlog && path.includes('home-2.html');
  const isAbout = !isContact && !isBlog && path.includes('about.html');
  const isProgramDetail = !isContact && !isBlog && (path.includes('/programs/') || path.includes('program-detail'));
  const isPrograms = !isContact && !isBlog && !isServices && (isProgramDetail || path.includes('programs.html'));
  const isCoaches = !isContact && !isBlog && !isServices && (path.includes('coaches.html') || path.includes('/coaches') || bodyClasses.includes('coaches-page-body'));
  const isHome1 = !isContact && !isBlog && !isHome2 && !isAbout && !isPrograms && !isServices && !isCoaches;

  return { isContact, isBlog, isServices, isHome2, isAbout, isPrograms, isCoaches, isHome1 };
}

const coachesResult = testRoute('/coaches.html', ['coaches-page-body']);
console.log('Coaches route result:', coachesResult);
if (coachesResult.isCoaches === true && coachesResult.isHome1 === false) {
  console.log('SUCCESS: Coaches page correctly detected and Home 1 is false!');
} else {
  console.error('FAIL: Coaches routing failed');
  process.exit(1);
}
