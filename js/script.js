/**
 * CAREERSPRING – PRIMARY INTERACTION SCRIPT
 * Orchestrates navigation, interactive programs, methodology, coach filters,
 * story carousel, consultation modal, and blog essay reader.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR, DYNAMIC ACTIVE LINK & SCROLLSPY
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.cs-navbar');
  const navLinks = document.querySelectorAll('.cs-nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const mobileToggle = document.querySelector('.cs-mobile-toggle');
  const navMenu = document.querySelector('.cs-nav-links');

  // Page detection
  const path = (window.location.pathname || '').toLowerCase();
  const isContact = path.includes('contact.html') || path.includes('/contact') || document.body.classList.contains('contact-page-body');
  const isBlog = !isContact && (path.includes('blog.html') || path.includes('blog-detail') || path.includes('/blog') || document.body.classList.contains('blog-page-body') || document.body.classList.contains('blog-detail-body'));
  const isServices = !isContact && !isBlog && (path.includes('services.html') || path.includes('service.html') || path.includes('/services') || path.includes('/service') || path.includes('service-detail') || path.includes('services-detail') || document.body.classList.contains('services-page-body') || document.body.classList.contains('service-detail-body'));
  const isHome2 = !isContact && !isBlog && (path.includes('home-2.html') || document.body.classList.contains('home-2-body'));
  const isAbout = !isContact && !isBlog && (path.includes('about.html') || document.body.classList.contains('about-page-body'));
  const isProgramDetail = !isContact && !isBlog && (path.includes('/programs/') || path.includes('program-detail') || document.body.classList.contains('program-detail-body'));
  const isPrograms = !isContact && !isBlog && !isServices && (isProgramDetail || path.includes('programs.html') || document.body.classList.contains('programs-page-body'));
  const isCoaches = !isContact && !isBlog && !isServices && (path.includes('coaches.html') || path.includes('/coaches') || document.body.classList.contains('coaches-page-body'));
  const isHome1 = !isContact && !isBlog && !isHome2 && !isAbout && !isPrograms && !isServices && !isCoaches;

  function setActiveNavLink(targetLink) {
    navLinks.forEach(function (l) {
      l.classList.remove('active');
    });
    if (targetLink) {
      targetLink.classList.add('active');
    }
  }

  function getNavLinkByText(text) {
    const target = text.trim().toLowerCase();
    return Array.from(navLinks).find(function (l) {
      return l.textContent.trim().toLowerCase() === target;
    });
  }

  function updateActiveNavOnScroll() {
    if (isContact) {
      setActiveNavLink(getNavLinkByText('contact'));
      return;
    }
    if (isBlog) {
      setActiveNavLink(getNavLinkByText('blog'));
      return;
    }
    if (isServices) {
      setActiveNavLink(getNavLinkByText('service'));
      return;
    }
    if (isCoaches) {
      setActiveNavLink(getNavLinkByText('coaches'));
      return;
    }
    if (isPrograms) {
      setActiveNavLink(getNavLinkByText('programs'));
      return;
    }
    if (isAbout) {
      setActiveNavLink(getNavLinkByText('about us'));
      return;
    }
    if (isHome2) {
      setActiveNavLink(getNavLinkByText('home 2'));
      return;
    }
    if (isHome1) {
      setActiveNavLink(getNavLinkByText('home'));
      return;
    }
  }

  window.addEventListener('scroll', function () {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    updateActiveNavOnScroll();
  });

  // Smooth scroll and active state on navlink clicks
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href') || '';

      // If clicking Home on Home 1 -> smoothly scroll to top & activate Home
      if ((href === 'index.html' || href === '#hero') && isHome1) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('home'));
        history.pushState(null, null, 'index.html');
        return;
      }

      // If clicking Home 2 on Home 2 -> smoothly scroll to top & activate Home 2
      if ((href === 'home-2.html' || href === '#hero') && isHome2) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('home 2'));
        history.pushState(null, null, 'home-2.html');
        return;
      }

      // If clicking About Us on About page -> smoothly scroll to top & activate About Us
      if ((href === 'about.html' || href === '#hero') && isAbout) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('about us'));
        history.pushState(null, null, 'about.html');
        return;
      }

      // If clicking Programs on Program Detail page -> navigate to programs.html
      if (href.includes('programs.html') && isProgramDetail) {
        window.location.href = 'programs.html';
        return;
      }

      // If clicking Programs on Programs page -> smoothly scroll to top & activate Programs
      if ((href === 'programs.html' || href === '#hero') && isPrograms && !isProgramDetail) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('programs'));
        history.pushState(null, null, 'programs.html');
        return;
      }

      // If clicking Service on Services page -> smoothly scroll to top & activate Service
      if ((href === 'services.html' || href === 'service.html' || href === '#hero') && isServices) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('service'));
        history.pushState(null, null, 'services.html');
        return;
      }

      // If clicking Blog on Blog page -> smoothly scroll to top & activate Blog
      if ((href === 'blog.html' || href === '#hero' || href === '#blog-hero') && isBlog) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('blog'));
        history.pushState(null, null, 'blog.html');
        return;
      }

      // If clicking Contact on Contact page -> smoothly scroll to top & activate Contact
      if ((href === 'contact.html' || href === '#hero' || href === '#contact-hero') && isContact) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink(getNavLinkByText('contact'));
        history.pushState(null, null, 'contact.html');
        return;
      }

      // If clicking an in-page section link (e.g. index.html#services while on Home 1)
      if (isHome1 && href.includes('index.html#')) {
        const hash = href.split('index.html')[1];
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          e.preventDefault();
          const offset = targetEl.getBoundingClientRect().top + window.scrollY - 85;
          window.scrollTo({ top: offset, behavior: 'smooth' });
          setActiveNavLink(getNavLinkByText('home'));
          history.pushState(null, null, hash);
          return;
        }
      }

      // If clicking any in-page hash anchor on same page (e.g. #services, #blog, #contact)
      if (href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          const offset = targetEl.getBoundingClientRect().top + window.scrollY - 85;
          window.scrollTo({ top: offset, behavior: 'smooth' });
          if (isHome1) {
            setActiveNavLink(getNavLinkByText('home'));
          } else if (isHome2) {
            setActiveNavLink(getNavLinkByText('home 2'));
          } else if (isAbout) {
            setActiveNavLink(getNavLinkByText('about us'));
          } else if (isPrograms) {
            setActiveNavLink(getNavLinkByText('programs'));
          }
          history.pushState(null, null, href);
        }
      }
    });
  });

  // Handle URL hash on initial load (e.g. landing on index.html#programs)
  if (window.location.hash) {
    const hash = window.location.hash;
    const targetEl = document.querySelector(hash);
    if (targetEl) {
      setTimeout(function () {
        const offset = targetEl.getBoundingClientRect().top + window.scrollY - 85;
        window.scrollTo({ top: offset, behavior: 'smooth' });
        updateActiveNavOnScroll();
      }, 150);
    }
  } else {
    // Initial active link setting based on current page
    if (isContact) {
      setActiveNavLink(getNavLinkByText('contact'));
    } else if (isBlog) {
      setActiveNavLink(getNavLinkByText('blog'));
    } else if (isServices) {
      setActiveNavLink(getNavLinkByText('service'));
    } else if (isCoaches) {
      setActiveNavLink(getNavLinkByText('coaches'));
    } else if (isPrograms) {
      setActiveNavLink(getNavLinkByText('programs'));
    } else if (isAbout) {
      setActiveNavLink(getNavLinkByText('about us'));
    } else if (isHome2) {
      setActiveNavLink(getNavLinkByText('home 2'));
    } else if (isHome1) {
      setActiveNavLink(getNavLinkByText('home'));
    }
  }

  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', false);
      });
    });

    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. CORE PROGRAMS INTERACTIVE SHOWCASE SWITCHER
     ------------------------------------------------------------------------ */
  const programData = {
    1: {
      track: 'TRACK 01 • FLAGSHIP',
      title: 'Executive Career Coaching',
      badge: 'Most Requested',
      desc: 'Holistic 1-on-1 strategic positioning designed for directors, VPs, and high-growth specialists seeking their next high-altitude appointment.',
      duration: '12 Weeks • 1-on-1 Advisory',
      curriculum: [
        { title: '360° Leadership Competency Audit', desc: 'Forensic evaluation of executive strengths, board presence, and leadership drivers.' },
        { title: 'Career Trajectory Modeling', desc: 'Custom 36-month positioning blueprint aligned with private market demand.' },
        { title: 'Weekly Sounding-Board Sessions', desc: 'Confidential strategic advisory on high-stakes organizational politics.' },
        { title: 'Confidential Board Navigation', desc: 'Direct access and unadvertised executive search committee introductions.' }
      ]
    },
    2: {
      track: 'TRACK 02 • INTENSIVE',
      title: 'Interview Preparation & Board Mastery',
      badge: 'High-Impact',
      desc: 'High-intensity mock board simulations, behavioral interrogation drills, and psychological framing to win high-stakes final rounds.',
      duration: '4–6 Weeks • Intensive Simulation',
      curriculum: [
        { title: 'Simulated C-Suite Panels', desc: 'Recorded interrogations with former Fortune 100 search committee chairs.' },
        { title: 'Compensation Negotiation Playbook', desc: 'Bespoke tactical framework to maximize equity grants and LTIP packages.' },
        { title: 'Non-Verbal Rhetoric Critique', desc: 'Micro-expression analysis, vocal cadence, and high-pressure composure.' },
        { title: 'Hostile Question Neutralization', desc: 'Defusing reputational inquiries and stress-test scenarios with authority.' }
      ]
    },
    3: {
      track: 'TRACK 03 • BESPOKE',
      title: 'Resume & Personal Branding Dossier',
      badge: 'Executive Brand',
      desc: 'Transforming conventional employment chronologies into compelling commercial narratives that command immediate search-partner interest.',
      duration: '2–3 Weeks • Bespoke Dossier',
      curriculum: [
        { title: 'Bespoke Board CV & Biography', desc: 'Crafting non-executive director portfolios and executive biographies.' },
        { title: 'Executive Search Briefing Sheets', desc: 'One-page strategic commercial summaries designed for search partners.' },
        { title: 'Digital Footprint & LinkedIn Audit', desc: 'Algorithmic optimization for top-tier corporate recruitment searches.' },
        { title: 'Quantified Value Metrics', desc: 'Articulating commercial impact, EBITDA growth, and operational scale.' }
      ]
    },
    4: {
      track: 'TRACK 04 • SUSTAINED',
      title: 'Professional Development & Influence',
      badge: 'Long-Term',
      desc: 'Sustained leadership advisory focusing on enterprise diplomacy, cross-functional persuasion, executive stamina, and public prominence.',
      duration: '6 Months • Ongoing Advisory',
      curriculum: [
        { title: 'Keynote & Boardroom Oratory', desc: 'Commanding high-profile stakeholder presentations and annual general meetings.' },
        { title: 'Stakeholder Coalition Engineering', desc: 'Navigating matrixed multinational governance and investor relations.' },
        { title: 'Managing Upward & Governance', desc: 'Aligning with institutional boards, activist investors, and founders.' },
        { title: 'Industry Reputation Architecture', desc: 'Positioning as an industry keynote authority and recognized market leader.' }
      ]
    }
  };

  const secondaryItems = document.querySelectorAll('.secondary-program-item');
  const featTrack = document.getElementById('featured-prog-track');
  const featTitle = document.getElementById('featured-prog-title');
  const featDesc = document.getElementById('featured-prog-desc');
  const featDuration = document.getElementById('featured-prog-duration');
  const featCurriculum = document.getElementById('featured-curriculum-container');

  secondaryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      secondaryItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const progId = item.getAttribute('data-program-id');
      const data = programData[progId];

      if (data && featTitle) {
        featTrack.textContent = data.track;
        featTitle.textContent = data.title;
        featDesc.textContent = data.desc;
        featDuration.textContent = data.duration;

        let currHtml = '';
        data.curriculum.forEach(function (c) {
          currHtml += `
            <div class="curriculum-item">
              <h5><i class="bi bi-check2-circle"></i> ${c.title}</h5>
              <p>${c.desc}</p>
            </div>
          `;
        });
        featCurriculum.innerHTML = currHtml;
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. CAREER GROWTH METHODOLOGY TIMELINE INTERACTION
     ------------------------------------------------------------------------ */
  const stepNodes = document.querySelectorAll('.methodology-step-node');
  const progressLine = document.querySelector('.methodology-progress-line');
  const stageCards = document.querySelectorAll('.method-stage-card');
  const progressWidths = ['25%', '50%', '75%', '100%'];

  stepNodes.forEach(function (node, index) {
    node.addEventListener('click', function () {
      stepNodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');

      if (progressLine) {
        progressLine.style.width = progressWidths[index];
      }

      const targetStage = node.getAttribute('data-stage');
      stageCards.forEach(function (card) {
        card.classList.remove('active');
        if (card.getAttribute('data-stage-id') === targetStage) {
          card.classList.add('active');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. MEET OUR COACHES FILTER
     ------------------------------------------------------------------------ */
  const coachFilterBtns = document.querySelectorAll('.coach-filter-btn');
  const coachCards = document.querySelectorAll('.coach-card');

  coachFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      coachFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      coachCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. SUCCESS STORIES CAROUSEL / NAVIGATOR
     ------------------------------------------------------------------------ */
  const storyCards = document.querySelectorAll('.story-card');
  const storyDots = document.querySelectorAll('.story-dot');
  const prevStoryBtn = document.getElementById('prev-story-btn');
  const nextStoryBtn = document.getElementById('next-story-btn');
  let currentStoryIndex = 0;
  let storyAutoInterval;

  function showStory(index) {
    if (index >= storyCards.length) index = 0;
    if (index < 0) index = storyCards.length - 1;

    storyCards.forEach(card => card.classList.remove('active'));
    storyDots.forEach(dot => dot.classList.remove('active'));

    if (storyCards[index]) storyCards[index].classList.add('active');
    if (storyDots[index]) storyDots[index].classList.add('active');
    currentStoryIndex = index;
  }

  if (nextStoryBtn && prevStoryBtn) {
    nextStoryBtn.addEventListener('click', function () {
      showStory(currentStoryIndex + 1);
      resetAutoStory();
    });

    prevStoryBtn.addEventListener('click', function () {
      showStory(currentStoryIndex - 1);
      resetAutoStory();
    });

    storyDots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        showStory(i);
        resetAutoStory();
      });
    });

    function startAutoStory() {
      storyAutoInterval = setInterval(function () {
        showStory(currentStoryIndex + 1);
      }, 7000);
    }

    function resetAutoStory() {
      clearInterval(storyAutoInterval);
      startAutoStory();
    }

    startAutoStory();

    const showcaseContainer = document.querySelector('.story-showcase-container');
    if (showcaseContainer) {
      showcaseContainer.addEventListener('mouseenter', () => clearInterval(storyAutoInterval));
      showcaseContainer.addEventListener('mouseleave', () => startAutoStory());
    }
  }

  /* ------------------------------------------------------------------------
     6. CONSULTATION BOOKING MODAL
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById('consultation-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const openModalBtns = document.querySelectorAll('[data-open-modal="consultation"]');
  const bookingForm = document.getElementById('consultation-booking-form');
  const successMessage = document.getElementById('modal-booking-success');
  const modalFooter = document.querySelector('.modal-footer-cs');

  function openModal() {
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(function () {
        if (bookingForm && successMessage && modalFooter) {
          bookingForm.style.display = 'block';
          bookingForm.reset();
          successMessage.classList.remove('active');
          modalFooter.style.display = 'flex';
        }
      }, 350);
    }
  }

  openModalBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  });

  // Close button click listeners (all close buttons & cancel buttons)
  document.querySelectorAll('.modal-close-btn, [data-close-modal], [data-dismiss="modal"]').forEach(function(btn) {
    btn.addEventListener('click', closeModal);
  });
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = 'Securing Appointment...';
        submitBtn.disabled = true;
      }

      setTimeout(function () {
        bookingForm.style.display = 'none';
        if (modalFooter) modalFooter.style.display = 'none';
        if (successMessage) successMessage.classList.add('active');
        if (submitBtn) {
          submitBtn.innerHTML = 'Confirm Appointment';
          submitBtn.disabled = false;
        }
      }, 900);
    });
  }

  /* ------------------------------------------------------------------------
     7. WORKING ARTICLE READER MODAL (CAREERSPRING DISPATCH NAVIGATION)
     ------------------------------------------------------------------------ */
  const articleReaderModal = document.getElementById('article-reader-modal');
  const articleReaderClose = document.getElementById('article-reader-close');
  const openArticleBtns = document.querySelectorAll('[data-open-article]');

  const articlesData = {
    'search-market': {
      category: 'Executive Search • 6 Min Read',
      title: 'The Unadvertised C-Suite Market: How 74% of Senior Mandates Are Actually Filled',
      body: `
        <p>In the upper strata of enterprise governance, public job boards and conventional corporate portals account for less than a quarter of confirmed executive appointments. The true movement of leadership occurs in an unadvertised, bilateral marketplace managed by elite search partnerships and trusted institutional board members.</p>
        <p>When a Fortune 500 company initiates a Chief Executive Officer, Managing Director, or VP search, confidentiality covenants prevent public disclosure. Competitors must not learn of a strategic pivot, and share price stability dictates that leadership succession remains discreet until formal regulatory filings occur.</p>
        <p>To access this hidden tier, executives must shift their positioning from passive candidacy to commercial category authority. This requires an orchestrated executive dossier, documented board-level endorsements, and cultivated relationships with specialized sector practice leaders who maintain standing mandates with nomination committees.</p>
        <p>At CareerSpring, our executive navigation practice ensures candidates are positioned directly on the confidential shortlists of tier-1 global search partners before an assignment is ever formally announced.</p>
      `
    },
    'term-sheets': {
      category: 'Executive Compensation • 8 Min Read',
      title: 'Anatomy of an Executive Term Sheet: Beyond the Base Salary Horizon',
      body: `
        <p>While base compensation provides baseline security, the true financial architecture of an executive appointment lies within long-term equity participation, severance triggers, and downside indemnification protocols.</p>
        <p>Senior candidates frequently negotiate base compensation with vigor while overlooking critical clauses: double-trigger acceleration upon change of control, equity dilution protections during subsequent financing rounds, and post-employment restrictive covenants that can handicap future market mobility.</p>
        <p>A rigorous term sheet evaluation must balance equity vesting cliffs against realistic performance hurdles. Furthermore, non-solicitation and intellectual property carve-outs must be defined with surgical precision before executing formal employment agreements.</p>
      `
    },
    'board-seats': {
      category: 'Board Governance • 5 Min Read',
      title: 'Securing Your First Independent Board Seat: The 3 Governance Prerequisites',
      body: `
        <p>Transitioning from an operational executive to an independent corporate director requires a fundamental pivot in rhetoric, mindset, and fiduciary perspective.</p>
        <p>Nomination committees do not seek operational managers who micro-manage executives; they seek independent fiduciaries who can provide strategic counsel, audit committee competence, risk mitigation oversight, and shareholder coalition alignment.</p>
        <p>The three prerequisites for first-time non-executive directors are: documented corporate governance credentials, a clear committee domain spike (e.g. cyber risk, ESG, capital allocation), and the psychological poise to challenge executive proposals constructively without adversarial friction.</p>
      `
    }
  };

  openArticleBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const articleKey = btn.getAttribute('data-open-article');
      const article = articlesData[articleKey];

      if (article && articleReaderModal) {
        document.getElementById('reader-article-meta').textContent = article.category;
        document.getElementById('reader-article-title').textContent = article.title;
        document.getElementById('reader-article-content').innerHTML = article.body;

        articleReaderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (articleReaderClose && articleReaderModal) {
    articleReaderClose.addEventListener('click', function () {
      articleReaderModal.classList.remove('active');
      document.body.style.overflow = '';
    });

    articleReaderModal.addEventListener('click', function (e) {
      if (e.target === articleReaderModal) {
        articleReaderModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && articleReaderModal.classList.contains('active')) {
        articleReaderModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. FRAMER MOTION STYLE SCROLL REVEAL & STAGGER ENGINE
     ------------------------------------------------------------------------ */
  function initFramerMotionEngine() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.cs-reveal, .reveal-stagger-group, .fm-fade-up, .fm-stagger-item').forEach(el => el.classList.add('active', 'fm-in-view'));
      return;
    }

    // Identify all content sections across every page
    const allSections = document.querySelectorAll('section, footer.cs-footer, .cs-footer, .auth-layout-grid');
    
    allSections.forEach(function (sec) {
      sec.classList.add('fm-section');

      // Tag section headers for smooth upward spring reveal
      const headers = sec.querySelectorAll('.section-header, .section-header-centered, .section-title, .section-lead, .eyebrow-pill, .blog-masthead-meta, .blog-hero-title, .coaches-hero-title, .contact-hero-content');
      headers.forEach(function (h, idx) {
        if (!h.classList.contains('cs-reveal') && !h.classList.contains('fm-fade-up')) {
          h.classList.add('fm-fade-up', `fm-delay-${Math.min(idx + 1, 4)}`);
        }
      });

      // Tag card grids for staggered entry
      const grids = sec.querySelectorAll('.programs-grid, .programs-asymmetric-layout, .services-grid-wrapper, .services-catalog-grid, .coaches-roster-grid, .coaches-slider-track, .blog-articles-grid, .insights-metrics-grid, .roadmap-stepper-grid, .contact-channels-grid, .contact-reasons-grid, .coaches-grid, .footer-top-grid');
      grids.forEach(function (grid) {
        grid.classList.add('fm-stagger-container');
        Array.from(grid.children).forEach(function (item, order) {
          if (!item.classList.contains('fm-stagger-item')) {
            item.classList.add('fm-stagger-item');
            item.style.setProperty('--fm-order', order);
          }
        });
      });
    });

    // Check which elements are already in the initial viewport
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;

    if ('IntersectionObserver' in window) {
      const motionObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fm-in-view', 'active');
            observer.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      });

      const targets = document.querySelectorAll('.fm-section, .cs-reveal, .reveal-stagger-group, .fm-fade-up, .fm-stagger-container');
      targets.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewHeight * 0.95 && rect.bottom > 0) {
          el.classList.add('fm-in-view', 'active');
        } else {
          motionObserver.observe(el);
        }
      });
    } else {
      document.querySelectorAll('.fm-section, .cs-reveal, .reveal-stagger-group, .fm-fade-up, .fm-stagger-container').forEach(el => el.classList.add('fm-in-view', 'active'));
    }
  }

  initFramerMotionEngine();

  /* ------------------------------------------------------------------------
     9. HERO STAIRCASE SUBTLE 3D PARALLAX (DESKTOP)
     ------------------------------------------------------------------------ */
  const heroStage = document.querySelector('.hero-visual-stage');
  const perspectiveCanvas = document.querySelector('.hero-perspective-canvas');

  if (heroStage && perspectiveCanvas && window.innerWidth > 992) {
    heroStage.addEventListener('mousemove', function (e) {
      const rect = heroStage.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateY = (x / (rect.width / 2)) * 6;
      const rotateX = -(y / (rect.height / 2)) * 6;

      perspectiveCanvas.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroStage.addEventListener('mouseleave', function () {
      perspectiveCanvas.style.transform = 'rotateX(0deg) rotateY(0deg)';
      perspectiveCanvas.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    heroStage.addEventListener('mouseenter', function () {
      perspectiveCanvas.style.transition = 'none';
    });
  }

  /* ------------------------------------------------------------------------
     10. MILESTONE PIN INTERACTION
     ------------------------------------------------------------------------ */
  const milestonePins = document.querySelectorAll('.milestone-badge');
  milestonePins.forEach(function (pin) {
    pin.addEventListener('click', function () {
      const milestone = pin.getAttribute('data-milestone');
      const methodSection = document.getElementById('methodology');
      if (methodSection) {
        methodSection.scrollIntoView({ behavior: 'smooth' });
        if (milestone && stepNodes[milestone - 1]) {
          stepNodes[milestone - 1].click();
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. USER ACCOUNT PROFILE DROPDOWN (DESKTOP)
     ------------------------------------------------------------------------ */
  const profileWrapper = document.querySelector('.cs-profile-dropdown-wrapper');
  const profileToggleBtn = document.getElementById('profile-toggle-btn');

  if (profileWrapper && profileToggleBtn) {
    profileToggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isActive = profileWrapper.classList.toggle('active');
      profileToggleBtn.setAttribute('aria-expanded', isActive);
    });

    document.addEventListener('click', function (e) {
      if (!profileWrapper.contains(e.target)) {
        profileWrapper.classList.remove('active');
        profileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close dropdown on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && profileWrapper.classList.contains('active')) {
        profileWrapper.classList.remove('active');
        profileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

});
