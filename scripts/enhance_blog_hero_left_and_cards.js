const fs = require('fs');

// 1. UPDATE blog.html
let html = fs.readFileSync('blog.html', 'utf8');

// Replace the left content and right stage in blog-hero
const oldLeftContentTarget = `<div class="blog-hero-content">
          <!-- Eyebrow Pill with Graduation Cap Icon -->
          <div class="eyebrow-pill blog-masthead-meta mb-3">
            <i class="bi bi-mortarboard-fill"></i>
            <span>THE CAREERSPRING JOURNAL • VOL. IV</span>
          </div>

          <!-- Headline with Terracotta Italic Accent and Curved Underline Stroke -->
          <h1 class="blog-hero-title">
            Ideas That Shape<br>
            <span class="hero-title-accent">
              <em>Your Next Move.</em>
              <svg class="hero-headline-curve" viewBox="0 0 280 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 14C70 4 210 3 276 14" stroke="#DE5A34" stroke-width="3.5" stroke-linecap="round"/>
              </svg>
            </span>
          </h1>

          <p class="blog-hero-desc">
            A curated digital magazine for students and ambitious emerging professionals exploring career roadmaps, interview tactics, resume engineering, and industry perspectives.
          </p>

          <!-- Metadata Pill List with Primary Gradient Fill on first chip -->
          <div class="blog-editorial-chips">
            <span class="editorial-chip-item chip-primary"><i class="bi bi-lightbulb-fill"></i> Career Tips</span>
            <span class="editorial-chip-item"><i class="bi bi-book-half"></i> Practical Learning</span>
            <span class="editorial-chip-item"><i class="bi bi-graph-up-arrow"></i> Industry Insights</span>
          </div>

          <!-- Hero Action Rounded Buttons -->
          <div class="blog-hero-actions">
            <a href="#explore-topics" class="hero-pill-btn hero-pill-primary">
              <span>Explore Topics</span>
              <i class="bi bi-arrow-right"></i>
            </a>
            <a href="#featured-story" class="hero-pill-btn hero-pill-secondary">
              <span>Editor's Pick</span>
              <i class="bi bi-star"></i>
            </a>
          </div>

          <!-- Editorial Stats Counter Bar with Visual Icons & Dividers -->
          <div class="blog-hero-stats">
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-file-earmark-text"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">45+</span>
                <span class="blog-stat-lbl">In-Depth Articles</span>
              </div>
            </div>
            <div class="blog-stat-divider"></div>
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-shield-check"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">100%</span>
                <span class="blog-stat-lbl">Actionable Advice</span>
              </div>
            </div>
            <div class="blog-stat-divider"></div>
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-calendar-check"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">Weekly</span>
                <span class="blog-stat-lbl">Editorial Releases</span>
              </div>
            </div>
          </div>
        </div>`;

const newLeftContent = `<div class="blog-hero-content">
          <!-- Eyebrow Pill with Orange Dot & Graduation Cap Icon -->
          <div class="eyebrow-pill blog-masthead-meta mb-3">
            <span class="pill-dot"></span>
            <i class="bi bi-mortarboard-fill"></i>
            <span>THE CAREERSPRING JOURNAL • VOL. IV</span>
          </div>

          <!-- Headline with Terracotta Italic Accent and Curved Underline Stroke -->
          <h1 class="blog-hero-title">
            Ideas That Shape<br>
            <span class="hero-title-accent">
              <em>Your Next Move.</em>
              <svg class="hero-headline-curve" viewBox="0 0 280 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 14C70 4 210 3 276 14" stroke="#DE5A34" stroke-width="3.5" stroke-linecap="round"/>
              </svg>
            </span>
          </h1>

          <p class="blog-hero-desc">
            A curated digital magazine for students and ambitious emerging professionals exploring career roadmaps, interview tactics, resume engineering, and industry perspectives.
          </p>

          <!-- Metadata Pill List with Primary Gradient Fill on first chip -->
          <div class="blog-editorial-chips">
            <span class="editorial-chip-item chip-primary"><i class="bi bi-lightbulb-fill"></i> Career Tips</span>
            <span class="editorial-chip-item"><i class="bi bi-book-half"></i> Practical Learning</span>
            <span class="editorial-chip-item"><i class="bi bi-graph-up-arrow"></i> Industry Insights</span>
          </div>

          <!-- Hero Action Buttons matching Contact Page Standard -->
          <div class="blog-hero-actions">
            <a href="#explore-topics" class="cs-btn cs-btn-terracotta">
              <span>Explore Topics</span>
              <i class="bi bi-arrow-right"></i>
            </a>
            <a href="#featured-story" class="cs-btn cs-btn-outline">
              <span>Editor's Pick</span>
              <i class="bi bi-star"></i>
            </a>
            <span class="blog-hero-warm-note">
              <i class="bi bi-bookmark-star-fill"></i>
              <span>Curated for Ambitious Minds</span>
            </span>
          </div>

          <!-- Editorial Trust & Stats Bar with Circular Icon Badges (Contact Page Reference) -->
          <div class="blog-hero-trust-bar blog-hero-stats">
            <div class="trust-item-node">
              <div class="trust-icon-circle"><i class="bi bi-journal-richtext"></i></div>
              <div>
                <div class="trust-item-title">45+ Articles</div>
                <div class="trust-item-sub">In-Depth Guides</div>
              </div>
            </div>
            <div class="trust-item-node">
              <div class="trust-icon-circle"><i class="bi bi-shield-check"></i></div>
              <div>
                <div class="trust-item-title">100% Actionable</div>
                <div class="trust-item-sub">Tactical Advice</div>
              </div>
            </div>
            <div class="trust-item-node">
              <div class="trust-icon-circle"><i class="bi bi-calendar-event"></i></div>
              <div>
                <div class="trust-item-title">Weekly Releases</div>
                <div class="trust-item-sub">New Editorial Issues</div>
              </div>
            </div>
          </div>
        </div>`;

if (html.includes(oldLeftContentTarget)) {
  html = html.replace(oldLeftContentTarget, newLeftContent);
  console.log('Successfully updated blog-hero-content in blog.html');
} else {
  console.error('Could not find oldLeftContentTarget in blog.html');
}

// Ensure the right stage contains the orange aura and correctly placed radiating lines
const oldStageTarget = `<div class="blog-hero-magazine-stage" id="hero-carousel-stage">
          
          <!-- Radiating Hand-Drawn Accent Lines (Top Right of cards from Mockup) -->
          <div class="hero-radiating-lines" aria-hidden="true">
            <svg width="44" height="34" viewBox="0 0 44 34" fill="none">
              <path d="M6 28L14 20M22 24L22 12M38 28L30 20" stroke="#DE5A34" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>

          <div class="magazine-cover-stack" id="hero-cover-stack" role="region" aria-label="Featured Magazine Covers Carousel">`;

const newStageContent = `<div class="blog-hero-magazine-stage" id="hero-carousel-stage">
          
          <!-- Warm Orange Aura Backdrop wrapping around the cards (from Mockup) -->
          <div class="hero-cards-orange-aura" aria-hidden="true"></div>

          <!-- Radiating Hand-Drawn Accent Lines (Top Right above right card from Mockup) -->
          <div class="hero-radiating-lines" aria-hidden="true">
            <svg width="48" height="38" viewBox="0 0 48 38" fill="none">
              <path d="M8 30L16 20M25 26L25 8M42 30L34 20" stroke="#DE5A34" stroke-width="3.5" stroke-linecap="round"/>
            </svg>
          </div>

          <div class="magazine-cover-stack" id="hero-cover-stack" role="region" aria-label="Featured Magazine Covers Carousel">`;

if (html.includes(oldStageTarget)) {
  html = html.replace(oldStageTarget, newStageContent);
  console.log('Successfully updated blog-hero-magazine-stage in blog.html');
} else {
  console.error('Could not find oldStageTarget in blog.html');
}

fs.writeFileSync('blog.html', html, 'utf8');

// 2. UPDATE css/blog.css
let css = fs.readFileSync('css/blog.css', 'utf8');

// Add styling for hero-title-accent, hero-headline-curve, hero-dot-pattern, hero-decorative-shape,
// hero-cards-orange-aura, hero-radiating-lines, blog-hero-warm-note, blog-hero-trust-bar
const newStyles = `
/* Decorative Dots & Background Elements from Mockup */
.hero-dot-pattern {
  position: absolute;
  width: 120px;
  height: 85px;
  background-image: radial-gradient(circle, rgba(222, 90, 52, 0.28) 1.5px, transparent 1.5px);
  background-size: 14px 14px;
  pointer-events: none;
  z-index: 1;
}

.hero-dot-pattern.top-left {
  top: 110px;
  left: 30px;
}

.hero-dot-pattern.bottom-right {
  bottom: 30px;
  right: 35px;
}

[data-theme="dark"] .hero-dot-pattern {
  background-image: radial-gradient(circle, rgba(233, 168, 71, 0.35) 1.5px, transparent 1.5px);
}

.hero-decorative-shape.top-left {
  position: absolute;
  top: 30px;
  left: -50px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 185, 145, 0.35) 0%, transparent 70%);
  filter: blur(45px);
  pointer-events: none;
  z-index: 0;
}

[data-theme="dark"] .hero-decorative-shape.top-left {
  background: radial-gradient(circle, rgba(198, 93, 59, 0.25) 0%, transparent 70%);
}

/* Headline Hand-Drawn Underline Curve */
.hero-title-accent {
  position: relative;
  display: inline-block;
}

.hero-headline-curve {
  position: absolute;
  left: 0;
  bottom: -10px;
  width: 100%;
  max-width: 290px;
  height: 14px;
  pointer-events: none;
}

/* Warm Note next to Actions (matching Contact Page) */
.blog-hero-warm-note {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.blog-hero-warm-note i {
  color: var(--burnt-terracotta, #C65D3B);
}

/* Editorial Trust & Stats Bar (Contact Page Standard) */
.blog-hero-trust-bar {
  display: flex;
  align-items: center;
  gap: 2.2rem;
  padding-top: 1.8rem;
  border-top: 1px solid var(--border-subtle);
  flex-wrap: wrap;
}

.blog-hero-trust-bar .trust-item-node {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.blog-hero-trust-bar .trust-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-card, #FFFFFF);
  border: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--burnt-terracotta, #C65D3B);
  font-size: 1.15rem;
  box-shadow: 0 4px 14px rgba(40, 32, 29, 0.06);
  flex-shrink: 0;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.blog-hero-trust-bar .trust-item-node:hover .trust-icon-circle {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(198, 93, 59, 0.2);
  border-color: rgba(198, 93, 59, 0.35);
}

.blog-hero-trust-bar .trust-item-title {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.blog-hero-trust-bar .trust-item-sub {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-top: 0.15rem;
}

/* Warm Orange Aura wrapping around cards from Mockup */
.hero-cards-orange-aura {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 580px;
  height: 520px;
  border-radius: 50% 48% 52% 46% / 46% 54% 48% 52%;
  background: radial-gradient(circle at 50% 50%, 
    rgba(255, 168, 125, 0.52) 0%, 
    rgba(254, 202, 170, 0.38) 40%, 
    rgba(253, 234, 218, 0.2) 64%, 
    transparent 78%);
  filter: blur(28px);
  pointer-events: none;
  z-index: 1;
}

[data-theme="dark"] .hero-cards-orange-aura {
  background: radial-gradient(circle at 50% 50%, 
    rgba(222, 90, 52, 0.45) 0%, 
    rgba(233, 168, 71, 0.28) 42%, 
    rgba(198, 93, 59, 0.12) 65%, 
    transparent 80%);
  filter: blur(34px);
}

/* Radiating Accent Lines: Top Right corner above the right tilted card */
.hero-radiating-lines {
  position: absolute;
  top: 8px;
  right: 28px;
  z-index: 12;
  pointer-events: none;
}

.hero-radiating-lines svg {
  width: 48px;
  height: 38px;
  display: block;
}

/* Dark theme overrides for left side */
[data-theme="dark"] .blog-hero-trust-bar .trust-icon-circle {
  background: #25201D;
  border-color: rgba(255, 255, 255, 0.12);
  color: var(--sunset-amber, #E9A847);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .blog-hero-trust-bar .trust-item-title {
  color: #FFFFFF;
}

[data-theme="dark"] .blog-hero-trust-bar .trust-item-sub {
  color: #A89E97;
}

[data-theme="dark"] .blog-hero-warm-note {
  color: #C8BFB8;
}
`;

// Append the new styles before the media queries or at a clean spot
css += '\n' + newStyles;
fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('Successfully updated css/blog.css');
