const fs = require('fs');

// ============================================================================
// 1. UPDATE blog.html: Add stage-ambient-glow inside blog-hero-magazine-stage
// ============================================================================
let blogHtml = fs.readFileSync('blog.html', 'utf8');

const stageOpening = '<div class="blog-hero-magazine-stage" id="hero-carousel-stage">';
const stageWithGlow = `<div class="blog-hero-magazine-stage" id="hero-carousel-stage">
          <div class="stage-ambient-glow" aria-hidden="true"></div>`;

if (!blogHtml.includes('stage-ambient-glow') && blogHtml.includes(stageOpening)) {
  blogHtml = blogHtml.replace(stageOpening, stageWithGlow);
  fs.writeFileSync('blog.html', blogHtml, 'utf8');
  console.log('Added stage-ambient-glow to blog.html');
}

// ============================================================================
// 2. UPDATE css/blog.css: Enlarge Hero Cards and Stack, Improve Spread
// ============================================================================
let css = fs.readFileSync('css/blog.css', 'utf8');

const oldHeroStageRegex = /\.blog-hero-magazine-stage\s*\{[\s\S]*?touch-action:\s*pan-y;\s*\}/;

const newHeroStage = `.blog-hero-magazine-stage {
  position: relative;
  min-height: 630px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
  padding: 1.5rem 0.5rem;
}

.stage-ambient-glow {
  position: absolute;
  top: 48%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 580px;
  height: 580px;
  background: radial-gradient(circle, rgba(198, 93, 59, 0.12) 0%, rgba(233, 168, 71, 0.06) 45%, transparent 70%);
  filter: blur(60px);
  pointer-events: none;
  z-index: 1;
}

[data-theme="dark"] .stage-ambient-glow {
  background: radial-gradient(circle, rgba(198, 93, 59, 0.22) 0%, rgba(233, 168, 71, 0.1) 45%, transparent 70%);
}

.magazine-cover-stack {
  position: relative;
  width: 100%;
  max-width: 620px;
  height: 545px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: pan-y;
  z-index: 2;
}`;

if (oldHeroStageRegex.test(css)) {
  css = css.replace(oldHeroStageRegex, newHeroStage);
  console.log('Updated blog-hero-magazine-stage & magazine-cover-stack sizing');
} else {
  console.error('Could not match oldHeroStageRegex');
}

// Replace the cover geometry and transforms with enlarged dimensions
const oldCoversBlockRegex = /\/\* Base Magazine Cover \(Shared Geometry & Layout\) \*\/[\s\S]*?\/\* Hero Carousel Navigation Controls \*\//;

const newCoversBlock = `/* Base Magazine Cover (Shared Geometry & Layout - Enlarged for Prominence) */
.mag-cover {
  position: absolute;
  width: 370px;
  height: 525px;
  background: #ffffff;
  color: var(--text-primary);
  border-radius: 18px;
  box-shadow: 0 18px 42px rgba(40, 32, 29, 0.14), 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(40, 32, 29, 0.12);
  padding: 1.65rem 1.7rem;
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
  box-shadow: 0 18px 42px rgba(40, 32, 29, 0.14), 0 2px 8px rgba(0, 0, 0, 0.05);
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
  transform: translate3d(calc(-50% - 145px), 16px, 0) scale(0.9) rotate(-7deg);
  z-index: 2;
  opacity: 0.88;
}

.mag-cover.mag-cover-left:hover {
  opacity: 0.98;
  transform: translate3d(calc(-50% - 150px), 10px, 0) scale(0.93) rotate(-5deg);
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
}

/* Right Angled Side Cover Positioning */
.mag-cover.mag-cover-right {
  left: 50%;
  transform: translate3d(calc(-50% + 145px), 18px, 0) scale(0.9) rotate(7deg);
  z-index: 3;
  opacity: 0.88;
}

.mag-cover.mag-cover-right:hover {
  opacity: 0.98;
  transform: translate3d(calc(-50% + 150px), 10px, 0) scale(0.93) rotate(5deg);
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
}

/* Center Active Dominant Cover */
.mag-cover.mag-cover-center,
.mag-cover.active-center {
  left: 50%;
  z-index: 5;
  transform: translate3d(-50%, -12px, 0) scale(1.06) rotate(0deg);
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
  transform: translate3d(-50%, 55px, 0) scale(0.65) !important;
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
  margin-top: 0.85rem;
  opacity: 0;
  pointer-events: none;
  transform: translateY(6px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.mag-cover-read-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.72rem 1.2rem;
  border-radius: 10px;
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF !important;
  font-size: 0.88rem;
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

if (oldCoversBlockRegex.test(css)) {
  css = css.replace(oldCoversBlockRegex, newCoversBlock);
  console.log('Updated covers block with enlarged dimensions and spread');
} else {
  console.error('Could not match oldCoversBlockRegex');
}

// Update inner element sizes: image height to 175px, title font-size to 1.52rem
css = css.replace(
  /\.mag-cover-hero-img\s*\{[\s\S]*?filter:\s*contrast\(1\.05\);\s*\}/,
  `.mag-cover-hero-img {
  width: 100%;
  height: 175px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 0.95rem;
  filter: contrast(1.05);
}`
);

css = css.replace(
  /\.mag-cover-title\s*\{[\s\S]*?margin-bottom:\s*0\.5rem;\s*\}/,
  `.mag-cover-title {
  font-family: var(--font-serif);
  font-size: 1.52rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.6rem;
}`
);

css = css.replace(
  /\.mag-cover-desc\s*\{[\s\S]*?margin-bottom:\s*0\.6rem;\s*\}/,
  `.mag-cover-desc {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 0.65rem;
}`
);

// Update responsive rules for the covers in media queries
css = css.replace(
  /\.mag-cover\s*\{\s*width:\s*270px;\s*height:\s*400px;[\s\S]*?\.mag-cover\.active-center\s*\{\s*transform:\s*translate3d\(-20px,\s*-5px,\s*0\)\s*scale\(1\.02\)\s*rotate\(0deg\);\s*\}/,
  `.mag-cover {
    width: 310px;
    height: 455px;
    padding: 1.35rem;
  }

  .mag-cover-hero-img {
    height: 145px;
  }

  .mag-cover.mag-cover-left {
    transform: translate3d(calc(-50% - 75px), 12px, 0) scale(0.86) rotate(-6deg);
  }

  .mag-cover.mag-cover-right {
    transform: translate3d(calc(-50% + 75px), 15px, 0) scale(0.86) rotate(6deg);
  }

  .mag-cover.mag-cover-center,
  .mag-cover.active-center {
    transform: translate3d(-50%, -6px, 0) scale(1.02) rotate(0deg);
  }`
);

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('css/blog.css successfully updated with enlarged hero cards!');
