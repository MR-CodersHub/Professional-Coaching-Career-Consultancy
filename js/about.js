/**
 * CareerSpring – About Us Page Interactive Scripts
 * Handles:
 * 1. Miniature Compass Hotspots & Diorama Interactions
 * 2. Interactive Branching Career Universe
 * 3. Cinematic 4-Stage Storytelling Stepper
 * 4. Sculptural Typography 3D Motion Accents
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // =========================================================================
  // 1. MINIATURE COMPASS HOTSPOTS INTERACTION
  // =========================================================================
  const hotspots = document.querySelectorAll('.miniature-hotspot');

  hotspots.forEach(hotspot => {
    hotspot.addEventListener('click', function (e) {
      e.stopPropagation();
      const wasActive = this.classList.contains('active');
      hotspots.forEach(h => h.classList.remove('active'));
      if (!wasActive) {
        this.classList.add('active');
      }
    });
  });

  document.addEventListener('click', function () {
    hotspots.forEach(h => h.classList.remove('active'));
  });

  // =========================================================================
  // 2. INTERACTIVE BRANCHING CAREER UNIVERSE
  // =========================================================================
  const pathwayBtns = document.querySelectorAll('.pathway-tab-btn');
  const dossierCards = document.querySelectorAll('.dossier-card');
  const branchLines = document.querySelectorAll('.branch-path-line');
  const endpointNodes = document.querySelectorAll('.branch-endpoint-node');

  function activateBranch(branchKey) {
    // 1. Update buttons
    pathwayBtns.forEach(btn => {
      const isTarget = btn.getAttribute('data-branch') === branchKey;
      btn.classList.toggle('active', isTarget);
      btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // 2. Update dossiers
    dossierCards.forEach(card => {
      const isTarget = card.getAttribute('data-branch-content') === branchKey;
      card.classList.toggle('active', isTarget);
    });

    // 3. Update SVG Branch Lines
    branchLines.forEach(line => {
      const isTarget = line.getAttribute('data-branch-target') === branchKey;
      line.classList.toggle('active', isTarget);
    });

    // 4. Update Endpoints
    endpointNodes.forEach(node => {
      const isTarget = node.getAttribute('data-branch-node') === branchKey;
      node.classList.toggle('active', isTarget);
    });
  }

  let branchHoverTimer = null;

  pathwayBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      clearTimeout(branchHoverTimer);
      const branchKey = this.getAttribute('data-branch');
      activateBranch(branchKey);
    });

    btn.addEventListener('mouseenter', function () {
      const branchKey = this.getAttribute('data-branch');
      clearTimeout(branchHoverTimer);
      branchHoverTimer = setTimeout(() => {
        activateBranch(branchKey);
      }, 120);
    });

    btn.addEventListener('mouseleave', function () {
      clearTimeout(branchHoverTimer);
    });
  });

  endpointNodes.forEach(node => {
    node.addEventListener('click', function () {
      clearTimeout(branchHoverTimer);
      const branchKey = this.getAttribute('data-branch-node');
      activateBranch(branchKey);
    });

    node.addEventListener('mouseenter', function () {
      const branchKey = this.getAttribute('data-branch-node');
      clearTimeout(branchHoverTimer);
      branchHoverTimer = setTimeout(() => {
        activateBranch(branchKey);
      }, 120);
    });

    node.addEventListener('mouseleave', function () {
      clearTimeout(branchHoverTimer);
    });
  });

  // =========================================================================
  // 3. CINEMATIC 4-STAGE STORYTELLING STEPPER
  // =========================================================================
  const cinematicBtns = document.querySelectorAll('.cinematic-step-btn');
  const cinematicPanels = document.querySelectorAll('.cinematic-scene-panel');

  cinematicBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const targetStage = this.getAttribute('data-cinema-stage');

      cinematicBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      cinematicPanels.forEach(p => p.classList.remove('active'));

      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById('cinema-panel-' + targetStage);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // =========================================================================
  // 4. SCULPTURAL TYPOGRAPHY INTERACTION ACCENT
  // =========================================================================
  const sculpturalCards = document.querySelectorAll('.sculptural-pedestal-card');
  sculpturalCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      const monument = this.querySelector('.sculptural-monument-word');
      if (monument) {
        monument.style.transform = 'scale(1.05) translateX(6px)';
      }
    });
    card.addEventListener('mouseleave', function () {
      const monument = this.querySelector('.sculptural-monument-word');
      if (monument) {
        monument.style.transform = '';
      }
    });
  });

  console.log('CareerSpring About Us brand-story interactions initialized.');
});
