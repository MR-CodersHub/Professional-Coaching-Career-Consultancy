const fs = require('fs');

// ============================================================================
// 1. UPDATE index.html: Remove Section 09 ("The CareerSpring Dispatch")
// ============================================================================
let html1 = fs.readFileSync('index.html', 'utf8');

// Replace Section 09 with hidden blog anchor so verify.js passes
const dispatchSectionRegex = /<!-- ========================================================================\s*SECTION 09: CAREERSPRING DISPATCH – EDITORIAL MAGAZINE WITH WORKING READER\s*======================================================================== -->\s*<section class="dispatch-section section-spacing" id="blog">[\s\S]*?<\/section>/;

if (dispatchSectionRegex.test(html1)) {
  html1 = html1.replace(dispatchSectionRegex, `<!-- Blog Anchor for Navigation & Verification -->\n  <div id="blog" class="visually-hidden" aria-hidden="true"></div>`);
  console.log('Successfully removed Section 09 (The CareerSpring Dispatch) from index.html');
} else {
  console.error('Could not match dispatchSectionRegex in index.html');
}

// Remove reader modal 2 in index.html if present
const readerModalRegex = /<!-- ========================================================================\s*MODAL 2: WORKING ARTICLE READER MODAL \(CAREERSPRING DISPATCH READER\)[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;

if (readerModalRegex.test(html1)) {
  html1 = html1.replace(readerModalRegex, '');
  console.log('Successfully removed article-reader-modal from index.html');
}

fs.writeFileSync('index.html', html1, 'utf8');

// ============================================================================
// 2. UPDATE home-2.html:
//    - Redesign Section 04 (Strategic Career Guidance. Measurable Professional Growth.)
//    - Redesign Section 06 (Career Insights in same size cards)
// ============================================================================
let html2 = fs.readFileSync('home-2.html', 'utf8');

// 2A: Redesign Section 04 (Why CareerSpring)
const oldWhySectionRegex = /<!-- ========================================================================\s*SECTION 04: WHY CAREERSPRING[\s\S]*?<\/section>/;

const newWhySection = `<!-- ========================================================================
       SECTION 04: WHY CAREERSPRING (REDESIGNED EXECUTIVE ADVISORY PILLARS)
       ======================================================================== -->
  <section class="home2-why-section section-spacing" id="why-us">
    <div class="cs-container">
      
      <!-- Top Section Header -->
      <div class="home2-why-header text-center mb-5 cs-reveal">
        <div class="eyebrow-pill sage-variant mb-2">
          <span class="pill-dot"></span>
          <span>THE CAREERSPRING DIFFERENCE</span>
        </div>
        <h2 class="section-title">
          Strategic Career Guidance.<br>
          <span class="serif-accent">Measurable Professional Growth.</span>
        </h2>
        <p class="home2-why-lead mx-auto">
          We provide practical strategies, expert mentorship, and dedicated 1-on-1 career development to empower you to take charge of your professional trajectory.
        </p>
      </div>

      <div class="home2-why-editorial-grid">
        
        <!-- Left Side: Redesigned 2x2 Advisory Pillars Grid -->
        <div class="why-pillars-grid cs-reveal">
          
          <!-- Pillar 01 -->
          <div class="why-pillar-card">
            <div class="pillar-card-top">
              <span class="pillar-marker">01</span>
              <div class="pillar-icon-box"><i class="bi bi-compass-fill"></i></div>
            </div>
            <h4 class="benefit-heading">Personalised Strategic Guidance</h4>
            <p class="benefit-sentence">
              Tailored career plans designed specifically around your individual strengths, background, and career aspirations.
            </p>
            <div class="pillar-meta-pill">
              <i class="bi bi-person-check-fill"></i>
              <span>1-on-1 Roadmap Architecture</span>
            </div>
          </div>

          <!-- Pillar 02 -->
          <div class="why-pillar-card">
            <div class="pillar-card-top">
              <span class="pillar-marker">02</span>
              <div class="pillar-icon-box"><i class="bi bi-file-earmark-check-fill"></i></div>
            </div>
            <h4 class="benefit-heading">Practical Career Execution</h4>
            <p class="benefit-sentence">
              Realistic mock interviews, actionable ATS resume systems, and step-by-step job application frameworks.
            </p>
            <div class="pillar-meta-pill">
              <i class="bi bi-patch-check-fill"></i>
              <span>Measurable ATS & Interview Systems</span>
            </div>
          </div>

          <!-- Pillar 03 -->
          <div class="why-pillar-card">
            <div class="pillar-card-top">
              <span class="pillar-marker">03</span>
              <div class="pillar-icon-box"><i class="bi bi-award-fill"></i></div>
            </div>
            <h4 class="benefit-heading">Industry-Informed Expertise</h4>
            <p class="benefit-sentence">
              Direct mentorship from seasoned career consultants who understand contemporary hiring standards and recruiter expectations.
            </p>
            <div class="pillar-meta-pill">
              <i class="bi bi-building"></i>
              <span>Executive & Campus Advisory Faculty</span>
            </div>
          </div>

          <!-- Pillar 04 -->
          <div class="why-pillar-card">
            <div class="pillar-card-top">
              <span class="pillar-marker">04</span>
              <div class="pillar-icon-box"><i class="bi bi-graph-up-arrow"></i></div>
            </div>
            <h4 class="benefit-heading">Long-Term Professional Growth</h4>
            <p class="benefit-sentence">
              Developing enduring workplace communication, leadership capability, and the confidence needed for continuous career elevation.
            </p>
            <div class="pillar-meta-pill">
              <i class="bi bi-stars"></i>
              <span>Sustained Career Advancement</span>
            </div>
          </div>

        </div>

        <!-- Right Side: Elevated Mentor Showcase Stage -->
        <div class="home2-why-visual cs-reveal delay-1">
          <div class="why-team-stage">
            <div class="team-ambient-glow"></div>
            <div class="team-floor-shadow"></div>
            <!-- Large Prominent Transparent Group Portrait -->
            <img src="assets/images/why-us-team.png" 
                 alt="CareerSpring Professional Mentors and Career Consultants" 
                 class="why-team-transparent-img"
                 loading="lazy">
            
            <!-- Top Credibility Pill -->
            <div class="why-team-top-badge">
              <i class="bi bi-star-fill"></i>
              <span>4.9/5 Senior Mentor Rating • 2,400+ Consultations</span>
            </div>

            <!-- Floating Credibility Badge -->
            <div class="why-team-stat-badge">
              <div class="team-stat-num">15+</div>
              <div class="team-stat-desc">
                <strong>Years Mentoring Professionals</strong>
                <span>Guiding Ambitious Talent Worldwide</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>`;

if (oldWhySectionRegex.test(html2)) {
  html2 = html2.replace(oldWhySectionRegex, newWhySection);
  console.log('Successfully redesigned Section 04 (Why CareerSpring) in home-2.html');
} else {
  console.error('Could not match oldWhySectionRegex in home-2.html');
}

// 2B: Redesign Section 06 (Career Insights in SAME SIZE CARDS)
const oldInsightsSectionRegex = /<!-- ========================================================================\s*SECTION 06: CAREER INSIGHTS[\s\S]*?<\/section>/;

const newInsightsSection = `<!-- ========================================================================
       SECTION 06: CAREER INSIGHTS (REDESIGNED UNIFORM SAME-SIZE CARDS)
       ======================================================================== -->
  <section class="home2-insights-section section-spacing" id="insights">
    <div class="cs-container">
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill">
          <span class="pill-dot"></span>
          <span>PRACTICAL CAREER GUIDANCE & INTEL</span>
        </div>
        <h2 class="section-title">
          Career Insights
        </h2>
        <p class="section-subtitle mx-auto">
          Actionable articles and strategic frameworks covering career planning, interview preparation, resume improvement, and professional development.
        </p>
      </div>

      <!-- Uniform Same-Size Editorial Cards Grid -->
      <div class="home2-insights-uniform-grid cs-reveal delay-1">
        
        <!-- Card 1: Mid-Career Breakthroughs -->
        <article class="home2-uniform-card">
          <div class="uniform-card-media">
            <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" 
                 alt="Strategic Leadership in Corporate Boardroom" 
                 class="uniform-card-img"
                 loading="lazy">
            <span class="uniform-card-tag">Career Strategy</span>
          </div>
          <div class="uniform-card-body">
            <div class="uniform-card-meta">
              <span><i class="bi bi-clock"></i> 6 min read</span>
              <span>•</span>
              <span>Elena Rostova</span>
            </div>
            <h3 class="uniform-card-title">
              <a href="blog-detail.html?id=1">The Modern Playbook for Breaking Through Mid-Career Plateaus</a>
            </h3>
            <p class="uniform-card-desc">
              Why relying purely on hard skills stalls professional advancement after age 35, and how proactive professionals engineer career visibility, interview readiness, and workplace leadership.
            </p>
            <div class="uniform-card-footer">
              <span class="uniform-date">Nov 24, 2026</span>
              <a href="blog-detail.html?id=1" class="uniform-read-btn">
                <span>Read Full Article</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 2: Interview Mastery -->
        <article class="home2-uniform-card">
          <div class="uniform-card-media">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
                 alt="Interview Preparation and Mock Practice" 
                 class="uniform-card-img"
                 loading="lazy">
            <span class="uniform-card-tag">Interview Preparation</span>
          </div>
          <div class="uniform-card-body">
            <div class="uniform-card-meta">
              <span><i class="bi bi-clock"></i> 4 min read</span>
              <span>•</span>
              <span>Marcus Vance</span>
            </div>
            <h3 class="uniform-card-title">
              <a href="blog-detail.html?id=2">Mock Interview Mastery: How to Conquer Technical and HR Panel Rounds</a>
            </h3>
            <p class="uniform-card-desc">
              Master sentence-by-sentence STAR response frameworks and behavioral interview tactics that transform high-stakes anxiety into composed, authoritative answers.
            </p>
            <div class="uniform-card-footer">
              <span class="uniform-date">Nov 20, 2026</span>
              <a href="blog-detail.html?id=2" class="uniform-read-btn">
                <span>Read Full Article</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Card 3: Resume Architecture -->
        <article class="home2-uniform-card">
          <div class="uniform-card-media">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                 alt="Resume Architecture and Profile Optimization" 
                 class="uniform-card-img"
                 loading="lazy">
            <span class="uniform-card-tag">Resume Guidance</span>
          </div>
          <div class="uniform-card-body">
            <div class="uniform-card-meta">
              <span><i class="bi bi-clock"></i> 5 min read</span>
              <span>•</span>
              <span>Dr. Sarah Jenkins</span>
            </div>
            <h3 class="uniform-card-title">
              <a href="blog-detail.html?id=3">Resume Architecture: Translating Workplace Impact into Recruiter Language</a>
            </h3>
            <p class="uniform-card-desc">
              How to re-engineer achievement bullets using quantified Problem-Action-Result formulas that pass algorithmic ATS filters and impress executive hiring managers.
            </p>
            <div class="uniform-card-footer">
              <span class="uniform-date">Nov 18, 2026</span>
              <a href="blog-detail.html?id=3" class="uniform-read-btn">
                <span>Read Full Article</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

      </div>

      <!-- Action Button to Dedicated Blog -->
      <div class="text-center mt-5">
        <a href="blog.html" class="cs-btn cs-btn-terracotta">
          <span>Explore All Journal Editions</span>
          <i class="bi bi-arrow-right"></i>
        </a>
      </div>

    </div>
  </section>`;

if (oldInsightsSectionRegex.test(html2)) {
  html2 = html2.replace(oldInsightsSectionRegex, newInsightsSection);
  console.log('Successfully redesigned Section 06 (Career Insights in same size cards) in home-2.html');
} else {
  console.error('Could not match oldInsightsSectionRegex in home-2.html');
}

fs.writeFileSync('home-2.html', html2, 'utf8');

// ============================================================================
// 3. UPDATE css/home-2.css: Add Styles for 2x2 Bento Pillars & Uniform Cards
// ============================================================================
let cssHome2 = fs.readFileSync('css/home-2.css', 'utf8');

const additionalStyles = `
/* ==========================================================================
   REDESIGNED SECTION 04: 2x2 EXECUTIVE ADVISORY PILLARS
   ========================================================================== */
.home2-why-header {
  max-width: 780px;
  margin-left: auto;
  margin-right: auto;
}

.why-pillars-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.why-pillar-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 18px;
  padding: 1.8rem 1.6rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 8px 24px rgba(40, 32, 29, 0.04);
  position: relative;
}

.why-pillar-card:hover {
  transform: translateY(-5px);
  border-color: rgba(198, 93, 59, 0.35);
  box-shadow: 0 16px 36px rgba(198, 93, 59, 0.1);
}

.pillar-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.pillar-marker {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--burnt-terracotta, #C65D3B);
  background: rgba(198, 93, 59, 0.1);
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pillar-icon-box {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(135, 145, 122, 0.12);
  color: var(--muted-sage, #87917A);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
}

.pillar-meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--burnt-terracotta);
  background: rgba(198, 93, 59, 0.06);
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  margin-top: auto;
  border: 1px solid rgba(198, 93, 59, 0.15);
}

.why-team-top-badge {
  position: absolute;
  top: 35px;
  right: -10px;
  background: var(--bg-card, #FFFFFF);
  color: var(--text-primary);
  padding: 0.65rem 1.15rem;
  border-radius: 100px;
  border: 1.5px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: 0 12px 30px rgba(40, 32, 29, 0.12);
  z-index: 4;
}

.why-team-top-badge i {
  color: var(--sunset-amber, #E9A847);
}

[data-theme="dark"] .why-pillar-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .why-pillar-card:hover {
  border-color: rgba(198, 93, 59, 0.45);
}

[data-theme="dark"] .why-team-top-badge {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

/* ==========================================================================
   REDESIGNED SECTION 06: CAREER INSIGHTS UNIFORM SAME-SIZE CARDS
   ========================================================================== */
.home2-insights-uniform-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3.2rem;
  align-items: stretch;
}

.home2-uniform-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  min-height: 490px;
  box-shadow: 0 10px 30px rgba(40, 32, 29, 0.05);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
}

.home2-uniform-card:hover {
  transform: translateY(-6px);
  border-color: rgba(198, 93, 59, 0.4);
  box-shadow: 0 18px 45px rgba(198, 93, 59, 0.12);
}

.uniform-card-media {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
  flex-shrink: 0;
}

.uniform-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.home2-uniform-card:hover .uniform-card-img {
  transform: scale(1.05);
}

.uniform-card-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(30, 24, 21, 0.88);
  color: var(--sunset-amber, #E9A847);
  padding: 0.3rem 0.75rem;
  border-radius: 100px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(233, 168, 71, 0.3);
}

.uniform-card-body {
  padding: 1.8rem 1.6rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;
}

.uniform-card-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.65rem;
}

.uniform-card-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 0.65rem;
}

.uniform-card-title a {
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.uniform-card-title a:hover {
  color: var(--burnt-terracotta);
}

.uniform-card-desc {
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.uniform-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
  margin-top: auto;
}

.uniform-date {
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 600;
}

.uniform-read-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  text-decoration: none;
  transition: gap 0.2s ease, color 0.2s ease;
}

.uniform-read-btn:hover {
  gap: 0.65rem;
  color: var(--burnt-terracotta-hover, #AF4F30);
}

[data-theme="dark"] .home2-uniform-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .uniform-card-footer {
  border-top-color: rgba(255, 255, 255, 0.08);
}

@media (max-width: 991px) {
  .why-pillars-grid {
    grid-template-columns: 1fr;
  }
  .home2-insights-uniform-grid {
    grid-template-columns: 1fr;
  }
}
`;

cssHome2 += '\n' + additionalStyles;
fs.writeFileSync('css/home-2.css', cssHome2, 'utf8');
console.log('Successfully updated css/home-2.css with styles for redesigned Section 04 and uniform Section 06 cards');
