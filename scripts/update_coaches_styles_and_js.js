const fs = require('fs');

// Read existing coaches.css to preserve Section 01 exactly as it is
const css = fs.readFileSync('css/coaches.css', 'utf8');

// Find where Section 01 ends (up to line of SECTION 02)
const s2Index = css.indexOf('/* ==========================================================================\n   02. FACULTY ROSTER SECTION');
let section1Css = css;
if (s2Index !== -1) {
  section1Css = css.substring(0, s2Index);
}

const newCss = section1Css + `/* ==========================================================================
   SECTION 02 – MEET OUR EXPERT COACHES (4-CARD DESKTOP CAROUSEL)
   ========================================================================== */
.coaches-roster-section {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
}

.coach-carousel-wrapper {
  position: relative;
  width: 100%;
}

.carousel-nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--border-subtle);
}

.active-slide-badge {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--burnt-terracotta);
  background: rgba(198, 93, 59, 0.08);
  padding: 0.4rem 1rem;
  border-radius: 100px;
}

.carousel-arrow-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.carousel-arrow-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(40, 32, 29, 0.06);
}

.carousel-arrow-btn:hover:not(:disabled) {
  background: var(--burnt-terracotta);
  color: #FFFFFF;
  border-color: var(--burnt-terracotta);
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(198, 93, 59, 0.28);
}

.carousel-arrow-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.coach-carousel-viewport {
  overflow: hidden;
  width: 100%;
  padding: 0.5rem 0.25rem 1.5rem;
}

.coach-carousel-track {
  display: flex;
  gap: 1.6rem;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.coach-profile-card {
  flex: 0 0 calc((100% - (1.6rem * 3)) / 4);
  min-width: 260px;
  background: var(--bg-card);
  border: 1.5px solid var(--border-subtle);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(40, 32, 29, 0.06);
  display: flex;
  flex-direction: column;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s ease;
}

.coach-profile-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(40, 32, 29, 0.12);
  border-color: rgba(198, 93, 59, 0.35);
}

.coach-photo-wrapper {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: var(--bg-secondary);
}

.coach-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s ease;
}

.coach-profile-card:hover .coach-photo {
  transform: scale(1.05);
}

.coach-experience-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  border-radius: 100px;
  background: rgba(26, 22, 21, 0.82);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.coach-experience-badge i {
  color: var(--sunset-amber, #E9A847);
}

.coach-card-body {
  padding: 1.4rem 1.4rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.coach-card-name {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
  line-height: 1.25;
}

.coach-card-designation {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-secondary);
  line-height: 1.4;
  margin-bottom: 0.85rem;
  min-height: 2.3rem;
}

.coach-tags-cluster {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.4rem;
}

.coach-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--burnt-terracotta);
  background: rgba(198, 93, 59, 0.08);
  border: 1px solid rgba(198, 93, 59, 0.18);
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
}

.coach-card-action {
  margin-top: auto;
}

/* ==========================================================================
   SECTION 03 – SUCCESS STORIES (EDITORIAL TESTIMONIAL CAROUSEL)
   ========================================================================== */
.coaches-stories-section {
  background: var(--bg-section-warm);
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
}

.stories-carousel-wrapper {
  position: relative;
  width: 100%;
}

.stories-carousel-viewport {
  overflow: hidden;
  width: 100%;
  padding: 0.5rem 0.25rem 1.5rem;
}

.stories-carousel-track {
  display: flex;
  gap: 2rem;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.story-editorial-card {
  flex: 0 0 100%;
  min-width: 100%;
  background: var(--bg-card);
  border: 1.5px solid var(--border-subtle);
  border-radius: 24px;
  box-shadow: 0 14px 38px rgba(40, 32, 29, 0.08);
  overflow: hidden;
  transition: border-color 0.3s ease;
}

.story-editorial-card:hover {
  border-color: rgba(198, 93, 59, 0.35);
}

.story-card-inner {
  display: grid;
  grid-template-columns: 360px 1fr;
  align-items: stretch;
}

.story-student-photo-col {
  position: relative;
  width: 100%;
  min-height: 380px;
  background: var(--bg-secondary);
}

.story-student-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.story-placement-pill {
  position: absolute;
  bottom: 20px;
  left: 20px;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.1rem;
  border-radius: 100px;
  background: rgba(26, 22, 21, 0.88);
  backdrop-filter: blur(10px);
  color: #FFFFFF;
  font-size: 0.85rem;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
}

.story-placement-pill i {
  color: #22c55e;
  font-size: 1rem;
}

.story-content-col {
  padding: 3rem 3.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.story-quote-mark {
  font-family: var(--font-serif);
  font-size: 5rem;
  line-height: 1;
  color: rgba(198, 93, 59, 0.18);
  position: absolute;
  top: 15px;
  left: 25px;
  pointer-events: none;
}

.story-student-name {
  font-family: var(--font-serif);
  font-size: 1.85rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.35rem;
}

.story-outcome-badge {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--burnt-terracotta);
  margin-bottom: 1.5rem;
}

.story-quote {
  font-size: 1.12rem;
  line-height: 1.75;
  color: var(--text-secondary);
  font-style: italic;
  margin: 0 0 2rem;
  position: relative;
  z-index: 1;
}

.story-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-subtle);
}

.story-meta-item {
  font-size: 0.85rem;
  color: var(--text-muted);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.story-meta-item i {
  color: var(--burnt-terracotta);
  font-size: 1rem;
}

.story-meta-item strong {
  color: var(--text-primary);
  font-weight: 700;
}

/* ==========================================================================
   SECTION 04 – EXPLORE OUR PROGRAMS (FOUR PROGRAM CARDS WITH URL PARAMS)
   ========================================================================== */
.coaches-programs-section {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
}

.four-programs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.8rem;
}

.program-quad-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-subtle);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(40, 32, 29, 0.06);
  display: flex;
  flex-direction: column;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s ease;
}

.program-quad-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(40, 32, 29, 0.12);
  border-color: rgba(198, 93, 59, 0.35);
}

.program-card-media {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--bg-secondary);
}

.program-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s ease;
}

.program-quad-card:hover .program-card-img {
  transform: scale(1.06);
}

.program-category-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  border-radius: 100px;
  background: rgba(26, 22, 21, 0.82);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.program-category-badge i {
  color: var(--sunset-amber, #E9A847);
}

.program-card-body {
  padding: 1.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.program-track-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
}

.program-track-meta i {
  color: var(--burnt-terracotta);
}

.program-quad-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.65rem;
  line-height: 1.25;
}

.program-quad-desc {
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 1.2rem;
  flex-grow: 1;
}

.program-coach-link-chip {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  margin-bottom: 1.4rem;
}

.program-coach-link-chip i {
  color: var(--burnt-terracotta);
  font-size: 0.95rem;
}

.program-coach-link-chip strong {
  color: var(--text-primary);
}

/* ==========================================================================
   SECTION 05 – FINAL CTA (READY TO START YOUR CAREER JOURNEY?)
   ========================================================================== */
.coaches-final-cta-section {
  padding: 5.5rem 0;
  background: var(--bg-primary);
  position: relative;
}

.coaches-final-cta-card {
  background: linear-gradient(135deg, rgba(198, 93, 59, 0.08) 0%, rgba(233, 168, 71, 0.06) 100%);
  border: 1.5px solid rgba(198, 93, 59, 0.22);
  border-radius: var(--radius-xl);
  padding: 4.8rem 2.5rem;
  max-width: 980px;
  margin: 0 auto;
}

.final-cta-heading {
  font-family: var(--font-serif);
  font-size: clamp(2.3rem, 4vw, 3.4rem);
  font-weight: 400;
  line-height: 1.2;
  color: var(--text-primary);
  margin-bottom: 1.2rem;
}

.final-cta-lead {
  font-size: 1.1rem;
  color: var(--text-secondary);
  max-width: 620px;
  margin: 0 auto 2.4rem;
  line-height: 1.7;
}

.final-cta-buttons-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.4rem;
  flex-wrap: wrap;
  margin-bottom: 1.8rem;
}

.final-cta-btn {
  padding: 0.85rem 2rem;
  font-size: 1rem;
  border-radius: 100px;
}

.final-cta-trust-note {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

/* ==========================================================================
   DARK THEME OVERRIDES FOR SECTIONS 02–05
   ========================================================================== */
[data-theme="dark"] .coach-profile-card,
[data-theme="dark"] .program-quad-card,
[data-theme="dark"] .story-editorial-card {
  background: #25201D;
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .coach-profile-card:hover,
[data-theme="dark"] .program-quad-card:hover,
[data-theme="dark"] .story-editorial-card:hover {
  border-color: rgba(233, 168, 71, 0.4);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
}

[data-theme="dark"] .coach-card-name,
[data-theme="dark"] .story-student-name,
[data-theme="dark"] .program-quad-title,
[data-theme="dark"] .final-cta-heading {
  color: #FFFFFF;
}

[data-theme="dark"] .coach-card-designation,
[data-theme="dark"] .story-quote,
[data-theme="dark"] .program-quad-desc,
[data-theme="dark"] .final-cta-lead {
  color: #C8BFB8;
}

[data-theme="dark"] .coach-tag {
  background: rgba(233, 168, 71, 0.1);
  border-color: rgba(233, 168, 71, 0.25);
  color: var(--sunset-amber);
}

[data-theme="dark"] .program-coach-link-chip {
  background: #1F1B19;
  border-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .program-coach-link-chip strong,
[data-theme="dark"] .story-meta-item strong {
  color: #FFFFFF;
}

[data-theme="dark"] .carousel-arrow-btn {
  background: #25201D;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

[data-theme="dark"] .coaches-final-cta-card {
  background: linear-gradient(135deg, rgba(198, 93, 59, 0.14) 0%, rgba(233, 168, 71, 0.08) 100%);
  border-color: rgba(255, 255, 255, 0.12);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS FOR SECTIONS 02–05
   ========================================================================== */
@media (max-width: 1199px) {
  .coach-profile-card {
    flex: 0 0 calc((100% - (1.6rem * 2)) / 3);
  }

  .four-programs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 991px) {
  .coach-profile-card {
    flex: 0 0 calc((100% - 1.6rem) / 2);
  }

  .story-card-inner {
    grid-template-columns: 1fr;
  }

  .story-student-photo-col {
    min-height: 280px;
  }

  .story-content-col {
    padding: 2.2rem 2rem;
  }
}

@media (max-width: 767px) {
  .coach-profile-card {
    flex: 0 0 100%;
  }

  .four-programs-grid {
    grid-template-columns: 1fr;
  }

  .story-content-col {
    padding: 1.8rem 1.4rem;
  }

  .story-student-name {
    font-size: 1.4rem;
  }

  .story-quote {
    font-size: 1rem;
  }

  .coaches-final-cta-card {
    padding: 3rem 1.5rem;
  }
}
`;

fs.writeFileSync('css/coaches.css', newCss, 'utf8');
console.log('Successfully updated css/coaches.css preserving Section 01');

// 3. WRITE js/coaches.js FOR CAROUSELS AND INTERACTIONS
const jsContent = `/**
 * CareerSpring Coaches Page Controller
 * - 4-Card Coaches Carousel Navigation
 * - Success Stories Testimonial Carousel Navigation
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

      const cardStyle = window.getComputedStyle(firstCard);
      const cardWidth = firstCard.offsetWidth;
      const gap = parseFloat(window.getComputedStyle(coachTrack).gap) || 25;
      const shift = currentIndex * (cardWidth + gap);

      coachTrack.style.transform = \`translate3d(-\${shift}px, 0, 0)\`;

      // Update Button States
      coachPrevBtn.disabled = currentIndex === 0;
      coachNextBtn.disabled = currentIndex >= maxIndex;

      // Update Indicator
      if (coachIndicator) {
        const start = currentIndex + 1;
        const end = Math.min(currentIndex + visibleCount, totalCards);
        coachIndicator.textContent = \`Viewing Mentors \${start}–\${end} of \${totalCards}\`;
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

      const shift = currentStoryIndex * 100;
      storyTrack.style.transform = \`translate3d(-\${shift}%, 0, 0)\`;

      storyPrevBtn.disabled = currentStoryIndex === 0;
      storyNextBtn.disabled = currentStoryIndex >= totalStories - 1;

      if (storyIndicator) {
        storyIndicator.textContent = \`Story \${currentStoryIndex + 1} of \${totalStories}\`;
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
});
`;

fs.writeFileSync('js/coaches.js', jsContent, 'utf8');
console.log('Successfully updated js/coaches.js');
