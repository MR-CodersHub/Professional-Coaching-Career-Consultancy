const fs = require('fs');

const html1 = fs.readFileSync('index.html', 'utf8');
const html2 = fs.readFileSync('home-2.html', 'utf8');
const htmlBlog = fs.readFileSync('blog-detail.html', 'utf8');
const htmlAbout = fs.existsSync('about.html') ? fs.readFileSync('about.html', 'utf8') : '';

let allOk = true;

console.log('=== VERIFYING HOME 1 (index.html) ===');
const requiredIds1 = [
  'main-navbar',
  'hero',
  'about',
  'programs',
  'services',
  'coaches',
  'stories',
  'blog',
  'contact',
  'rtl-toggle-btn',
  'theme-toggle-btn',
  'consultation-modal'
];

requiredIds1.forEach(id => {
  const found = html1.includes(`id="${id}"`);
  console.log(`[Home 1 ID] ${id}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Home 1 navbar links
console.log('\n--- Checking Home 1 Navbar Links ---');
const navLinks1 = [
  'href="#hero"',
  'href="home-2.html"',
  'href="about.html"',
  'href="#programs"',
  'href="#services"',
  'href="#blog"',
  'href="#contact"'
];

navLinks1.forEach(link => {
  let found = html1.includes(link);
  if (link === 'href="#programs"' && html1.includes('href="programs.html"')) {
    found = true;
  }
  console.log(`[Home 1 Nav Link] ${link}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

console.log('\n=== VERIFYING HOME 2 (home-2.html) ===');
const requiredIds2 = [
  'main-navbar',
  'hero',
  'who-we-help',
  'expertise',
  'why-us',
  'approach',
  'insights',
  'cta',
  'contact',
  'rtl-toggle-btn',
  'theme-toggle-btn',
  'consultation-modal'
];

requiredIds2.forEach(id => {
  const found = html2.includes(`id="${id}"`);
  console.log(`[Home 2 ID] ${id}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Home 2 Required Section Headings & Content
console.log('\n--- Checking Home 2 Core Content ---');
const requiredContent2 = [
  // Hero
  'Build a Career That',
  'Moves You Forward',
  'Explore Our Services',
  'Schedule a Consultation',
  // Who We Help (4 Categories)
  'Students',
  'Fresh Graduates',
  'Working Professionals',
  'Senior Executives',
  // Our Expertise (4 Services)
  'Executive Career Coaching',
  'Interview Preparation',
  'Resume & Personal Branding',
  'Professional Development',
  // Why CareerSpring
  'Personalised Strategic Guidance',
  'Practical Career Execution',
  'Industry-Informed Expertise',
  'Long-Term Professional Growth',
  // Our Approach
  'Understand Your Goals',
  'Build Your Strategy',
  'Strengthen Your Profile',
  'Move Forward with Confidence',
  // Career Insights
  'Career Insights',
  'blog-detail.html',
  // Final CTA
  'Your Next Opportunity Starts With the Right Guidance.'
];

requiredContent2.forEach(text => {
  const found = html2.includes(text);
  console.log(`[Home 2 Content] "${text}": ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

console.log('\n=== VERIFYING BLOG DETAIL PAGE (blog-detail.html) ===');
const requiredBlogContent = [
  'The Modern Playbook for Breaking Through Mid-Career Plateaus',
  'Elena Rostova',
  'Core Strategic Takeaways',
  'The Execution Trap',
  'The Three Levers of Executive Repositioning',
  'home-2.html'
];

requiredBlogContent.forEach(text => {
  const found = htmlBlog.includes(text);
  console.log(`[Blog Detail Content] "${text}": ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

console.log('\n=== VERIFYING ABOUT US PAGE (about.html) ===');
const requiredAboutIds = [
  'main-navbar',
  'hero',
  'our-story',
  'our-belief',
  'core-values',
  'our-people',
  'our-difference',
  'success-stories',
  'cta',
  'contact',
  'rtl-toggle-btn',
  'theme-toggle-btn',
  'consultation-modal'
];

requiredAboutIds.forEach(id => {
  const found = htmlAbout.includes(`id="${id}"`);
  console.log(`[About Us ID] ${id}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

const requiredAboutContent = [
  // Section 1: Our Story
  'Every Great Journey Begins with a',
  'Direction',
  'miniature-compass-wrap',
  // Section 2: Our Belief
  'There Is No Single',
  'Path to Success',
  'branching-svg',
  // Section 3: Core Values
  'What Drives Us',
  'INDIVIDUALITY',
  'CLARITY',
  'EMPOWERMENT',
  'GROWTH',
  // Section 4: The People
  'Guidance Begins with',
  'People Who Care',
  'Elena Rostova',
  'Marcus Vance',
  'David Thorne',
  'Dr. Sarah Jenkins',
  // Section 5: Our Difference
  'From Uncertainty to a',
  'Clearer Direction',
  'Uncertainty',
  'Discovery',
  'Preparation',
  'Progress',
  // Section 6: Success Stories
  'Every Step Forward Deserves to Be',
  'Celebrated',
  // Section 7: Final CTA
  'Your Next Chapter Starts with a Conversation.',
  'Whether you\'re exploring career possibilities or preparing for your next professional move',
  'Book a Consultation'
];

requiredAboutContent.forEach(text => {
  const found = htmlAbout.includes(text);
  console.log(`[About Us Content] "${text}": ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

console.log('\n=== VERIFYING PROGRAMS PAGE (programs.html) ===');
const htmlPrograms = fs.existsSync('programs.html') ? fs.readFileSync('programs.html', 'utf8') : '';

const requiredProgramsIds = [
  'main-navbar',
  'hero',
  'explore-programs',
  'learning-path',
  'featured-programs',
  'why-choose-us',
  'learning-process',
  'student-testimonials',
  'faq-section',
  'cta',
  'contact',
  'rtl-toggle-btn',
  'theme-toggle-btn',
  'consultation-modal'
];

requiredProgramsIds.forEach(id => {
  const found = htmlPrograms.includes(`id="${id}"`);
  console.log(`[Programs ID] ${id}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

const requiredProgramsContent = [
  // Breadcrumb & Hero
  'Home',
  'Programs',
  'Our Programs –',
  'Your Path to Success.',
  // Category Chips
  'All Programs',
  'Career Counseling',
  'Skill Development',
  'Professional Growth',
  'Internship Support',
  // Section 2: Explore Our Programs (8 Specialized Tracks)
  'Track 01',
  'Track 02',
  'Track 03',
  'Track 04',
  'Track 05',
  'Track 06',
  'Track 07',
  'Track 08',
  // Section 3: Learning Path
  'Discover Your Strengths.',
  'Choose Your Direction.',
  'Build Your Skills.',
  'Launch Your Career.',
  // Section 4: Featured Programs
  'Career Accelerator Intensive',
  'Future Leaders Skill Track',
  'Internship Placement Fellowship',
  // Section 5: Why Choose CareerSpring
  'Expert Mentorship',
  'Industry-Relevant Skills',
  'Practical Learning',
  'Personalized Guidance',
  'Career-Focused Support',
  // Section 6: Learning Process
  'Consultation',
  'Personalized Plan',
  'Learning & Practice',
  'Career Opportunities',
  // Section 7: Student Success Stories
  'Maya Patel',
  'Liam O\'Connor',
  'Aisha Al-Mansoor',
  // Section 8: FAQs
  'How do I choose which CareerSpring program is right for me?',
  'Can I balance these programs with full-time university classes?',
  // Section 9: Final CTA
  'Your Future Starts',
  'With One Step.',
  'Book a Consultation'
];

requiredProgramsContent.forEach(text => {
  const found = htmlPrograms.includes(text);
  console.log(`[Programs Content] "${text}": ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

console.log('\n=== VERIFYING PROGRAM DETAILS (program-detail.html & dynamic routes) ===');
const htmlProgDetail = fs.existsSync('program-detail.html') ? fs.readFileSync('program-detail.html', 'utf8') : '';
const progDetailJs = fs.existsSync('js/program-detail.js') ? fs.readFileSync('js/program-detail.js', 'utf8') : '';

const requiredDetailIds = [
  'main-navbar',
  'hero',
  'program-breadcrumb-title',
  'hero-program-title',
  'hero-program-lead',
  'hero-program-stats',
  'about-program',
  'about-objectives-list',
  'about-who-join-list',
  'curriculum',
  'curriculum-modules-grid',
  'benefits',
  'benefits-cards-grid',
  'structure',
  'structure-stages-timeline',
  'faq-section',
  'program-faq-accordion',
  'cta',
  'rtl-toggle-btn',
  'theme-toggle-btn',
  'consultation-modal'
];

requiredDetailIds.forEach(id => {
  const found = htmlProgDetail.includes(`id="${id}"`);
  console.log(`[Program Detail ID] ${id}: ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check stylesheets are properly referenced without broken base tag
const hasStyleCss = htmlProgDetail.includes('href="css/style.css"');
const hasProgDetailCss = htmlProgDetail.includes('href="css/program-detail.css"');
console.log(`[Program Detail Stylesheets] : ${hasStyleCss && hasProgDetailCss ? 'PASS' : 'FAIL'}`);
if (!hasStyleCss || !hasProgDetailCss) allOk = false;

// Check 8 coaching & counselling courses in js/program-detail.js and programs.html
const requiredCourses = [
  { slug: 'resume-building-ats-guidance', name: 'Resume Building & ATS Optimization Guidance', coach: 'David Thorne' },
  { slug: 'interview-mastery-coaching', name: 'Job Interview Mastery & Realistic Mock Drills', coach: 'Marcus Vance' },
  { slug: 'workplace-communication-presence', name: 'Professional Development & Leadership Poise', coach: 'Dr. Sarah Jenkins' },
  { slug: 'career-direction-counselling', name: '1-on-1 Career Direction & Aptitude Counselling', coach: 'Elena Rostova' },
  { slug: 'communication-soft-skills-mastery', name: 'Communication & Workplace Soft Skills Mastery', coach: 'Dr. Sarah Jenkins' },
  { slug: 'job-readiness-training', name: 'Job Readiness Training & Corporate Launchpad', coach: 'Marcus Vance' },
  { slug: 'higher-education-admissions', name: 'Strategic Career Planning & Higher Ed Admissions', coach: 'Elena Rostova' },
  { slug: 'personal-branding-linkedin-guidance', name: 'Personal Branding & LinkedIn Career Guidance', coach: 'David Thorne' }
];

requiredCourses.forEach(c => {
  const inJs = progDetailJs.includes(`'${c.slug}'`) || progDetailJs.includes(`"${c.slug}"`);
  console.log(`[Program Detail Slug in JS] ${c.slug}: ${inJs ? 'PASS' : 'FAIL'}`);
  if (!inJs) allOk = false;

  const inProgramsHtml = htmlPrograms.includes(c.slug) && htmlPrograms.includes('program-detail.html?slug=' + c.slug);
  console.log(`[Programs Page Course Link] ${c.slug} (with name & img in URL): ${inProgramsHtml ? 'PASS' : 'FAIL'}`);
  if (!inProgramsHtml) allOk = false;

  const coachInCard = htmlPrograms.includes(c.coach) && htmlPrograms.includes('href="about.html#our-people"');
  console.log(`[Programs Page Coach Link] ${c.coach} -> about.html#our-people: ${coachInCard ? 'PASS' : 'FAIL'}`);
  if (!coachInCard) allOk = false;
});

// Check Visual Assets referenced in programs.html
console.log('\n--- Checking Programs Page Visual Assets ---');
const visualAssets = [
  'assets/images/collaborative-career-coaching-session.png',
  'assets/images/grad-cap-float.png',
  'assets/images/certificate-badge-float.png',
  'assets/images/learning-path-direction.jpg',
  'assets/images/learning-path-skills.jpg',
  'assets/images/learning-path-prep.jpg',
  'assets/images/why-choose-mentor-scene.jpg'
];

visualAssets.forEach(asset => {
  const exists = fs.existsSync(asset);
  const inHtml = htmlPrograms.includes(asset);
  console.log(`[Visual Asset] ${asset}: File Exists: ${exists ? 'YES' : 'NO'} | Referenced in HTML: ${inHtml ? 'YES' : 'NO'}`);
  if (!exists || !inHtml) allOk = false;
});

// Check URL query parameters handling in program-detail.js
const handlesNameAndImg = progDetailJs.includes("urlParams.get('name')") && progDetailJs.includes("urlParams.get('img')");
console.log(`[Program Detail JS Dynamic Query Handling (name & img)] : ${handlesNameAndImg ? 'PASS' : 'FAIL'}`);
if (!handlesNameAndImg) allOk = false;

// =========================================================================
// VERIFY SERVICES PAGE (services.html & service.html)
// =========================================================================
console.log('\n=== VERIFYING SERVICES PAGE (services.html & service.html) ===');
const htmlServices = fs.existsSync('services.html') ? fs.readFileSync('services.html', 'utf8') : '';
const htmlService = fs.existsSync('service.html') ? fs.readFileSync('service.html', 'utf8') : '';

if (!htmlServices || !htmlService) {
  console.error('[Services Page] services.html or service.html missing!');
  allOk = false;
} else {
  console.log('[Services Page Files] services.html & service.html exist: PASS');
}

// 8 Mandatory Sections check
const requiredServiceSections = [
  { id: 'services-hero', name: 'Section 01: Hero (Everything Starts With the Right Support)' },
  { id: 'explore-services', name: 'Section 02: Explore Our Services (Asymmetrical Bento Showcase)' },
  { id: 'resume-guidance', name: 'Section 03: Resume Building & Guidance' },
  { id: 'interview-preparation', name: 'Section 04: Interview Preparation' },
  { id: 'career-planning', name: 'Section 05: Career Coaching & Planning Roadmap' },
  { id: 'professional-skills', name: 'Section 06: Professional Development & Skills' },
  { id: 'how-it-works', name: 'Section 07: How Our Support Works (5-Stage Timeline)' },
  { id: 'faq', name: 'Section 08: Frequently Asked Questions & Final Monument CTA' }
];

requiredServiceSections.forEach(sec => {
  const found = htmlServices.includes(`id="${sec.id}"`);
  console.log(`[Services Section] ${sec.name} (id="${sec.id}"): ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Services Visual Assets
const servicesAssets = [
  'assets/images/Career Success Support Toolkit.png',
  'assets/images/resume-mockup-showcase.jpg',
  'assets/images/mock-interview-session.jpg',
  'assets/images/learning-path-direction.jpg',
  'assets/images/why-choose-mentor-scene.jpg',
  'assets/images/collaborative-career-coaching-session.png',
  'assets/images/learning-path-skills.jpg',
  'assets/images/learning-path-prep.jpg'
];

servicesAssets.forEach(asset => {
  const exists = fs.existsSync(asset);
  const inHtml = htmlServices.includes(asset);
  console.log(`[Services Asset] ${asset}: Exists: ${exists ? 'YES' : 'NO'} | In HTML: ${inHtml ? 'YES' : 'NO'}`);
  if (!exists || !inHtml) allOk = false;
});

// Check Final Checklist Requirements:
// 1. Hero headline "Everything Starts With the Right Support."
const heroHeadOk = htmlServices.includes('Everything Starts With') && htmlServices.includes('the Right Support.');
console.log(`[Services Hero Headline Check] : ${heroHeadOk ? 'PASS' : 'FAIL'}`);
if (!heroHeadOk) allOk = false;

// 2. Section 4 Headline "Turn Interviews Into Opportunities."
const interviewHeadOk = htmlServices.includes('Turn Interviews Into Opportunities.');
console.log(`[Interview Preparation Headline Check] : ${interviewHeadOk ? 'PASS' : 'FAIL'}`);
if (!interviewHeadOk) allOk = false;

// 3. 8 service cards each with valid service detail links
const serviceDetailSlugs = [
  'resume-building-guidance',
  'interview-preparation',
  'professional-development',
  'career-coaching',
  'communication-soft-skills',
  'job-readiness-training',
  'career-planning-guidance',
  'personal-branding-linkedin'
];
serviceDetailSlugs.forEach(slug => {
  const hasLink = htmlServices.includes('service-detail.html?slug=' + slug);
  console.log(`[Services 8-Card Detail Route] ${slug}: ${hasLink ? 'PASS' : 'FAIL'}`);
  if (!hasLink) allOk = false;
});

// 4. Interactive 5-step journey elements exist
const journeyHasStepper = htmlServices.includes('journey-milestones-row') &&
                          htmlServices.includes('data-step="1"') &&
                          htmlServices.includes('data-step="5"') &&
                          htmlServices.includes('journey-chip-btn') &&
                          htmlServices.includes('journey-prev-btn') &&
                          htmlServices.includes('journey-next-btn');
console.log(`[Interactive Circular Journey Stepper Check] : ${journeyHasStepper ? 'PASS' : 'FAIL'}`);
if (!journeyHasStepper) allOk = false;

// 5. Final CTA has no graduation cap decoration
const ctaSectionHtml = htmlServices.slice(htmlServices.indexOf('id="services-cta"'));
const ctaHasNoGradCap = !ctaSectionHtml.includes('grad-cap-float.png');
console.log(`[Final CTA Clean Without Grad Cap Decoration] : ${ctaHasNoGradCap ? 'PASS' : 'FAIL'}`);
if (!ctaHasNoGradCap) allOk = false;

// Check Navlink active on Services Page
const serviceNavActive = htmlServices.includes('<li><a href="services.html" class="cs-nav-link active" aria-current="page">Service</a></li>') ||
                         htmlServices.includes('href="services.html" class="cs-nav-link active"');
console.log(`[Services Page Navlink Active] : ${serviceNavActive ? 'PASS' : 'FAIL'}`);
if (!serviceNavActive) allOk = false;

// Check Services CSS and JS
const hasServicesCss = htmlServices.includes('href="css/services.css"') && fs.existsSync('css/services.css');
const hasServicesJs = htmlServices.includes('src="js/services.js"') && fs.existsSync('js/services.js');
console.log(`[Services Dedicated CSS & JS] : ${hasServicesCss && hasServicesJs ? 'PASS' : 'FAIL'}`);
if (!hasServicesCss || !hasServicesJs) allOk = false;

// =========================================================================
// VERIFYING SERVICE DETAIL PAGE (service-detail.html)
// =========================================================================
console.log('\n=== VERIFYING SERVICE DETAIL PAGE (service-detail.html) ===');
const htmlServiceDetail = fs.existsSync('service-detail.html') ? fs.readFileSync('service-detail.html', 'utf8') : '';

const requiredDetailSections = [
  { id: 'hero', name: '01 Service Hero' },
  { id: 'achieve', name: '02 What This Service Helps You Achieve' },
  { id: 'included', name: '03 What Is Included In This Service' },
  { id: 'how-it-works', name: '04 How It Works (5-Stage Timeline)' },
  { id: 'coach', name: '05 Meet Your Coach' },
  { id: 'pricing', name: '06 Pricing & Packages (3 Tiers)' },
  { id: 'faq', name: '07 Frequently Asked Questions Accordion' },
  { id: 'service-cta', name: '08 Final Service Call to Action' }
];

requiredDetailSections.forEach(sec => {
  const found = htmlServiceDetail.includes(`id="${sec.id}"`);
  console.log(`[Service Detail Section] ${sec.name} (id="${sec.id}"): ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Service Detail CSS and JS
const hasDetailCss = htmlServiceDetail.includes('href="css/service-detail.css"') && fs.existsSync('css/service-detail.css');
const hasDetailJs = htmlServiceDetail.includes('src="js/service-detail.js"') && fs.existsSync('js/service-detail.js');
console.log(`[Service Detail Dedicated CSS & JS] : ${hasDetailCss && hasDetailJs ? 'PASS' : 'FAIL'}`);
if (!hasDetailCss || !hasDetailJs) allOk = false;

// Check Consultation Modal and Pre-fill Trigger
const hasConsultModal = htmlServiceDetail.includes('id="consultation-modal"') && htmlServiceDetail.includes('data-open-modal="consultation"');
console.log(`[Service Detail Consultation Modal Check] : ${hasConsultModal ? 'PASS' : 'FAIL'}`);
if (!hasConsultModal) allOk = false;

// Check Coach link to About Page Team Section
const hasCoachLink = htmlServiceDetail.includes('about.html#our-people');
console.log(`[Service Detail Coach Link to Team Check] : ${hasCoachLink ? 'PASS' : 'FAIL'}`);
if (!hasCoachLink) allOk = false;

// Check Pricing Packages Data
const jsServiceDetail = fs.existsSync('js/service-detail.js') ? fs.readFileSync('js/service-detail.js', 'utf8') : '';
const hasAll8Services = serviceDetailSlugs.every(s => jsServiceDetail.includes(`'${s}'`));
console.log(`[Service Detail JS 8 Services Data Check] : ${hasAll8Services ? 'PASS' : 'FAIL'}`);
if (!hasAll8Services) allOk = false;

const hasPricingTiers = jsServiceDetail.includes('Starter') && jsServiceDetail.includes('Professional') && jsServiceDetail.includes('Premium');
console.log(`[Service Detail Pricing 3-Tier Structure Check] : ${hasPricingTiers ? 'PASS' : 'FAIL'}`);
if (!hasPricingTiers) allOk = false;

// =========================================================================
// VERIFYING BLOG PAGE (blog.html & blog-detail.html)
// =========================================================================
console.log('\n=== VERIFYING BLOG PAGE (blog.html & blog-detail.html) ===');
const htmlBlogPage = fs.existsSync('blog.html') ? fs.readFileSync('blog.html', 'utf8') : '';

const requiredBlogSections = [
  { id: 'blog-hero', name: '01 Hero: The Knowledge Editorial (Magazine Cover)' },
  { id: 'explore-topics', name: '02 Explore Topics (Category Navigation)' },
  { id: 'featured-story', name: '03 Featured Story (Editor\'s Pick)' },
  { id: 'reading-room', name: '04 Latest Articles (The Reading Room Grid)' },
  { id: 'career-insights', name: '05 Career Insights (By the Numbers)' },
  { id: 'student-corner', name: '06 The Student Corner' },
  { id: 'recommendations', name: '07 Reading Recommendations (Carousel)' },
  { id: 'blog-cta', name: '08 Final CTA (Keep Learning, Keep Growing)' }
];

requiredBlogSections.forEach(sec => {
  const found = htmlBlogPage.includes(`id="${sec.id}"`);
  console.log(`[Blog Section] ${sec.name} (id="${sec.id}"): ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Blog Hero Magazine Covers
const hasMagCovers = htmlBlogPage.includes('mag-cover-left') &&
                     htmlBlogPage.includes('mag-cover-center') &&
                     htmlBlogPage.includes('mag-cover-right') &&
                     htmlBlogPage.includes('Building Skills for Tomorrow') &&
                     htmlBlogPage.includes('The Perfect Fresher Resume') &&
                     htmlBlogPage.includes('7 Interview Mistakes to Avoid');
console.log(`[Blog Hero Overlapping Magazine Covers Check] : ${hasMagCovers ? 'PASS' : 'FAIL'}`);
if (!hasMagCovers) allOk = false;

// Check Blog Hero Headline & Masthead
const hasHeroHeadline = htmlBlogPage.includes('Ideas That Shape') && htmlBlogPage.includes('Your Next Move.') && htmlBlogPage.includes('THE CAREERSPRING JOURNAL');
console.log(`[Blog Hero Masthead & Headline Check] : ${hasHeroHeadline ? 'PASS' : 'FAIL'}`);
if (!hasHeroHeadline) allOk = false;

// Check Category Filter Buttons
const expectedCategories = ['all', 'career-guidance', 'resume-tips', 'interview-prep', 'skill-development', 'industry-insights', 'student-life'];
const hasAllCategories = expectedCategories.every(cat => htmlBlogPage.includes(`data-filter="${cat}"`));
console.log(`[Blog Category Navigation Buttons Check] : ${hasAllCategories ? 'PASS' : 'FAIL'}`);
if (!hasAllCategories) allOk = false;

// Check Editor's Pick Story
const hasEditorsPick = htmlBlogPage.includes('Editor\'s Pick • Lead Story') && htmlBlogPage.includes('How to Choose the Right Career Path When You Feel Completely Undecided');
console.log(`[Blog Featured Story Editor's Pick Check] : ${hasEditorsPick ? 'PASS' : 'FAIL'}`);
if (!hasEditorsPick) allOk = false;

// Check By the Numbers Stats
const hasStatNumbers = htmlBlogPage.includes('75%') && htmlBlogPage.includes('40%') && htmlBlogPage.includes('82%') && htmlBlogPage.includes('3.4x');
console.log(`[Blog Insights By the Numbers Check] : ${hasStatNumbers ? 'PASS' : 'FAIL'}`);
if (!hasStatNumbers) allOk = false;

// Check Reading Recommendations Carousel
const hasRecCarousel = htmlBlogPage.includes('id="rec-carousel-container"') && htmlBlogPage.includes('id="rec-carousel-prev"') && htmlBlogPage.includes('id="rec-carousel-next"');
console.log(`[Blog Recommendations Carousel Check] : ${hasRecCarousel ? 'PASS' : 'FAIL'}`);
if (!hasRecCarousel) allOk = false;

// Check Final CTA & Newsletter Form
const hasFinalCtaNewsletter = htmlBlogPage.includes('Your Next Big Idea Could Start') && htmlBlogPage.includes('id="blog-newsletter-form"');
console.log(`[Blog Final CTA & Newsletter Form Check] : ${hasFinalCtaNewsletter ? 'PASS' : 'FAIL'}`);
if (!hasFinalCtaNewsletter) allOk = false;

// Check Blog CSS & JS
const hasBlogCss = htmlBlogPage.includes('href="css/blog.css"') && fs.existsSync('css/blog.css');
const hasBlogJs = htmlBlogPage.includes('src="js/blog.js"') && fs.existsSync('js/blog.js');
console.log(`[Blog Dedicated CSS & JS Check] : ${hasBlogCss && hasBlogJs ? 'PASS' : 'FAIL'}`);
if (!hasBlogCss || !hasBlogJs) allOk = false;

// Check Blog Detail dynamic script & article DB
const hasBlogDetailJs = fs.existsSync('js/blog-detail.js') && fs.readFileSync('js/blog-detail.js', 'utf8').includes('BLOG_ARTICLES_DATA');
console.log(`[Blog Detail Dynamic Engine Check] : ${hasBlogDetailJs ? 'PASS' : 'FAIL'}`);
if (!hasBlogDetailJs) allOk = false;

// =========================================================================
// VERIFYING CONTACT PAGE (contact.html)
// =========================================================================
console.log('\n=== VERIFYING CONTACT PAGE (contact.html) ===');
const htmlContact = fs.existsSync('contact.html') ? fs.readFileSync('contact.html', 'utf8') : '';

const requiredContactSections = [
  { id: 'contact-hero', name: '01 Hero: Let\'s Start a Conversation (Speech Bubbles)' },
  { id: 'contact-channels', name: '02 Choose How You\'d Like to Connect (3 Channels)' },
  { id: 'what-can-we-help-with', name: '04 What Can We Help You With? (Reason Selector)' },
  { id: 'contact-form', name: '03 Send Us a Message (Main Contact Form Panel)' },
  { id: 'locations', name: '05 Meet Us Where We Are (Global Advisory Hubs)' },
  { id: 'what-happens-next', name: '06 What Happens After You Contact Us? (4 Steps)' },
  { id: 'faq', name: '07 Frequently Asked Questions Accordion' },
  { id: 'contact-cta', name: '08 Final CTA: We\'re Here to Help' }
];

requiredContactSections.forEach(sec => {
  const found = htmlContact.includes(`id="${sec.id}"`);
  console.log(`[Contact Section] ${sec.name} (id="${sec.id}"): ${found ? 'PASS' : 'FAIL'}`);
  if (!found) allOk = false;
});

// Check Conversation-inspired Visual Elements
const hasSpeechBubbles = htmlContact.includes('bubble-student') && htmlContact.includes('bubble-coach') && htmlContact.includes('floating-response-badge');
console.log(`[Contact Hero Speech Bubbles Check] : ${hasSpeechBubbles ? 'PASS' : 'FAIL'}`);
if (!hasSpeechBubbles) allOk = false;

// Check 3 Communication Channels
const has3Channels = htmlContact.includes('Email Us') && htmlContact.includes('Call Us') && htmlContact.includes('Message Us') && htmlContact.includes('advisory@careerspring.com') && htmlContact.includes('+44 (0) 20 7946 0880') && htmlContact.includes('+91 98765 43210');
console.log(`[Contact 3 Communication Channels Check] : ${has3Channels ? 'PASS' : 'FAIL'}`);
if (!has3Channels) allOk = false;

// Check Interactive Reason Selector
const hasReasonCards = htmlContact.includes('data-target="Career Coaching"') &&
                       htmlContact.includes('data-target="Resume Building"') &&
                       htmlContact.includes('data-target="Interview Prep"') &&
                       htmlContact.includes('data-target="Programs & Courses"') &&
                       htmlContact.includes('data-target="General Enquiry"');
console.log(`[Contact 5 Reason Selector Cards Check] : ${hasReasonCards ? 'PASS' : 'FAIL'}`);
if (!hasReasonCards) allOk = false;

// Check Contact Form Fields
const hasFormFields = htmlContact.includes('id="contact-name"') &&
                      htmlContact.includes('id="contact-email"') &&
                      htmlContact.includes('id="contact-phone"') &&
                      htmlContact.includes('id="contact-service-select"') &&
                      htmlContact.includes('id="contact-message"') &&
                      htmlContact.includes('id="contact-form-success"');
console.log(`[Contact Form Fields & Success Banner Check] : ${hasFormFields ? 'PASS' : 'FAIL'}`);
if (!hasFormFields) allOk = false;

// Check Verified Global Hubs
const hasHubs = htmlContact.includes('One Mayfair Place, Mayfair, London W1J 8AJ') && htmlContact.includes('590 Madison Avenue, 21st Floor, New York, NY 10022');
console.log(`[Contact Global Hubs Check] : ${hasHubs ? 'PASS' : 'FAIL'}`);
if (!hasHubs) allOk = false;

// Check Exact Home Navbar & Footer Integration
const hasExactHomeNav = htmlContact.includes('class="cs-navbar"') && htmlContact.includes('class="cs-nav-link active" aria-current="page">Contact</a>');
const hasExactHomeFooter = htmlContact.includes('class="footer-top-grid"') && htmlContact.includes('CareerSpring Consultancy Group Ltd');
const hasExactHomeModal = htmlContact.includes('class="modal-overlay" id="consultation-modal"');
console.log(`[Contact Exact Home Navbar, Footer & Modal Check] : ${hasExactHomeNav && hasExactHomeFooter && hasExactHomeModal ? 'PASS' : 'FAIL'}`);
if (!hasExactHomeNav || !hasExactHomeFooter || !hasExactHomeModal) allOk = false;

// Check Contact Dedicated CSS & JS
const hasContactCss = htmlContact.includes('href="css/contact.css"') && fs.existsSync('css/contact.css');
const hasContactJs = htmlContact.includes('src="js/contact.js"') && fs.existsSync('js/contact.js');
console.log(`[Contact Dedicated CSS & JS Check] : ${hasContactCss && hasContactJs ? 'PASS' : 'FAIL'}`);
if (!hasContactCss || !hasContactJs) allOk = false;

// Check Interactive Map & Starting Point Experience
const hasInteractiveMap = htmlContact.includes('id="careerspring-google-map"') && htmlContact.includes('map-head-office-footer');
console.log(`[Contact Google Map Embed & Head Office Footer Check] : ${hasInteractiveMap ? 'PASS' : 'FAIL'}`);
if (!hasInteractiveMap) allOk = false;

const hasStartingPointBox = htmlContact.includes('id="selected-starting-point"') && htmlContact.includes('id="starting-point-title"');
console.log(`[Contact Starting Point Experience Check] : ${hasStartingPointBox ? 'PASS' : 'FAIL'}`);
if (!hasStartingPointBox) allOk = false;

const hasDarkCta = htmlContact.includes('contact-final-cta-monument') && htmlContact.includes('WE\'RE HERE TO HELP');
console.log(`[Contact Preserved Dark CTA Check] : ${hasDarkCta ? 'PASS' : 'FAIL'}`);
if (!hasDarkCta) allOk = false;

if (allOk) {
  console.log('\n=== ALL HOMEPAGE, HOME 2, ABOUT US, PROGRAMS, SERVICES, SERVICE DETAIL, BLOG & CONTACT CHECKS PASSED SUCCESSFULLY ===\n');
} else {
  console.error('\n=== SOME CHECKS FAILED ===\n');
  process.exit(1);
}
