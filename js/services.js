/**
 * CareerSpring – Services Page Dedicated Scripts (js/services.js)
 * Interactivity for Circular Career Journey Stepper, FAQ Accordion, and Consultation Modal
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initFaqAccordion();
    initSmoothAnchors();
    initConsultationModal();
    initCareerJourneyStepper();
  });

  /**
   * 1. FAQ Accordion Handler
   */
  function initFaqAccordion() {
    var accordionHeaders = document.querySelectorAll('.accordion-header-cs');
    if (!accordionHeaders.length) return;

    accordionHeaders.forEach(function (header) {
      header.addEventListener('click', function () {
        var currentItem = this.closest('.accordion-item-cs');
        var isActive = currentItem.classList.contains('active');

        // Close all items
        document.querySelectorAll('.accordion-item-cs').forEach(function (item) {
          item.classList.remove('active');
          var btn = item.querySelector('.accordion-header-cs');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        // Toggle clicked item
        if (!isActive) {
          currentItem.classList.add('active');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /**
   * 2. Smooth Scrolling for In-page Anchors
   */
  function initSmoothAnchors() {
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;

        var targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          var navHeight = 80;
          var targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /**
   * 3. Interactive Circular Career Guidance Journey Stepper
   */
  function initCareerJourneyStepper() {
    var journeyWrapper = document.getElementById('how-it-works');
    if (!journeyWrapper) return;

    var state = {
      currentStep: 1,
      totalSteps: 5,
      selectedGoal: 'Land My First Graduate Job',
      selectedNeeds: ['Resume Building & ATS Optimization', 'Mock Interview Drills (STAR)']
    };

    var nodes = journeyWrapper.querySelectorAll('.milestone-node');
    var panels = journeyWrapper.querySelectorAll('.journey-panel');
    var progressBar = journeyWrapper.querySelector('.journey-progress-bar');
    var stepIndicator = document.getElementById('journey-step-indicator');
    var prevBtn = document.getElementById('journey-prev-btn');
    var nextBtn = document.getElementById('journey-next-btn');

    // Summary Elements in Step 5
    var summaryGoal = document.getElementById('summary-selected-goal');
    var summaryNeeds = document.getElementById('summary-selected-needs');

    function updateStep(stepNum) {
      if (stepNum < 1) stepNum = 1;
      if (stepNum > state.totalSteps) stepNum = state.totalSteps;
      state.currentStep = stepNum;

      // Update Node States
      nodes.forEach(function (node) {
        var nodeStep = parseInt(node.getAttribute('data-step'), 10);
        node.classList.remove('active', 'completed');
        if (nodeStep === state.currentStep) {
          node.classList.add('active');
        } else if (nodeStep < state.currentStep) {
          node.classList.add('completed');
        }
      });

      // Update Progress Bar
      if (progressBar) {
        var pct = ((state.currentStep - 1) / (state.totalSteps - 1)) * 100;
        progressBar.style.width = pct + '%';
      }

      // Update Panels
      panels.forEach(function (panel) {
        panel.classList.remove('active');
        if (parseInt(panel.getAttribute('data-panel'), 10) === state.currentStep) {
          panel.classList.add('active');
        }
      });

      // Update Indicator Text
      if (stepIndicator) {
        stepIndicator.textContent = 'Step ' + state.currentStep + ' of ' + state.totalSteps;
      }

      // Update Prev / Next Buttons
      if (prevBtn) {
        prevBtn.disabled = state.currentStep === 1;
      }

      if (nextBtn) {
        if (state.currentStep === state.totalSteps) {
          nextBtn.innerHTML = '<span>Confirm & Book Consultation</span> <i class="bi bi-arrow-right"></i>';
        } else {
          nextBtn.innerHTML = '<span>Continue</span> <i class="bi bi-chevron-right"></i>';
        }
      }

      // Render Summary on Step 5
      if (state.currentStep === 5) {
        if (summaryGoal) {
          summaryGoal.textContent = state.selectedGoal || 'General Career Guidance';
        }
        if (summaryNeeds) {
          summaryNeeds.textContent = state.selectedNeeds.length > 0 ? state.selectedNeeds.join(', ') : 'Comprehensive Advisory Track';
        }
      }
    }

    // Node click
    nodes.forEach(function (node) {
      node.addEventListener('click', function () {
        var targetStep = parseInt(this.getAttribute('data-step'), 10);
        updateStep(targetStep);
      });
    });

    // Prev button click
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (state.currentStep > 1) {
          updateStep(state.currentStep - 1);
        }
      });
    }

    // Next button click
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (state.currentStep < state.totalSteps) {
          updateStep(state.currentStep + 1);
        } else if (state.currentStep === state.totalSteps) {
          // Open consultation modal with user's choices populated
          openModalWithPreferences(state.selectedGoal, state.selectedNeeds);
        }
      });
    }

    // Step 1: Goal Selection Chips (Single Select)
    var goalChips = journeyWrapper.querySelectorAll('.goal-chip-btn');
    goalChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        goalChips.forEach(function (c) { c.classList.remove('selected'); });
        this.classList.add('selected');
        state.selectedGoal = this.getAttribute('data-value') || this.textContent.trim();
      });
    });

    // Step 2: Needs Selection Chips (Multi Select)
    var needChips = journeyWrapper.querySelectorAll('.need-chip-btn');
    needChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var val = this.getAttribute('data-value') || this.textContent.trim();
        if (this.classList.contains('selected')) {
          this.classList.remove('selected');
          state.selectedNeeds = state.selectedNeeds.filter(function (n) { return n !== val; });
        } else {
          this.classList.add('selected');
          state.selectedNeeds.push(val);
        }
      });
    });

    // Helper: Open Modal with Pre-populated Notes & Program
    function openModalWithPreferences(goal, needs) {
      var modal = document.getElementById('consultation-modal');
      if (!modal) return;

      var select = document.getElementById('client-program');
      var notes = document.getElementById('client-notes');

      if (select) {
        if (needs.some(function (n) { return n.toLowerCase().includes('resume'); })) {
          select.value = 'Resume Building';
        } else if (needs.some(function (n) { return n.toLowerCase().includes('interview'); })) {
          select.value = 'Interview Preparation';
        } else {
          select.value = 'Career Coaching';
        }
      }

      if (notes) {
        var summaryText = 'Goal: ' + goal + ' | Focus Areas: ' + needs.join(', ');
        notes.value = summaryText;
      }

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    // Initialize to Step 1
    updateStep(1);
  }

  /**
   * 4. Consultation Modal Handler (Shared Overlay)
   */
  function initConsultationModal() {
    var modal = document.getElementById('consultation-modal');
    if (!modal) return;

    var openButtons = document.querySelectorAll('[data-open-modal="consultation"]');
    var closeButtons = modal.querySelectorAll('[data-close-modal]');
    var form = document.getElementById('consultation-booking-form');
    var successMsg = document.getElementById('modal-booking-success');

    function openModal(defaultProgram) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (defaultProgram) {
        var select = document.getElementById('client-program');
        if (select) select.value = defaultProgram;
      }
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      if (form) {
        setTimeout(function () {
          form.reset();
          form.style.display = 'block';
          if (successMsg) successMsg.classList.remove('active');
        }, 300);
      }
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var prog = this.getAttribute('data-program') || '';
        openModal(prog);
      });
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        closeModal();
      });
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.style.display = 'none';
        if (successMsg) successMsg.classList.add('active');
      });
    }
  }

})();
