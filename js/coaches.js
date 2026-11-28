/**
 * CareerSpring Coaches Page Controller
 * - 4-Card Coaches Carousel Navigation
 * - Success Stories Testimonial Carousel Navigation
 * - Expandable Expertise Ribbon Interactivity
 * - Coach Profile Quick-View Modal Drawer
 * - Touch & Drag Gestures
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. COACHES 4-CARD CAROUSEL CONTROLLER
  // =========================================================================
  const coachTrack = document.getElementById('coach-track');
  const coachViewport = document.getElementById('coach-viewport');
  const coachPrevBtn = document.getElementById('coach-prev-btn');
  const coachNextBtn = document.getElementById('coach-next-btn');
  const coachIndicator = document.getElementById('coach-slide-indicator');

  if (coachTrack && coachViewport && coachPrevBtn && coachNextBtn) {
    const cards = coachTrack.querySelectorAll('.coach-profile-card');
    const totalCards = cards.length;
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 991) return 2;
      if (window.innerWidth <= 1199) return 3;
      return 4; // Desktop 4-card layout
    }

    function updateCoachCarousel() {
      const visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, totalCards - visibleCount);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      // Calculate step width including gap
      const firstCard = cards[0];
      if (!firstCard) return;

      const cardWidth = firstCard.offsetWidth;
      const gap = parseFloat(window.getComputedStyle(coachTrack).gap) || 25;
      const shift = currentIndex * (cardWidth + gap);

      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      const directionFactor = isRtl ? 1 : -1;

      coachTrack.style.transform = `translate3d(${directionFactor * shift}px, 0, 0)`;

      // Update Button States
      coachPrevBtn.disabled = currentIndex === 0;
      coachNextBtn.disabled = currentIndex >= maxIndex;

      // Update Indicator
      if (coachIndicator) {
        const start = currentIndex + 1;
        const end = Math.min(currentIndex + visibleCount, totalCards);
        coachIndicator.textContent = `Viewing Mentors ${start}–${end} of ${totalCards}`;
      }
    }

    coachPrevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCoachCarousel();
      }
    });

    coachNextBtn.addEventListener('click', () => {
      const visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, totalCards - visibleCount);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCoachCarousel();
      }
    });

    window.addEventListener('resize', updateCoachCarousel);
    updateCoachCarousel();
  }

  // =========================================================================
  // 2. SUCCESS STORIES CAROUSEL CONTROLLER
  // =========================================================================
  const storyTrack = document.getElementById('story-track');
  const storyPrevBtn = document.getElementById('story-prev-btn');
  const storyNextBtn = document.getElementById('story-next-btn');
  const storyIndicator = document.getElementById('story-slide-indicator');

  if (storyTrack && storyPrevBtn && storyNextBtn) {
    const stories = storyTrack.querySelectorAll('.story-editorial-card');
    const totalStories = stories.length;
    let currentStoryIndex = 0;

    function updateStoryCarousel() {
      if (currentStoryIndex >= totalStories) currentStoryIndex = totalStories - 1;
      if (currentStoryIndex < 0) currentStoryIndex = 0;

      const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      const directionFactor = isRtl ? 1 : -1;
      const shift = currentStoryIndex * 100;

      storyTrack.style.transform = `translate3d(${directionFactor * shift}%, 0, 0)`;

      storyPrevBtn.disabled = currentStoryIndex === 0;
      storyNextBtn.disabled = currentStoryIndex >= totalStories - 1;

      if (storyIndicator) {
        storyIndicator.textContent = `Story ${currentStoryIndex + 1} of ${totalStories}`;
      }
    }

    storyPrevBtn.addEventListener('click', () => {
      if (currentStoryIndex > 0) {
        currentStoryIndex--;
        updateStoryCarousel();
      }
    });

    storyNextBtn.addEventListener('click', () => {
      if (currentStoryIndex < totalStories - 1) {
        currentStoryIndex++;
        updateStoryCarousel();
      }
    });

    updateStoryCarousel();
  }

  // =========================================================================
  // 3. EXPERTISE RIBBON INTERACTIVITY
  // =========================================================================
  const ribbonItems = document.querySelectorAll('.expertise-ribbon-item');
  ribbonItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      ribbonItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
    item.addEventListener('click', () => {
      ribbonItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // =========================================================================
  // 4. COACH PROFILE QUICK-VIEW MODAL DRAWER
  // =========================================================================
  const coachData = {
    elena: {
      name: "Elena Rostova",
      role: "Head of Career Strategy & Executive Search",
      exp: "14+ Years Leadership",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      bio: "Elena has spent 14+ years partnering with Fortune 100 corporate boards and C-suite talent across North America and Europe. Formerly a Global Talent Managing Director at Heidrick & Struggles, she has guided over 500 executives into VP and C-level positions.",
      pillars: ["Executive Compensation Negotiation", "Boardroom Positioning", "Mid-Career Repositioning"],
      alumni: "Ex-Google, McKinsey & Company, Heidrick & Struggles",
      programSlug: "career-strategy"
    },
    marcus: {
      name: "Marcus Vance",
      role: "Director of Technical & System Design Coaching",
      exp: "12+ Years Tech Engineering",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      bio: "Marcus is a former Principal Engineer at AWS and engineering hiring committee chair. He has conducted over 800 technical whiteboard and distributed systems interviews, specializing in high-throughput architectures and L6/L7 bar raisers.",
      pillars: ["Distributed System Architecture", "Concurrency & Low Latency", "Staff/Principal Bar Raisers"],
      alumni: "Ex-Amazon Web Services, Meta, Uber",
      programSlug: "full-stack-development"
    },
    priya: {
      name: "Priya Sharma",
      role: "VP Product Mentorship & Product Sense Lead",
      exp: "11+ Years Product Leadership",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      bio: "Priya has built zero-to-one and scaled hypergrowth products used by tens of millions of daily active users. Formerly Head of Product at a fintech unicorn, she mentors product managers on analytical frameworks and leadership presence.",
      pillars: ["Product Sense & Execution", "Metric Architecture", "C-Suite Stakeholder Defense"],
      alumni: "Ex-Stripe, Razorpay, Stanford GSB",
      programSlug: "skill-development"
    },
    david: {
      name: "David Thorne",
      role: "Lead Early-Career & Placement Specialist",
      exp: "10+ Years Campus Recruitment",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      bio: "David previously directed campus and early-career hiring for Tier-1 investment banks and tech enterprises. He excels at breaking graduates into competitive corporate tracks through ATS optimization and high-stakes behavioral mastery.",
      pillars: ["University to Corporate Transition", "ATS Resume Engineering", "Behavioral Interview Loops"],
      alumni: "Ex-Goldman Sachs, Morgan Stanley, London School of Economics",
      programSlug: "interview-preparation"
    },
    sarah: {
      name: "Dr. Sarah Jenkins",
      role: "Director of AI Research & Machine Learning Advisory",
      exp: "15+ Years AI & Research",
      img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
      bio: "PhD in Computer Science from MIT. Sarah has published 30+ papers and led deep learning infrastructure teams at top AI labs in Silicon Valley.",
      pillars: ["Generative AI Architecture", "MLOps & Scale", "Research to Industry Transition"],
      alumni: "Ex-DeepMind, OpenAI, MIT AI Lab",
      programSlug: "skill-development"
    },
    rajesh: {
      name: "Rajesh Kumar",
      role: "Principal Cloud Architect & Distributed Systems Lead",
      exp: "13+ Years Cloud Native",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      bio: "Multi-cloud certified architect with deep specialization in Kubernetes, zero-trust security, and high-availability financial infrastructure.",
      pillars: ["Enterprise Cloud Migration", "DevOps & SRE", "Kubernetes Mesh"],
      alumni: "Ex-Microsoft Azure, Barclays, Red Hat",
      programSlug: "full-stack-development"
    },
    maya: {
      name: "Maya Lin",
      role: "VP Design Systems & Product Experience",
      exp: "12+ Years Design",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      bio: "Maya has established design systems for Fortune 50 platforms and mentored over 200 designers into senior and principal design roles.",
      pillars: ["Design System Governance", "Executive Portfolio Defense", "Product Design Thinking"],
      alumni: "Ex-Figma, IDEO, Apple Design Guild",
      programSlug: "skill-development"
    },
    alex: {
      name: "Alex Mercer",
      role: "FinTech VP & Algorithmic Systems Mentor",
      exp: "14+ Years FinTech",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      bio: "Former Head of Algorithmic Execution at Citadel Securities. Mentors software engineers into high-paying quant and fintech roles.",
      pillars: ["Low Latency C++ / Rust", "Order Book Matching", "Quantitative Problem Solving"],
      alumni: "Ex-Citadel, Two Sigma, Jane Street",
      programSlug: "career-strategy"
    }
  };

  const modal = document.getElementById('coach-profile-modal');
  const modalBody = document.getElementById('coach-modal-body');
  const modalClose = document.getElementById('coach-modal-close-btn');

  function openCoachProfile(key) {
    const c = coachData[key] || coachData.elena;
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
      <div style="padding: 2.5rem 2.5rem 2rem;">
        <div style="display: flex; gap: 2rem; align-items: center; margin-bottom: 2rem; flex-wrap: wrap;">
          <img src="${c.img}" alt="${c.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--burnt-terracotta);">
          <div>
            <div style="font-size: 0.8rem; font-weight: 700; color: var(--sunset-amber); text-transform: uppercase; margin-bottom: 4px;">${c.exp}</div>
            <h2 style="font-family: var(--font-display); font-size: 2rem; margin: 0 0 6px;">${c.name}</h2>
            <div style="font-size: 0.95rem; font-weight: 600; color: var(--burnt-terracotta);">${c.role}</div>
          </div>
        </div>
        <div style="font-size: 1rem; line-height: 1.7; color: var(--muted-stone); margin-bottom: 1.5rem;">
          ${c.bio}
        </div>
        <div style="background: rgba(222, 90, 52, 0.08); padding: 1.25rem; border-radius: 14px; margin-bottom: 1.5rem;">
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--dark-espresso); margin-bottom: 8px;">CORE ADVISORY PILLARS:</div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${c.pillars.map(p => `<span style="background: #fff; padding: 4px 12px; border-radius: 20px; font-size: 0.82rem; font-weight: 600; color: var(--burnt-terracotta);">${p}</span>`).join('')}
          </div>
        </div>
        <div style="font-size: 0.85rem; color: var(--muted-stone); margin-bottom: 2rem;">
          <strong>Alumni Network:</strong> ${c.alumni}
        </div>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="program-detail.html?slug=${c.programSlug}" class="cs-btn cs-btn-terracotta" style="flex: 1; justify-content: center;">
            <span>View ${c.name.split(' ')[0]}'s Programs</span>
            <i class="bi bi-arrow-right"></i>
          </a>
          <a href="contact.html#contact-form" class="cs-btn cs-btn-outline" style="flex: 1; justify-content: center;">
            <span>Book 1-on-1 Session</span>
            <i class="bi bi-calendar-check"></i>
          </a>
        </div>
      </div>
    `;

    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeCoachProfile() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.btn-open-profile').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const coachKey = btn.getAttribute('data-coach');
      openCoachProfile(coachKey);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeCoachProfile);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeCoachProfile();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
      closeCoachProfile();
    }
  });
});
