const fs = require('fs');

// 1. UPDATE blog.html: Hero Section matching User's Mockup (media_1795795581328_8604126b.jpg)
let blogHtml = fs.readFileSync('blog.html', 'utf8');

const heroSectionRegex = /<!-- ========================================================================\s*SECTION 01: HERO – THE KNOWLEDGE EDITORIAL[\s\S]*?<\/section>/;

const newHeroSection = `<!-- ========================================================================
       SECTION 01: HERO – THE KNOWLEDGE EDITORIAL (ENHANCED MATCHING MOCKUP)
       ======================================================================== -->
  <section class="blog-hero-editorial-section" id="blog-hero">
    <!-- Decorative Corner Background Graphics from Mockup -->
    <div class="hero-decorative-shape top-left" aria-hidden="true"></div>
    <div class="hero-dot-pattern top-left" aria-hidden="true"></div>
    <div class="hero-dot-pattern bottom-right" aria-hidden="true"></div>
    <div class="blog-hero-ambient-glow" aria-hidden="true"></div>

    <div class="cs-container">
      <div class="blog-hero-grid">
        
        <!-- Left: Editorial Headline & Purpose -->
        <div class="blog-hero-content">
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
                <path d="M4 14C70 4 205 3 276 14" stroke="var(--burnt-terracotta, #C65D3B)" stroke-width="4" stroke-linecap="round"/>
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
            <a href="#explore-topics" class="cs-btn cs-btn-terracotta hero-pill-action">
              <span>Explore Topics</span>
              <i class="bi bi-arrow-right"></i>
            </a>
            <a href="#featured-story" class="cs-btn cs-btn-outline hero-pill-action">
              <span>Editor's Pick</span>
              <i class="bi bi-star"></i>
            </a>
          </div>

          <!-- Editorial Stats Counter Bar with Visual Icons -->
          <div class="blog-hero-stats">
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-file-earmark-text"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">45+</span>
                <span class="blog-stat-lbl">In-Depth Articles</span>
              </div>
            </div>
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-shield-check"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">100%</span>
                <span class="blog-stat-lbl">Actionable Advice</span>
              </div>
            </div>
            <div class="blog-stat-unit">
              <div class="stat-unit-icon"><i class="bi bi-calendar-check"></i></div>
              <div class="stat-unit-content">
                <span class="blog-stat-val">Weekly</span>
                <span class="blog-stat-lbl">Editorial Releases</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Layered Magazine Covers Composition with Interactive 3-Card Carousel -->
        <div class="blog-hero-magazine-stage" id="hero-carousel-stage">
          
          <!-- Radiating Hand-Drawn Accent Lines (Top Right of cards from Mockup) -->
          <div class="hero-radiating-lines" aria-hidden="true">
            <svg width="44" height="34" viewBox="0 0 44 34" fill="none">
              <path d="M6 28L14 20M22 24L22 12M38 28L30 20" stroke="var(--burnt-terracotta, #C65D3B)" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </div>

          <div class="magazine-cover-stack" id="hero-cover-stack" role="region" aria-label="Featured Magazine Covers Carousel">
            
            <!-- Cover 0: Building Skills For Tomorrow (data-index 0) -->
            <article class="mag-cover mag-cover-left" data-index="0" data-article-url="blog-detail.html?id=6&slug=top-10-soft-skills-recruiters-seek" tabindex="0" role="button" aria-label="Building Skills for Tomorrow - Click to bring to center">
              <div class="mag-cover-masthead">
                <span class="cover-pill-cat">SKILL DEVELOPMENT</span>
                <span class="cover-pill-edition">ISSUE #28</span>
              </div>
              <img src="assets/images/learning-path-skills.jpg" alt="Building Skills for Tomorrow cover" class="mag-cover-hero-img">
              <h3 class="mag-cover-title">Building Skills for Tomorrow</h3>
              <p class="mag-cover-desc">The high-leverage meta-skills tech and business hiring panels prioritize over rigid textbook degrees.</p>
              <div class="mag-cover-footer">
                <div class="cover-author-chip">
                  <img src="https://images.unsplash.com/photo-1580894732470-35c918a03429?auto=format&fit=crop&w=120&q=80" alt="Dr. Sarah Jenkins" class="cover-author-avatar">
                  <span>By Dr. Sarah Jenkins</span>
                </div>
                <div class="cover-metric-badge">
                  <i class="bi bi-fire"></i>
                  <span>Essential</span>
                </div>
              </div>
              <div class="mag-cover-cta-wrap">
                <a href="blog-detail.html?id=6&slug=top-10-soft-skills-recruiters-seek" class="mag-cover-read-btn">
                  <span>Read Article</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>

            <!-- Cover 1: The Perfect Fresher Resume (Center Dominant Card in Mockup) -->
            <article class="mag-cover mag-cover-center active-center" data-index="1" data-article-url="blog-detail.html?id=2&slug=perfect-fresher-resume" tabindex="0" role="button" aria-label="The Perfect Fresher Resume - Active Highlighted Cover">
              <div class="mag-cover-masthead">
                <span class="cover-pill-cat">RESUME STRATEGY</span>
                <span class="cover-pill-edition">SPECIAL REPORT</span>
              </div>
              <img src="assets/images/resume-mockup-showcase.jpg" alt="The Perfect Fresher Resume Cover" class="mag-cover-hero-img">
              <h3 class="mag-cover-title">The Perfect Fresher Resume</h3>
              <p class="mag-cover-desc">6 formatting principles and PDF impact format structures scan during their 6-second initial review.</p>
              <div class="mag-cover-footer">
                <div class="cover-author-chip">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Elena Rostova" class="cover-author-avatar">
                  <span>By Elena Rostova</span>
                </div>
                <div class="cover-metric-badge">
                  <i class="bi bi-fire"></i>
                  <span>98% ATS Scored</span>
                </div>
              </div>
              <div class="mag-cover-cta-wrap">
                <a href="blog-detail.html?id=2&slug=perfect-fresher-resume" class="mag-cover-read-btn">
                  <span>Read Article</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>

            <!-- Cover 2: 7 Interview Mistakes to Avoid (data-index 2) -->
            <article class="mag-cover mag-cover-right" data-index="2" data-article-url="blog-detail.html?id=3&slug=mastering-star-technique" tabindex="0" role="button" aria-label="7 Interview Mistakes to Avoid - Click to bring to center">
              <div class="mag-cover-masthead">
                <span class="cover-pill-cat">INTERVIEW MASTERY</span>
                <span class="cover-pill-edition">ISSUE #21</span>
              </div>
              <img src="assets/images/mock-interview-session.jpg" alt="7 Interview Mistakes to Avoid cover" class="mag-cover-hero-img">
              <h3 class="mag-cover-title">7 Interview Mistakes to Avoid</h3>
              <p class="mag-cover-desc">Overcoming behavioral hesitation, pacing your STAR responses, and asking memorable closing questions.</p>
              <div class="mag-cover-footer">
                <div class="cover-author-chip">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="Marcus Vance" class="cover-author-avatar">
                  <span>By Marcus Vance</span>
                </div>
                <div class="cover-metric-badge">
                  <i class="bi bi-fire"></i>
                  <span>Top Read</span>
                </div>
              </div>
              <div class="mag-cover-cta-wrap">
                <a href="blog-detail.html?id=3&slug=mastering-star-technique" class="mag-cover-read-btn">
                  <span>Read Article</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>

            <!-- Cover 3: The College-to-Corporate Leap (data-index 3) -->
            <article class="mag-cover mag-cover-hidden" data-index="3" data-article-url="blog-detail.html?id=4&slug=college-to-corporate-leap" tabindex="-1" role="button" aria-label="The College-to-Corporate Leap - Click to bring to center">
              <div class="mag-cover-masthead">
                <span class="cover-pill-cat">STUDENT LIFE</span>
                <span class="cover-pill-edition">ISSUE #33</span>
              </div>
              <img src="assets/images/why-choose-mentor-scene.jpg" alt="College to Corporate Leap cover" class="mag-cover-hero-img">
              <h3 class="mag-cover-title">The College-to-Corporate Leap</h3>
              <p class="mag-cover-desc">What first-time graduates wish they knew on Day 1 about workplace ambiguity, stakeholder communication, and performance rubrics.</p>
              <div class="mag-cover-footer">
                <div class="cover-author-chip">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="David Thorne" class="cover-author-avatar">
                  <span>By David Thorne</span>
                </div>
                <div class="cover-metric-badge">
                  <i class="bi bi-fire"></i>
                  <span>Playbook</span>
                </div>
              </div>
              <div class="mag-cover-cta-wrap">
                <a href="blog-detail.html?id=4&slug=college-to-corporate-leap" class="mag-cover-read-btn">
                  <span>Read Article</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>

            <!-- Cover 4: Breaking Through Career Plateaus (data-index 4) -->
            <article class="mag-cover mag-cover-hidden" data-index="4" data-article-url="blog-detail.html?id=5&slug=breaking-career-plateaus" tabindex="-1" role="button" aria-label="Breaking Through Career Plateaus - Click to bring to center">
              <div class="mag-cover-masthead">
                <span class="cover-pill-cat">CAREER STRATEGY</span>
                <span class="cover-pill-edition">SPECIAL REPORT</span>
              </div>
              <img src="assets/images/collaborative-career-coaching-session.png" alt="Breaking Career Plateaus cover" class="mag-cover-hero-img">
              <h3 class="mag-cover-title">Breaking Career Plateaus</h3>
              <p class="mag-cover-desc">How deliberate positioning, executive presence, and a commercial narrative unlock non-linear trajectory jumps when hard execution stalls.</p>
              <div class="mag-cover-footer">
                <div class="cover-author-chip">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Elena Rostova" class="cover-author-avatar">
                  <span>By Elena Rostova</span>
                </div>
                <div class="cover-metric-badge">
                  <i class="bi bi-fire"></i>
                  <span>Executive</span>
                </div>
              </div>
              <div class="mag-cover-cta-wrap">
                <a href="blog-detail.html?id=5&slug=breaking-career-plateaus" class="mag-cover-read-btn">
                  <span>Read Article</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>

          </div>

          <!-- Hero Carousel Subtle Navigation Controls matching Mockup -->
          <div class="hero-cover-controls">
            <button class="hero-cover-nav-btn prev" id="hero-cover-prev" aria-label="Previous magazine cover">
              <i class="bi bi-chevron-left"></i>
            </button>
            <div class="hero-cover-dots" id="hero-cover-dots" role="tablist" aria-label="Hero carousel covers">
              <button class="hero-dot" data-idx="0" aria-label="View Skill Development Cover"></button>
              <button class="hero-dot active" data-idx="1" aria-label="View Resume Strategy Cover"></button>
              <button class="hero-dot" data-idx="2" aria-label="View Interview Mastery Cover"></button>
              <button class="hero-dot" data-idx="3" aria-label="View Student Life Cover"></button>
              <button class="hero-dot" data-idx="4" aria-label="View Career Strategy Cover"></button>
            </div>
            <button class="hero-cover-nav-btn next" id="hero-cover-next" aria-label="Next magazine cover">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>`;

if (heroSectionRegex.test(blogHtml)) {
  blogHtml = blogHtml.replace(heroSectionRegex, newHeroSection);
  fs.writeFileSync('blog.html', blogHtml, 'utf8');
  console.log('Successfully updated blog.html Hero Section matching user mockup');
} else {
  console.error('Could not match heroSectionRegex in blog.html');
}

// 2. UPDATE css/blog.css: Add Styles for Background Accents, Mockup Layout & Cards
let css = fs.readFileSync('css/blog.css', 'utf8');

const heroCssRegex = /\/\* ==========================================================================\s*01\. HERO MAGAZINE COVERS[\s\S]*?\/\* ==========================================================================\s*02\. EXPLORE TOPICS/;

const newHeroCss = `/* ==========================================================================
   01. HERO MAGAZINE COVERS: EXACT REPLICATION OF USER MOCKUP
   ========================================================================== */

.blog-hero-editorial-section {
  position: relative;
  padding: 5.5rem 0 4.5rem;
  background: var(--bg-body, #FFF9F5);
  overflow: hidden;
}

/* Background Atmosphere & Decorative Graphics from Mockup */
.hero-decorative-shape.top-left {
  position: absolute;
  top: -80px;
  left: -80px;
  width: 240px;
  height: 240px;
  border-radius: 50% 60% 40% 70% / 60% 50% 70% 40%;
  background: radial-gradient(circle, rgba(233, 168, 71, 0.25) 0%, rgba(198, 93, 59, 0.15) 60%, transparent 80%);
  pointer-events: none;
  z-index: 0;
}

.hero-dot-pattern {
  position: absolute;
  width: 100px;
  height: 80px;
  background-image: radial-gradient(rgba(198, 93, 59, 0.35) 1.5px, transparent 1.5px);
  background-size: 14px 14px;
  pointer-events: none;
  z-index: 1;
}

.hero-dot-pattern.top-left {
  top: 30px;
  left: 30px;
}

.hero-dot-pattern.bottom-right {
  bottom: 25px;
  right: 40px;
}

/* Radiating Accent Lines Top-Right of Cards */
.hero-radiating-lines {
  position: absolute;
  top: 15px;
  right: 65px;
  pointer-events: none;
  z-index: 6;
  opacity: 0.85;
}

/* Eyebrow Pill Badge Standard */
.blog-masthead-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.45rem 1.15rem;
  border-radius: 100px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: rgba(198, 93, 59, 0.08);
  border: 1px solid rgba(198, 93, 59, 0.22);
  color: var(--burnt-terracotta, #C65D3B);
}

.blog-masthead-meta i {
  font-size: 0.95rem;
}

/* Headline with Terracotta Italic Accent and Curved Underline Stroke */
.blog-hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.8rem, 4.2vw, 3.8rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--text-primary);
  margin-bottom: 1.3rem;
  letter-spacing: -0.02em;
}

.hero-title-accent {
  position: relative;
  display: inline-block;
  color: var(--burnt-terracotta, #C65D3B);
  font-style: italic;
}

.hero-headline-curve {
  position: absolute;
  left: 0;
  bottom: -10px;
  width: 100%;
  height: 18px;
  pointer-events: none;
}

.blog-hero-desc {
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 520px;
  margin-bottom: 1.8rem;
}

/* Metadata Chips with Primary Vibrant Orange Fill */
.blog-editorial-chips {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.editorial-chip-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.45rem 1rem;
  border-radius: 10px;
  background: #FFFFFF;
  border: 1px solid rgba(40, 32, 29, 0.1);
  color: var(--text-primary);
  box-shadow: 0 2px 8px rgba(40, 32, 29, 0.04);
}

.editorial-chip-item.chip-primary {
  background: linear-gradient(135deg, #E65D3B 0%, #D64D2B 100%);
  color: #FFFFFF;
  border-color: transparent;
  box-shadow: 0 4px 14px rgba(230, 93, 59, 0.35);
}

/* Action Buttons as Rounded Pills */
.blog-hero-actions {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  margin-bottom: 2.8rem;
  flex-wrap: wrap;
}

.hero-pill-action {
  border-radius: 100px !important;
  padding: 0.75rem 1.6rem !important;
  font-size: 0.92rem !important;
  font-weight: 700 !important;
}

/* Bottom Stats Bar (3 units with icons) */
.blog-hero-stats {
  display: flex;
  align-items: center;
  gap: 2.2rem;
  padding-top: 1.8rem;
  border-top: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
}

.blog-stat-unit {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.stat-unit-icon {
  font-size: 1.35rem;
  color: var(--burnt-terracotta, #C65D3B);
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-unit-content {
  display: flex;
  flex-direction: column;
}

.blog-stat-val {
  font-family: var(--font-sans);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.15;
}

.blog-stat-lbl {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-muted);
}

/* ==========================================================================
   HERO MAGAZINE CARDS STAGE & 3-CARD CAROUSEL (EXACT MOCKUP DIMENSIONS)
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

/* Base Magazine Cover */
.mag-cover {
  position: absolute;
  width: 326px;
  height: 472px;
  background: #ffffff;
  color: var(--text-primary);
  border-radius: 22px;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(40, 32, 29, 0.08);
  padding: 1.45rem 1.45rem;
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

/* Masthead Bar with Rounded Pills */
.mag-cover-masthead {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 0.85rem;
  flex-shrink: 0;
}

.cover-pill-cat {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.1);
  padding: 0.28rem 0.75rem;
  border-radius: 100px;
}

.cover-pill-edition {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #554D48;
  text-transform: uppercase;
  background: #F3ECE8;
  padding: 0.28rem 0.75rem;
  border-radius: 100px;
}

/* Cover Hero Image */
.mag-cover-hero-img {
  width: 100%;
  height: 165px;
  object-fit: cover;
  border-radius: 14px;
  margin-bottom: 0.85rem;
  box-shadow: 0 4px 14px rgba(40, 32, 29, 0.08);
  flex-shrink: 0;
  transition: transform 0.4s ease;
}

.mag-cover.active-center:hover .mag-cover-hero-img {
  transform: scale(1.02);
}

/* Title & Description */
.mag-cover-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.4rem;
}

.mag-cover-desc {
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 0.65rem;
}

/* Author Avatar & Fire Badge Row from Mockup */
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

.cover-author-chip {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.cover-author-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--border-subtle);
}

.cover-metric-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--burnt-terracotta, #C65D3B);
  font-weight: 700;
  font-size: 0.72rem;
}

.cover-metric-badge i {
  color: #E65D3B;
  font-size: 0.85rem;
}

/* Prominent Rounded Read Article Pill Button */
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
  padding: 0.68rem 1.4rem;
  border-radius: 100px;
  font-size: 0.85rem;
  font-weight: 700;
  background: linear-gradient(135deg, #DE5A34 0%, #C64A26 100%);
  color: #FFFFFF !important;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 4px 16px rgba(222, 90, 52, 0.35);
  border: none;
  cursor: pointer;
}

.mag-cover-read-btn:hover {
  background: linear-gradient(135deg, #C64A26 0%, #B03E1D 100%);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(222, 90, 52, 0.45);
}

/* Light Theme Explicit Rules */
html:not([data-theme="dark"]) .mag-cover,
[data-theme="light"] .mag-cover {
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border-color: rgba(40, 32, 29, 0.08) !important;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* Left Angled Side Cover */
.mag-cover.mag-cover-left {
  left: 50%;
  transform: translate3d(-180px, 18px, 0) scale(0.87) rotate(-7deg);
  z-index: 2;
  opacity: 0.88;
}

.mag-cover.mag-cover-left:hover {
  opacity: 0.98;
  transform: translate3d(-185px, 10px, 0) scale(0.9) rotate(-5deg);
}

/* Right Angled Side Cover */
.mag-cover.mag-cover-right {
  left: 50%;
  transform: translate3d(40px, 20px, 0) scale(0.87) rotate(7deg);
  z-index: 3;
  opacity: 0.88;
}

.mag-cover.mag-cover-right:hover {
  opacity: 0.98;
  transform: translate3d(45px, 12px, 0) scale(0.9) rotate(5deg);
}

/* Center Active Highlighted Cover */
.mag-cover.mag-cover-center,
.mag-cover.active-center {
  left: 50%;
  z-index: 5;
  transform: translate3d(-70px, -10px, 0) scale(1.05) rotate(0deg);
  opacity: 1;
  cursor: default;
}

html:not([data-theme="dark"]) .mag-cover.mag-cover-center,
[data-theme="light"] .mag-cover.mag-cover-center {
  background: #ffffff !important;
  box-shadow: 0 28px 65px rgba(40, 32, 29, 0.18), 0 4px 16px rgba(0, 0, 0, 0.06);
}

/* Hidden Inactive Covers */
.mag-cover.mag-cover-hidden {
  left: 50%;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translate3d(-70px, 45px, 0) scale(0.65) !important;
  z-index: 0 !important;
}

/* ==========================================================================
   NAVIGATION CONTROLS: CIRCULAR ARROWS + CENTER DOTS FROM MOCKUP
   ========================================================================== */
.hero-cover-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  margin-top: 2rem;
  z-index: 10;
  position: relative;
  width: 100%;
}

.hero-cover-nav-btn {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #FFFFFF;
  border: 1px solid rgba(40, 32, 29, 0.12);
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
  padding: 0.5rem 1.1rem;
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
  width: 26px;
  border-radius: 100px;
  background: var(--burnt-terracotta, #C65D3B);
  opacity: 1;
  box-shadow: 0 2px 8px rgba(198, 93, 59, 0.4);
}

/* ==========================================================================
   DARK MODE HERO COVERS OVERRIDE
   ========================================================================== */
[data-theme="dark"] .blog-hero-editorial-section {
  background: #181413;
}

[data-theme="dark"] .editorial-chip-item:not(.chip-primary) {
  background: #25201D;
  border-color: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
}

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

[data-theme="dark"] .cover-pill-edition {
  background: rgba(255, 255, 255, 0.08) !important;
  color: #C8BFB8 !important;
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

if (heroCssRegex.test(css)) {
  css = css.replace(heroCssRegex, newHeroCss);
  fs.writeFileSync('css/blog.css', css, 'utf8');
  console.log('Successfully updated css/blog.css with exact mockup styling');
} else {
  console.error('Could not match heroCssRegex in css/blog.css');
}
