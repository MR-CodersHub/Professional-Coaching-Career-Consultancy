const fs = require('fs');

// 1. UPDATE home-2.html: Reorganize Section 04 into 3-column layout (Left 2 cards, Center Image, Right 2 cards)
let html2 = fs.readFileSync('home-2.html', 'utf8');

const oldWhyGridRegex = /<div class="home2-why-editorial-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

const newWhyGridHtml = `<div class="home2-why-editorial-grid">
        
        <!-- Left Side: 2 Advisory Pillars (01 & 02) -->
        <div class="why-pillars-column why-pillars-left cs-reveal">
          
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

        </div>

        <!-- Center: Elevated Mentor Showcase Stage -->
        <div class="home2-why-visual cs-reveal delay-1">
          <div class="why-team-stage center-stage">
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
            <div class="why-team-stat-badge center-badge">
              <div class="team-stat-num">15+</div>
              <div class="team-stat-desc">
                <strong>Years Mentoring Professionals</strong>
                <span>Guiding Ambitious Talent Worldwide</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: 2 Advisory Pillars (03 & 04) -->
        <div class="why-pillars-column why-pillars-right cs-reveal delay-2">
          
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

      </div>
    </div>
  </section>`;

if (oldWhyGridRegex.test(html2)) {
  html2 = html2.replace(oldWhyGridRegex, newWhyGridHtml);
  fs.writeFileSync('home-2.html', html2, 'utf8');
  console.log('Successfully updated home-2.html Section 04 with image in center and 2 boxes on each side');
} else {
  console.error('Could not match oldWhyGridRegex in home-2.html');
}

// 2. UPDATE css/home-2.css: 3-column Layout for Section 04
let cssHome2 = fs.readFileSync('css/home-2.css', 'utf8');

const additionalCenterStyles = `
/* ==========================================================================
   SYMMETRICAL 3-COLUMN ADVISORY PILLARS (CENTER IMAGE + 2 BOXES EACH SIDE)
   ========================================================================== */
.home2-why-editorial-grid {
  display: grid !important;
  grid-template-columns: 1fr 1.15fr 1fr !important;
  gap: 2.2rem !important;
  align-items: center !important;
}

.why-pillars-column {
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  z-index: 3;
}

.why-pillar-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 18px;
  padding: 1.75rem 1.6rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 8px 24px rgba(40, 32, 29, 0.05);
  position: relative;
}

.why-pillar-card:hover {
  transform: translateY(-5px);
  border-color: rgba(198, 93, 59, 0.35);
  box-shadow: 0 16px 36px rgba(198, 93, 59, 0.1);
}

.why-team-stage.center-stage {
  max-width: 480px;
  min-height: 580px;
}

.why-team-stage.center-stage .why-team-transparent-img {
  max-height: 590px;
  transform: scale(1.04);
}

.why-team-stage.center-stage:hover .why-team-transparent-img {
  transform: translateY(-5px) scale(1.07);
}

.why-team-top-badge {
  position: absolute;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: var(--bg-card, #FFFFFF);
  color: var(--text-primary);
  padding: 0.55rem 1.1rem;
  border-radius: 100px;
  border: 1.5px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.76rem;
  font-weight: 700;
  box-shadow: 0 10px 26px rgba(40, 32, 29, 0.1);
  z-index: 5;
}

.why-team-stat-badge.center-badge {
  left: 50% !important;
  transform: translateX(-50%);
  bottom: 15px !important;
  white-space: nowrap;
  padding: 0.9rem 1.4rem;
  border-radius: 16px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
  z-index: 5;
}

[data-theme="dark"] .why-team-top-badge {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

@media (max-width: 1199px) {
  .home2-why-editorial-grid {
    grid-template-columns: 1fr !important;
    gap: 3rem !important;
  }
  .why-pillars-column {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  .home2-why-visual {
    order: -1;
  }
}

@media (max-width: 767px) {
  .why-pillars-column {
    grid-template-columns: 1fr;
  }
}
`;

cssHome2 += '\n' + additionalCenterStyles;
fs.writeFileSync('css/home-2.css', cssHome2, 'utf8');
console.log('Successfully added symmetrical 3-column styles to css/home-2.css');
