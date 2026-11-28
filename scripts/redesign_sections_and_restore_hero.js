const fs = require('fs');

// ============================================================================
// 1. UPDATE blog.html
// ============================================================================
let html = fs.readFileSync('blog.html', 'utf8');

// A. Restore Hero: remove stage-ambient-glow
html = html.replace('<div class="stage-ambient-glow" aria-hidden="true"></div>\n', '');
html = html.replace('<div class="stage-ambient-glow" aria-hidden="true"></div>', '');

// B. Redesign Section 04 Blog Cards (Concise, punchy, beautiful spacing)
const oldSection04GridRegex = /<!-- Main Magazine Grid \(3-Column Uniform Cards Grid\) -->[\s\S]*?<!-- Empty State/;

const newSection04Grid = `<!-- Main Magazine Grid (3-Column Uniform Cards Grid - Clean Editorial Spacing) -->
      <div class="blog-articles-grid" id="blog-articles-grid">
        
        <!-- Card 1: Resume Tips -->
        <article class="blog-article-card" data-category="resume-tips">
          <div class="article-card-media">
            <img src="assets/images/resume-mockup-showcase.jpg" alt="Resume document on wooden desk" loading="lazy">
            <span class="card-cat-tag">Resume Tips</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>March 18, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 6 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=2&slug=perfect-fresher-resume">The Perfect Fresher Resume: 6 Formatting Rules</a>
            </h3>
            <p class="article-card-desc">
              Format your college projects and coursework into high-impact, ATS-compliant bullet points recruiters scan in seconds.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&q=80" alt="Elena Rostova" class="card-author-avatar">
                <span class="card-author-name">Elena Rostova</span>
              </div>
              <a href="blog-detail.html?id=2&slug=perfect-fresher-resume" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 2: Interview Preparation -->
        <article class="blog-article-card" data-category="interview-prep">
          <div class="article-card-media">
            <img src="assets/images/mock-interview-session.jpg" alt="Student practicing mock interview with mentor" loading="lazy">
            <span class="card-cat-tag">Interview Prep</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>March 12, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 7 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=3&slug=mastering-star-technique">Mastering the STAR Technique for Interviews</a>
            </h3>
            <p class="article-card-desc">
              Deliver structured, high-impact responses to behavioral interview questions with confidence and clarity.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&q=80" alt="Marcus Vance" class="card-author-avatar">
                <span class="card-author-name">Marcus Vance</span>
              </div>
              <a href="blog-detail.html?id=3&slug=mastering-star-technique" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 3: Student Life -->
        <article class="blog-article-card" data-category="student-life">
          <div class="article-card-media">
            <img src="assets/images/why-choose-mentor-scene.jpg" alt="University student collaborating in workplace setting" loading="lazy">
            <span class="card-cat-tag">Student Life</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>March 8, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 6 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=4&slug=college-to-corporate-leap">The College-to-Corporate Leap: Day 1 Playbook</a>
            </h3>
            <p class="article-card-desc">
              Navigate workplace ambiguity, stakeholder communication, and performance expectations in your first 90 days.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="David Thorne" class="card-author-avatar">
                <span class="card-author-name">David Thorne</span>
              </div>
              <a href="blog-detail.html?id=4&slug=college-to-corporate-leap" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 5: Skill Development -->
        <article class="blog-article-card" data-category="skill-development">
          <div class="article-card-media">
            <img src="assets/images/learning-path-skills.jpg" alt="Student team practicing presentation and negotiation skills" loading="lazy">
            <span class="card-cat-tag">Skill Development</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>February 28, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 5 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=6&slug=top-10-soft-skills-recruiters-seek">Top 10 Soft Skills Modern Recruiters Look For</a>
            </h3>
            <p class="article-card-desc">
              Master the essential communication, adaptability, and composure meta-skills that tech and finance panels prioritize.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80" alt="Dr. Sarah Jenkins" class="card-author-avatar">
                <span class="card-author-name">Dr. Sarah Jenkins</span>
              </div>
              <a href="blog-detail.html?id=6&slug=top-10-soft-skills-recruiters-seek" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 7: Student Life / Internships -->
        <article class="blog-article-card" data-category="student-life">
          <div class="article-card-media">
            <img src="assets/images/learning-path-prep.jpg" alt="Student preparing for internship applications" loading="lazy">
            <span class="card-cat-tag">Student Life</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>February 20, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 6 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=8&slug=landing-internships-zero-experience">Landing Internships with Zero Prior Experience</a>
            </h3>
            <p class="article-card-desc">
              Build spec portfolio projects and connect with alumni to secure competitive internship opportunities.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&q=80" alt="Marcus Vance" class="card-author-avatar">
                <span class="card-author-name">Marcus Vance</span>
              </div>
              <a href="blog-detail.html?id=8&slug=landing-internships-zero-experience" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 8: Resume Tips / LinkedIn -->
        <article class="blog-article-card" data-category="resume-tips">
          <div class="article-card-media">
            <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80" alt="LinkedIn professional profile workspace" loading="lazy">
            <span class="card-cat-tag">Resume Tips</span>
          </div>
          <div class="article-card-body">
            <div class="article-card-meta">
              <span>February 15, 2026</span>
              <span>•</span>
              <span><i class="bi bi-clock"></i> 6 min read</span>
            </div>
            <h3 class="article-card-title">
              <a href="blog-detail.html?id=9&slug=linkedin-optimization-for-students">LinkedIn Optimization for Ambitious Students</a>
            </h3>
            <p class="article-card-desc">
              Write a compelling headline, showcase your projects, and transform your student profile into a recruiter magnet.
            </p>
            <div class="article-card-footer">
              <div class="card-author-chip">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&q=80" alt="Elena Rostova" class="card-author-avatar">
                <span class="card-author-name">Elena Rostova</span>
              </div>
              <a href="blog-detail.html?id=9&slug=linkedin-optimization-for-students" class="card-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

      </div>
      <!-- Empty State`;

if (oldSection04GridRegex.test(html)) {
  html = html.replace(oldSection04GridRegex, newSection04Grid);
  console.log('Successfully updated Section 04 reading room cards with neat, concise content and spacing');
} else {
  console.error('Could not match oldSection04GridRegex');
}

// C. Redesign Section 05: 4 Clean Metrics + Redesigned 2x2 Skills Employers Prioritize
const oldSection05ContentRegex = /<!-- 4 Stat Highlight Cards -->[\s\S]*?<\/section>/;

const newSection05Content = `<!-- 4 Stat Highlight Cards (Clean, Balanced & Modern) -->
      <div class="insights-metrics-grid">
        
        <!-- Stat 1 -->
        <div class="stat-editorial-card">
          <span class="stat-metric-pill">ATS SCANNING REALITY</span>
          <div class="stat-num-hero">75%</div>
          <h4 class="stat-metric-title">Filtered Before Human Review</h4>
          <p class="stat-metric-desc">
            Three out of four portal resumes are disqualified by ATS algorithms due to parsing or keyword issues.
          </p>
        </div>

        <!-- Stat 2 -->
        <div class="stat-editorial-card">
          <span class="stat-metric-pill">INTERVIEW CONVERSION</span>
          <div class="stat-num-hero">40%</div>
          <h4 class="stat-metric-title">Higher Callback Rates</h4>
          <p class="stat-metric-desc">
            Candidates who structure behavioral responses using the STAR method earn significantly higher evaluation scores.
          </p>
        </div>

        <!-- Stat 3 -->
        <div class="stat-editorial-card">
          <span class="stat-metric-pill">EMPLOYER CRITERIA</span>
          <div class="stat-num-hero">82%</div>
          <h4 class="stat-metric-title">Prioritize Practical Adaptability</h4>
          <p class="stat-metric-desc">
            Corporate recruiters report problem-solving resilience and communication poise outweigh academic GPA.
          </p>
        </div>

        <!-- Stat 4 -->
        <div class="stat-editorial-card">
          <span class="stat-metric-pill">DIGITAL DISCOVERY</span>
          <div class="stat-num-hero">3.4x</div>
          <h4 class="stat-metric-title">More Recruiter Inbounds</h4>
          <p class="stat-metric-desc">
            Students maintaining verified endorsements and project portfolio links receive 3.4x more recruiter inquiries.
          </p>
        </div>

      </div>

      <!-- Skills Priority Breakdown Box (Redesigned Spacious 2x2 Layout) -->
      <div class="skills-benchmark-box">
        <div class="skills-benchmark-header text-center mb-4">
          <div class="eyebrow-pill mb-2">
            <span class="pill-dot"></span>
            <span>GRADUATE HIRING CRITERIA</span>
          </div>
          <h3 class="benchmark-box-title">
            Skills Employers Prioritize<br>
            <em>in Campus & Graduate Hires</em>
          </h3>
          <p class="benchmark-box-subtitle mx-auto">
            Independent benchmark analysis of 1,200+ graduate job specifications and verified recruiter evaluation rubrics.
          </p>
        </div>

        <div class="skills-benchmark-cards-grid">
          
          <!-- Skill Card 01 -->
          <div class="skill-benchmark-card">
            <div class="skill-card-top">
              <span class="skill-index-badge">01</span>
              <span class="skill-priority-tag"><i class="bi bi-graph-up-arrow"></i> 88% Recruiter Priority</span>
            </div>
            <h4 class="skill-card-title">Structured Problem Solving</h4>
            <p class="skill-card-desc">Breaking down ambiguous challenges into logical hypotheses, testing core assumptions, and executing with first principles.</p>
            <div class="skill-metric-row">
              <div class="skill-track">
                <div class="skill-fill" style="width: 88%;"></div>
              </div>
              <span class="skill-pct-label">88%</span>
            </div>
            <div class="skill-evaluation-meta">
              <i class="bi bi-patch-check-fill"></i>
              <span>Assessed via case studies & technical whiteboards</span>
            </div>
          </div>

          <!-- Skill Card 02 -->
          <div class="skill-benchmark-card">
            <div class="skill-card-top">
              <span class="skill-index-badge">02</span>
              <span class="skill-priority-tag"><i class="bi bi-graph-up-arrow"></i> 84% Recruiter Priority</span>
            </div>
            <h4 class="skill-card-title">Verbal & Written Communication</h4>
            <p class="skill-card-desc">Delivering bottom-line conclusions first, structuring concise email briefings, and speaking with poise under scrutiny.</p>
            <div class="skill-metric-row">
              <div class="skill-track">
                <div class="skill-fill" style="width: 84%;"></div>
              </div>
              <span class="skill-pct-label">84%</span>
            </div>
            <div class="skill-evaluation-meta">
              <i class="bi bi-patch-check-fill"></i>
              <span>Assessed via STAR behavioral frameworks & presentations</span>
            </div>
          </div>

          <!-- Skill Card 03 -->
          <div class="skill-benchmark-card">
            <div class="skill-card-top">
              <span class="skill-index-badge">03</span>
              <span class="skill-priority-tag"><i class="bi bi-graph-up-arrow"></i> 79% Recruiter Priority</span>
            </div>
            <h4 class="skill-card-title">Technical & Domain Foundation</h4>
            <p class="skill-card-desc">Hands-on literacy with industry tooling, verifiable GitHub projects, and rapid capability to learn modern frameworks.</p>
            <div class="skill-metric-row">
              <div class="skill-track">
                <div class="skill-fill" style="width: 79%;"></div>
              </div>
              <span class="skill-pct-label">79%</span>
            </div>
            <div class="skill-evaluation-meta">
              <i class="bi bi-patch-check-fill"></i>
              <span>Assessed via portfolio audits & practical tech assessments</span>
            </div>
          </div>

          <!-- Skill Card 04 -->
          <div class="skill-benchmark-card">
            <div class="skill-card-top">
              <span class="skill-index-badge">04</span>
              <span class="skill-priority-tag"><i class="bi bi-graph-up-arrow"></i> 76% Recruiter Priority</span>
            </div>
            <h4 class="skill-card-title">Cross-Functional Collaboration</h4>
            <p class="skill-card-desc">Navigating team dynamics, accepting critical feedback with emotional maturity, and executing cross-department projects.</p>
            <div class="skill-metric-row">
              <div class="skill-track">
                <div class="skill-fill" style="width: 76%;"></div>
              </div>
              <span class="skill-pct-label">76%</span>
            </div>
            <div class="skill-evaluation-meta">
              <i class="bi bi-patch-check-fill"></i>
              <span>Assessed via peer interviews & culture alignment rounds</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>`;

if (oldSection05ContentRegex.test(html)) {
  html = html.replace(oldSection05ContentRegex, newSection05Content);
  console.log('Successfully updated Section 05 with neat stats and redesigned 2x2 skills benchmark');
} else {
  console.error('Could not match oldSection05ContentRegex');
}

fs.writeFileSync('blog.html', html, 'utf8');
console.log('blog.html successfully updated!');

// ============================================================================
// 2. UPDATE css/blog.css: Restore Previous Compact Hero + Polish Section 04 & 05
// ============================================================================
let css = fs.readFileSync('css/blog.css', 'utf8');

// Restore Hero Stage & Stack to previous compact dimensions
css = css.replace(
  /\.blog-hero-magazine-stage\s*\{[\s\S]*?touch-action:\s*pan-y;\s*z-index:\s*2;\s*\}/,
  `.blog-hero-magazine-stage {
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
}`
);

// Restore covers block to previous compact dimensions (320x460) with dark mode intact
const coversBlockRegex = /\/\* Base Magazine Cover \(Shared Geometry & Layout - Enlarged for Prominence\) \*\/[\s\S]*?\/\* Hero Carousel Navigation Controls \*\//;

const restoredCoversBlock = `/* Base Magazine Cover (Exact Previous Compact Composition) */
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
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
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
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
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
   DARK MODE HERO COVERS OVERRIDE (EXACT DARK STYLING)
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

if (coversBlockRegex.test(css)) {
  css = css.replace(coversBlockRegex, restoredCoversBlock);
  console.log('Restored previous hero covers styling');
} else {
  console.error('Could not match coversBlockRegex');
}

// Restore inner image and title sizes to previous
css = css.replace(
  /\.mag-cover-hero-img\s*\{[\s\S]*?filter:\s*contrast\(1\.05\);\s*\}/,
  `.mag-cover-hero-img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 6px;
  margin-bottom: 0.85rem;
  filter: contrast(1.05);
}`
);

css = css.replace(
  /\.mag-cover-title\s*\{[\s\S]*?margin-bottom:\s*0\.6rem;\s*\}/,
  `.mag-cover-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}`
);

css = css.replace(
  /\.mag-cover-desc\s*\{[\s\S]*?margin-bottom:\s*0\.65rem;\s*\}/,
  `.mag-cover-desc {
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 0.6rem;
}`
);

// Restore responsive rules for covers
css = css.replace(
  /\.mag-cover\s*\{\s*width:\s*310px;\s*height:\s*455px;[\s\S]*?\.mag-cover\.active-center\s*\{\s*transform:\s*translate3d\(-50%,\s*-6px,\s*0\)\s*scale\(1\.02\)\s*rotate\(0deg\);\s*\}/,
  `.mag-cover {
    width: 270px;
    height: 400px;
    padding: 1.25rem;
  }

  .mag-cover.mag-cover-left {
    transform: translate3d(-90px, 12px, 0) scale(0.85) rotate(-6deg);
  }

  .mag-cover.mag-cover-right {
    transform: translate3d(20px, 15px, 0) scale(0.85) rotate(6deg);
  }

  .mag-cover.mag-cover-center,
  .mag-cover.active-center {
    transform: translate3d(-20px, -5px, 0) scale(1.02) rotate(0deg);
  }`
);

// D. Polish Section 04 Blog Cards CSS: Generous padding, neat spacing, clean clamp
const section04CardStyles = `
/* ==========================================================================
   SECTION 04: THE READING ROOM - REFINED EDITORIAL CARD STYLING
   ========================================================================== */
.blog-articles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 2.5rem;
}

.blog-article-card {
  background: var(--bg-card, #FFFFFF);
  border: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 8px 24px rgba(40, 32, 29, 0.04);
}

.blog-article-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 42px rgba(40, 32, 29, 0.1);
  border-color: rgba(198, 93, 59, 0.3);
}

.article-card-media {
  position: relative;
  height: 215px;
  width: 100%;
  overflow: hidden;
  background: var(--bg-card-muted, #F4EFEB);
}

.article-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.blog-article-card:hover .article-card-media img {
  transform: scale(1.05);
}

.card-cat-tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: var(--burnt-terracotta, #C65D3B);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.32rem 0.8rem;
  border-radius: 100px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.article-card-body {
  padding: 1.8rem 1.8rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
}

.article-card-meta {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
}

.article-card-meta i {
  color: var(--burnt-terracotta);
}

.article-card-title {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  line-height: 1.32;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
  letter-spacing: -0.01em;
}

.article-card-title a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.article-card-title a:hover {
  color: var(--burnt-terracotta);
}

.article-card-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1.4rem;
}

.article-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.1rem;
  margin-top: auto;
  border-top: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
}

.card-author-chip {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.card-author-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 1.5px solid var(--border-subtle);
}

.card-author-name {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-primary);
}

.card-read-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  text-decoration: none;
  transition: gap 0.2s ease, color 0.2s ease;
}

.card-read-link:hover {
  color: var(--burnt-terracotta-hover, #AF4F30);
  gap: 0.65rem;
}

/* Dark mode article cards */
[data-theme="dark"] .blog-article-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

[data-theme="dark"] .card-cat-tag {
  background: rgba(32, 27, 25, 0.94);
  color: var(--burnt-terracotta-light, #DE7958);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

[data-theme="dark"] .article-card-footer {
  border-top-color: rgba(255, 255, 255, 0.08);
}
`;

// E. Polish Section 05: Neater 4-Card Benchmark Stats + Redesigned 2x2 Skills Employers Prioritize
const section05RedesignStyles = `
/* ==========================================================================
   SECTION 05: CAREER INSIGHTS - NEAT BENCHMARK STATS & 2x2 SKILLS SHOWCASE
   ========================================================================== */
.insights-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-top: 2.8rem;
  margin-bottom: 3.5rem;
}

.stat-editorial-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 18px;
  padding: 2rem 1.6rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 8px 24px rgba(40, 32, 29, 0.04);
  position: relative;
  overflow: hidden;
}

.stat-editorial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--burnt-terracotta, #C65D3B);
}

.stat-editorial-card:hover {
  transform: translateY(-4px);
  border-color: rgba(198, 93, 59, 0.35);
  box-shadow: 0 16px 36px rgba(198, 93, 59, 0.1);
}

.stat-metric-pill {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.08);
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
  margin-bottom: 0.85rem;
  align-self: flex-start;
}

.stat-num-hero {
  font-family: var(--font-serif);
  font-size: clamp(2.6rem, 3.8vw, 3.4rem);
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  line-height: 1;
  margin-bottom: 0.65rem;
  letter-spacing: -0.02em;
}

.stat-metric-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary, #1A1615);
  margin-bottom: 0.45rem;
  line-height: 1.3;
}

.stat-metric-desc {
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--text-secondary, #655E5A);
  margin: 0;
}

[data-theme="dark"] .stat-editorial-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .stat-metric-title {
  color: #FFFFFF;
}

[data-theme="dark"] .stat-metric-desc {
  color: #C8BFB8;
}

[data-theme="dark"] .stat-metric-pill {
  background: rgba(198, 93, 59, 0.15);
  color: var(--burnt-terracotta-light, #DE7958);
}

/* Redesigned 2x2 Skills Employers Prioritize Box */
.skills-benchmark-box {
  margin-top: 3.5rem;
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 24px;
  padding: 3.2rem 2.8rem;
  box-shadow: 0 14px 38px rgba(40, 32, 29, 0.04);
}

.skills-benchmark-header {
  margin-bottom: 2.5rem;
}

.benchmark-box-title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 3.2vw, 2.7rem);
  font-weight: 400;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
  line-height: 1.18;
  letter-spacing: -0.015em;
}

.benchmark-box-title em {
  font-style: italic;
  color: var(--burnt-terracotta, #C65D3B);
}

.benchmark-box-subtitle {
  font-size: 1.05rem;
  color: var(--text-secondary);
  max-width: 640px;
  line-height: 1.6;
}

.skills-benchmark-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.8rem;
}

.skill-benchmark-card {
  background: var(--bg-card-contrast, #FAFAF9);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
  border-radius: 18px;
  padding: 2rem 2.2rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.skill-benchmark-card:hover {
  transform: translateY(-4px);
  border-color: rgba(198, 93, 59, 0.35);
  box-shadow: 0 14px 32px rgba(198, 93, 59, 0.08);
}

.skill-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.1rem;
}

.skill-index-badge {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.1);
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.skill-priority-tag {
  font-size: 0.74rem;
  font-weight: 800;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.08);
  padding: 0.35rem 0.8rem;
  border-radius: 100px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.skill-card-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
  line-height: 1.3;
}

.skill-card-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.skill-metric-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.1rem;
}

.skill-track {
  flex: 1;
  height: 8px;
  background: rgba(40, 32, 29, 0.08);
  border-radius: 6px;
  overflow: hidden;
}

.skill-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--burnt-terracotta) 0%, var(--sunset-amber) 100%);
  border-radius: 6px;
}

.skill-pct-label {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--burnt-terracotta);
  min-width: 38px;
  text-align: right;
}

.skill-evaluation-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  background: rgba(40, 32, 29, 0.04);
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  margin-top: auto;
}

.skill-evaluation-meta i {
  color: var(--burnt-terracotta);
}

[data-theme="dark"] .skills-benchmark-box {
  background: #181311;
  border-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .skill-benchmark-card {
  background: #201A18;
  border-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .skill-card-title {
  color: #FFFFFF;
}

[data-theme="dark"] .skill-card-desc {
  color: #C8BFB8;
}

[data-theme="dark"] .skill-track {
  background: rgba(255, 255, 255, 0.1);
}

[data-theme="dark"] .skill-evaluation-meta {
  background: rgba(255, 255, 255, 0.05);
  color: #A39A8E;
}
`;

// Replace old Section 04 and Section 05 css blocks
css += '\n' + section04CardStyles + '\n' + section05RedesignStyles;

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('css/blog.css successfully updated with refined cards and redesigned skills section!');
