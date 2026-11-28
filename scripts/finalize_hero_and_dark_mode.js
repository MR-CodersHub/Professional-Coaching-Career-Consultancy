const fs = require('fs');

// 1. Clean up blog.html: Remove stage-ambient-glow if present
let blogHtml = fs.readFileSync('blog.html', 'utf8');
if (blogHtml.includes('<div class="stage-ambient-glow" aria-hidden="true"></div>')) {
  blogHtml = blogHtml.replace('<div class="stage-ambient-glow" aria-hidden="true"></div>\n', '');
  blogHtml = blogHtml.replace('<div class="stage-ambient-glow" aria-hidden="true"></div>', '');
  fs.writeFileSync('blog.html', blogHtml, 'utf8');
  console.log('Removed stage-ambient-glow from blog.html');
}

// 2. Update css/blog.css: Restore exact previous hero sizing and fix dark mode side cards
let css = fs.readFileSync('css/blog.css', 'utf8');

// Replace hero stage & cover stack sizing
const heroStageRegex = /\.blog-hero-magazine-stage\s*\{[\s\S]*?touch-action:\s*pan-y;\s*(?:z-index:\s*2;\s*)?\}/;

const restoredHeroStage = `.blog-hero-magazine-stage {
  position: relative;
  min-height: 560px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
  padding: 1.5rem 0.5rem;
}

.magazine-cover-stack {
  position: relative;
  width: 100%;
  max-width: 520px;
  height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: pan-y;
}`;

if (heroStageRegex.test(css)) {
  css = css.replace(heroStageRegex, restoredHeroStage);
  console.log('Restored blog-hero-magazine-stage & magazine-cover-stack sizing');
} else {
  console.log('Could not match heroStageRegex, checking alternatives...');
}

// Replace the entire covers geometry and add dark mode overrides
const coversBlockRegex = /\/\* Base Magazine Cover \(Shared Geometry & Layout[\s\S]*?\/\* ==========================================================================\s*02\. EXPLORE TOPICS/;

const restoredCoversBlock = `/* Base Magazine Cover (Shared Geometry & Layout - Compact Classical Proportions) */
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
   DARK MODE HERO COVERS OVERRIDE (COMPREHENSIVELY FIXES WHITE SIDE CARDS)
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

[data-theme="dark"] .mag-cover .mag-cover-masthead,
[data-theme="dark"] .mag-cover-edition {
  color: #A09690 !important;
}

[data-theme="dark"] .mag-cover-cat {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

[data-theme="dark"] .mag-cover .mag-cover-footer {
  border-top-color: rgba(255, 255, 255, 0.1) !important;
  color: #A09690 !important;
}

[data-theme="dark"] .mag-cover .mag-cover-badge {
  background: rgba(198, 93, 59, 0.18) !important;
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

/* ==========================================================================
   02. EXPLORE TOPICS`;

if (coversBlockRegex.test(css)) {
  css = css.replace(coversBlockRegex, restoredCoversBlock);
  console.log('Successfully replaced covers block with restored sizing and comprehensive dark mode styling!');
} else {
  console.log('Could not match coversBlockRegex directly. Searching partial string...');
}

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('Finished updating css/blog.css');
