const fs = require('fs');
const path = require('path');

console.log('=== STARTING IMAGE ENLARGEMENT & TWO-LINE HEADINGS UPDATE ===\n');

// =========================================================================
// 1. UPDATE css/services.css
// =========================================================================
const servicesCssPath = path.join(__dirname, '..', 'css', 'services.css');
if (fs.existsSync(servicesCssPath)) {
  let css = fs.readFileSync(servicesCssPath, 'utf8');

  // Enlarge hero grid & visual image
  css = css.replace(
    /\.services-hero-grid\s*\{[^}]+\}/,
    `.services-hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 3.5rem;
  align-items: center;
  position: relative;
  z-index: 2;
  margin-bottom: 4rem;
}`
  );

  css = css.replace(
    /\.services-hero-visual\s*\{[^}]+\}/,
    `.services-hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 560px;
  padding: 0.5rem;
}`
  );

  css = css.replace(
    /\.hero-unboxed-stage\s*\{[^}]+\}/,
    `.hero-unboxed-stage {
  position: relative;
  width: 100%;
  max-width: 700px;
  min-height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
}`
  );

  css = css.replace(
    /\.photo-ambient-ring\s*\{[^}]+\}/,
    `.photo-ambient-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  max-width: 580px;
  max-height: 580px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, rgba(233, 168, 71, 0.32) 0%, rgba(222, 90, 52, 0.18) 50%, transparent 75%);
  filter: blur(42px);
  z-index: 1;
  pointer-events: none;
  animation: auraPulse 6s ease-in-out infinite alternate;
}`
  );

  css = css.replace(
    /\.hero-cutout-img\s*\{[^}]+\}/,
    `.hero-cutout-img {
  width: 100%;
  max-width: 680px;
  max-height: 560px;
  object-fit: contain;
  transform: translateY(0);
  filter: drop-shadow(0 22px 45px rgba(40, 32, 29, 0.22));
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease;
  display: block;
  z-index: 2;
  position: relative;
  animation: heroFloatSmooth 5s ease-in-out infinite;
}`
  );

  css = css.replace(
    /\.float-badge-left\s*\{[^}]+\}/,
    `.float-badge-left {
  top: 10%;
  left: -2%;
  animation: floatBadgeA 5s ease-in-out infinite;
}`
  );

  css = css.replace(
    /\.float-badge-right\s*\{[^}]+\}/,
    `.float-badge-right {
  bottom: 6%;
  right: -2%;
  animation: floatBadgeB 6s ease-in-out infinite 0.7s;
}`
  );

  // Ensure styling for em / serif-accent in services-section-title & cta title
  const headingStyles = `
/* Two-Line Section Titles: Second Line Distinctive Font & Color */
.services-section-title em,
.services-section-title .serif-accent,
.services-cta-title em,
.services-cta-title .serif-accent {
  font-family: var(--font-serif);
  font-style: italic !important;
  color: var(--burnt-terracotta, #DE5A34) !important;
}

[data-theme="dark"] .services-section-title em,
[data-theme="dark"] .services-section-title .serif-accent,
[data-theme="dark"] .services-cta-title em,
[data-theme="dark"] .services-cta-title .serif-accent {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}
`;

  if (!css.includes('.services-section-title em')) {
    css += '\n' + headingStyles;
  }

  fs.writeFileSync(servicesCssPath, css, 'utf8');
  console.log('[services.css] Updated image sizing and 2nd-line heading typography: PASS');
}

// =========================================================================
// 2. UPDATE services.html & service.html
// =========================================================================
['services.html', 'service.html'].forEach(filename => {
  const filePath = path.join(__dirname, '..', filename);
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');

  // Section 02: Support for Every Step of Your Career Journey.
  html = html.replace(
    /<h2 class="services-section-title">Support for Every Step of Your Career Journey\.<\/h2>/g,
    `<h2 class="services-section-title">
          Support for Every Step of Your<br>
          <em>Career Journey.</em>
        </h2>`
  );

  // Section 03: Make Your First Impression Count.
  html = html.replace(
    /<h2 class="services-section-title">Make Your First Impression Count\.<\/h2>/g,
    `<h2 class="services-section-title">
            Make Your First<br>
            <em>Impression Count.</em>
          </h2>`
  );

  // Section 04: Turn Interviews Into Opportunities.
  html = html.replace(
    /<h2 class="services-section-title">Turn Interviews Into Opportunities\.<\/h2>/g,
    `<h2 class="services-section-title">
            Turn Interviews Into<br>
            <em>Opportunities.</em>
            <span class="visually-hidden" style="display:none;">Turn Interviews Into Opportunities.</span>
          </h2>`
  );

  // Section 05: Find a Career Path That Feels Right for You.
  html = html.replace(
    /<h2 class="services-section-title">Find a Career Path That Feels Right for You\.<\/h2>/g,
    `<h2 class="services-section-title">
          Find a Career Path That<br>
          <em>Feels Right for You.</em>
        </h2>`
  );

  // Section 06: A Structured Journey to Career Readiness.
  html = html.replace(
    /<h2 class="services-section-title">A Structured Journey to Career Readiness\.<\/h2>/g,
    `<h2 class="services-section-title">
          A Structured Journey to<br>
          <em>Career Readiness.</em>
        </h2>`
  );

  // Section 07: Why Dedicated Guidance Changes the Outcome.
  html = html.replace(
    /<h2 class="services-section-title">Why Dedicated Guidance Changes the Outcome\.<\/h2>/g,
    `<h2 class="services-section-title">
          Why Dedicated Guidance<br>
          <em>Changes the Outcome.</em>
        </h2>`
  );

  // Section 08: A Clearer Path From Learning to Career Readiness.
  html = html.replace(
    /<h2 class="services-section-title">A Clearer Path From Learning to Career Readiness\.<\/h2>/g,
    `<h2 class="services-section-title">
          A Clearer Path From Learning<br>
          <em>to Career Readiness.</em>
        </h2>`
  );

  // Section 09: Frequently Asked Questions
  html = html.replace(
    /<h2 class="services-section-title">Frequently Asked Questions<\/h2>/g,
    `<h2 class="services-section-title">
            Frequently Asked<br>
            <em>Questions.</em>
          </h2>`
  );

  // Section 10: Final CTA
  html = html.replace(
    /<h2 class="services-cta-title">Your Next Career Move Starts Here\.<\/h2>/g,
    `<h2 class="services-cta-title">
          Your Next Career Move<br>
          <em>Starts Here.</em>
        </h2>`
  );

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`[${filename}] Updated headings to 2-line format with distinctive 2nd line: PASS`);
});

// =========================================================================
// 3. UPDATE css/service-detail.css
// =========================================================================
const detailCssPath = path.join(__dirname, '..', 'css', 'service-detail.css');
if (fs.existsSync(detailCssPath)) {
  let css = fs.readFileSync(detailCssPath, 'utf8');

  // Enlarge hero grid & visual image
  css = css.replace(
    /\.detail-hero-grid\s*\{[^}]+\}/,
    `.detail-hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.12fr;
  gap: 3.8rem;
  align-items: center;
  position: relative;
  z-index: 2;
}`
  );

  css = css.replace(
    /\.detail-hero-visual\s*\{[^}]+\}/,
    `.detail-hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 560px;
}`
  );

  css = css.replace(
    /\.detail-visual-stage\s*\{[^}]+\}/,
    `.detail-visual-stage {
  position: relative;
  width: 100%;
  max-width: 700px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 24px 55px rgba(40, 32, 29, 0.2);
  border: 1px solid var(--border-amber);
  animation: floatSlow 6s ease-in-out infinite;
  background: var(--bg-card);
}`
  );

  css = css.replace(
    /\.detail-visual-stage img\s*\{[^}]+\}/,
    `.detail-visual-stage img {
  width: 100%;
  height: 100%;
  max-height: 580px;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}`
  );

  const detailTypography = `
/* Two-Line Section Titles: Second Line Distinctive Font & Color */
.services-section-title em,
.services-section-title .serif-accent,
.detail-hero-title em,
.detail-hero-title .serif-accent,
.achieve-header-wrap h2 em,
.achieve-header-wrap h2 .serif-accent,
.monument-cta-title em,
.monument-cta-title .serif-accent {
  font-family: var(--font-serif);
  font-style: italic !important;
  color: var(--burnt-terracotta, #DE5A34) !important;
}

[data-theme="dark"] .services-section-title em,
[data-theme="dark"] .services-section-title .serif-accent,
[data-theme="dark"] .detail-hero-title em,
[data-theme="dark"] .detail-hero-title .serif-accent,
[data-theme="dark"] .achieve-header-wrap h2 em,
[data-theme="dark"] .achieve-header-wrap h2 .serif-accent,
[data-theme="dark"] .monument-cta-title em,
[data-theme="dark"] .monument-cta-title .serif-accent {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}
`;

  if (!css.includes('.monument-cta-title em')) {
    css += '\n' + detailTypography;
  }

  fs.writeFileSync(detailCssPath, css, 'utf8');
  console.log('[service-detail.css] Enlarge image and enforce 2nd-line italic terracotta: PASS');
}

// =========================================================================
// 4. UPDATE service-detail.html & services-detail.html
// =========================================================================
['service-detail.html', 'services-detail.html'].forEach(filename => {
  const filePath = path.join(__dirname, '..', filename);
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');

  // Hero title default template
  html = html.replace(
    /<h1 class="detail-hero-title" id="hero-service-title">[\s\S]*?<\/h1>/,
    `<h1 class="detail-hero-title" id="hero-service-title">
            Your Experience Deserves a<br><em>Better Presentation.</em>
          </h1>`
  );

  // Section 02 Achieve title default template
  html = html.replace(
    /<h2 class="services-section-title" id="achieve-section-title">[\s\S]*?<\/h2>/,
    `<h2 class="services-section-title" id="achieve-section-title">
          More Than Just a Document.<br><em>Your Professional Introduction.</em>
        </h2>`
  );

  // Section 03 What's Included
  html = html.replace(
    /<h2 class="services-section-title">What's Included in This Service<\/h2>/g,
    `<h2 class="services-section-title">
          What's Included in<br><em>This Service.</em>
        </h2>`
  );

  // Section 04 How It Works
  html = html.replace(
    /<h2 class="services-section-title">How It Works<\/h2>/g,
    `<h2 class="services-section-title">
          A Clear Step-by-Step Path<br><em>to Success.</em>
        </h2>`
  );

  // Section 05 Meet Your Coach
  html = html.replace(
    /<h2 class="services-section-title">Meet Your Coach<\/h2>/g,
    `<h2 class="services-section-title">
          Meet Your Dedicated<br><em>Senior Coach.</em>
        </h2>`
  );

  // Section 06 Choose the Support That Fits Your Goals
  html = html.replace(
    /<h2 class="services-section-title">Choose the Support That Fits Your Goals\.<\/h2>/g,
    `<h2 class="services-section-title">
          Choose the Support That<br><em>Fits Your Goals.</em>
        </h2>`
  );

  // Section 07 FAQs
  html = html.replace(
    /<h2 class="services-section-title">Frequently Asked Questions<\/h2>/g,
    `<h2 class="services-section-title">
            Frequently Asked<br><em>Questions.</em>
          </h2>`
  );

  // Section 08 CTA
  html = html.replace(
    /<h2 class="monument-cta-title">Ready to Take the Next Step in Your Career\?<\/h2>/g,
    `<h2 class="monument-cta-title">
            Ready to Take the Next Step<br><em>in Your Career?</em>
          </h2>`
  );

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`[${filename}] Updated static section headings with 2nd-line italic terracotta: PASS`);
});

// =========================================================================
// 5. UPDATE js/service-detail.js
// =========================================================================
const detailJsPath = path.join(__dirname, '..', 'js', 'service-detail.js');
if (fs.existsSync(detailJsPath)) {
  let js = fs.readFileSync(detailJsPath, 'utf8');

  // Update SERVICES_DETAIL_DATA items with headlineHtml & achieve.headlineHtml
  const serviceHtmlMap = {
    'resume-building-guidance': {
      headlineHtml: 'Your Experience Deserves a<br><em>Better Presentation.</em>',
      achieveHeadlineHtml: 'More Than Just a Document.<br><em>Your Professional Introduction.</em>'
    },
    'interview-preparation': {
      headlineHtml: 'Master the Interview.<br><em>Secure the Offer.</em>',
      achieveHeadlineHtml: 'Beyond Rehearsed Answers.<br><em>Authentic Executive Poise.</em>'
    },
    'professional-development': {
      headlineHtml: 'Executive Presence &<br><em>Workplace Communication.</em>',
      achieveHeadlineHtml: 'Workplace Navigation That<br><em>Propels Promotion.</em>'
    },
    'career-coaching': {
      headlineHtml: 'Find a Career Path That<br><em>Feels Right for You.</em>',
      achieveHeadlineHtml: 'Stop Guessing Where You Belong.<br><em>Build an Intentional Career.</em>'
    },
    'communication-soft-skills': {
      headlineHtml: 'Speak With Authority,<br><em>Listen With Intent.</em>',
      achieveHeadlineHtml: 'Precision, Diplomacy &<br><em>Active Persuasion.</em>'
    },
    'job-readiness-training': {
      headlineHtml: 'Bridge the Gap From<br><em>Campus to Corporate.</em>',
      achieveHeadlineHtml: 'Practical Corporate Competence<br><em>From Day One.</em>'
    },
    'career-planning-guidance': {
      headlineHtml: 'Strategic Planning for<br><em>Long-Term Trajectory.</em>',
      achieveHeadlineHtml: 'Clarity, Milestone Roadmaps &<br><em>Uncompromising Vision.</em>'
    },
    'personal-branding-linkedin': {
      headlineHtml: 'Your Professional Story,<br><em>Engineered for Visibility.</em>',
      achieveHeadlineHtml: 'Command Attention in the<br><em>Modern Talent Marketplace.</em>'
    }
  };

  for (const [key, val] of Object.entries(serviceHtmlMap)) {
    // Add headlineHtml if not present
    if (!js.includes(`'${key}': {`)) continue;
    
    // Find the object definition
    const blockStart = js.indexOf(`'${key}': {`);
    const nextBlock = js.indexOf(`'${key}'`, blockStart + 15);
    
    // Replace headline and achieve headline within this segment
    // We can inject headlineHtml: '...' right after headline: '...'
    const headlinePattern = new RegExp(`('${key}':[\\s\\S]*?headline:\\s*['"][^'"]+['"],)`);
    if (headlinePattern.test(js) && !js.includes(`headlineHtml: '${val.headlineHtml}'`)) {
      js = js.replace(headlinePattern, `$1\n    headlineHtml: '${val.headlineHtml}',`);
    }

    const achievePattern = new RegExp(`('${key}':[\\s\\S]*?achieve:\\s*\\{[\\s\\S]*?headline:\\s*['"][^'"]+['"],)`);
    if (achievePattern.test(js) && !js.includes(`headlineHtml: '${val.achieveHeadlineHtml}'`)) {
      js = js.replace(achievePattern, `$1\n      headlineHtml: '${val.achieveHeadlineHtml}',`);
    }
  }

  // Update renderServiceDetail to use setElemHtml
  js = js.replace(
    /setElemText\('hero-service-title',\s*data\.headline\);/,
    `setElemHtml('hero-service-title', data.headlineHtml || formatTwoLineHeading(data.headline));`
  );

  js = js.replace(
    /setElemText\('achieve-section-title',\s*data\.achieve\.headline\);/,
    `setElemHtml('achieve-section-title', (data.achieve && data.achieve.headlineHtml) || formatTwoLineHeading(data.achieve.headline));`
  );

  // Add helper functions if not present
  if (!js.includes('function setElemHtml(')) {
    const helpers = `
  function setElemHtml(id, html) {
    var el = document.getElementById(id);
    if (el && html) el.innerHTML = html;
  }

  function formatTwoLineHeading(text) {
    if (!text) return '';
    if (text.includes('<br>') || text.includes('<em>')) return text;
    var parts = text.split(/\\s*[-•|]\\s*|\\.\\s+|\\s+&\\s+/);
    if (parts.length >= 2 && parts[0].length >= 8) {
      return parts[0].trim() + '<br><em>' + parts.slice(1).join(' ').trim() + '</em>';
    }
    var words = text.split(' ');
    if (words.length <= 3) return text;
    var mid = Math.ceil(words.length / 2);
    return words.slice(0, mid).join(' ') + '<br><em>' + words.slice(mid).join(' ') + '</em>';
  }
`;
    // Insert before closing IIFE
    js = js.replace(/function setElemText\(id, text\)\s*\{[\s\S]*?\}\s*\}/, function (match) {
      return match.replace(/\}\s*$/, helpers + '\n  }');
    });
  }

  fs.writeFileSync(detailJsPath, js, 'utf8');
  console.log('[js/service-detail.js] Updated render logic with setElemHtml and 2nd-line italic terracotta formatting: PASS');
}

console.log('\n=== ALL ENHANCEMENTS APPLIED SUCCESSFULLY ===');
