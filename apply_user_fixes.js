const fs = require('fs');

// 1. UPDATE home-2.html
let html = fs.readFileSync('home-2.html', 'utf8');

// Section 4 (Why Us) start to end of file
const whyStartMarker = '  <!-- ========================================================================\n       SECTION 04: WHY CAREERSPRING';
const whyIndex = html.indexOf(whyStartMarker);

console.log('whyIndex:', whyIndex);
if (whyIndex === -1) {
  console.error('whyStartMarker not found!');
  process.exit(1);
}

const newSectionsAndFooterHTML = `  <!-- ========================================================================
       SECTION 04: WHY CAREERSPRING (EXACT TWO-LINE HEADING + ENLARGED TEAM VISUAL)
       ======================================================================== -->
  <section class="home2-why-section section-spacing" id="why-us">
    <div class="cs-container">
      <div class="home2-why-editorial-grid">
        
        <!-- Left Side: Editorial Content & 4 Concise Benefit Statements -->
        <div class="home2-why-content cs-reveal">
          <div class="eyebrow-pill sage-variant">
            <span class="pill-dot"></span>
            <span>THE CAREERSPRING DIFFERENCE</span>
          </div>

          <!-- EXACT TWO-LINE HEADING TREATMENT -->
          <h2 class="section-title">
            Strategic Career Guidance.<br>
            <span class="serif-accent">Measurable Professional Growth.</span>
          </h2>

          <p class="home2-why-lead">
            We provide practical strategies, expert mentorship, and dedicated 1-on-1 career development to empower you to take charge of your professional trajectory.
          </p>

          <!-- 4 CONCISE BENEFIT STATEMENTS -->
          <div class="why-concise-benefits-list">
            
            <div class="concise-benefit-item">
              <span class="benefit-marker">01</span>
              <div class="benefit-text-wrap">
                <h4 class="benefit-heading">Personalised Strategic Guidance</h4>
                <p class="benefit-sentence">
                  Tailored career plans designed specifically around your individual strengths, background, and career aspirations.
                </p>
              </div>
            </div>

            <div class="concise-benefit-item">
              <span class="benefit-marker">02</span>
              <div class="benefit-text-wrap">
                <h4 class="benefit-heading">Practical Career Execution</h4>
                <p class="benefit-sentence">
                  Realistic mock interviews, actionable ATS resume systems, and step-by-step job application frameworks.
                </p>
              </div>
            </div>

            <div class="concise-benefit-item">
              <span class="benefit-marker">03</span>
              <div class="benefit-text-wrap">
                <h4 class="benefit-heading">Industry-Informed Expertise</h4>
                <p class="benefit-sentence">
                  Direct mentorship from seasoned career consultants who understand contemporary hiring standards and recruiter expectations.
                </p>
              </div>
            </div>

            <div class="concise-benefit-item">
              <span class="benefit-marker">04</span>
              <div class="benefit-text-wrap">
                <h4 class="benefit-heading">Long-Term Professional Growth</h4>
                <p class="benefit-sentence">
                  Developing enduring workplace communication, leadership capability, and the confidence needed for continuous career elevation.
                </p>
              </div>
            </div>

          </div>
        </div>

        <!-- Right Side: Prominent Enlarged Professional Mentor / Team Image -->
        <div class="home2-why-visual cs-reveal delay-1">
          <div class="why-team-stage">
            <div class="team-ambient-glow"></div>
            <div class="team-floor-shadow"></div>
            <!-- Large Prominent Transparent Group Portrait -->
            <img src="assets/images/why-us-team.png" 
                 alt="CareerSpring Professional Mentors and Career Consultants" 
                 class="why-team-transparent-img"
                 loading="lazy">
            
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
  </section>

  <!-- ========================================================================
       SECTION 05: OUR APPROACH (STYLED EXECUTIVE PROGRESSION PIPELINE)
       ======================================================================== -->
  <section class="home2-approach-section section-spacing" id="approach">
    <div class="cs-container">
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill terracotta-variant">
          <span class="pill-dot"></span>
          <span>STRUCTURED JOURNEY TO PROGRESS</span>
        </div>
        <h2 class="section-title">
          Our <span class="serif-accent">Approach</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A proven, progressive 4-step framework designed to take you from career uncertainty to confident professional advancement.
        </p>
      </div>

      <!-- Styled Connected Progressive Process Pipeline -->
      <div class="approach-pipeline-experience cs-reveal delay-1">
        
        <!-- Glowing Ambient Connector Rail -->
        <div class="pipeline-flow-rail">
          <span class="pipeline-beam-glow"></span>
        </div>

        <!-- 4 Styled Milestone Cards -->
        <div class="pipeline-cards-grid">
          
          <!-- Stage 01: Discover -->
          <div class="pipeline-card stage-theme-sage">
            <div class="pipeline-card-top-bar"></div>
            <div class="pipeline-hub-wrap">
              <div class="pipeline-hub-icon">
                <i class="bi bi-compass"></i>
              </div>
              <span class="pipeline-step-badge">STEP 01</span>
            </div>
            <div class="pipeline-card-body">
              <span class="pipeline-kicker">PHASE 01 • DISCOVER</span>
              <h3 class="pipeline-title">01 – Understand Your Goals</h3>
              <p class="pipeline-desc">
                Understand your strengths, interests, skills and career aspirations through comprehensive diagnostic evaluations and career audits.
              </p>
              <div class="pipeline-deliverable-chip">
                <i class="bi bi-check2-circle"></i>
                <span>Strengths & Aspirations Inventory</span>
              </div>
            </div>
          </div>

          <!-- Stage 02: Define -->
          <div class="pipeline-card stage-theme-amber">
            <div class="pipeline-card-top-bar"></div>
            <div class="pipeline-hub-wrap">
              <div class="pipeline-hub-icon">
                <i class="bi bi-crosshair"></i>
              </div>
              <span class="pipeline-step-badge">STEP 02</span>
            </div>
            <div class="pipeline-card-body">
              <span class="pipeline-kicker">PHASE 02 • DEFINE</span>
              <h3 class="pipeline-title">02 – Build Your Strategy</h3>
              <p class="pipeline-desc">
                Identify your career direction, set clear goals and create a personalised action plan designed to bridge the gap to your target opportunities.
              </p>
              <div class="pipeline-deliverable-chip">
                <i class="bi bi-check2-circle"></i>
                <span>Personalised Career Action Plan</span>
              </div>
            </div>
          </div>

          <!-- Stage 03: Prepare -->
          <div class="pipeline-card stage-theme-terracotta">
            <div class="pipeline-card-top-bar"></div>
            <div class="pipeline-hub-wrap">
              <div class="pipeline-hub-icon">
                <i class="bi bi-shield-check"></i>
              </div>
              <span class="pipeline-step-badge">STEP 03</span>
            </div>
            <div class="pipeline-card-body">
              <span class="pipeline-kicker">PHASE 03 • PREPARE</span>
              <h3 class="pipeline-title">03 – Strengthen Your Profile</h3>
              <p class="pipeline-desc">
                Build your professional profile, polish your resume, optimize your LinkedIn presence, and master interview confidence through mock practice.
              </p>
              <div class="pipeline-deliverable-chip">
                <i class="bi bi-check2-circle"></i>
                <span>ATS Resume & Interview Mastery</span>
              </div>
            </div>
          </div>

          <!-- Stage 04: Grow -->
          <div class="pipeline-card stage-theme-summit">
            <div class="pipeline-card-top-bar"></div>
            <div class="pipeline-hub-wrap">
              <div class="pipeline-hub-icon summit-trophy-hub">
                <i class="bi bi-trophy-fill"></i>
              </div>
              <span class="pipeline-step-badge summit-step-badge">STEP 04</span>
            </div>
            <div class="pipeline-card-body">
              <span class="pipeline-kicker">PHASE 04 • GROW</span>
              <h3 class="pipeline-title">04 – Move Forward with Confidence</h3>
              <p class="pipeline-desc">
                Execute your career transition with poise, navigate job offers effectively, and sustain continuous workplace growth with ongoing mentorship.
              </p>
              <div class="pipeline-deliverable-chip summit-deliverable-chip">
                <i class="bi bi-trophy-fill"></i>
                <span>Career Advancement Achieved</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>

  <!-- ========================================================================
       SECTION 06: CAREER INSIGHTS (REDESIGNED EDITORIAL MAGAZINE EXPERIENCE)
       ======================================================================== -->
  <section class="home2-insights-section section-spacing" id="insights">
    <div class="cs-container">
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill">
          <span class="pill-dot"></span>
          <span>PRACTICAL CAREER GUIDANCE & INTEL</span>
        </div>
        <h2 class="section-title">
          Career <span class="serif-accent">Insights</span>
        </h2>
        <p class="section-subtitle mx-auto">
          Actionable articles and strategic frameworks covering career planning, interview preparation, resume improvement, and professional development.
        </p>
      </div>

      <!-- Redesigned Magazine Editorial Layout: Grand Cover Feature + 3 Dispatch Cards -->
      <div class="magazine-publication-layout cs-reveal delay-1">
        
        <!-- Grand Lead Cover Story -->
        <article class="magazine-cover-story">
          <div class="cover-image-frame">
            <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85" 
                 alt="Strategic Leadership in Corporate Boardroom" 
                 class="cover-photo">
            <span class="cover-category-badge">Career Planning</span>
          </div>
          <div class="cover-story-body">
            <div class="story-byline-bar">
              <span class="story-author"><i class="bi bi-person-circle"></i> Elena Rostova, Senior Career Advisor</span>
              <span class="byline-sep">•</span>
              <span class="story-date"><i class="bi bi-calendar3"></i> Nov 24, 2026</span>
              <span class="byline-sep">•</span>
              <span class="story-read-time"><i class="bi bi-clock"></i> 6 min read</span>
            </div>
            <h3 class="cover-headline">
              <a href="blog-detail.html?id=1">The Modern Playbook for Breaking Through Mid-Career Plateaus</a>
            </h3>
            <p class="cover-excerpt">
              Why relying purely on hard skills stalls professional advancement after age 35, and how proactive professionals engineer career visibility, interview readiness, and workplace leadership.
            </p>
            <div class="cover-action-footer">
              <a href="blog-detail.html?id=1" class="read-cover-link">
                <span>Read Full Article</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Vertical Editorial Dispatch Column -->
        <div class="editorial-dispatch-column">
          
          <!-- Dispatch Item 1: Interview Preparation -->
          <article class="dispatch-article-row">
            <div class="dispatch-thumb-box">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                   alt="Interview Preparation and Mock Practice" 
                   class="dispatch-thumb-img">
            </div>
            <div class="dispatch-content-box">
              <div class="dispatch-meta-row">
                <span class="dispatch-category">Interview Preparation</span>
                <span class="dispatch-time"><i class="bi bi-clock"></i> 4 min read</span>
              </div>
              <h4 class="dispatch-headline">
                <a href="blog-detail.html?id=2">Mock Interview Mastery: How to Conquer Technical and HR Panel Rounds</a>
              </h4>
              <a href="blog-detail.html?id=2" class="dispatch-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>

          <!-- Dispatch Item 2: Resume Improvement -->
          <article class="dispatch-article-row">
            <div class="dispatch-thumb-box">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" 
                   alt="Resume Guidance and Profile Building" 
                   class="dispatch-thumb-img">
            </div>
            <div class="dispatch-content-box">
              <div class="dispatch-meta-row">
                <span class="dispatch-category">Resume Guidance</span>
                <span class="dispatch-time"><i class="bi bi-clock"></i> 5 min read</span>
              </div>
              <h4 class="dispatch-headline">
                <a href="blog-detail.html?id=3">Resume Architecture: Translating Workplace Impact into Recruiter-Ready Language</a>
              </h4>
              <a href="blog-detail.html?id=3" class="dispatch-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>

          <!-- Dispatch Item 3: Professional Development -->
          <article class="dispatch-article-row">
            <div class="dispatch-thumb-box">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" 
                   alt="Professional Development and Communication" 
                   class="dispatch-thumb-img">
            </div>
            <div class="dispatch-content-box">
              <div class="dispatch-meta-row">
                <span class="dispatch-category">Professional Development</span>
                <span class="dispatch-time"><i class="bi bi-clock"></i> 5 min read</span>
              </div>
              <h4 class="dispatch-headline">
                <a href="blog-detail.html?id=4">Workplace Readiness & Communication: Essential Skills for Career Advancement</a>
              </h4>
              <a href="blog-detail.html?id=4" class="dispatch-read-link">
                <span>Read Story</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </article>

        </div>

      </div>
    </div>
  </section>

  <!-- ========================================================================
       SECTION 07: FINAL CTA (YOUR NEXT CAREER MOVE STARTS HERE)
       ======================================================================== -->
  <section class="home2-final-cta-section" id="cta">
    <div class="cs-container">
      <div class="final-cta-card cs-reveal">
        <div class="final-cta-decor-glow"></div>
        <div class="row align-items-center justify-content-between g-5">
          <div class="col-lg-8">
            <div class="eyebrow-pill amber-variant mb-3">
              <span class="pill-dot"></span>
              <span>TAKE THE NEXT STEP</span>
            </div>
            <h2 class="final-cta-heading">
              Your Next Career Move Starts Here.
            </h2>
            <p class="final-cta-lead">
              Your Next Opportunity Starts With the Right Guidance. Get personalised career guidance, realistic interview preparation, and professional profile building to accelerate your career.
            </p>
          </div>
          <div class="col-lg-4 text-lg-end">
            <button class="cs-btn cs-btn-terracotta btn-lg-cta" data-open-modal="consultation">
              <span>Book a Consultation</span>
              <i class="bi bi-arrow-right"></i>
            </button>
            <div class="cta-micro-guarantee">
              <i class="bi bi-shield-check"></i>
              <span>100% Confidential • Tailored Career Advisory</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================================================
       FOOTER COMPONENT (EXACT MATCH TO HOME 1 DESIGN SYSTEM)
       ======================================================================== -->
  <footer class="cs-footer" id="contact">
    <div class="cs-container">
      <div class="footer-top-grid">
        
        <!-- Column 1: Brand & Ethos -->
        <div class="footer-brand-col">
          <div class="brand-identity" style="margin-bottom: 0.8rem;">
            <div class="brand-emblem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19h4v-3h4v-3h4v-3h4"></path>
                <circle cx="20" cy="7" r="2" fill="#E9A847"></circle>
              </svg>
            </div>
            <div class="brand-text-wrap">
              <span class="brand-name" style="color: #FFFFFF;">Career<span>Spring</span></span>
            </div>
          </div>
          <div class="footer-brand-tagline">Guiding Ambition. Building Futures.</div>
          <p class="footer-intro-text">
            CareerSpring is an international executive career consultancy. We partner with ambitious leaders, directors, and corporate specialists to realize their highest market value through rigorous strategic guidance.
          </p>
          <div class="footer-social-row">
            <a href="#" class="footer-social-btn" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a href="#" class="footer-social-btn" aria-label="Twitter / X"><i class="bi bi-twitter-x"></i></a>
            <a href="#" class="footer-social-btn" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
            <a href="#" class="footer-social-btn" aria-label="Spotify Podcast"><i class="bi bi-spotify"></i></a>
          </div>
        </div>

        <!-- Column 2: Navigation Links -->
        <div>
          <h4 class="footer-col-heading">Navigation</h4>
          <ul class="footer-links-list">
            <li><a href="index.html">Home</a></li>
            <li><a href="home-2.html">Home 2</a></li>
            <li><a href="#who-we-help">About Us</a></li>
            <li><a href="#expertise">Programs</a></li>
            <li><a href="#expertise">Specialized Services</a></li>
            <li><a href="#insights">Editorial Blog</a></li>
            <li><a href="#contact">Contact Advisory</a></li>
          </ul>
        </div>

        <!-- Column 3: Our Programs -->
        <div>
          <h4 class="footer-col-heading">Our Programs</h4>
          <ul class="footer-links-list">
            <li><a href="#expertise">Executive Career Coaching</a></li>
            <li><a href="#expertise">Interview Preparation</a></li>
            <li><a href="#expertise">Resume & Personal Branding</a></li>
            <li><a href="#expertise">Professional Development</a></li>
            <li><a href="#expertise">Salary & Offer Negotiation</a></li>
            <li><a href="#expertise">Career Direction & Placement</a></li>
          </ul>
        </div>

        <!-- Column 4: Global Advisory Offices -->
        <div>
          <h4 class="footer-col-heading">Global Headquarters</h4>
          <ul class="footer-contact-items">
            <li>
              <i class="bi bi-geo-alt-fill"></i>
              <span>One Mayfair Place, Mayfair, London W1J 8AJ, United Kingdom</span>
            </li>
            <li>
              <i class="bi bi-building"></i>
              <span>590 Madison Avenue, 21st Floor, New York, NY 10022</span>
            </li>
            <li>
              <i class="bi bi-envelope-fill"></i>
              <span>advisory@careerspring.com</span>
            </li>
            <li>
              <i class="bi bi-telephone-fill"></i>
              <span>+44 (0) 20 7946 0880 / +1 (212) 555-0198</span>
            </li>
          </ul>
          <div style="font-size: 0.8rem; color: #A39A8E;">
            <i class="bi bi-clock-fill" style="color: var(--sunset-amber); margin-right: 4px;"></i>
            <span>Advisory Hours: Mon–Fri, 08:00 – 20:00 GMT</span>
          </div>
        </div>

      </div>

      <!-- Footer Bottom Legal & Copyright -->
      <div class="footer-bottom-bar">
        <div>
          © 2026 CareerSpring Consultancy Group Ltd. All rights reserved. Registered in England & Wales.
        </div>
        <ul class="footer-legal-links">
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms & Conditions</a></li>
          <li><a href="#">Client Confidentiality Code</a></li>
          <li><a href="#">ISO 27001 Certified</a></li>
        </ul>
      </div>
    </div>
  </footer>

  <!-- ========================================================================
       MODAL 1: CONSULTATION BOOKING MODAL (EXACT HOME 1 MODAL OVERLAY)
       ======================================================================== -->
  <div class="modal-overlay" id="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog-box">
      
      <div class="modal-header-cs">
        <div class="modal-title-group">
          <h3 id="modal-title">Book a Private Consultation</h3>
          <p>Confidential 45-minute strategic evaluation with a senior advisor.</p>
        </div>
        <button class="modal-close-btn" id="modal-close-btn" data-close-modal aria-label="Close Modal">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="modal-body-cs">
        <form id="consultation-booking-form">
          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-name">Full Name *</label>
              <input type="text" id="client-name" class="form-control-cs" placeholder="e.g. Eleanor Vance" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-email">Corporate / Private Email *</label>
              <input type="email" id="client-email" class="form-control-cs" placeholder="e.g. eleanor@company.com" required>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-phone">Phone / WhatsApp *</label>
              <input type="tel" id="client-phone" class="form-control-cs" placeholder="+1 (555) 000-0000" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-program">Program of Interest *</label>
              <select id="client-program" class="form-control-cs" required>
                <option value="">Select an advancement track...</option>
                <option value="Executive Career Coaching">Executive Career Coaching</option>
                <option value="Interview Preparation">Interview Preparation</option>
                <option value="Resume & Personal Branding">Resume & Personal Branding</option>
                <option value="Professional Development">Professional Development</option>
                <option value="Salary & Offer Negotiation">Salary & Offer Negotiation</option>
              </select>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-exp">Current Career Stage</label>
              <select id="client-exp" class="form-control-cs">
                <option value="Student / Fresh Graduate">Student / Fresh Graduate</option>
                <option value="Working Professional / Mid-Level">Working Professional / Mid-Level</option>
                <option value="Senior Manager / Lead">Senior Manager / Lead</option>
                <option value="Director / Executive">Director / Executive</option>
              </select>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-date">Preferred Consultation Date</label>
              <input type="date" id="client-date" class="form-control-cs">
            </div>
          </div>

          <div class="form-group-cs">
            <label class="form-label-cs" for="client-notes">Primary Career Objective / Notes</label>
            <textarea id="client-notes" class="form-control-cs" rows="3" placeholder="Briefly summarize your target role, timeline, or current challenge..."></textarea>
          </div>

          <div class="modal-footer-cs">
            <button type="button" class="cs-btn cs-btn-outline cs-btn-sm" data-close-modal>Cancel</button>
            <button type="submit" class="cs-btn cs-btn-terracotta cs-btn-sm">
              <span>Confirm Appointment</span>
              <i class="bi bi-shield-lock-fill"></i>
            </button>
          </div>
        </form>

        <div class="booking-success-message" id="modal-booking-success">
          <div class="success-check-icon">
            <i class="bi bi-check2"></i>
          </div>
          <h3 style="font-size: 1.6rem; font-weight: 700; margin-bottom: 0.6rem; color: var(--text-primary);">Consultation Reserved</h3>
          <p style="font-size: 1rem; color: var(--text-secondary); max-width: 440px; margin: 0 auto 1.8rem;">
            Thank you. Your consultation brief has been encrypted and assigned to our Senior Advisory Committee. You will receive an invitation within 24 hours.
          </p>
          <button class="cs-btn cs-btn-terracotta cs-btn-sm" data-close-modal>
            <span>Return to Overview</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="js/theme.js"></script>
  <script src="js/rtl.js"></script>
  <script src="js/script.js"></script>

  <!-- Script for Section 3 Interactive Consultancy Service Showcase -->
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      const tabBtns = document.querySelectorAll('.service-index-btn');
      const detailPanes = document.querySelectorAll('.service-detail-pane');
      
      tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
          const tabIndex = this.getAttribute('data-service-tab');
          
          tabBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          detailPanes.forEach(p => p.classList.remove('active'));
          
          this.classList.add('active');
          this.setAttribute('aria-selected', 'true');
          const targetPane = document.getElementById('pane-service-' + tabIndex);
          if (targetPane) {
            targetPane.classList.add('active');
          }
        });
      });
    });
  </script>
</body>
</html>
`;

html = html.substring(0, whyIndex) + newSectionsAndFooterHTML;
fs.writeFileSync('home-2.html', html, 'utf8');
console.log('Successfully updated home-2.html with enlarged mentor image, styled approach, redesigned insights, and identical footer!');
