/**
 * CareerSpring – Programs Page Interactive Scripts
 * Handles:
 * 1. Category Chip Filtering for Programs Grid
 * 2. Interactive 4-Step Learning Pathway Tab Switching
 * 3. FAQ Accordion Expand / Collapse
 * 4. Smooth Anchor Scrolling & Modal Triggers
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // =========================================================================
  // 1. CATEGORY CHIP FILTERING
  // =========================================================================
  const categoryChips = document.querySelectorAll('.category-chip');
  const programCards = document.querySelectorAll('.program-pillar-card');

  categoryChips.forEach(chip => {
    chip.addEventListener('click', function () {
      const filterValue = this.getAttribute('data-filter');

      // Update active chip UI
      categoryChips.forEach(c => c.classList.remove('active'));
      this.classList.add('active');

      // Filter program cards
      programCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'grid';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // =========================================================================
  // 1B. DIRECT PROGRAM DETAILS & COACH NAVIGATION
  // =========================================================================
  const learnBtns = document.querySelectorAll('.pillar-learn-btn, .featured-program-card a.cs-btn');
  learnBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const target = this.getAttribute('href');
      if (target && !target.startsWith('#')) {
        window.location.href = target;
      }
    });
  });

  // Coach profile navigation links
  const coachLinks = document.querySelectorAll('.pillar-coach-bar');
  coachLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.stopPropagation(); // prevent triggering parent card click
      const href = this.getAttribute('href');
      if (href) {
        window.location.href = href;
      }
    });
  });

  // Also make entire program card clickable for smooth UX (excluding coach and learn button)
  programCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function (e) {
      if (e.target.closest('.pillar-learn-btn') || e.target.closest('.pillar-coach-bar')) return;
      const learnBtn = this.querySelector('.pillar-learn-btn');
      if (learnBtn) {
        const href = learnBtn.getAttribute('href');
        if (href) {
          window.location.href = href;
        }
      }
    });
  });

  // =========================================================================
  // 2. INTERACTIVE 4-STEP LEARNING PATHWAY
  // =========================================================================
  const pathwayBtns = document.querySelectorAll('.pathway-milestone-btn');
  const pathwayPanels = document.querySelectorAll('.pathway-panel');

  function activatePathwayStep(stepNumber) {
    // Update button states
    pathwayBtns.forEach(btn => {
      const isTarget = btn.getAttribute('data-step') === String(stepNumber);
      btn.classList.toggle('active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // Update panel visibility
    pathwayPanels.forEach(panel => {
      const isTarget = panel.id === 'pathway-panel-' + stepNumber;
      panel.classList.toggle('active', isTarget);
    });
  }

  pathwayBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const step = this.getAttribute('data-step');
      activatePathwayStep(step);
    });
  });

  // =========================================================================
  // 3. FAQ ACCORDION EXPAND / COLLAPSE
  // =========================================================================
  const accordionCards = document.querySelectorAll('.accordion-card');

  accordionCards.forEach(card => {
    const headerBtn = card.querySelector('.accordion-header-btn');
    const collapseBody = card.querySelector('.accordion-body-collapse');

    if (headerBtn && collapseBody) {
      headerBtn.addEventListener('click', function () {
        const isCurrentlyActive = card.classList.contains('active');

        // Optional: close other open accordion cards for clean single-open behavior
        accordionCards.forEach(c => {
          c.classList.remove('active');
          const otherBtn = c.querySelector('.accordion-header-btn');
          const otherBody = c.querySelector('.accordion-body-collapse');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherBody) otherBody.style.maxHeight = '0px';
        });

        if (!isCurrentlyActive) {
          card.classList.add('active');
          headerBtn.setAttribute('aria-expanded', 'true');
          collapseBody.style.maxHeight = collapseBody.scrollHeight + 30 + 'px';
        }
      });
    }
  });

  // Initialize initial accordion heights
  const activeAccordion = document.querySelector('.accordion-card.active .accordion-body-collapse');
  if (activeAccordion) {
    activeAccordion.style.maxHeight = activeAccordion.scrollHeight + 30 + 'px';
  }

  console.log('CareerSpring Programs page interactions initialized successfully.');
});
