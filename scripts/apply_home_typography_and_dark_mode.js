const fs = require('fs');

// ============================================================================
// 1. UPDATE blog.html: Hero Top Eyebrow Pill to match Home Page Hero exactly
// ============================================================================
let blogHtml = fs.readFileSync('blog.html', 'utf8');

// Replace blog-masthead-meta with the exact Home Page eyebrow pill structure
const oldHeroEyebrowRegex = /<div class="blog-masthead-meta">[\s\S]*?<span>THE CAREERSPRING JOURNAL[^\n<]*<\/span>[\s\S]*?<\/div>/;

const newHeroEyebrow = `<div class="eyebrow-pill blog-masthead-meta mb-3">
            <span class="pill-dot"></span>
            <span>THE CAREERSPRING JOURNAL • VOL. IV</span>
          </div>`;

if (oldHeroEyebrowRegex.test(blogHtml)) {
  blogHtml = blogHtml.replace(oldHeroEyebrowRegex, newHeroEyebrow);
  console.log('Replaced hero masthead with Home Page style eyebrow pill');
} else {
  console.log('Hero eyebrow pattern check (already updated or needs exact string replace)');
  // Fallback direct replace if needed
  if (blogHtml.includes('THE CAREERSPRING JOURNAL • VOL. IV')) {
    blogHtml = blogHtml.replace(
      /<div class="[^"]*blog-masthead-meta[^"]*">[\s\S]*?THE CAREERSPRING JOURNAL • VOL\. IV[\s\S]*?<\/div>/,
      newHeroEyebrow
    );
  }
}

fs.writeFileSync('blog.html', blogHtml, 'utf8');
console.log('blog.html updated successfully');

// ============================================================================
// 2. UPDATE css/blog.css: Complete Dark Mode Hero Cards + Exact Home Page Heading Scales
// ============================================================================
let css = fs.readFileSync('css/blog.css', 'utf8');

// Replace the entire covers block with bulletproof Light & Dark mode rules
const coversSectionRegex = /\/\* Individual Magazine Cover[\s\S]*?\/\* Hero Carousel Navigation Controls \*\//;

const updatedCoversSection = `/* ==========================================================================
   01. HERO MAGAZINE COVERS: LIGHT & DARK DUAL THEME ENGINE
   ========================================================================== */

/* Base Magazine Cover (Shared Geometry & Layout) */
.mag-cover {
  position: absolute;
  width: 320px;
  height: 460px;
  background: #ffffff;
  color: var(--text-primary);
  border-radius: 16px;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(40, 32, 29, 0.12);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
              opacity 0.5s ease, 
              box-shadow 0.5s ease,
              border-color 0.4s ease,
              background-color 0.35s ease;
  cursor: pointer;
}

.mag-cover:focus-visible {
  outline: 2px solid var(--burnt-terracotta);
  outline-offset: 4px;
}

/* Light Theme Explicit Rule */
html:not([data-theme="dark"]) .mag-cover,
[data-theme="light"] .mag-cover {
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border-color: rgba(40, 32, 29, 0.12) !important;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
}

html:not([data-theme="dark"]) .mag-cover .mag-cover-title,
[data-theme="light"] .mag-cover .mag-cover-title {
  color: var(--text-primary) !important;
}

html:not([data-theme="dark"]) .mag-cover .mag-cover-desc,
[data-theme="light"] .mag-cover .mag-cover-desc {
  color: var(--text-secondary) !important;
}

/* Left Angled Side Cover Positioning */
.mag-cover.mag-cover-left {
  left: 50%;
  transform: translate3d(-175px, 15px, 0) scale(0.88) rotate(-6deg);
  z-index: 2;
  opacity: 0.88;
}

.mag-cover.mag-cover-left:hover {
  opacity: 0.98;
  transform: translate3d(-180px, 8px, 0) scale(0.91) rotate(-4deg);
}

/* Right Angled Side Cover Positioning */
.mag-cover.mag-cover-right {
  left: 50%;
  transform: translate3d(35px, 18px, 0) scale(0.88) rotate(6deg);
  z-index: 3;
  opacity: 0.88;
}

.mag-cover.mag-cover-right:hover {
  opacity: 0.98;
  transform: translate3d(40px, 10px, 0) scale(0.91) rotate(4deg);
}

/* Center Active Dominant Cover */
.mag-cover.mag-cover-center,
.mag-cover.active-center {
  left: 50%;
  z-index: 5;
  transform: translate3d(-70px, -10px, 0) scale(1.05) rotate(0deg);
  opacity: 1;
  border-top: 5px solid var(--burnt-terracotta) !important;
  cursor: default;
}

html:not([data-theme="dark"]) .mag-cover.mag-cover-center,
[data-theme="light"] .mag-cover.mag-cover-center {
  background: #ffffff !important;
  box-shadow: 0 32px 70px rgba(40, 32, 29, 0.22), 0 4px 16px rgba(0, 0, 0, 0.08);
}

.mag-cover.mag-cover-center .mag-cover-cta-wrap,
.mag-cover.active-center .mag-cover-cta-wrap {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

/* Hidden Inactive Covers in 5-Card Stack */
.mag-cover.mag-cover-hidden {
  left: 50%;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translate3d(-70px, 45px, 0) scale(0.65) !important;
  z-index: 0 !important;
}

/* ==========================================================================
   DARK MODE HERO COVERS OVERRIDE (FIXES USER REPORTED WHITE SIDE CARDS)
   ========================================================================== */
[data-theme="dark"] .mag-cover,
[data-theme="dark"] .mag-cover.mag-cover-left,
[data-theme="dark"] .mag-cover.mag-cover-right,
[data-theme="dark"] .mag-cover.mag-cover-hidden {
  background: #201b19 !important;
  color: #f7ede8 !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5) !important;
}

[data-theme="dark"] .mag-cover.mag-cover-center,
[data-theme="dark"] .mag-cover.active-center {
  background: #25201d !important;
  border-top: 5px solid var(--burnt-terracotta) !important;
  border-color: var(--burnt-terracotta) !important;
  box-shadow: 0 32px 70px rgba(0, 0, 0, 0.65), 0 4px 16px rgba(0, 0, 0, 0.3) !important;
}

[data-theme="dark"] .mag-cover .mag-cover-title,
[data-theme="dark"] .mag-cover.mag-cover-left .mag-cover-title,
[data-theme="dark"] .mag-cover.mag-cover-right .mag-cover-title {
  color: #FFFFFF !important;
}

[data-theme="dark"] .mag-cover .mag-cover-desc,
[data-theme="dark"] .mag-cover.mag-cover-left .mag-cover-desc,
[data-theme="dark"] .mag-cover.mag-cover-right .mag-cover-desc {
  color: #C8BFB8 !important;
}

[data-theme="dark"] .mag-cover .mag-cover-footer,
[data-theme="dark"] .mag-cover .mag-cover-masthead,
[data-theme="dark"] .mag-cover.mag-cover-left .mag-cover-footer,
[data-theme="dark"] .mag-cover.mag-cover-right .mag-cover-footer,
[data-theme="dark"] .mag-cover.mag-cover-left .mag-cover-masthead,
[data-theme="dark"] .mag-cover.mag-cover-right .mag-cover-masthead {
  border-color: rgba(255, 255, 255, 0.08) !important;
  color: #A39A8E !important;
}

[data-theme="dark"] .mag-cover .mag-cover-edition {
  color: #A39A8E !important;
}

[data-theme="dark"] .mag-cover-cat {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

/* CTA Read Button inside cover */
.mag-cover-cta-wrap {
  margin-top: 0.8rem;
  opacity: 0;
  pointer-events: none;
  transform: translateY(6px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.mag-cover-read-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF !important;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(198, 93, 59, 0.3);
}

.mag-cover-read-btn:hover {
  background: var(--burnt-terracotta-hover, #AF4F30);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(198, 93, 59, 0.45);
}

/* Hero Carousel Navigation Controls */`;

if (coversSectionRegex.test(css)) {
  css = css.replace(coversSectionRegex, updatedCoversSection);
  console.log('Updated covers section with complete light & dark mode support');
} else {
  console.error('Could not find coversSectionRegex');
}

// 3. Typography & Heading Scale Overhaul (Matching Home Page standard)
const homeTypographyScales = `
/* ==========================================================================
   HOMEPAGE-ALIGNED TYPOGRAPHY SCALES (PROMINENT, ELEGANT & BALANCED)
   ========================================================================== */

/* Hero Title - Aligned with Home Page Hero Scale */
.blog-hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.6rem, 4.4vw, 3.9rem);
  font-weight: 400;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 1.4rem;
  letter-spacing: -0.015em;
}

.blog-hero-title em {
  font-style: italic;
  color: var(--burnt-terracotta, #C65D3B);
  display: block;
}

/* Standard Section Titles - EXACT match with Home Page .section-title */
.blog-section-title,
.section-title {
  font-family: var(--font-serif) !important;
  font-size: clamp(2.2rem, 3.8vw, 3.2rem) !important;
  font-weight: 400 !important;
  line-height: 1.15 !important;
  color: var(--text-primary);
  margin-bottom: 0.85rem !important;
  letter-spacing: -0.015em !important;
}

/* Section Title Highlighted 2nd Line */
.blog-section-title em,
.blog-section-title .accent-text,
.blog-section-title .serif-accent,
.section-title em,
.section-title .accent-text,
.section-title .serif-accent,
.blog-cta-headline em,
.blog-cta-headline .accent-text,
.blog-hero-title em,
.blog-hero-title .accent-text,
.benchmark-box-title em {
  font-family: var(--font-serif) !important;
  font-style: italic !important;
  color: var(--burnt-terracotta, #C65D3B) !important;
}

/* Section Subtitles - EXACT match with Home Page .section-subtitle */
.blog-section-subtitle,
.section-subtitle {
  font-size: 1.12rem !important;
  color: var(--text-muted, #7A726D);
  max-width: 640px;
  line-height: 1.62 !important;
}

/* Lead Featured Article Headline */
.featured-headline {
  font-family: var(--font-serif) !important;
  font-size: clamp(2.1rem, 3.4vw, 2.7rem) !important;
  font-weight: 400 !important;
  line-height: 1.2 !important;
  color: var(--text-primary);
  margin-bottom: 1.2rem;
  letter-spacing: -0.015em;
}

.featured-headline a {
  color: inherit;
  text-decoration: none;
  transition: color var(--transition-fast);
}

.featured-headline a:hover {
  color: var(--burnt-terracotta);
}

/* 3x2 Grid Article Card Titles */
.article-card-title {
  font-family: var(--font-serif) !important;
  font-size: 1.38rem !important;
  line-height: 1.25 !important;
  font-weight: 600 !important;
  color: var(--text-primary);
  margin-bottom: 0.85rem;
  letter-spacing: -0.01em;
}

/* Section 05: Benchmark Box Headline */
.benchmark-box-title {
  font-family: var(--font-serif) !important;
  font-size: clamp(2rem, 3.4vw, 2.8rem) !important;
  line-height: 1.18 !important;
  font-weight: 400 !important;
  color: var(--text-primary);
  margin-bottom: 0.85rem;
  letter-spacing: -0.015em;
}

/* Section 06: Student Corner Narrative Title */
.narrative-card-title {
  font-family: var(--font-serif) !important;
  font-size: 1.55rem !important;
  line-height: 1.28 !important;
  font-weight: 600 !important;
  color: var(--text-primary);
  margin-bottom: 0.85rem;
}

/* Section 08: Final Monument CTA Headline */
.blog-cta-headline {
  font-family: var(--font-serif) !important;
  font-size: clamp(2.4rem, 4.2vw, 3.5rem) !important;
  font-weight: 400 !important;
  color: #FFFFFF !important;
  margin-bottom: 1.25rem;
  line-height: 1.15 !important;
  letter-spacing: -0.015em;
}

/* Home Page Eyebrow Pill Styling applied to Blog Masthead Pill */
.eyebrow-pill,
.blog-masthead-meta {
  display: inline-flex !important;
  align-items: center !important;
  gap: 0.55rem !important;
  padding: 0.42rem 1.05rem !important;
  border-radius: 9999px !important;
  font-family: var(--font-sans) !important;
  font-size: 0.74rem !important;
  font-weight: 800 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  background: rgba(198, 93, 59, 0.1) !important;
  border: 1px solid rgba(198, 93, 59, 0.25) !important;
  color: var(--burnt-terracotta, #C65D3B) !important;
  margin-bottom: 1.25rem !important;
  user-select: none !important;
  outline: none !important;
}

.pill-dot {
  width: 6px !important;
  height: 6px !important;
  border-radius: 50% !important;
  background: var(--burnt-terracotta, #C65D3B) !important;
  display: inline-block !important;
}

[data-theme="dark"] .eyebrow-pill,
[data-theme="dark"] .blog-masthead-meta {
  background: rgba(198, 93, 59, 0.15) !important;
  border-color: rgba(198, 93, 59, 0.35) !important;
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

[data-theme="dark"] .pill-dot {
  background: var(--burnt-terracotta-light, #DE7958) !important;
}
`;

css += '\n' + homeTypographyScales;

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('css/blog.css successfully updated with dark mode side cards and homepage heading scales!');
