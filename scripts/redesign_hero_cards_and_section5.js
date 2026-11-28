const fs = require('fs');

// ============================================================================
// 1. UPDATE blog.html: Redesign Section 05 Benchmark Stats (Image 2)
// ============================================================================
let blogHtml = fs.readFileSync('blog.html', 'utf8');

const oldGridRegex = /<!-- 4 Stat Highlight Cards \(Clean, Balanced & Modern\) -->[\s\S]*?<\/div>\s*<\/div>\s*<!-- Skills Priority Breakdown Box/;

const newGridHtml = `<!-- 4 Stat Highlight Cards (Redesigned Editorial Benchmark Showcase) -->
      <div class="insights-metrics-grid">
        
        <!-- Stat 1: ATS Reality -->
        <div class="stat-editorial-card">
          <div class="stat-card-meta-bar">
            <span class="stat-metric-pill"><i class="bi bi-funnel-fill"></i> ATS SCANNING</span>
            <span class="stat-source-tag">120K+ Portals</span>
          </div>
          <div class="stat-num-hero">75%</div>
          <h4 class="stat-metric-title">Filtered Before Human Review</h4>
          <div class="stat-visual-gauge">
            <div class="gauge-bar">
              <div class="gauge-fill" style="width: 75%;"></div>
            </div>
            <div class="gauge-legend">
              <span>Automatic Disqualification</span>
              <strong>75%</strong>
            </div>
          </div>
          <p class="stat-metric-desc">
            Three out of four portal resumes are disqualified by enterprise ATS algorithms due to incompatible parsing or missing semantic keywords.
          </p>
          <div class="stat-takeaway-chip">
            <i class="bi bi-shield-check"></i>
            <span>Fix: PAR formula & ATS keyword hierarchy</span>
          </div>
        </div>

        <!-- Stat 2: Interview Conversion -->
        <div class="stat-editorial-card">
          <div class="stat-card-meta-bar">
            <span class="stat-metric-pill"><i class="bi bi-chat-heart-fill"></i> CONVERSION</span>
            <span class="stat-source-tag">Hiring Study</span>
          </div>
          <div class="stat-num-hero">40%</div>
          <h4 class="stat-metric-title">Higher Callback Rates</h4>
          <div class="stat-visual-gauge">
            <div class="gauge-bar">
              <div class="gauge-fill" style="width: 40%;"></div>
            </div>
            <div class="gauge-legend">
              <span>STAR Behavioral Lift</span>
              <strong>+40%</strong>
            </div>
          </div>
          <p class="stat-metric-desc">
            Candidates who structure behavioral responses using the STAR method earn significantly higher evaluation scores from senior hiring panels.
          </p>
          <div class="stat-takeaway-chip">
            <i class="bi bi-check2-circle"></i>
            <span>Fix: Situation-Task-Action-Result discipline</span>
          </div>
        </div>

        <!-- Stat 3: Employer Criteria -->
        <div class="stat-editorial-card">
          <div class="stat-card-meta-bar">
            <span class="stat-metric-pill"><i class="bi bi-award-fill"></i> HIRING CRITERIA</span>
            <span class="stat-source-tag">Recruiter Survey</span>
          </div>
          <div class="stat-num-hero">82%</div>
          <h4 class="stat-metric-title">Prioritize Practical Adaptability</h4>
          <div class="stat-visual-gauge">
            <div class="gauge-bar">
              <div class="gauge-fill" style="width: 82%;"></div>
            </div>
            <div class="gauge-legend">
              <span>Problem-Solving Poise</span>
              <strong>82%</strong>
            </div>
          </div>
          <p class="stat-metric-desc">
            Corporate recruiters report problem-solving resilience and communication poise far outweigh academic GPA in final round hiring decisions.
          </p>
          <div class="stat-takeaway-chip">
            <i class="bi bi-briefcase"></i>
            <span>Fix: Capstone proof & problem-solving narratives</span>
          </div>
        </div>

        <!-- Stat 4: Digital Discovery -->
        <div class="stat-editorial-card">
          <div class="stat-card-meta-bar">
            <span class="stat-metric-pill"><i class="bi bi-lightning-charge-fill"></i> INBOUND REACH</span>
            <span class="stat-source-tag">Platform Analysis</span>
          </div>
          <div class="stat-num-hero">3.4x</div>
          <h4 class="stat-metric-title">More Recruiter Inbounds</h4>
          <div class="stat-visual-gauge">
            <div class="gauge-bar">
              <div class="gauge-fill" style="width: 85%;"></div>
            </div>
            <div class="gauge-legend">
              <span>Profile Velocity Multiplier</span>
              <strong>3.4x</strong>
            </div>
          </div>
          <p class="stat-metric-desc">
            Students maintaining verified endorsements, project portfolio links, and consistent industry posts receive 340% more recruiter inbounds.
          </p>
          <div class="stat-takeaway-chip">
            <i class="bi bi-link-45deg"></i>
            <span>Fix: LinkedIn portfolio & project evidence</span>
          </div>
        </div>

      </div>

      <!-- Skills Priority Breakdown Box`;

if (oldGridRegex.test(blogHtml)) {
  blogHtml = blogHtml.replace(oldGridRegex, newGridHtml);
  fs.writeFileSync('blog.html', blogHtml, 'utf8');
  console.log('Successfully updated blog.html Section 05 benchmark cards with rich visual gauges & takeaways');
} else {
  console.error('Could not match oldGridRegex in blog.html');
}

// ============================================================================
// 2. UPDATE js/blog.js: Enhanced Touch & Mouse Drag Swiping for Hero Carousel
// ============================================================================
let blogJs = fs.readFileSync('js/blog.js', 'utf8');

const oldSwipeSectionRegex = /\/\/ Touch swipe support for mobile[\s\S]*?function handleSwipe\(\) \{[\s\S]*?\}\s*\}\s*\/\/ Click handler for covers/;

const newSwipeSection = `// Touch and Mouse Drag Swiping support ("touch and move to next swapping")
    var startX = 0;
    var startY = 0;
    var isDragging = false;

    function onPointerDown(e) {
      // Don't intercept dedicated link clicks
      if (e.target.closest('.mag-cover-read-btn')) return;
      isDragging = true;
      startX = (e.touches ? e.touches[0].clientX : e.clientX);
      startY = (e.touches ? e.touches[0].clientY : e.clientY);
      if (stack) stack.classList.add('is-swiping');
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      if (stack) stack.classList.remove('is-swiping');
      var endX = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
      var endY = (e.changedTouches ? e.changedTouches[0].clientY : e.clientY);
      var diffX = endX - startX;
      var diffY = endY - startY;

      // Only trigger if horizontal swipe is dominant and exceeds 35px
      if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) {
          // Swiped Left -> Move to Next card
          setActiveCover(activeIdx + 1);
        } else {
          // Swiped Right -> Move to Previous card
          setActiveCover(activeIdx - 1);
        }
      }
    }

    if (stack) {
      stack.addEventListener('touchstart', onPointerDown, { passive: true });
      stack.addEventListener('touchend', onPointerUp, { passive: true });
      stack.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mouseup', onPointerUp);
    }

    // Click handler for covers`;

if (oldSwipeSectionRegex.test(blogJs)) {
  blogJs = blogJs.replace(oldSwipeSectionRegex, newSwipeSection);
  fs.writeFileSync('js/blog.js', blogJs, 'utf8');
  console.log('Successfully updated js/blog.js with smooth touch & mouse swipe swapping');
} else {
  console.error('Could not match oldSwipeSectionRegex in js/blog.js, searching alternative...');
  // Check if touch swipe is near bottom of function
  const altSwipeRegex = /\/\/ Touch swipe support for mobile[\s\S]*?setActiveCover\(activeIdx - 1\);\s*\}\s*\}\s*\}/;
  if (altSwipeRegex.test(blogJs)) {
    blogJs = blogJs.replace(altSwipeRegex, `// Touch and Mouse Drag Swiping support ("touch and move to next swapping")
    var startX = 0;
    var startY = 0;
    var isDragging = false;

    function onPointerDown(e) {
      if (e.target.closest('.mag-cover-read-btn')) return;
      isDragging = true;
      startX = (e.touches ? e.touches[0].clientX : e.clientX);
      startY = (e.touches ? e.touches[0].clientY : e.clientY);
      if (stack) stack.classList.add('is-swiping');
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      if (stack) stack.classList.remove('is-swiping');
      var endX = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
      var endY = (e.changedTouches ? e.changedTouches[0].clientY : e.clientY);
      var diffX = endX - startX;
      var diffY = endY - startY;

      if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) {
          setActiveCover(activeIdx + 1);
        } else {
          setActiveCover(activeIdx - 1);
        }
      }
    }

    if (stack) {
      stack.addEventListener('touchstart', onPointerDown, { passive: true });
      stack.addEventListener('touchend', onPointerUp, { passive: true });
      stack.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mouseup', onPointerUp);
    }
  }`);
    fs.writeFileSync('js/blog.js', blogJs, 'utf8');
    console.log('Successfully updated js/blog.js via altSwipeRegex');
  }
}

// ============================================================================
// 3. UPDATE css/blog.css: Complete Hero Card & Controls Styling + Section 05
// ============================================================================
let css = fs.readFileSync('css/blog.css', 'utf8');

// Replace Hero Section 01 in css/blog.css
const oldHeroBlockRegex = /\/\* ==========================================================================\s*01\. HERO MAGAZINE COVERS: LIGHT & DARK DUAL THEME ENGINE[\s\S]*?\/\* ==========================================================================\s*02\. EXPLORE TOPICS/;

const newHeroBlock = `/* ==========================================================================
   01. HERO MAGAZINE COVERS: LIGHT & DARK DUAL THEME ENGINE & SWAPPING
   ========================================================================== */

.blog-hero-magazine-stage {
  position: relative;
  min-height: 560px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
  padding: 1.5rem 0.5rem 0.5rem;
}

.magazine-cover-stack {
  position: relative;
  width: 100%;
  max-width: 530px;
  height: 485px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
}

.magazine-cover-stack.is-swiping {
  cursor: grabbing;
}

/* Base Magazine Cover (Shared Geometry & Layout - Eye-catching Editorial Proportions) */
.mag-cover {
  position: absolute;
  width: 326px;
  height: 472px;
  background: #ffffff;
  color: var(--text-primary);
  border-radius: 18px;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1.5px solid rgba(40, 32, 29, 0.1);
  padding: 1.35rem 1.45rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), 
              opacity 0.45s ease, 
              box-shadow 0.45s ease,
              border-color 0.4s ease,
              background-color 0.35s ease;
  cursor: pointer;
  will-change: transform, opacity;
}

.mag-cover:focus-visible {
  outline: 2px solid var(--burnt-terracotta);
  outline-offset: 4px;
}

/* Cover Masthead Bar (Category & Edition Badges) */
.mag-cover-masthead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 0.75rem;
  flex-shrink: 0;
}

.mag-cover-cat {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burnt-terracotta, #C65D3B);
}

.mag-cover-edition {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-muted, #8C827A);
  text-transform: uppercase;
  background: rgba(40, 32, 29, 0.05);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

/* Cover Hero Image */
.mag-cover-hero-img {
  width: 100%;
  height: 165px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 0.85rem;
  box-shadow: 0 4px 14px rgba(40, 32, 29, 0.08);
  flex-shrink: 0;
  transition: transform 0.4s ease;
}

.mag-cover.active-center:hover .mag-cover-hero-img {
  transform: scale(1.02);
}

/* Cover Typography */
.mag-cover-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
}

.mag-cover-desc {
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 0.65rem;
}

/* Cover Footer Attribution */
.mag-cover-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  border-top: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
  padding-top: 0.65rem;
  margin-top: auto;
  margin-bottom: 0.65rem;
  flex-shrink: 0;
}

.mag-cover-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: rgba(198, 93, 59, 0.1);
  color: var(--burnt-terracotta);
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-size: 0.68rem;
  font-weight: 700;
}

/* Read Article CTA Button */
.mag-cover-cta-wrap {
  width: 100%;
  flex-shrink: 0;
  display: none;
}

.mag-cover.active-center .mag-cover-cta-wrap {
  display: block;
}

.mag-cover-read-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.62rem 1.2rem;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 700;
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF !important;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(198, 93, 59, 0.3);
  border: none;
  cursor: pointer;
}

.mag-cover-read-btn:hover {
  background: var(--burnt-terracotta-hover, #AF4F30);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(198, 93, 59, 0.4);
}

/* Light Theme Explicit Rules */
html:not([data-theme="dark"]) .mag-cover,
[data-theme="light"] .mag-cover {
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border-color: rgba(40, 32, 29, 0.1) !important;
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
  border-top: 4px solid var(--burnt-terracotta) !important;
  cursor: default;
}

html:not([data-theme="dark"]) .mag-cover.mag-cover-center,
[data-theme="light"] .mag-cover.mag-cover-center {
  background: #ffffff !important;
  box-shadow: 0 32px 70px rgba(40, 32, 29, 0.2), 0 4px 16px rgba(0, 0, 0, 0.08);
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
   HERO CAROUSEL CONTROLS: ELEGANT FLOATING PILL BAR (FIXES IMAGE 1 STACKED ARROWS)
   ========================================================================== */
.hero-cover-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  margin-top: 1.8rem;
  z-index: 10;
  position: relative;
  width: 100%;
}

.hero-cover-nav-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.12));
  color: var(--text-primary);
  font-size: 1.15rem;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 14px rgba(40, 32, 29, 0.08);
  outline: none;
}

.hero-cover-nav-btn:hover {
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF !important;
  border-color: var(--burnt-terracotta, #C65D3B);
  transform: scale(1.1);
  box-shadow: 0 6px 18px rgba(198, 93, 59, 0.35);
}

.hero-cover-dots {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.5rem 1.05rem;
  background: rgba(40, 32, 29, 0.05);
  border-radius: 100px;
  border: 1px solid rgba(40, 32, 29, 0.08);
}

.hero-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--text-muted, #A89F98);
  opacity: 0.45;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;
}

.hero-dot.active {
  width: 28px;
  border-radius: 100px;
  background: var(--burnt-terracotta, #C65D3B);
  opacity: 1;
  box-shadow: 0 2px 8px rgba(198, 93, 59, 0.4);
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
  border-top: 4px solid var(--burnt-terracotta) !important;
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

[data-theme="dark"] .mag-cover-edition {
  background: rgba(255, 255, 255, 0.08) !important;
  color: #C8BFB8 !important;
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

[data-theme="dark"] .hero-cover-nav-btn {
  background: #201b19;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

[data-theme="dark"] .hero-cover-dots {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.1);
}

/* ==========================================================================
   02. EXPLORE TOPICS`;

if (oldHeroBlockRegex.test(css)) {
  css = css.replace(oldHeroBlockRegex, newHeroBlock);
  console.log('Successfully replaced Hero block with enhanced cards & controls CSS in css/blog.css');
} else {
  console.error('Could not match oldHeroBlockRegex');
}

// ============================================================================
// 4. UPDATE SECTION 05 IN css/blog.css: Rich Editorial Benchmark Showcase (Image 2)
// ============================================================================
const oldInsightsSectionRegex = /\/\* ==========================================================================\s*SECTION 05: CAREER INSIGHTS - NEAT BENCHMARK STATS[\s\S]*?\/\* Redesigned 2x2 Skills Employers Prioritize Box \*\//;

const newInsightsSection = `/* ==========================================================================
   SECTION 05: CAREER INSIGHTS - REDESIGNED EDITORIAL BENCHMARKS (IMAGE 2)
   ========================================================================== */
.insights-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;
  margin-top: 2.8rem;
  margin-bottom: 3.5rem;
}

.stat-editorial-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 20px;
  padding: 1.85rem 1.6rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
  box-shadow: 0 10px 28px rgba(40, 32, 29, 0.05);
  position: relative;
  overflow: hidden;
  border-top: 4px solid var(--burnt-terracotta, #C65D3B);
}

.stat-editorial-card:hover {
  transform: translateY(-6px);
  border-color: rgba(198, 93, 59, 0.4);
  box-shadow: 0 18px 42px rgba(198, 93, 59, 0.12);
}

.stat-card-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.1rem;
}

.stat-metric-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.08);
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
}

.stat-source-tag {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-muted, #8C827A);
  letter-spacing: 0.04em;
}

.stat-num-hero {
  font-family: var(--font-serif);
  font-size: clamp(2.8rem, 3.8vw, 3.6rem);
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  line-height: 1;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.stat-metric-title {
  font-family: var(--font-serif);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--text-primary, #1A1615);
  margin-bottom: 0.95rem;
  line-height: 1.3;
}

/* Visual Micro Data Gauge */
.stat-visual-gauge {
  background: rgba(40, 32, 29, 0.04);
  border-radius: 10px;
  padding: 0.75rem 0.9rem;
  margin-bottom: 0.95rem;
  border: 1px solid rgba(40, 32, 29, 0.06);
}

.gauge-bar {
  height: 6px;
  background: rgba(40, 32, 29, 0.1);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.45rem;
}

.gauge-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--burnt-terracotta, #C65D3B) 0%, var(--sunset-amber, #E9A847) 100%);
  border-radius: 4px;
}

.gauge-legend {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.gauge-legend strong {
  font-weight: 800;
  color: var(--burnt-terracotta);
}

.stat-metric-desc {
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--text-secondary, #655E5A);
  margin-bottom: 1.1rem;
}

/* Actionable Takeaway Pill */
.stat-takeaway-chip {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--burnt-terracotta);
  background: rgba(198, 93, 59, 0.06);
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  border: 1px dashed rgba(198, 93, 59, 0.25);
  margin-top: auto;
  line-height: 1.35;
}

.stat-takeaway-chip i {
  font-size: 0.85rem;
  margin-top: 1px;
  flex-shrink: 0;
}

/* Dark mode for Section 05 Benchmark Cards */
[data-theme="dark"] .stat-editorial-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  border-top-color: var(--burnt-terracotta);
}

[data-theme="dark"] .stat-editorial-card:hover {
  border-color: rgba(198, 93, 59, 0.45);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.5);
}

[data-theme="dark"] .stat-metric-title {
  color: #FFFFFF;
}

[data-theme="dark"] .stat-metric-desc {
  color: #C8BFB8;
}

[data-theme="dark"] .stat-metric-pill {
  background: rgba(198, 93, 59, 0.16);
  color: var(--burnt-terracotta-light, #DE7958);
}

[data-theme="dark"] .stat-source-tag {
  color: #A09690;
}

[data-theme="dark"] .stat-visual-gauge {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .gauge-bar {
  background: rgba(255, 255, 255, 0.1);
}

[data-theme="dark"] .gauge-legend {
  color: #C8BFB8;
}

[data-theme="dark"] .stat-takeaway-chip {
  background: rgba(198, 93, 59, 0.12);
  border-color: rgba(198, 93, 59, 0.3);
  color: var(--burnt-terracotta-light, #DE7958);
}

/* Redesigned 2x2 Skills Employers Prioritize Box */`;

if (oldInsightsSectionRegex.test(css)) {
  css = css.replace(oldInsightsSectionRegex, newInsightsSection);
  console.log('Successfully updated Section 05 Benchmark stats in css/blog.css');
} else {
  console.error('Could not match oldInsightsSectionRegex in css/blog.css');
}

// Save updated css
fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('Finished updating css/blog.css');
