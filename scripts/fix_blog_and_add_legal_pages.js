const fs = require('fs');
const path = require('path');

console.log('=== STARTING BLOG RESPONSIVENESS FIX & LEGAL PAGES CREATION ===\n');

// =========================================================================
// 1. FIX css/blog.css & css/responsive.css FOR MOBILE
// =========================================================================
const blogCssPath = path.join(__dirname, '..', 'css', 'blog.css');
if (fs.existsSync(blogCssPath)) {
  let blogCss = fs.readFileSync(blogCssPath, 'utf8');

  // Fix: Move the late grid definitions inside desktop media queries or wrap with @media (min-width: 769px)
  // 1. .blog-articles-grid at line 2249
  blogCss = blogCss.replace(
    /\.blog-articles-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(3,\s*1fr\);\s*gap:\s*2rem;\s*margin-top:\s*2\.5rem;\s*\}/,
    `@media (min-width: 992px) {
  .blog-articles-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    margin-top: 2.5rem;
  }
}
@media (min-width: 768px) and (max-width: 991px) {
  .blog-articles-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.8rem;
    margin-top: 2.2rem;
  }
}
@media (max-width: 767px) {
  .blog-articles-grid {
    display: grid;
    grid-template-columns: 1fr !important;
    gap: 1.5rem !important;
    margin-top: 1.8rem !important;
  }
}`
  );

  // 2. .insights-metrics-grid at line 2428
  blogCss = blogCss.replace(
    /\.insights-metrics-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(4,\s*1fr\);\s*gap:\s*1\.6rem;\s*margin-top:\s*2\.8rem;\s*margin-bottom:\s*3\.5rem;\s*\}/,
    `@media (min-width: 992px) {
  .insights-metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.6rem;
    margin-top: 2.8rem;
    margin-bottom: 3.5rem;
  }
}
@media (min-width: 600px) and (max-width: 991px) {
  .insights-metrics-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.4rem;
    margin-top: 2rem;
    margin-bottom: 2.5rem;
  }
}
@media (max-width: 599px) {
  .insights-metrics-grid {
    display: grid;
    grid-template-columns: 1fr !important;
    gap: 1.25rem !important;
    margin-top: 1.6rem !important;
    margin-bottom: 2rem !important;
  }
}`
  );

  // 3. .skills-benchmark-cards-grid at line 2655
  blogCss = blogCss.replace(
    /\.skills-benchmark-cards-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(2,\s*1fr\);\s*gap:\s*1\.8rem;\s*\}/,
    `@media (min-width: 768px) {
  .skills-benchmark-cards-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.8rem;
  }
}
@media (max-width: 767px) {
  .skills-benchmark-cards-grid {
    display: grid;
    grid-template-columns: 1fr !important;
    gap: 1.2rem !important;
  }
}`
  );

  // 4. Mobile adjustments for hero magazine stack
  const heroMobileFix = `
/* Mobile Magazine Cover Stack Optimization */
@media (max-width: 767px) {
  .blog-hero-magazine-stage {
    min-height: auto !important;
    padding: 1.2rem 0.5rem !important;
    width: 100% !important;
    overflow: hidden !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
  }

  .magazine-cover-stack {
    width: 100% !important;
    max-width: 300px !important;
    height: 380px !important;
    margin: 0 auto !important;
  }

  .mag-cover {
    width: 255px !important;
    max-width: 86vw !important;
    height: 360px !important;
    padding: 1rem !important;
  }

  .mag-cover.mag-cover-left {
    transform: translate3d(-20px, 10px, 0) scale(0.88) rotate(-4deg) !important;
  }

  .mag-cover.mag-cover-right {
    transform: translate3d(20px, 10px, 0) scale(0.88) rotate(4deg) !important;
  }

  .mag-cover.mag-cover-center,
  .mag-cover.active-center {
    transform: translate3d(0, 0, 0) scale(1) rotate(0deg) !important;
  }

  .magazine-stack-nav {
    margin-top: 1rem !important;
  }
}
`;

  if (!blogCss.includes('Mobile Magazine Cover Stack Optimization')) {
    blogCss += '\n' + heroMobileFix;
  }

  fs.writeFileSync(blogCssPath, blogCss, 'utf8');
  console.log('[css/blog.css] Fixed mobile grids for reading room, metrics & hero cards: PASS');
}

// Add global responsive protection in css/responsive.css
const respCssPath = path.join(__dirname, '..', 'css', 'responsive.css');
if (fs.existsSync(respCssPath)) {
  let respCss = fs.readFileSync(respCssPath, 'utf8');

  const blogMobileRules = `
/* --------------------------------------------------------------------------
   BLOG PAGE MOBILE SCREEN PERFECTION (<= 768px)
   -------------------------------------------------------------------------- */
@media (max-width: 768px) {
  .blog-articles-grid {
    grid-template-columns: 1fr !important;
    gap: 1.5rem !important;
  }

  .blog-article-card {
    width: 100% !important;
  }

  .article-card-media {
    height: 210px !important;
  }

  .article-card-title {
    font-size: 1.25rem !important;
    line-height: 1.35 !important;
  }

  .article-card-footer {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    flex-wrap: wrap !important;
    gap: 0.6rem !important;
  }

  .card-author-chip {
    display: flex !important;
    align-items: center !important;
    gap: 0.6rem !important;
  }

  .insights-metrics-grid {
    grid-template-columns: 1fr !important;
    gap: 1.25rem !important;
  }

  .stat-editorial-card {
    width: 100% !important;
    padding: 1.4rem !important;
  }

  .skills-benchmark-cards-grid {
    grid-template-columns: 1fr !important;
    gap: 1.2rem !important;
  }

  .blog-category-nav {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    padding-bottom: 0.8rem !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 0.6rem !important;
    justify-content: flex-start !important;
  }

  .category-nav-btn {
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }
}
`;

  if (!respCss.includes('BLOG PAGE MOBILE SCREEN PERFECTION')) {
    respCss += '\n' + blogMobileRules;
    fs.writeFileSync(respCssPath, respCss, 'utf8');
    console.log('[css/responsive.css] Added blog mobile screen rules: PASS');
  }
}

// =========================================================================
// 2. CREATE privacy.html & terms.html
// =========================================================================
const sharedHeaderHtml = `  <!-- ========================================================================
       SHARED NAVBAR
       ======================================================================== -->
  <header class="cs-navbar" id="main-navbar">
    <div class="cs-container cs-navbar-inner">
      <a href="index.html" class="brand-identity" aria-label="CareerSpring Home">
        <div class="brand-emblem">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#DE5A34"></path>
            <path d="M6 11.5v4.5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-4.5" stroke="#DE5A34"></path>
            <path d="M12 14l5-5m0 0h-3.5m3.5 0v3.5" stroke="#E9A847" stroke-width="2.2"></path>
          </svg>
        </div>
        <div class="brand-text-wrap">
          <span class="brand-name">Career<span>Spring</span></span>
          <span class="brand-tagline">Guiding Ambition. Building Futures.</span>
        </div>
      </a>

      <nav aria-label="Main Navigation">
        <ul class="cs-nav-links">
          <li><a href="index.html" class="cs-nav-link">Home</a></li>
          <li><a href="home-2.html" class="cs-nav-link">Home 2</a></li>
          <li><a href="about.html" class="cs-nav-link">About Us</a></li>
          <li><a href="programs.html" class="cs-nav-link">Programs</a></li>
          <li><a href="coaches.html" class="cs-nav-link">Coaches</a></li>
          <li><a href="services.html" class="cs-nav-link">Service</a></li>
          <li><a href="blog.html" class="cs-nav-link">Blog</a></li>
          <li><a href="contact.html" class="cs-nav-link">Contact</a></li>
        </ul>
      </nav>

      <div class="cs-nav-actions">
        <button class="ctrl-btn-pill" id="rtl-toggle-btn" title="Toggle RTL / LTR Direction" aria-label="Toggle Direction">
          <i class="bi bi-translate"></i>
          <span id="rtl-toggle-label">RTL</span>
        </button>

        <button class="theme-toggle-btn" id="theme-toggle-btn" title="Toggle Light / Dark Theme" aria-label="Toggle Theme">
          <span id="theme-toggle-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </span>
        </button>

        <button class="cs-btn cs-btn-terracotta cs-btn-sm" data-open-modal="consultation">
          <span>Book a Consultation</span>
          <i class="bi bi-arrow-right"></i>
        </button>
      
        <button class="cs-mobile-toggle" aria-label="Toggle Navigation Menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>`;

const sharedFooterHtml = `  <!-- ========================================================================
       SHARED FOOTER
       ======================================================================== -->
  <footer class="cs-footer">
    <div class="cs-container">
      <div class="footer-top-grid">
        <!-- Column 1: Brand & Advisory Mission -->
        <div class="footer-brand-col">
          <div class="footer-brand-title">
            <div class="brand-emblem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#DE5A34"></path>
                <path d="M6 11.5v4.5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-4.5" stroke="#DE5A34"></path>
                <path d="M12 14l5-5m0 0h-3.5m3.5 0v3.5" stroke="#E9A847" stroke-width="2.2"></path>
              </svg>
            </div>
            <div class="brand-text-wrap">
              <span class="brand-name" style="color: #FFFFFF;">Career<span>Spring</span></span>
            </div>
          </div>
          <div class="footer-brand-tagline">Guiding Ambition. Building Futures.</div>
          <p class="footer-mission-lead">
            CareerSpring is a modern career guidance and student development platform helping students, fresh graduates, and career starters discover their strengths, build in-demand skills, and step confidently into meaningful jobs.
          </p>
          <div class="footer-trust-rating">
            <span class="trust-stars">★★★★★</span>
            <span class="trust-score">4.9/5 Student Rating (2,400+ Sessions)</span>
          </div>
        </div>

        <!-- Column 2: Navigation -->
        <div>
          <h4 class="footer-col-heading">Navigation</h4>
          <ul class="footer-links-list">
            <li><a href="index.html">Home</a></li>
            <li><a href="home-2.html">Home 2</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="programs.html">Programs</a></li>
            <li><a href="coaches.html">Coaches</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="blog.html">Blog & Insights</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>

        <!-- Column 3: Our Programs -->
        <div>
          <h4 class="footer-col-heading">Our Programs</h4>
          <ul class="footer-links-list">
            <li><a href="program-detail.html?slug=resume-building-ats-guidance">Resume Building & ATS Optimization</a></li>
            <li><a href="program-detail.html?slug=interview-mastery-coaching">Job Interview Mastery & Mocks</a></li>
            <li><a href="program-detail.html?slug=career-direction-counselling">Career Direction & Counseling</a></li>
            <li><a href="program-detail.html?slug=workplace-communication-presence">Professional Development & Poise</a></li>
            <li><a href="program-detail.html?slug=job-readiness-training">Job Readiness & Corporate Launchpad</a></li>
            <li><a href="program-detail.html?slug=higher-education-admissions">Higher Education & Admissions</a></li>
          </ul>
        </div>

        <!-- Column 4: Global Headquarters & Direct Advisory Line -->
        <div>
          <h4 class="footer-col-heading">Global Headquarters</h4>
          <ul class="footer-contact-items">
            <li>
              <i class="bi bi-geo-alt-fill"></i>
              <span>One Canada Square, Canary Wharf, London E14 5AA, United Kingdom</span>
            </li>
            <li>
              <i class="bi bi-telephone-fill"></i>
              <span>+44 20 7946 0991 (Global Client Line)</span>
            </li>
            <li>
              <i class="bi bi-envelope-fill"></i>
              <span>advisory@careerspring.org</span>
            </li>
            <li>
              <i class="bi bi-clock-fill"></i>
              <span>Mon – Fri: 08:00 – 19:00 GMT (Sessions available worldwide 24/7)</span>
            </li>
          </ul>
          <div class="footer-social-row">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom-bar">
        <p class="footer-copy">© 2026 CareerSpring Consultancy Group Ltd. All rights reserved.</p>
        <ul class="footer-legal-links">
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms & Conditions</a></li>
          <li><a href="contact.html">Client Confidentiality Code</a></li>
        </ul>
      </div>
    </div>
  </footer>

  <!-- Consultation Booking Modal -->
  <div class="modal-overlay" id="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog-box">
      <div class="modal-header-cs">
        <div class="modal-title-group">
          <h3 id="modal-title">Book a Private Consultation</h3>
          <p>Confidential 45-minute strategic evaluation with a senior advisor.</p>
        </div>
        <button class="modal-close-btn" id="modal-close-btn" aria-label="Close Modal">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>
      <div class="modal-body-cs">
        <form id="consultation-booking-form">
          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-name">Full Name *</label>
              <input type="text" id="client-name" class="form-control-cs" placeholder="e.g. Eleanor Vance" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-email">Corporate / Private Email *</label>
              <input type="email" id="client-email" class="form-control-cs" placeholder="e.g. eleanor@company.com" required>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-phone">Phone / WhatsApp *</label>
              <input type="tel" id="client-phone" class="form-control-cs" placeholder="+1 (555) 000-0000" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-program">Program of Interest *</label>
              <select id="client-program" class="form-control-cs" required>
                <option value="">Select an advancement track...</option>
                <option value="Resume Building & ATS Optimization">Resume Building & ATS Optimization</option>
                <option value="Job Interview Mastery & Mocks">Job Interview Mastery & Mocks</option>
                <option value="Career Direction & Counseling">Career Direction & Counseling</option>
                <option value="Professional Development & Poise">Professional Development & Poise</option>
              </select>
            </div>
          </div>
          <div class="form-group-cs">
            <label class="form-label-cs" for="client-notes">Primary Career Objective / Notes</label>
            <textarea id="client-notes" class="form-control-cs" rows="3" placeholder="Briefly summarize your target role, timeline, or current challenge..."></textarea>
          </div>
          <div class="modal-footer-cs">
            <button type="button" class="cs-btn cs-btn-outline cs-btn-sm" onclick="document.getElementById('modal-close-btn').click();">Cancel</button>
            <button type="submit" class="cs-btn cs-btn-terracotta cs-btn-sm">
              <span>Confirm Appointment</span>
              <i class="bi bi-shield-lock-fill"></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <script src="js/theme.js"></script>
  <script src="js/rtl.js"></script>
  <script src="js/script.js"></script>`;

// Create privacy.html
const privacyHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy | CareerSpring Career Guidance</title>
  <meta name="description" content="CareerSpring's comprehensive Privacy Policy detailing student data protection, confidentiality, and GDPR/CCPA compliance standards.">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%231F1612'/><path d='M16 5 L4 11 L16 17 L28 11 Z' stroke='%23DE5A34' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M8 15 v4.5 c0 2.2 3.6 4 8 4 s8 -1.8 8 -4 V15' stroke='%23DE5A34' stroke-width='2' fill='none' stroke-linecap='round'/><path d='M16 18 L23 11 M23 11 H18 M23 11 V16' stroke='%23E9A847' stroke-width='2.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/><circle cx='27' cy='14' r='1.5' fill='%23E9A847'/></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/responsive.css">
  <style>
    .legal-hero { padding: 8.5rem 0 3.5rem; background: var(--bg-primary); border-bottom: 1px solid var(--border-subtle); }
    .legal-body { padding: 4rem 0 6rem; background: var(--bg-card); }
    .legal-content-wrap { max-width: 820px; margin: 0 auto; line-height: 1.8; color: var(--text-secondary); }
    .legal-content-wrap h2 { font-family: var(--font-serif); font-size: 1.85rem; color: var(--text-primary); margin: 2.5rem 0 1rem; }
    .legal-content-wrap h3 { font-family: var(--font-serif); font-size: 1.35rem; color: var(--text-primary); margin: 1.8rem 0 0.8rem; }
    .legal-content-wrap p { margin-bottom: 1.25rem; font-size: 1.05rem; }
    .legal-content-wrap ul { margin-bottom: 1.5rem; padding-left: 1.5rem; }
    .legal-content-wrap li { margin-bottom: 0.5rem; }
    .legal-highlight-box { background: rgba(198, 93, 59, 0.08); border-left: 4px solid var(--burnt-terracotta); padding: 1.25rem 1.5rem; border-radius: 8px; margin: 2rem 0; }
  </style>
</head>
<body>
${sharedHeaderHtml}

  <section class="legal-hero">
    <div class="cs-container text-center">
      <div class="eyebrow-pill mb-3 mx-auto">
        <span class="pill-dot"></span>
        <span>CLIENT CONFIDENTIALITY & DATA TRUST</span>
      </div>
      <h1 class="page-title mb-2">Privacy <span class="serif-accent">Policy.</span></h1>
      <p class="lead-text max-w-700 mx-auto">Last updated: March 2026. How CareerSpring collects, protects, and handles your professional and personal data with institutional rigor.</p>
    </div>
  </section>

  <main class="legal-body">
    <div class="cs-container">
      <div class="legal-content-wrap">
        <div class="legal-highlight-box">
          <strong style="color: var(--burnt-terracotta);">Your Privacy Guarantee:</strong> CareerSpring does not sell, license, or monetize candidate data. All client resumes, transcripts, salary details, and coaching notes remain strictly confidential.
        </div>

        <h2>1. Information We Collect</h2>
        <p>To deliver personalized career coaching, resume optimization, and interview preparation, we collect the following client information:</p>
        <ul>
          <li><strong>Personal Details:</strong> Full name, university affiliation, email address, phone/WhatsApp number, and residency location.</li>
          <li><strong>Academic & Career Records:</strong> CVs, portfolios, academic transcripts, target job descriptions, and employment history submitted for review.</li>
          <li><strong>Consultation Data:</strong> Advisory intake notes, interview simulation recordings (only with express client opt-in), and assessment outcomes.</li>
        </ul>

        <h2>2. How We Use Your Data</h2>
        <p>Information gathered by CareerSpring is utilized solely for legitimate career advisory services, specifically:</p>
        <ul>
          <li>Pairing you with domain-specific senior mentors and certified career strategists.</li>
          <li>Conducting algorithmic ATS resume diagnostics and formatting optimizations.</li>
          <li>Transmitting scheduled coaching reminders and session follow-up blueprints.</li>
        </ul>

        <h2>3. Data Protection & Encryption</h2>
        <p>All client communications, source documents, and advisory dossiers are stored on ISO 27001-certified cloud infrastructure with 256-bit AES encryption at rest and TLS 1.3 encryption in transit.</p>

        <h2>4. Your GDPR & CCPA Rights</h2>
        <p>Regardless of your geographic location, CareerSpring grants all clients universal data rights:</p>
        <ul>
          <li><strong>Right to Access:</strong> Request a complete export of all career records associated with your account.</li>
          <li><strong>Right to Erasure:</strong> Request permanent deletion of resumes, recordings, and intake notes at any time.</li>
          <li><strong>Right to Rectification:</strong> Update inaccurate contact or academic credentials immediately.</li>
        </ul>

        <h2>5. Contact Our Data Protection Officer</h2>
        <p>For inquiries regarding data confidentiality or to execute an information deletion request, contact our security office at <a href="mailto:privacy@careerspring.org" style="color: var(--burnt-terracotta); font-weight: 600;">privacy@careerspring.org</a>.</p>
      </div>
    </div>
  </main>

${sharedFooterHtml}
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'privacy.html'), privacyHtml, 'utf8');
console.log('[privacy.html] Created Privacy Policy page: PASS');

// Create terms.html
const termsHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Terms & Conditions | CareerSpring Career Guidance</title>
  <meta name="description" content="CareerSpring's Terms & Conditions governing advisory sessions, coaching programs, student code of conduct, and refund policies.">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%231F1612'/><path d='M16 5 L4 11 L16 17 L28 11 Z' stroke='%23DE5A34' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M8 15 v4.5 c0 2.2 3.6 4 8 4 s8 -1.8 8 -4 V15' stroke='%23DE5A34' stroke-width='2' fill='none' stroke-linecap='round'/><path d='M16 18 L23 11 M23 11 H18 M23 11 V16' stroke='%23E9A847' stroke-width='2.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/><circle cx='27' cy='14' r='1.5' fill='%23E9A847'/></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/responsive.css">
  <style>
    .legal-hero { padding: 8.5rem 0 3.5rem; background: var(--bg-primary); border-bottom: 1px solid var(--border-subtle); }
    .legal-body { padding: 4rem 0 6rem; background: var(--bg-card); }
    .legal-content-wrap { max-width: 820px; margin: 0 auto; line-height: 1.8; color: var(--text-secondary); }
    .legal-content-wrap h2 { font-family: var(--font-serif); font-size: 1.85rem; color: var(--text-primary); margin: 2.5rem 0 1rem; }
    .legal-content-wrap h3 { font-family: var(--font-serif); font-size: 1.35rem; color: var(--text-primary); margin: 1.8rem 0 0.8rem; }
    .legal-content-wrap p { margin-bottom: 1.25rem; font-size: 1.05rem; }
    .legal-content-wrap ul { margin-bottom: 1.5rem; padding-left: 1.5rem; }
    .legal-content-wrap li { margin-bottom: 0.5rem; }
    .legal-highlight-box { background: rgba(198, 93, 59, 0.08); border-left: 4px solid var(--burnt-terracotta); padding: 1.25rem 1.5rem; border-radius: 8px; margin: 2rem 0; }
  </style>
</head>
<body>
${sharedHeaderHtml}

  <section class="legal-hero">
    <div class="cs-container text-center">
      <div class="eyebrow-pill mb-3 mx-auto">
        <span class="pill-dot"></span>
        <span>TERMS OF SERVICE & ADVISORY ENGAGEMENT</span>
      </div>
      <h1 class="page-title mb-2">Terms & <span class="serif-accent">Conditions.</span></h1>
      <p class="lead-text max-w-700 mx-auto">Effective Date: March 2026. Please read these terms carefully before enrolling in CareerSpring coaching programs or scheduling advisory consultations.</p>
    </div>
  </section>

  <main class="legal-body">
    <div class="cs-container">
      <div class="legal-content-wrap">
        <div class="legal-highlight-box">
          <strong style="color: var(--burnt-terracotta);">Engagement Principle:</strong> CareerSpring provides verified industry guidance, strategic frameworks, and practical skill coaching to empower candidates. We operate with transparent expectations and uncompromising ethical standards.
        </div>

        <h2>1. Scope of Mentorship Services</h2>
        <p>CareerSpring provides professional coaching, mock interviews, CV restructuring, and career roadmapping. Mentorship sessions are collaborative advisory engagements delivered by industry practitioners.</p>
        <p>While our programs are designed to optimize candidate competitiveness, CareerSpring does not guarantee employment outcomes or specific salary compensation from third-party employers.</p>

        <h2>2. Client Code of Conduct & Academic Integrity</h2>
        <p>Clients agree to maintain professional etiquette and honest communication during all sessions. Resumes and career dossiers created with our guidance must accurately represent your authentic qualifications and work history.</p>

        <h2>3. Scheduling, Rescheduling & Cancellations</h2>
        <ul>
          <li><strong>Consultation Rescheduling:</strong> Free rescheduling is permitted up to 24 hours prior to your scheduled consultation time.</li>
          <li><strong>Late Cancellations / No-Shows:</strong> Cancellations made within 24 hours or unattended sessions may forfeit that session allocation.</li>
        </ul>

        <h2>4. Intellectual Property & Deliverables</h2>
        <p>All custom resumes, tailored portfolio roadmaps, and career transition plans created for you are your exclusive property. CareerSpring proprietary frameworks, curriculum modules, and video drills remain protected under intellectual property laws.</p>

        <h2>5. Governing Law & Dispute Resolution</h2>
        <p>These terms are governed in accordance with the laws of the United Kingdom and applicable international commerce treaties. Any unresolved dispute shall be handled through confidential arbitration in London.</p>

        <h2>6. Contact Us</h2>
        <p>For questions or assistance regarding these terms, reach our legal team at <a href="mailto:legal@careerspring.org" style="color: var(--burnt-terracotta); font-weight: 600;">legal@careerspring.org</a>.</p>
      </div>
    </div>
  </main>

${sharedFooterHtml}
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '..', 'terms.html'), termsHtml, 'utf8');
console.log('[terms.html] Created Terms & Conditions page: PASS');

// =========================================================================
// 3. UPDATE FOOTER LEGAL LINKS ACROSS ALL HTML PAGES
// =========================================================================
const allHtmlPages = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'program-detail.html',
  'coaches.html',
  'services.html',
  'service.html',
  'service-detail.html',
  'services-detail.html',
  'blog.html',
  'blog-detail.html',
  'contact.html'
];

allHtmlPages.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace legal links in footer
  html = html.replace(
    /<a href="#"[^>]*>Privacy Policy<\/a>/g,
    '<a href="privacy.html">Privacy Policy</a>'
  );

  html = html.replace(
    /<a href="#"[^>]*>Terms & Conditions<\/a>/g,
    '<a href="terms.html">Terms & Conditions</a>'
  );

  html = html.replace(
    /<a href="#"[^>]*>Terms of Service<\/a>/g,
    '<a href="terms.html">Terms & Conditions</a>'
  );

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`[${file}] Updated footer legal links to privacy.html and terms.html: PASS`);
});

console.log('\n=== ALL BLOG RESPONSIVENESS & LEGAL PAGE WORK COMPLETED ===');
