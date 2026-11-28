const fs = require('fs');

console.log('Building complete enhanced coaches.html, css/coaches.css, and js/coaches.js...');

// ============================================================================
// 1. GENERATE COACHES.HTML
// ============================================================================
const coachesHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Career Coaches & Mentors | CareerSpring Guiding Ambition, Shaping Real Careers</title>
  <meta name="description"
    content="Meet CareerSpring's seasoned career coaches, executive advisors, and student mentorship faculty. 1-on-1 strategic guidance from assessment to placement.">

  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml"
    href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M6 24L12 18L18 22L26 8' stroke='%23C65D3B' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M19 8H26V15' stroke='%23C65D3B' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/><circle cx='6' cy='24' r='2.5' fill='%23C65D3B'/></svg>">

  <!-- Google Fonts: DM Serif Display & Manrope -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap"
    rel="stylesheet">

  <!-- Bootstrap 5 CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- Bootstrap Icons -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

  <!-- Core Brand Stylesheets -->
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/responsive.css">
  <!-- Dedicated Coaches Stylesheet -->
  <link rel="stylesheet" href="css/coaches.css">
</head>

<body class="coaches-page-body">

  <!-- ========================================================================
       GLOBAL NAVBAR (CAREERSPRING HEADER)
       ======================================================================== -->
  <header class="cs-navbar" id="main-navbar">
    <div class="cs-container cs-navbar-inner">
      <!-- Left: Brand Logo & Tagline -->
      <a href="index.html" class="brand-identity" aria-label="CareerSpring Home">
        <div class="brand-emblem">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
            stroke-linejoin="round">
            <path d="M4 19h4v-3h4v-3h4v-3h4"></path>
            <circle cx="20" cy="7" r="2" fill="#E9A847"></circle>
          </svg>
        </div>
        <div class="brand-text-wrap">
          <span class="brand-name">Career<span>Spring</span></span>
          <span class="brand-tagline">Guiding Ambition. Building Futures.</span>
        </div>
      </a>

      <!-- Center: 8 Navigation Links -->
      <nav aria-label="Main Navigation">
        <ul class="cs-nav-links">
          <li><a href="index.html" class="cs-nav-link">Home</a></li>
          <li><a href="home-2.html" class="cs-nav-link">Home 2</a></li>
          <li><a href="about.html" class="cs-nav-link">About Us</a></li>
          <li><a href="programs.html" class="cs-nav-link">Programs</a></li>
          <li><a href="coaches.html" class="cs-nav-link active" aria-current="page">Coaches</a></li>
          <li><a href="services.html" class="cs-nav-link">Service</a></li>
          <li><a href="blog.html" class="cs-nav-link">Blog</a></li>
          <li><a href="contact.html" class="cs-nav-link">Contact</a></li>
        </ul>
      </nav>

      <!-- Right: Controls & Consultation CTA -->
      <div class="cs-nav-actions">
        <!-- RTL Toggle -->
        <button class="ctrl-btn-pill" id="rtl-toggle-btn" title="Toggle RTL / LTR Direction"
          aria-label="Toggle Direction">
          <i class="bi bi-translate"></i>
          <span id="rtl-toggle-label">RTL</span>
        </button>

        <!-- Theme Toggle -->
        <button class="theme-toggle-btn" id="theme-toggle-btn" title="Toggle Light / Dark Theme"
          aria-label="Toggle Theme">
          <span id="theme-toggle-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </span>
        </button>

        <!-- Consultation CTA Button -->
        <button class="cs-btn cs-btn-terracotta cs-btn-sm" data-open-modal="consultation">
          <span>Book a Consultation</span>
          <i class="bi bi-arrow-right"></i>
        </button>

        <!-- Mobile Hamburger Toggle -->
        <button class="cs-mobile-toggle" aria-label="Toggle Navigation Menu" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- ========================================================================
       SECTION 01: HERO – MEET THE MINDS BEHIND YOUR SUCCESS
       (New Visual Direction: Large central mentor portrait, asymmetric heading,
        overlapping portraits, floating expertise labels, decorative amber elements)
       ======================================================================== -->
  <section class="coaches-hero-section" id="hero">
    <!-- Decorative background elements -->
    <div class="coaches-corner-shape top-left" aria-hidden="true"></div>
    <div class="coaches-corner-shape bottom-left" aria-hidden="true"></div>
    <div class="coaches-corner-shape bottom-right" aria-hidden="true"></div>
    <div class="coaches-dot-grid top-right" aria-hidden="true"></div>
    <div class="coaches-dot-grid bottom-left" aria-hidden="true"></div>

    <div class="cs-container">
      <div class="coaches-hero-grid">

        <!-- Left Column: Asymmetrical Typography & Action -->
        <div class="coaches-hero-content">
          <!-- Eyebrow Pill with Amber Glow -->
          <div class="eyebrow-pill coaches-eyebrow mb-3">
            <i class="bi bi-stars text-amber"></i>
            <span>Meet the Minds Behind Your Success</span>
          </div>

          <!-- Asymmetric Hero Heading -->
          <h1 class="coaches-hero-title">
            Guiding Ambition,<br>
            <span class="serif-accent">Shaping Real Careers</span>
          </h1>

          <p class="coaches-hero-lead">
            Direct 1-on-1 mentorship from verified senior engineering directors, VP of product, and talent executives
            across global top-tier firms. Accelerate your career trajectory with leaders who actively hire and build today.
          </p>

          <!-- CTAs -->
          <div class="coaches-hero-actions">
            <a href="#coaches-roster" class="cs-btn cs-btn-terracotta coaches-hero-journey-btn">
              <span>Explore Our Coaches</span>
              <i class="bi bi-arrow-down-right"></i>
            </a>
            <a href="#coaching-expertise" class="cs-btn cs-btn-outline">
              <span>Our Specialisations</span>
              <i class="bi bi-compass"></i>
            </a>
          </div>

          <!-- Trust Badges Bar -->
          <div class="coaches-hero-trust-bar">
            <div class="hero-trust-item">
              <span class="trust-metric">4.9/5</span>
              <span class="trust-label">Senior Mentor Rating</span>
            </div>
            <div class="trust-divider"></div>
            <div class="hero-trust-item">
              <span class="trust-metric">94%</span>
              <span class="trust-label">Offer Placement Rate</span>
            </div>
            <div class="trust-divider"></div>
            <div class="hero-trust-item">
              <span class="trust-metric">10k+</span>
              <span class="trust-label">Students Guided</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Central Mentor Portrait Showcase with Overlapping Portraits & Floating Badges -->
        <div class="coaches-hero-showcase">
          <!-- Ambient Amber Aura -->
          <div class="coaches-sun-backdrop" aria-hidden="true"></div>

          <!-- Central Stage with Smiling Indian Professional -->
          <div class="coaches-portrait-stage">
            <div class="coaches-center-figure-wrapper">
              <img src="assets/images/Smiling Indian Professional with Laptop.png"
                alt="Senior Faculty Lead - CareerSpring Coaches"
                class="coaches-center-person-img" loading="eager">
            </div>

            <!-- Overlapping Smaller Mentor Portrait 1: Elena Rostova (Top Left) -->
            <div class="overlap-mentor-card overlap-mentor-1">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80"
                alt="Elena Rostova" class="overlap-mentor-avatar">
              <div class="overlap-mentor-info">
                <span class="overlap-mentor-name">Elena Rostova</span>
                <span class="overlap-mentor-title">Head of Strategy</span>
              </div>
            </div>

            <!-- Overlapping Smaller Mentor Portrait 2: Marcus Vance (Bottom Right) -->
            <div class="overlap-mentor-card overlap-mentor-2">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80"
                alt="Marcus Vance" class="overlap-mentor-avatar">
              <div class="overlap-mentor-info">
                <span class="overlap-mentor-name">Marcus Vance</span>
                <span class="overlap-mentor-title">Dir. Tech Coaching</span>
              </div>
            </div>

            <!-- Overlapping Smaller Mentor Portrait 3: Priya Sharma (Mid Right) -->
            <div class="overlap-mentor-card overlap-mentor-3">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80"
                alt="Priya Sharma" class="overlap-mentor-avatar">
              <div class="overlap-mentor-info">
                <span class="overlap-mentor-name">Priya Sharma</span>
                <span class="overlap-mentor-title">VP Product Sense</span>
              </div>
            </div>

            <!-- Floating Expertise Labels -->
            <div class="floating-expertise-badge badge-top-right">
              <i class="bi bi-patch-check-fill text-terracotta"></i>
              <span>100% Verified Faculty</span>
            </div>

            <div class="floating-expertise-badge badge-mid-left">
              <i class="bi bi-award-fill text-amber"></i>
              <span>14+ Yrs Avg Leadership</span>
            </div>

            <div class="floating-expertise-badge badge-bottom-left">
              <i class="bi bi-briefcase-fill text-terracotta"></i>
              <span>C-Suite & Tier-1 Alumni</span>
            </div>

            <!-- Small Decorative Amber Ring Accents -->
            <div class="amber-glow-dot dot-1" aria-hidden="true"></div>
            <div class="amber-glow-dot dot-2" aria-hidden="true"></div>
            <div class="amber-glow-dot dot-3" aria-hidden="true"></div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ========================================================================
       SECTION 02: COACHING EXPERTISE – DIFFERENT MINDS, ONE MISSION
       (Horizontal Expertise Ribbon with 4 specialisations, expandable on hover)
       ======================================================================== -->
  <section class="coaches-expertise-section section-spacing" id="coaching-expertise">
    <div class="cs-container">
      <div class="text-center max-w-750 mx-auto mb-5">
        <div class="eyebrow-pill sage-variant mb-2">
          <span class="pill-dot"></span>
          <span>COACHING EXPERTISE</span>
        </div>
        <h2 class="section-title">
          Different Minds,<br>
          <span class="serif-accent">One Shared Mission.</span>
        </h2>
        <p class="section-lead-muted">
          Our multidisciplinary faculty bridges foundational readiness with elite executive positioning across four core advisory specialisations.
        </p>
      </div>

      <!-- Horizontal Expertise Ribbon (Expandable on hover) -->
      <div class="expertise-horizontal-ribbon" role="region" aria-label="Coaching Specialisations">
        
        <!-- Specialisation 1: Career Strategy -->
        <div class="expertise-ribbon-item active" tabindex="0">
          <div class="ribbon-index">01</div>
          <div class="ribbon-header-row">
            <div class="ribbon-icon-wrap">
              <i class="bi bi-compass"></i>
            </div>
            <h3 class="ribbon-title">Career Strategy</h3>
          </div>
          <div class="ribbon-tagline">Roadmap Architecture & Executive Positioning</div>
          <div class="ribbon-expandable-content">
            <p>
              Tailored career trajectory blueprints, target company mapping, compensation negotiation playbooks, and breaking through mid-career plateaus.
            </p>
            <div class="ribbon-deliverables">
              <span><i class="bi bi-check2"></i> 1-on-1 Strategic Audit</span>
              <span><i class="bi bi-check2"></i> Target Firm Mapping</span>
              <span><i class="bi bi-check2"></i> Salary Benchmarking</span>
            </div>
          </div>
          <div class="ribbon-accent-line"></div>
        </div>

        <!-- Specialisation 2: Interview Mastery -->
        <div class="expertise-ribbon-item" tabindex="0">
          <div class="ribbon-index">02</div>
          <div class="ribbon-header-row">
            <div class="ribbon-icon-wrap">
              <i class="bi bi-chat-square-quote"></i>
            </div>
            <h3 class="ribbon-title">Interview Mastery</h3>
          </div>
          <div class="ribbon-tagline">High-Stakes Technical & Behavioral Loops</div>
          <div class="ribbon-expandable-content">
            <p>
              Rigorous mock simulations covering distributed system design, live coding drills, behavioral storytelling loops, and C-level panel defense.
            </p>
            <div class="ribbon-deliverables">
              <span><i class="bi bi-check2"></i> Live Technical Mocks</span>
              <span><i class="bi bi-check2"></i> System Architecture Loops</span>
              <span><i class="bi bi-check2"></i> Behavioral Frameworks</span>
            </div>
          </div>
          <div class="ribbon-accent-line"></div>
        </div>

        <!-- Specialisation 3: Resume Development -->
        <div class="expertise-ribbon-item" tabindex="0">
          <div class="ribbon-index">03</div>
          <div class="ribbon-header-row">
            <div class="ribbon-icon-wrap">
              <i class="bi bi-file-earmark-person"></i>
            </div>
            <h3 class="ribbon-title">Resume Development</h3>
          </div>
          <div class="ribbon-tagline">ATS Optimization & Quantified Framing</div>
          <div class="ribbon-expandable-content">
            <p>
              ATS-proof document engineering, metric-driven impact framing, executive biography crafting, and high-visibility LinkedIn profile calibration.
            </p>
            <div class="ribbon-deliverables">
              <span><i class="bi bi-check2"></i> Recruiter-Grade Formatting</span>
              <span><i class="bi bi-check2"></i> Quantified Impact Bullets</span>
              <span><i class="bi bi-check2"></i> Executive Narrative</span>
            </div>
          </div>
          <div class="ribbon-accent-line"></div>
        </div>

        <!-- Specialisation 4: Leadership Growth -->
        <div class="expertise-ribbon-item" tabindex="0">
          <div class="ribbon-index">04</div>
          <div class="ribbon-header-row">
            <div class="ribbon-icon-wrap">
              <i class="bi bi-graph-up-arrow"></i>
            </div>
            <h3 class="ribbon-title">Leadership Growth</h3>
          </div>
          <div class="ribbon-tagline">Executive Presence & Stakeholder Influence</div>
          <div class="ribbon-expandable-content">
            <p>
              Cross-functional influence, stakeholder diplomacy, engineering management coaching, and steering high-visibility organizational initiatives.
            </p>
            <div class="ribbon-deliverables">
              <span><i class="bi bi-check2"></i> Executive Presence</span>
              <span><i class="bi bi-check2"></i> Stakeholder Alignment</span>
              <span><i class="bi bi-check2"></i> Management Transition</span>
            </div>
          </div>
          <div class="ribbon-accent-line"></div>
        </div>

      </div>
    </div>
  </section>

  <!-- ========================================================================
       SECTION 03: MEET OUR COACHES – THE PEOPLE BEHIND THE GUIDANCE
       (Premium Coach Gallery with 4-card desktop layout & carousel navigation,
        large prominent portrait photography, View Profile & View Programs)
       ======================================================================== -->
  <section class="coaches-roster-section section-spacing" id="coaches-roster">
    <div class="cs-container">

      <!-- Header & Carousel Controls -->
      <div class="coaches-section-header">
        <div>
          <div class="eyebrow-pill amber-variant mb-2">
            <span class="pill-dot"></span>
            <span>MEET OUR COACHES</span>
          </div>
          <h2 class="section-title">
            The People Behind the Guidance.<br>
            <span class="serif-accent">Guiding You with Proven Industry Mastery.</span>
          </h2>
          <p class="section-lead-muted">
            Every CareerSpring coach is a verified senior leader with over a decade of real hiring, engineering, and leadership experience across top global firms.
          </p>
        </div>

        <!-- Carousel Navigation Controls -->
        <div class="coaches-carousel-controls">
          <div class="coaches-indicator-badge" id="coach-slide-indicator">Viewing Mentors 1–4 of 8</div>
          <div class="carousel-nav-arrows">
            <button class="nav-arrow-btn" id="coach-prev-btn" aria-label="Previous Mentors" disabled>
              <i class="bi bi-arrow-left"></i>
            </button>
            <button class="nav-arrow-btn" id="coach-next-btn" aria-label="Next Mentors">
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 4-Card Desktop Carousel Viewport -->
      <div class="coach-carousel-viewport" id="coach-viewport">
        <div class="coach-carousel-track" id="coach-track">

          <!-- Coach 1: Elena Rostova -->
          <div class="coach-profile-card" data-coach-id="elena-rostova">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Elena Rostova - Head of Career Strategy" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>14+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Elena Rostova</h3>
              <div class="coach-designation">Head of Career Strategy & Executive Search</div>
              <p class="coach-summary">
                Former Global Talent Partner placing 500+ leaders into Fortune 100 firms. Specialises in high-stakes career transitions.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Career Strategy</span>
                <span class="tag-pill">Executive Search</span>
                <span class="tag-pill">C-Suite</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="elena">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=career-strategy" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 2: Marcus Vance -->
          <div class="coach-profile-card" data-coach-id="marcus-vance">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                alt="Marcus Vance - Director of Technical Coaching" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>12+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Marcus Vance</h3>
              <div class="coach-designation">Director of Technical & System Design Coaching</div>
              <p class="coach-summary">
                Principal Engineer & ex-FAANG hiring panel chair. Mentors engineers through complex distributed system design and coding loops.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Interview Prep</span>
                <span class="tag-pill">System Design</span>
                <span class="tag-pill">Full Stack</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="marcus">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=full-stack-development" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 3: Priya Sharma -->
          <div class="coach-profile-card" data-coach-id="priya-sharma">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
                alt="Priya Sharma - VP Product Mentorship" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>11+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Priya Sharma</h3>
              <div class="coach-designation">VP Product Mentorship & Product Sense Lead</div>
              <p class="coach-summary">
                Scale-up product director and founder mentor. Focuses on product execution, metric design, and strategic career acceleration.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Product Strategy</span>
                <span class="tag-pill">Skill Development</span>
                <span class="tag-pill">Tech Stacks</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="priya">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=skill-development" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 4: David Thorne -->
          <div class="coach-profile-card" data-coach-id="david-thorne">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"
                alt="David Thorne - Lead Early-Career Specialist" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>10+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">David Thorne</h3>
              <div class="coach-designation">Lead Early-Career & Placement Specialist</div>
              <p class="coach-summary">
                Corporate campus recruiting director. Bridges university curriculum with immediate enterprise employment requirements.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Campus Hiring</span>
                <span class="tag-pill">Resume Strategy</span>
                <span class="tag-pill">Fresh Grads</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="david">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=interview-preparation" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 5: Dr. Sarah Jenkins -->
          <div class="coach-profile-card" data-coach-id="sarah-jenkins">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80"
                alt="Dr. Sarah Jenkins - Director of AI & Research" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>15+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Dr. Sarah Jenkins</h3>
              <div class="coach-designation">Director of AI Research & Machine Learning Advisory</div>
              <p class="coach-summary">
                PhD in Computer Science, leading GenAI strategy and enterprise machine learning implementations across Silicon Valley firms.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Artificial Intelligence</span>
                <span class="tag-pill">Deep Learning</span>
                <span class="tag-pill">MLOps</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="sarah">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=skill-development" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 6: Rajesh Kumar -->
          <div class="coach-profile-card" data-coach-id="rajesh-kumar">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Rajesh Kumar - Principal Cloud Architect" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>13+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Rajesh Kumar</h3>
              <div class="coach-designation">Principal Cloud Architect & Distributed Systems Lead</div>
              <p class="coach-summary">
                Multi-cloud certified architect architecting resilience for global fintech systems processing billions in daily volume.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Cloud Architecture</span>
                <span class="tag-pill">AWS / GCP</span>
                <span class="tag-pill">DevOps</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="rajesh">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=full-stack-development" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 7: Maya Lin -->
          <div class="coach-profile-card" data-coach-id="maya-lin">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="Maya Lin - VP Design Systems" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>12+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Maya Lin</h3>
              <div class="coach-designation">VP Design Systems & Product Experience</div>
              <p class="coach-summary">
                Former Design Director at global design consultancies. Specialises in design leadership, portfolio defense, and UX architecture.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Design Leadership</span>
                <span class="tag-pill">Product UX</span>
                <span class="tag-pill">Portfolio Prep</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="maya">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=skill-development" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Coach 8: Alex Mercer -->
          <div class="coach-profile-card" data-coach-id="alex-mercer">
            <div class="coach-card-media">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
                alt="Alex Mercer - FinTech VP" class="coach-img" loading="lazy">
              <div class="coach-badge-exp">
                <i class="bi bi-award-fill"></i>
                <span>14+ Years Exp</span>
              </div>
              <div class="coach-media-gradient"></div>
            </div>
            <div class="coach-card-body">
              <h3 class="coach-name">Alex Mercer</h3>
              <div class="coach-designation">FinTech VP & Algorithmic Systems Mentor</div>
              <p class="coach-summary">
                Wall Street quant and algorithmic trading systems lead. Coaches high-performing talent into Tier-1 quantitative and investment firms.
              </p>
              <div class="coach-specialisation-tags">
                <span class="tag-pill">Quantitative</span>
                <span class="tag-pill">High Frequency</span>
                <span class="tag-pill">FinTech</span>
              </div>
              <div class="coach-card-footer">
                <button class="cs-btn cs-btn-sm cs-btn-outline-terracotta btn-open-profile" data-coach="alex">
                  <span>View Profile</span>
                  <i class="bi bi-person-badge"></i>
                </button>
                <a href="program-detail.html?slug=career-strategy" class="cs-btn cs-btn-sm cs-btn-terracotta">
                  <span>View Programs</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 04: THE MENTORSHIP DIFFERENCE – EXPERIENCE MEETS AMBITION
       (Full-Width Deep Navy Section, Large Mentoring Session Photo,
        Oversized Highlighted Statement with 3 Focal Distinctions)
       ======================================================================== -->
  <section class="coaches-difference-section section-spacing bg-deep-navy" id="mentorship-difference">
    <div class="cs-container">
      <div class="row align-items-center g-5">

        <!-- Left Column: Large Mentoring Session Photo with Floating Stats -->
        <div class="col-lg-6">
          <div class="difference-media-stage">
            <div class="difference-img-wrapper">
              <img src="assets/images/Career Mentoring and Growth Session.png"
                alt="1-on-1 Mentorship and Collaborative Growth Session"
                class="difference-main-img" loading="lazy">
            </div>

            <!-- Floating Micro Stat Badge -->
            <div class="difference-floating-card">
              <div class="diff-card-icon">
                <i class="bi bi-shield-check text-terracotta"></i>
              </div>
              <div>
                <div class="diff-card-number">98%</div>
                <div class="diff-card-text">Direct Hiring Panel Calibrated</div>
              </div>
            </div>

            <div class="difference-pill-badge">
              <i class="bi bi-person-video3 me-2 text-amber"></i>
              <span>High-Intensity 1-on-1 Advisory</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Oversized Statement & 3 Integrated Distinction Pillars -->
        <div class="col-lg-6">
          <div class="difference-editorial-content">
            <div class="eyebrow-pill amber-variant mb-3">
              <span class="pill-dot"></span>
              <span>THE MENTORSHIP DIFFERENCE</span>
            </div>

            <h2 class="difference-title">
              Experience Meets Ambition.<br>
              <span class="serif-accent">Results That Reshape Futures.</span>
            </h2>

            <!-- Oversized Highlighted Statement -->
            <blockquote class="oversized-statement">
              "Mentorship at CareerSpring isn't generic advice—it's high-precision execution led by senior leaders who actively sit on hiring committees today."
            </blockquote>

            <!-- Three Integrated Focal Points -->
            <div class="difference-distinctions-list">
              
              <div class="difference-distinction-item">
                <div class="distinction-bullet-icon">
                  <i class="bi bi-person-lines-fill"></i>
                </div>
                <div class="distinction-text">
                  <h4 class="distinction-heading">Personalised Attention</h4>
                  <p class="distinction-desc">
                    1-on-1 strategic focus engineered around your distinct technical stack, domain, and career inflection points. No boilerplate advice or mass lectures.
                  </p>
                </div>
              </div>

              <div class="difference-distinction-item">
                <div class="distinction-bullet-icon">
                  <i class="bi bi-buildings-fill"></i>
                </div>
                <div class="distinction-text">
                  <h4 class="distinction-heading">Real-World Industry Knowledge</h4>
                  <p class="distinction-desc">
                    Unfiltered insider insights on salary tiers, hiring rubric calibrations, and organizational expectations directly from corporate directors.
                  </p>
                </div>
              </div>

              <div class="difference-distinction-item">
                <div class="distinction-bullet-icon">
                  <i class="bi bi-bullseye"></i>
                </div>
                <div class="distinction-text">
                  <h4 class="distinction-heading">Practical Career Strategies</h4>
                  <p class="distinction-desc">
                    Tangible, battle-tested outputs: portfolio refactoring, live whiteboard simulation drills, and executive salary negotiation scripts.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ========================================================================
       SECTION 05: YOUR MENTORSHIP JOURNEY – FROM FIRST MEETING TO CAREER GROWTH
       (Connected Horizontal Journey with continuous curved line & numbered milestones)
       ======================================================================== -->
  <section class="coaches-journey-section section-spacing" id="mentorship-journey">
    <div class="cs-container">

      <div class="text-center max-w-750 mx-auto mb-5">
        <div class="eyebrow-pill sage-variant mb-2">
          <span class="pill-dot"></span>
          <span>YOUR MENTORSHIP JOURNEY</span>
        </div>
        <h2 class="section-title">
          From First Meeting to<br>
          <span class="serif-accent">Sustained Career Growth.</span>
        </h2>
        <p class="section-lead-muted">
          A continuous, calibrated progression engineered to transform your professional capabilities into decisive industry offers.
        </p>
      </div>

      <!-- Connected Horizontal Journey Stage -->
      <div class="journey-horizontal-stage" role="region" aria-label="Mentorship Journey Milestones">
        
        <!-- Continuous Curved SVG Connection Line -->
        <svg class="journey-curved-svg" viewBox="0 0 1140 160" fill="none" xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true">
          <path d="M 60 80 C 200 20, 360 140, 500 80 C 640 20, 800 140, 1080 80"
            stroke="var(--burnt-terracotta, #DE5A34)" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.6" />
        </svg>

        <div class="journey-milestones-grid">

          <!-- Milestone 01: Discover -->
          <div class="journey-milestone-station" tabindex="0">
            <div class="station-node">
              <span class="station-number">01</span>
              <div class="station-icon-halo">
                <i class="bi bi-search"></i>
              </div>
            </div>
            <div class="station-content">
              <div class="station-eyebrow">DIAGNOSTIC</div>
              <h3 class="station-title">Discover</h3>
              <p class="station-desc">
                In-depth assessment of your existing technical background, career inflection points, aspirations, and skill gaps.
              </p>
              <div class="station-tag">Strengths & Gap Audit</div>
            </div>
          </div>

          <!-- Milestone 02: Match -->
          <div class="journey-milestone-station" tabindex="0">
            <div class="station-node">
              <span class="station-number">02</span>
              <div class="station-icon-halo">
                <i class="bi bi-people-fill"></i>
              </div>
            </div>
            <div class="station-content">
              <div class="station-eyebrow">ALIGNMENT</div>
              <h3 class="station-title">Match</h3>
              <p class="station-desc">
                Handpicked pairing with a dedicated industry coach who has achieved the exact executive or engineering role you target.
              </p>
              <div class="station-tag">1-on-1 Faculty Pairing</div>
            </div>
          </div>

          <!-- Milestone 03: Connect -->
          <div class="journey-milestone-station" tabindex="0">
            <div class="station-node">
              <span class="station-number">03</span>
              <div class="station-icon-halo">
                <i class="bi bi-lightning-charge-fill"></i>
              </div>
            </div>
            <div class="station-content">
              <div class="station-eyebrow">EXECUTION</div>
              <h3 class="station-title">Connect</h3>
              <p class="station-desc">
                High-intensity weekly 1-on-1 strategy sessions, live mock interview drills, project reviews, and rigorous feedback loops.
              </p>
              <div class="station-tag">Weekly Mock & Drills</div>
            </div>
          </div>

          <!-- Milestone 04: Transform -->
          <div class="journey-milestone-station" tabindex="0">
            <div class="station-node">
              <span class="station-number">04</span>
              <div class="station-icon-halo">
                <i class="bi bi-trophy-fill"></i>
              </div>
            </div>
            <div class="station-content">
              <div class="station-eyebrow">OUTCOME</div>
              <h3 class="station-title">Transform</h3>
              <p class="station-desc">
                Offer acquisition, executive compensation negotiation, and a tailored 90-day onboarding strategy for immediate dominance.
              </p>
              <div class="station-tag">Offer & Compensation</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 06: VOICES OF GROWTH – STORIES FROM OUR MENTEES
       (Large Editorial Testimonial Design with Candidate Portrait, Quote,
        and Slider Navigation)
       ======================================================================== -->
  <section class="coaches-stories-section section-spacing bg-warm" id="success-stories">
    <div class="cs-container">

      <!-- Section Header with Slider Navigation -->
      <div class="coaches-section-header">
        <div>
          <div class="eyebrow-pill sage-variant mb-2">
            <span class="pill-dot"></span>
            <span>VOICES OF GROWTH</span>
          </div>
          <h2 class="section-title">
            Student Success Stories.<br>
            <span class="serif-accent">Real Careers Transformed.</span>
          </h2>
          <p class="section-lead-muted">
            Read how CareerSpring mentees achieved breakthrough outcomes through targeted 1-on-1 coaching.
          </p>
        </div>

        <div class="coaches-carousel-controls">
          <div class="coaches-indicator-badge" id="story-slide-indicator">Story 1 of 4</div>
          <div class="carousel-nav-arrows">
            <button class="nav-arrow-btn" id="story-prev-btn" aria-label="Previous Success Story" disabled>
              <i class="bi bi-arrow-left"></i>
            </button>
            <button class="nav-arrow-btn" id="story-next-btn" aria-label="Next Success Story">
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Large Editorial Testimonial Carousel Viewport -->
      <div class="stories-carousel-viewport" id="story-viewport">
        <div class="stories-carousel-track" id="story-track">

          <!-- Story 1: Ananya Krishnan -->
          <div class="story-editorial-card">
            <div class="story-card-grid">
              <!-- Left: Candidate Portrait & Outcome Pill -->
              <div class="story-candidate-side">
                <div class="story-avatar-wrap">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                    alt="Ananya Krishnan - Software Engineer at Google" class="story-candidate-img" loading="lazy">
                  <div class="story-outcome-badge">
                    <i class="bi bi-check-circle-fill"></i>
                    <span>Placed at Google (L5 SWE)</span>
                  </div>
                </div>
              </div>

              <!-- Right: Editorial Quote & Mentor Tag -->
              <div class="story-content-side">
                <div class="story-quote-mark">“</div>
                <blockquote class="story-quote-text">
                  Working with Marcus Vance was the single highest-ROI investment of my tech career. His architectural mock interviews and distributed systems drills exposed blind spots I didn't even know I had. Within 6 weeks, I cleared Google's onsite with 'Strong Hire' across all rounds.
                </blockquote>
                <div class="story-author-details">
                  <div class="story-candidate-name">Ananya Krishnan</div>
                  <div class="story-candidate-role">Senior Software Engineer • Google (Former SDE-2)</div>
                  <div class="story-mentor-attribution">
                    <span class="attr-label">Mentor:</span>
                    <span class="attr-coach">Marcus Vance</span>
                    <span class="attr-divider">•</span>
                    <span class="attr-program">Full Stack Development Program</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Story 2: Rohan Mehrotra -->
          <div class="story-editorial-card">
            <div class="story-card-grid">
              <div class="story-candidate-side">
                <div class="story-avatar-wrap">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                    alt="Rohan Mehrotra - Director of Product at Razorpay" class="story-candidate-img" loading="lazy">
                  <div class="story-outcome-badge">
                    <i class="bi bi-check-circle-fill"></i>
                    <span>Promoted to Director of Product</span>
                  </div>
                </div>
              </div>

              <div class="story-content-side">
                <div class="story-quote-mark">“</div>
                <blockquote class="story-quote-text">
                  Elena Rostova redefined how I view executive narrative and compensation negotiation. Her guidance on C-suite stakeholder alignment gave me the exact tools needed to jump from Lead PM to Director. Plus, her salary negotiation script secured an additional 45% on my initial offer.
                </blockquote>
                <div class="story-author-details">
                  <div class="story-candidate-name">Rohan Mehrotra</div>
                  <div class="story-candidate-role">Director of Product • Razorpay</div>
                  <div class="story-mentor-attribution">
                    <span class="attr-label">Mentor:</span>
                    <span class="attr-coach">Elena Rostova</span>
                    <span class="attr-divider">•</span>
                    <span class="attr-program">Career Strategy Program</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Story 3: Vikram Sengupta -->
          <div class="story-editorial-card">
            <div class="story-card-grid">
              <div class="story-candidate-side">
                <div class="story-avatar-wrap">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
                    alt="Vikram Sengupta - Software Engineer at Microsoft" class="story-candidate-img" loading="lazy">
                  <div class="story-outcome-badge">
                    <i class="bi bi-check-circle-fill"></i>
                    <span>Transitioned: QA to Microsoft SDE</span>
                  </div>
                </div>
              </div>

              <div class="story-content-side">
                <div class="story-quote-mark">“</div>
                <blockquote class="story-quote-text">
                  Breaking into tier-1 software engineering seemed impossible from a testing background. Priya and Marcus built a tailored 90-day roadmap focused strictly on high-yield full stack patterns. The mock interviews simulated the pressure so well that the real Microsoft loop felt easy.
                </blockquote>
                <div class="story-author-details">
                  <div class="story-candidate-name">Vikram Sengupta</div>
                  <div class="story-candidate-role">Software Engineer • Microsoft</div>
                  <div class="story-mentor-attribution">
                    <span class="attr-label">Mentor:</span>
                    <span class="attr-coach">Priya Sharma</span>
                    <span class="attr-divider">•</span>
                    <span class="attr-program">Skill Development Program</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Story 4: Sneha Patel -->
          <div class="story-editorial-card">
            <div class="story-card-grid">
              <div class="story-candidate-side">
                <div class="story-avatar-wrap">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                    alt="Sneha Patel - Analyst at Goldman Sachs" class="story-candidate-img" loading="lazy">
                  <div class="story-outcome-badge">
                    <i class="bi bi-check-circle-fill"></i>
                    <span>Campus Offer at Goldman Sachs</span>
                  </div>
                </div>
              </div>

              <div class="story-content-side">
                <div class="story-quote-mark">“</div>
                <blockquote class="story-quote-text">
                  As a fresh graduate, I had zero industry connections and constant interview anxiety. David Thorne reworked my resume from scratch and drilled behavioral and financial tech questions until they became second nature. I received two top-tier offers before graduation!
                </blockquote>
                <div class="story-author-details">
                  <div class="story-candidate-name">Sneha Patel</div>
                  <div class="story-candidate-role">Technology Analyst • Goldman Sachs</div>
                  <div class="story-mentor-attribution">
                    <span class="attr-label">Mentor:</span>
                    <span class="attr-coach">David Thorne</span>
                    <span class="attr-divider">•</span>
                    <span class="attr-program">Interview Preparation Program</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 07A: EXPLORE OUR PROGRAMS
       (Four program cards directly linking to curriculums with coach parameters)
       ======================================================================== -->
  <section class="coaches-programs-section section-spacing" id="programs-overview">
    <div class="cs-container">

      <div class="text-center max-w-750 mx-auto mb-5">
        <div class="eyebrow-pill amber-variant mb-2">
          <span class="pill-dot"></span>
          <span>EXPLORE OUR PROGRAMS</span>
        </div>
        <h2 class="section-title">
          Explore Our Programs.<br>
          <span class="serif-accent">Coached by Leaders, Engineered for Results.</span>
        </h2>
        <p class="section-lead-muted">
          Our four flagship career tracks combine world-class curriculum with direct, dedicated mentorship from industry faculty.
        </p>
      </div>

      <!-- 4 Program Cards Grid -->
      <div class="row g-4">

        <!-- Program 1: Full Stack Development -->
        <div class="col-lg-3 col-md-6">
          <div class="program-quad-card">
            <div class="program-quad-badge">Engineering Track</div>
            <div class="program-quad-icon">
              <i class="bi bi-code-slash"></i>
            </div>
            <h3 class="program-quad-title">Full Stack Development</h3>
            <p class="program-quad-desc">
              Master modern frontend, scalable backends, cloud deployments, and enterprise system architecture.
            </p>
            <div class="program-quad-mentor">
              <i class="bi bi-person-check-fill text-terracotta me-1"></i>
              <span>Led by Marcus Vance</span>
            </div>
            <a href="program-detail.html?slug=full-stack-development&coach=marcus-vance"
              class="cs-btn cs-btn-outline cs-btn-sm w-100">
              <span>View Curriculum</span>
              <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>

        <!-- Program 2: Interview Preparation -->
        <div class="col-lg-3 col-md-6">
          <div class="program-quad-card">
            <div class="program-quad-badge">Placement Track</div>
            <div class="program-quad-icon">
              <i class="bi bi-chat-left-dots"></i>
            </div>
            <h3 class="program-quad-title">Interview Preparation</h3>
            <p class="program-quad-desc">
              Intensive live mock interviews, coding tests, case studies, and corporate behavioral rounds.
            </p>
            <div class="program-quad-mentor">
              <i class="bi bi-person-check-fill text-terracotta me-1"></i>
              <span>Led by David Thorne</span>
            </div>
            <a href="program-detail.html?slug=interview-preparation&coach=david-thorne"
              class="cs-btn cs-btn-outline cs-btn-sm w-100">
              <span>View Curriculum</span>
              <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>

        <!-- Program 3: Career Strategy -->
        <div class="col-lg-3 col-md-6">
          <div class="program-quad-card">
            <div class="program-quad-badge">Executive Track</div>
            <div class="program-quad-icon">
              <i class="bi bi-compass"></i>
            </div>
            <h3 class="program-quad-title">Career Strategy</h3>
            <p class="program-quad-desc">
              Career path mapping, personal branding, high-stakes compensation negotiation, and executive positioning.
            </p>
            <div class="program-quad-mentor">
              <i class="bi bi-person-check-fill text-terracotta me-1"></i>
              <span>Led by Elena Rostova</span>
            </div>
            <a href="program-detail.html?slug=career-strategy&coach=elena-rostova"
              class="cs-btn cs-btn-outline cs-btn-sm w-100">
              <span>View Curriculum</span>
              <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>

        <!-- Program 4: Skill Development -->
        <div class="col-lg-3 col-md-6">
          <div class="program-quad-card">
            <div class="program-quad-badge">Accelerated Track</div>
            <div class="program-quad-icon">
              <i class="bi bi-lightning-charge"></i>
            </div>
            <h3 class="program-quad-title">Skill Development</h3>
            <p class="program-quad-desc">
              Targeted upskilling in high-demand industry tools, cloud architectures, AI frameworks, and product metrics.
            </p>
            <div class="program-quad-mentor">
              <i class="bi bi-person-check-fill text-terracotta me-1"></i>
              <span>Led by Priya Sharma</span>
            </div>
            <a href="program-detail.html?slug=skill-development&coach=priya-sharma"
              class="cs-btn cs-btn-outline cs-btn-sm w-100">
              <span>View Curriculum</span>
              <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- ========================================================================
       SECTION 07B: FINAL CALL TO ACTION
       ("The Right Mentor Can Change Your Next Chapter" / Ready to Start Your Career Journey?)
       ======================================================================== -->
  <section class="coaches-final-cta-section" id="coaches-final-cta">
    <div class="cs-container">
      <div class="coaches-final-cta-card">

        <div class="eyebrow-pill amber-variant mb-3">
          <span class="pill-dot"></span>
          <span>Ready to Start Your Career Journey?</span>
        </div>

        <h2 class="final-cta-heading">
          The Right Mentor Can<br>
          <span class="serif-accent">Change Your Next Chapter.</span>
        </h2>

        <p class="final-cta-lead">
          Connect directly with a verified CareerSpring coach to analyze your profile, calibrate your strategy, and navigate your path to high-impact career growth.
        </p>

        <div class="final-cta-buttons-row">
          <a href="contact.html#contact-form" class="cs-btn cs-btn-terracotta btn-lg-cta">
            <span>Book a Consultation</span>
            <i class="bi bi-calendar2-check ms-1"></i>
          </a>
          <a href="contact.html" class="cs-btn cs-btn-outline-light btn-lg-cta">
            <span>Contact Us</span>
            <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>

        <div class="final-cta-trust-note">
          <i class="bi bi-shield-check me-1"></i>
          <span>100% Confidential Guidance • 24-Hour Advisor Response • Top 1% Industry Faculty</span>
        </div>

      </div>
    </div>
  </section>

  <!-- Coach Profile Quick View Modal Drawer -->
  <div class="cs-coach-modal-backdrop" id="coach-profile-modal" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="cs-coach-modal-dialog">
      <button class="cs-coach-modal-close" id="coach-modal-close-btn" aria-label="Close Profile">
        <i class="bi bi-x-lg"></i>
      </button>
      <div class="cs-coach-modal-content" id="coach-modal-body">
        <!-- Dynamically injected via js/coaches.js -->
      </div>
    </div>
  </div>

  <!-- ========================================================================
       GLOBAL FOOTER (Matches exact Home Page classes and structure)
       ======================================================================== -->
  <footer class="cs-footer">
    <div class="cs-container">
      <div class="footer-top-grid">

        <!-- Column 1: Brand & Ethos -->
        <div class="footer-brand-col">
          <div class="brand-identity" style="margin-bottom: 0.8rem;">
            <div class="brand-emblem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                stroke-linejoin="round">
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
            CareerSpring is an international executive career consultancy. We partner with ambitious leaders, directors,
            and corporate specialists to realize their highest market value through rigorous strategic guidance.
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
            <li><a href="about.html">About Us</a></li>
            <li><a href="programs.html">Programs</a></li>
            <li><a href="coaches.html">Coaches</a></li>
            <li><a href="services.html">Specialized Services</a></li>
            <li><a href="blog.html">Editorial Blog</a></li>
            <li><a href="contact.html">Contact Advisory</a></li>
          </ul>
        </div>

        <!-- Column 3: Our Programs -->
        <div>
          <h4 class="footer-col-heading">Our Programs</h4>
          <ul class="footer-links-list">
            <li><a href="programs.html">Executive Career Coaching</a></li>
            <li><a href="programs.html">Interview Preparation</a></li>
            <li><a href="programs.html">Resume & Personal Branding</a></li>
            <li><a href="programs.html">Professional Development</a></li>
            <li><a href="services.html">Board Seat Positioning</a></li>
            <li><a href="services.html">Compensation & Equity Advisory</a></li>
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

  <script src="js/theme.js"></script>
  <script src="js/rtl.js"></script>
  <script src="js/script.js"></script>
  <!-- Dedicated Coaches Page Script -->
  <script src="js/coaches.js"></script>
</body>

</html>
`;

fs.writeFileSync('coaches.html', coachesHtml, 'utf8');
console.log('coaches.html written successfully.');
