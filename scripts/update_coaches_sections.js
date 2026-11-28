const fs = require('fs');

// 1. UPDATE coaches.html from Section 02 onwards
let html = fs.readFileSync('coaches.html', 'utf8');

// Find where Section 01 ends
const section1EndStr = '</section>';
const firstSectionEndIndex = html.indexOf(section1EndStr);

if (firstSectionEndIndex === -1) {
  console.error('Could not find first </section> in coaches.html');
  process.exit(1);
}

const heroPart = html.substring(0, firstSectionEndIndex + section1EndStr.length);

const sections2Onwards = `

  <!-- ========================================================================
       SECTION 02 – MEET OUR EXPERT COACHES (4-CARD DESKTOP CAROUSEL)
       ======================================================================== -->
  <section class="coaches-roster-section section-spacing" id="coaches-roster">
    <div class="cs-container">
      
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill terracotta-variant">
          <span class="pill-dot"></span>
          <span>MEET OUR EXPERT COACHES</span>
        </div>
        <h2 class="section-title">
          Guiding You with <span class="serif-accent">Proven Industry Mastery.</span>
        </h2>
        <p class="section-subtitle mx-auto">
          Every CareerSpring coach is a verified senior leader with over a decade of real hiring, engineering, and leadership experience across top global firms.
        </p>
      </div>

      <!-- 4-Card Carousel Controls & Track -->
      <div class="coach-carousel-wrapper cs-reveal delay-1">
        
        <div class="carousel-nav-bar">
          <div class="carousel-counter-info">
            <span class="active-slide-badge" id="coach-slide-indicator">Viewing Mentors 1–4 of 8</span>
          </div>
          <div class="carousel-arrow-controls">
            <button class="carousel-arrow-btn prev" id="coach-prev-btn" aria-label="Previous Coaches">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button class="carousel-arrow-btn next" id="coach-next-btn" aria-label="Next Coaches">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        <div class="coach-carousel-viewport" id="coach-viewport">
          <div class="coach-carousel-track" id="coach-track">
            
            <!-- Card 1: Elena Rostova -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=480&q=80" alt="Elena Rostova - Head of Career Strategy" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 14+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Elena Rostova</h3>
                <div class="coach-card-designation">Head of Career Strategy & Executive Search</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Career Strategy</span>
                  <span class="coach-tag">Executive Search</span>
                  <span class="coach-tag">C-Suite</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=career-direction-counselling&program=career-strategy&coach=Elena+Rostova" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 2: Marcus Vance -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=480&q=80" alt="Marcus Vance - Director of Technical Mentorship" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 12+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Marcus Vance</h3>
                <div class="coach-card-designation">Director of Technical & System Design Coaching</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Interview Prep</span>
                  <span class="coach-tag">System Design</span>
                  <span class="coach-tag">Full Stack</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=interview-mastery-coaching&program=interview-preparation&coach=Marcus+Vance" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 3: Priya Sharma -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=480&q=80" alt="Priya Sharma - Product Management Faculty" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 11+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Priya Sharma</h3>
                <div class="coach-card-designation">VP Product Mentorship & Product Sense Lead</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Product Strategy</span>
                  <span class="coach-tag">Skill Development</span>
                  <span class="coach-tag">Tech Stacks</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=skill-development-accelerator&program=skill-development&coach=Priya+Sharma" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 4: David Thorne -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=480&q=80" alt="David Thorne - Lead Placement Specialist" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 10+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">David Thorne</h3>
                <div class="coach-card-designation">Lead Early-Career & Placement Specialist</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Campus Hiring</span>
                  <span class="coach-tag">Resume Strategy</span>
                  <span class="coach-tag">Fresh Grads</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=internship-placement-launchpad&program=career-strategy&coach=David+Thorne" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 5: Dr. Sarah Jenkins -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=480&q=80" alt="Dr. Sarah Jenkins - Behavioral Leadership" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 15+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Dr. Sarah Jenkins</h3>
                <div class="coach-card-designation">Director of Executive Presence & Readiness</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Behavioral STAR</span>
                  <span class="coach-tag">Interview Prep</span>
                  <span class="coach-tag">Mindset</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=workplace-communication-presence&program=interview-preparation&coach=Dr.+Sarah+Jenkins" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 6: Arjun Nair -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=80" alt="Arjun Nair - Management Consulting Advisor" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 13+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Arjun Nair</h3>
                <div class="coach-card-designation">Management Consulting & Strategy Advisor</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Case Interviews</span>
                  <span class="coach-tag">Career Strategy</span>
                  <span class="coach-tag">Finance</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=career-direction-counselling&program=career-strategy&coach=Arjun+Nair" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 7: Ananya Sen -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1580894732470-35c918a03429?auto=format&fit=crop&w=480&q=80" alt="Ananya Sen - AI & Data Engineering Faculty" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 9+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Ananya Sen</h3>
                <div class="coach-card-designation">Lead AI & Data Engineering Mentor</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Full Stack</span>
                  <span class="coach-tag">Machine Learning</span>
                  <span class="coach-tag">Cloud Data</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=skill-development-accelerator&program=full-stack-development&coach=Ananya+Sen" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

            <!-- Card 8: Vikram Malhotra -->
            <article class="coach-profile-card">
              <div class="coach-photo-wrapper">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80" alt="Vikram Malhotra - Corporate Talent Headhunter" class="coach-photo">
                <span class="coach-experience-badge"><i class="bi bi-award-fill"></i> 16+ Years Exp</span>
              </div>
              <div class="coach-card-body">
                <h3 class="coach-card-name">Vikram Malhotra</h3>
                <div class="coach-card-designation">Senior Executive Recruiter & Talent Lead</div>
                <div class="coach-tags-cluster">
                  <span class="coach-tag">Negotiation</span>
                  <span class="coach-tag">Executive Search</span>
                  <span class="coach-tag">Career Strategy</span>
                </div>
                <div class="coach-card-action">
                  <a href="program-detail.html?slug=resume-linkedin-branding&program=career-strategy&coach=Vikram+Malhotra" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                    <span>View Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>

          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 03 – SUCCESS STORIES (EDITORIAL TESTIMONIAL CAROUSEL)
       ======================================================================== -->
  <section class="coaches-stories-section section-spacing bg-warm" id="success-stories">
    <div class="cs-container">
      
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill terracotta-variant">
          <span class="pill-dot"></span>
          <span>PROVEN OUTCOMES</span>
        </div>
        <h2 class="section-title">
          Student <span class="serif-accent">Success Stories.</span>
        </h2>
        <p class="section-subtitle mx-auto">
          From undergraduate uncertainty to landing competitive placements—see how 1-on-1 coaching unlocked life-changing career milestones.
        </p>
      </div>

      <!-- Testimonial Carousel -->
      <div class="stories-carousel-wrapper cs-reveal delay-1">
        
        <div class="carousel-nav-bar">
          <div class="carousel-counter-info">
            <span class="active-slide-badge" id="story-slide-indicator">Story 1 of 5</span>
          </div>
          <div class="carousel-arrow-controls">
            <button class="carousel-arrow-btn prev" id="story-prev-btn" aria-label="Previous Story">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button class="carousel-arrow-btn next" id="story-next-btn" aria-label="Next Story">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        <div class="stories-carousel-viewport" id="story-viewport">
          <div class="stories-carousel-track" id="story-track">
            
            <!-- Story 1: Aarav Patel -->
            <article class="story-editorial-card">
              <div class="story-card-inner">
                <div class="story-student-photo-col">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=480&q=80" alt="Aarav Patel" class="story-student-photo">
                  <div class="story-placement-pill">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>Placed at Atlassian</span>
                  </div>
                </div>
                <div class="story-content-col">
                  <div class="story-quote-mark">“</div>
                  <h3 class="story-student-name">Aarav Patel</h3>
                  <div class="story-outcome-badge">Software Engineer • $145,000 Total Compensation</div>
                  <blockquote class="story-quote">
                    "Before working with Marcus, I was stuck failing technical screening rounds without knowing why. Marcus deconstructed system design patterns for me and ran realistic mock loops that simulated the exact bar-raiser pressure. In 6 weeks, I converted 3 offers and signed with Atlassian."
                  </blockquote>
                  <div class="story-meta-row">
                    <span class="story-meta-item"><i class="bi bi-person-badge"></i> Related Coach: <strong>Marcus Vance</strong></span>
                    <span class="story-meta-item"><i class="bi bi-mortarboard"></i> Related Program: <strong>Full Stack Development & Interview Prep</strong></span>
                  </div>
                </div>
              </div>
            </article>

            <!-- Story 2: Neha Reddy -->
            <article class="story-editorial-card">
              <div class="story-card-inner">
                <div class="story-student-photo-col">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=480&q=80" alt="Neha Reddy" class="story-student-photo">
                  <div class="story-placement-pill">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>Placed at McKinsey & Co.</span>
                  </div>
                </div>
                <div class="story-content-col">
                  <div class="story-quote-mark">“</div>
                  <h3 class="story-student-name">Neha Reddy</h3>
                  <div class="story-outcome-badge">Associate Consultant • Accelerated Fast-Track</div>
                  <blockquote class="story-quote">
                    "Elena helped me transform my resume narrative and master hypothesis-driven case interviews. She taught me how to articulate commercial impact rather than just technical coursework. I went from having zero consulting interviews to securing a full-time offer at McKinsey."
                  </blockquote>
                  <div class="story-meta-row">
                    <span class="story-meta-item"><i class="bi bi-person-badge"></i> Related Coach: <strong>Elena Rostova</strong></span>
                    <span class="story-meta-item"><i class="bi bi-mortarboard"></i> Related Program: <strong>Career Strategy</strong></span>
                  </div>
                </div>
              </div>
            </article>

            <!-- Story 3: Rohan Mehta -->
            <article class="story-editorial-card">
              <div class="story-card-inner">
                <div class="story-student-photo-col">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=80" alt="Rohan Mehta" class="story-student-photo">
                  <div class="story-placement-pill">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>Placed at Revolut</span>
                  </div>
                </div>
                <div class="story-content-col">
                  <div class="story-quote-mark">“</div>
                  <h3 class="story-student-name">Rohan Mehta</h3>
                  <div class="story-outcome-badge">Product Manager • 85% Salary Elevation</div>
                  <blockquote class="story-quote">
                    "Priya's product sense coaching was pure masterclass. She drilled product execution metrics, metric architecture, and executive trade-offs until it became second nature. Landing an APM position at Revolut with an 85% salary jump seemed impossible six months ago."
                  </blockquote>
                  <div class="story-meta-row">
                    <span class="story-meta-item"><i class="bi bi-person-badge"></i> Related Coach: <strong>Priya Sharma</strong></span>
                    <span class="story-meta-item"><i class="bi bi-mortarboard"></i> Related Program: <strong>Skill Development</strong></span>
                  </div>
                </div>
              </div>
            </article>

            <!-- Story 4: Pooja Nair -->
            <article class="story-editorial-card">
              <div class="story-card-inner">
                <div class="story-student-photo-col">
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=480&q=80" alt="Pooja Nair" class="story-student-photo">
                  <div class="story-placement-pill">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>Placed at Figma</span>
                  </div>
                </div>
                <div class="story-content-col">
                  <div class="story-quote-mark">“</div>
                  <h3 class="story-student-name">Pooja Nair</h3>
                  <div class="story-outcome-badge">Product Designer • First-Time Global Offer</div>
                  <blockquote class="story-quote">
                    "David and Dr. Sarah trained me on portfolio presentations and behavioral presence. I used to freeze during situational queries. With their live drills, I gained the poise and confidence needed to articulate design rationale to director-level hiring panels at Figma."
                  </blockquote>
                  <div class="story-meta-row">
                    <span class="story-meta-item"><i class="bi bi-person-badge"></i> Related Coach: <strong>David Thorne & Dr. Sarah Jenkins</strong></span>
                    <span class="story-meta-item"><i class="bi bi-mortarboard"></i> Related Program: <strong>Interview Preparation</strong></span>
                  </div>
                </div>
              </div>
            </article>

            <!-- Story 5: Siddharth Joshi -->
            <article class="story-editorial-card">
              <div class="story-card-inner">
                <div class="story-student-photo-col">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=80" alt="Siddharth Joshi" class="story-student-photo">
                  <div class="story-placement-pill">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>Placed at Goldman Sachs</span>
                  </div>
                </div>
                <div class="story-content-col">
                  <div class="story-quote-mark">“</div>
                  <h3 class="story-student-name">Siddharth Joshi</h3>
                  <div class="story-outcome-badge">Quantitative Analyst • Global Markets Division</div>
                  <blockquote class="story-quote">
                    "Arjun Nair's breakdown of quantitative market dilemmas and analytical speed tests made all the difference. He prepared me for technical rounds that standard university curriculums never touch. I entered my Goldman Sachs superday completely at ease."
                  </blockquote>
                  <div class="story-meta-row">
                    <span class="story-meta-item"><i class="bi bi-person-badge"></i> Related Coach: <strong>Arjun Nair</strong></span>
                    <span class="story-meta-item"><i class="bi bi-mortarboard"></i> Related Program: <strong>Career Strategy & Interview Prep</strong></span>
                  </div>
                </div>
              </div>
            </article>

          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 04 – EXPLORE OUR PROGRAMS (FOUR PROGRAM CARDS WITH URL PARAMS)
       ======================================================================== -->
  <section class="coaches-programs-section section-spacing" id="programs-overview">
    <div class="cs-container">
      
      <div class="section-header text-center cs-reveal">
        <div class="eyebrow-pill terracotta-variant">
          <span class="pill-dot"></span>
          <span>SPECIALIZED CURRICULA</span>
        </div>
        <h2 class="section-title">
          Explore Our <span class="serif-accent">Programs.</span>
        </h2>
        <p class="section-subtitle mx-auto">
          Tailored learning tracks engineered with industry hiring partners to deliver measurable mastery, verified portfolio proof, and career elevation.
        </p>
      </div>

      <div class="four-programs-grid cs-reveal delay-1">
        
        <!-- Program 1: Full Stack Development -->
        <article class="program-quad-card">
          <div class="program-card-media">
            <img src="assets/images/learning-path-skills.jpg" alt="Full Stack Development Track" class="program-card-img">
            <span class="program-category-badge"><i class="bi bi-code-slash"></i> Technical Track</span>
          </div>
          <div class="program-card-body">
            <div class="program-track-meta">
              <span class="meta-duration"><i class="bi bi-clock-history"></i> 12 Weeks</span>
              <span class="meta-level"><i class="bi bi-bar-chart"></i> All Levels</span>
            </div>
            <h3 class="program-quad-title">Full Stack Development</h3>
            <p class="program-quad-desc">Master modern enterprise web architecture, frontend component systems, microservices, database scaling, and production cloud deployment.</p>
            <div class="program-coach-link-chip">
              <i class="bi bi-person-check-fill"></i>
              <span>Featured Coach: <strong>Marcus Vance</strong></span>
            </div>
            <div class="program-card-action mt-auto">
              <a href="program-detail.html?slug=skill-development-accelerator&program=full-stack-development&coach=Marcus+Vance" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                <span>View Program</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Program 2: Interview Preparation -->
        <article class="program-quad-card">
          <div class="program-card-media">
            <img src="assets/images/mock-interview-session.jpg" alt="Interview Preparation Track" class="program-card-img">
            <span class="program-category-badge"><i class="bi bi-chat-square-text"></i> Mastery Track</span>
          </div>
          <div class="program-card-body">
            <div class="program-track-meta">
              <span class="meta-duration"><i class="bi bi-clock-history"></i> 6 Weeks</span>
              <span class="meta-level"><i class="bi bi-bar-chart"></i> Intensive</span>
            </div>
            <h3 class="program-quad-title">Interview Preparation</h3>
            <p class="program-quad-desc">Realistic mock interview drills, bar-raiser situational questions, STAR behavioral frameworks, and live pressure simulation with former hiring managers.</p>
            <div class="program-coach-link-chip">
              <i class="bi bi-person-check-fill"></i>
              <span>Featured Coach: <strong>Dr. Sarah Jenkins</strong></span>
            </div>
            <div class="program-card-action mt-auto">
              <a href="program-detail.html?slug=interview-mastery-coaching&program=interview-preparation&coach=Dr.+Sarah+Jenkins" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                <span>View Program</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Program 3: Career Strategy -->
        <article class="program-quad-card">
          <div class="program-card-media">
            <img src="assets/images/learning-path-direction.jpg" alt="Career Strategy Track" class="program-card-img">
            <span class="program-category-badge"><i class="bi bi-compass"></i> Foundation Track</span>
          </div>
          <div class="program-card-body">
            <div class="program-track-meta">
              <span class="meta-duration"><i class="bi bi-clock-history"></i> 4–6 Weeks</span>
              <span class="meta-level"><i class="bi bi-bar-chart"></i> 1-on-1 Strategic</span>
            </div>
            <h3 class="program-quad-title">Career Strategy</h3>
            <p class="program-quad-desc">Deep diagnostic cognitive mapping, degree-to-market alignment, targeted industry roadmap planning, and ATS resume engineering.</p>
            <div class="program-coach-link-chip">
              <i class="bi bi-person-check-fill"></i>
              <span>Featured Coach: <strong>Elena Rostova</strong></span>
            </div>
            <div class="program-card-action mt-auto">
              <a href="program-detail.html?slug=career-direction-counselling&program=career-strategy&coach=Elena+Rostova" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                <span>View Program</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

        <!-- Program 4: Skill Development -->
        <article class="program-quad-card">
          <div class="program-card-media">
            <img src="assets/images/resume-mockup-showcase.jpg" alt="Skill Development Track" class="program-card-img">
            <span class="program-category-badge"><i class="bi bi-lightning-charge"></i> Accelerator Track</span>
          </div>
          <div class="program-card-body">
            <div class="program-track-meta">
              <span class="meta-duration"><i class="bi bi-clock-history"></i> 8 Weeks</span>
              <span class="meta-level"><i class="bi bi-bar-chart"></i> Hands-on</span>
            </div>
            <h3 class="program-quad-title">Skill Development</h3>
            <p class="program-quad-desc">High-leverage meta-skills tech panels prioritize: product sense, agile sprint execution, cross-functional communication, and commercial fluency.</p>
            <div class="program-coach-link-chip">
              <i class="bi bi-person-check-fill"></i>
              <span>Featured Coach: <strong>Priya Sharma</strong></span>
            </div>
            <div class="program-card-action mt-auto">
              <a href="program-detail.html?slug=skill-development-accelerator&program=skill-development&coach=Priya+Sharma" class="cs-btn cs-btn-terracotta cs-btn-sm w-100">
                <span>View Program</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </article>

      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 05 – FINAL CTA (READY TO START YOUR CAREER JOURNEY?)
       ======================================================================== -->
  <section class="coaches-final-cta-section" id="coaches-final-cta">
    <div class="cs-container">
      <div class="coaches-final-cta-card text-center cs-reveal">
        
        <div class="eyebrow-pill amber-variant mb-3">
          <span class="pill-dot"></span>
          <span>TAKE YOUR NEXT STEP</span>
        </div>

        <h2 class="final-cta-heading">
          Ready to Start Your Career Journey?
        </h2>

        <p class="final-cta-lead">
          Connect directly with our dedicated advisory team. We'll explore your career goals, recommend the ideal program track, and match you with the right mentor.
        </p>

        <div class="final-cta-buttons-wrap">
          <a href="contact.html" class="cs-btn cs-btn-outline final-cta-btn">
            <span>Contact Us</span>
            <i class="bi bi-chat-dots ms-1"></i>
          </a>
          <a href="contact.html#contact-form" class="cs-btn cs-btn-terracotta final-cta-btn">
            <span>Book a Consultation</span>
            <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>

        <div class="final-cta-trust-note">
          <i class="bi bi-shield-check me-1"></i>
          <span>100% Confidential Guidance • 24-Hour Advisor Response • No Hidden Commitments</span>
        </div>

      </div>
    </div>
  </section>

  <!-- ========================================================================
       GLOBAL FOOTER
       ======================================================================== -->
  <footer class="cs-footer">
    <div class="cs-container">
      <div class="footer-top-grid">
        <div class="footer-brand-col">
          <a href="index.html" class="brand-identity footer-brand">
            <div class="brand-emblem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19h4v-3h4v-3h4v-3h4"></path>
                <circle cx="20" cy="7" r="2" fill="#E9A847"></circle>
              </svg>
            </div>
            <div class="brand-text-wrap">
              <span class="brand-name">Career<span>Spring</span></span>
              <span class="brand-tagline">Guiding Ambition. Building Futures.</span>
            </div>
          </a>
          <p class="footer-brand-desc">
            An elevated career architecture and mentorship firm empowering students, graduates, and executives with actionable career positioning.
          </p>
          <div class="footer-social-links">
            <a href="#" aria-label="LinkedIn" class="social-icon-btn"><i class="bi bi-linkedin"></i></a>
            <a href="#" aria-label="Twitter" class="social-icon-btn"><i class="bi bi-twitter-x"></i></a>
            <a href="#" aria-label="Instagram" class="social-icon-btn"><i class="bi bi-instagram"></i></a>
            <a href="#" aria-label="YouTube" class="social-icon-btn"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <div class="footer-links-col">
          <h4 class="footer-heading">Navigation</h4>
          <ul class="footer-nav-list">
            <li><a href="index.html">Home</a></li>
            <li><a href="home-2.html">Home 2</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="programs.html">Programs</a></li>
            <li><a href="coaches.html">Coaches</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="blog.html">Journal</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>

        <div class="footer-links-col">
          <h4 class="footer-heading">Coaching Areas</h4>
          <ul class="footer-nav-list">
            <li><a href="service-detail.html?service=executive-career-coaching">Executive Coaching</a></li>
            <li><a href="service-detail.html?service=interview-preparation">Interview Mastery</a></li>
            <li><a href="service-detail.html?service=resume-personal-branding">Resume Engineering</a></li>
            <li><a href="service-detail.html?service=professional-development">Leadership Transition</a></li>
            <li><a href="service-detail.html?service=career-planning-guidance">Campus-to-Corporate</a></li>
          </ul>
        </div>

        <div class="footer-contact-col">
          <h4 class="footer-heading">Advisory Offices</h4>
          <ul class="footer-contact-list">
            <li><i class="bi bi-geo-alt-fill"></i> <span>Level 38, Marina Bay Financial Centre, Singapore</span></li>
            <li><i class="bi bi-geo-alt-fill"></i> <span>100 Bishopsgate, London EC2N 4AG, UK</span></li>
            <li><i class="bi bi-envelope-fill"></i> <span>advisory@careerspring.org</span></li>
            <li><i class="bi bi-telephone-fill"></i> <span>+44 (0) 20 7946 0920</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom-bar">
        <div class="footer-copyright">
          © 2026 CareerSpring Global Ltd. All rights reserved.
        </div>
        <div class="footer-legal-links">
          <a href="#">Privacy Policy</a>
          <span class="divider">•</span>
          <a href="#">Terms of Service</a>
          <span class="divider">•</span>
          <a href="#">Cookie Preferences</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- ========================================================================
       SHARED CONSULTATION MODAL
       ======================================================================== -->
  <div class="cs-modal-backdrop" id="consultation-modal" aria-hidden="true">
    <div class="cs-modal-dialog">
      <div class="cs-modal-content">
        <button class="cs-modal-close" aria-label="Close Modal" data-close-modal>&times;</button>
        <div class="cs-modal-header text-center">
          <div class="eyebrow-pill terracotta-variant mb-2">
            <span class="pill-dot"></span>
            <span>1-ON-1 CAREER CONSULTATION</span>
          </div>
          <h3 class="cs-modal-title">Schedule Your Mentor Session</h3>
          <p class="cs-modal-subtitle">Meet with a CareerSpring senior advisor for a 30-minute tailored career roadmap review.</p>
        </div>

        <form class="cs-modal-form" id="consultation-form">
          <div class="row g-3">
            <div class="col-md-6">
              <label for="consult-name" class="form-label">Full Name *</label>
              <input type="text" id="consult-name" class="cs-form-input" placeholder="e.g. Alexandra Reed" required>
            </div>
            <div class="col-md-6">
              <label for="consult-email" class="form-label">Email Address *</label>
              <input type="email" id="consult-email" class="cs-form-input" placeholder="e.g. alexandra@example.com" required>
            </div>
            <div class="col-md-6">
              <label for="consult-service" class="form-label">Requested Coach / Area *</label>
              <select id="consult-service" class="cs-form-select" required>
                <option value="" disabled selected>Select Mentor or Domain...</option>
                <option value="Elena Rostova">Elena Rostova – Executive Strategy</option>
                <option value="Marcus Vance">Marcus Vance – Tech & System Design</option>
                <option value="Priya Sharma">Priya Sharma – Product Leadership</option>
                <option value="David Thorne">David Thorne – Campus & Graduate</option>
                <option value="Dr. Sarah Jenkins">Dr. Sarah Jenkins – Behavioral Presence</option>
                <option value="Arjun Nair">Arjun Nair – Consulting & Finance</option>
                <option value="General Match">Best Available Mentor Match</option>
              </select>
            </div>
            <div class="col-md-6">
              <label for="consult-timeframe" class="form-label">Preferred Session Time *</label>
              <select id="consult-timeframe" class="cs-form-select" required>
                <option value="This Week">This Week (Urgent)</option>
                <option value="Next 2 Weeks">Within Next 2 Weeks</option>
                <option value="Weekend Slot">Weekend Slot</option>
              </select>
            </div>
            <div class="col-12">
              <label for="consult-notes" class="form-label">Your Immediate Career Goal or Challenge</label>
              <textarea id="consult-notes" class="cs-form-input" rows="3" placeholder="Tell us about the role, interviews, or transition you are targeting..."></textarea>
            </div>
          </div>
          <div class="cs-modal-actions mt-4 text-center">
            <button type="submit" class="cs-btn cs-btn-terracotta w-100">
              <span>Confirm Mentorship Request</span>
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </form>

        <div class="booking-success-message" id="modal-booking-success">
          <div class="success-check-icon"><i class="bi bi-check2"></i></div>
          <h3 style="font-size: 1.6rem; font-weight: 700; margin-bottom: 0.6rem; color: var(--text-primary);">Consultation Reserved</h3>
          <p style="font-size: 1rem; color: var(--text-secondary); max-width: 440px; margin: 0 auto 1.8rem;">
            Thank you. Your consultation request has been received. Your matched mentor will reach out within 24 hours.
          </p>
          <button class="cs-btn cs-btn-terracotta cs-btn-sm" data-close-modal>
            <span>Return to Coaches</span>
          </button>
        </div>

      </div>
    </div>
  </div>

  <!-- Shared Global Scripts -->
  <script src="js/theme.js"></script>
  <script src="js/rtl.js"></script>
  <script src="js/script.js"></script>
  <!-- Dedicated Coaches Page Script -->
  <script src="js/coaches.js"></script>
</body>
</html>
`;

const updatedHtml = heroPart + sections2Onwards;
fs.writeFileSync('coaches.html', updatedHtml, 'utf8');
console.log('Successfully updated coaches.html preserving Section 01 Hero completely');
