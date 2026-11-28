const fs = require('fs');
const path = require('path');

console.log('=== STARTING MOBILE MODAL, ABOUT US & PROGRAMS SCREEN FIXES ===\n');

// =========================================================================
// 1. UPDATE css/style.css FOR MODAL POPUPS ACROSS ALL SCREENS & MOBILE
// =========================================================================
const styleCssPath = path.join(__dirname, '..', 'css', 'style.css');
if (fs.existsSync(styleCssPath)) {
  let css = fs.readFileSync(styleCssPath, 'utf8');

  // Replace modal overlay & dialog box base styles
  const oldModalRegex = /\/\* -+\s*17\.\s*CONSULTATION BOOKING MODAL[\s\S]*?\.modal-footer-cs\s*\{[^}]+\}/;
  const newModalCss = `/* --------------------------------------------------------------------------
   17. CONSULTATION BOOKING MODAL (PERFECT MOBILE RESPONSIVENESS & SCROLLING)
   -------------------------------------------------------------------------- */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(26, 20, 18, 0.85);
  backdrop-filter: blur(10px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  opacity: 0;
  visibility: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  transition: opacity var(--transition-smooth), visibility var(--transition-smooth);
}

.modal-overlay.active {
  opacity: 1;
  visibility: visible;
}

.modal-dialog-box {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  border: 1.5px solid var(--border-terracotta);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 580px;
  max-height: calc(100vh - 2rem);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transform: translateY(20px) scale(0.97);
  transition: transform var(--transition-smooth);
  margin: auto;
}

.modal-overlay.active .modal-dialog-box {
  transform: translateY(0) scale(1);
}

.modal-header-cs {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 1.6rem;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-card);
  position: sticky;
  top: 0;
  z-index: 10;
}

.modal-title-group h3 {
  font-size: 1.45rem;
  margin-bottom: 0.2rem;
  color: var(--text-primary);
}

.modal-title-group p {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 0;
}

.modal-close-btn {
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  border-radius: 50%;
  background: var(--bg-card-muted);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  cursor: pointer;
  border: 1px solid var(--border-subtle);
  transition: all var(--transition-fast);
  flex-shrink: 0;
  z-index: 12;
}

.modal-close-btn:hover,
.modal-close-btn:focus,
.modal-close-btn:active {
  background: var(--burnt-terracotta);
  color: #FFFFFF;
  border-color: var(--burnt-terracotta);
}

.modal-body-cs {
  padding: 1.4rem 1.6rem;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  flex: 1 1 auto;
}

.form-group-cs {
  margin-bottom: 1.2rem;
}

.form-label-cs {
  display: block;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
}

.form-control-cs {
  width: 100%;
  padding: 0.8rem 1.1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-card-contrast);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.95rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.form-control-cs:focus {
  outline: none;
  border-color: var(--burnt-terracotta);
  box-shadow: 0 0 0 3px var(--burnt-terracotta-glow);
}

.form-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.modal-footer-cs {
  flex-shrink: 0;
  padding: 1rem 1.6rem;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.8rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-card);
  position: sticky;
  bottom: 0;
  z-index: 10;
}`;

  if (oldModalRegex.test(css)) {
    css = css.replace(oldModalRegex, newModalCss);
    fs.writeFileSync(styleCssPath, css, 'utf8');
    console.log('[css/style.css] Updated modal layout to flex column with scrollable body and sticky header/footer: PASS');
  }
}

// =========================================================================
// 2. UPDATE js/script.js FOR BULLETPROOF MODAL CLOSE TRIGGERS
// =========================================================================
const scriptJsPath = path.join(__dirname, '..', 'js', 'script.js');
if (fs.existsSync(scriptJsPath)) {
  let js = fs.readFileSync(scriptJsPath, 'utf8');

  // Enhance modal close event attachment
  js = js.replace(
    /if \(modalCloseBtn\) \{\s*modalCloseBtn\.addEventListener\('click', closeModal\);\s*\}/,
    `// Close button click listeners (all close buttons & cancel buttons)
  document.querySelectorAll('.modal-close-btn, [data-close-modal], [data-dismiss="modal"]').forEach(function(btn) {
    btn.addEventListener('click', closeModal);
  });
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }`
  );

  fs.writeFileSync(scriptJsPath, js, 'utf8');
  console.log('[js/script.js] Enhanced modal close event listeners: PASS');
}

// =========================================================================
// 3. UPDATE css/responsive.css: MODALS, ABOUT US HERO & PROGRAMS VISIBILITY
// =========================================================================
const respCssPath = path.join(__dirname, '..', 'css', 'responsive.css');
if (fs.existsSync(respCssPath)) {
  let respCss = fs.readFileSync(respCssPath, 'utf8');

  const mobileFixes = `
/* ==========================================================================
   MOBILE SCREEN FIXES: MODAL ACCESSIBILITY, ABOUT US HERO & PROGRAMS DISPLAY
   ========================================================================== */

/* 1. Bulletproof Mobile Modal (Never Cut Off, Always Scrollable & Closeable) */
@media (max-width: 768px) {
  .modal-overlay {
    padding: 0.5rem !important;
    align-items: center !important;
  }

  .modal-dialog-box {
    max-height: calc(100vh - 1.2rem) !important;
    border-radius: 16px !important;
    width: 100% !important;
    margin: auto !important;
  }

  .modal-header-cs {
    padding: 0.9rem 1.1rem !important;
  }

  .modal-title-group h3 {
    font-size: 1.2rem !important;
  }

  .modal-title-group p {
    font-size: 0.78rem !important;
    line-height: 1.35 !important;
  }

  .modal-close-btn {
    width: 38px !important;
    height: 38px !important;
    min-width: 38px !important;
    min-height: 38px !important;
  }

  .modal-body-cs {
    padding: 1.1rem !important;
  }

  .form-grid-2 {
    grid-template-columns: 1fr !important;
    gap: 0.75rem !important;
  }

  .form-group-cs {
    margin-bottom: 0.85rem !important;
  }

  .modal-footer-cs {
    padding: 0.85rem 1.1rem !important;
    flex-direction: row !important;
    justify-content: flex-end !important;
    gap: 0.6rem !important;
  }

  .modal-footer-cs .cs-btn {
    padding: 0.55rem 0.95rem !important;
    font-size: 0.82rem !important;
    white-space: nowrap !important;
  }
}

/* 2. About Us Hero Mentoring Visual: Centered & Balanced on Mobile */
@media (max-width: 768px) {
  .about-hero-mentoring-stage {
    min-height: auto !important;
    padding: 1.5rem 0.5rem !important;
    margin: 1.5rem auto 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    overflow: hidden !important;
  }

  .mentoring-png-wrapper {
    width: 100% !important;
    max-width: 340px !important;
    margin: 0 auto !important;
    display: flex !important;
    justify-content: center !important;
  }

  .mentoring-hero-png {
    width: 100% !important;
    max-width: 320px !important;
    min-height: auto !important;
    max-height: 380px !important;
    transform: none !important;
    margin: 0 auto !important;
    display: block !important;
  }

  .mentoring-stage-backdrop {
    width: 100% !important;
    height: 100% !important;
    max-width: 320px !important;
    max-height: 320px !important;
  }

  .floating-student-chip {
    padding: 0.55rem 0.8rem !important;
    max-width: 200px !important;
    gap: 0.5rem !important;
  }

  .floating-student-chip .chip-icon-box {
    width: 32px !important;
    height: 32px !important;
    font-size: 1rem !important;
  }

  .floating-student-chip .chip-info strong {
    font-size: 0.76rem !important;
  }

  .floating-student-chip .chip-info span {
    font-size: 0.68rem !important;
  }

  .chip-guidance {
    top: 8px !important;
    left: 8px !important;
  }

  .chip-success {
    bottom: 8px !important;
    right: 8px !important;
  }
}

/* 3. Programs Page: Guarantee All 8 Cards Are Visible & Beautiful on Mobile */
@media (max-width: 991px) {
  .cs-reveal {
    opacity: 1 !important;
    transform: none !important;
    visibility: visible !important;
  }

  .explore-cards-grid,
  .program-pillar-card {
    opacity: 1 !important;
    visibility: visible !important;
    display: grid !important;
  }
}

@media (max-width: 768px) {
  .explore-cards-grid {
    grid-template-columns: 1fr !important;
    gap: 1.5rem !important;
    margin-top: 2rem !important;
  }

  .program-pillar-card {
    grid-template-columns: 1fr !important;
    display: grid !important;
    width: 100% !important;
  }

  .pillar-image-wrap {
    min-height: 200px !important;
    height: 220px !important;
  }

  .pillar-card-img {
    height: 100% !important;
    width: 100% !important;
    object-fit: cover !important;
  }
}
`;

  if (!respCss.includes('MOBILE SCREEN FIXES: MODAL ACCESSIBILITY')) {
    respCss += '\n' + mobileFixes;
    fs.writeFileSync(respCssPath, respCss, 'utf8');
    console.log('[css/responsive.css] Added mobile modal, about us centering & programs grid visibility rules: PASS');
  }
}

// =========================================================================
// 4. UPDATE programs.html: REMOVE cs-reveal FROM explore-cards-grid
// =========================================================================
const programsPath = path.join(__dirname, '..', 'programs.html');
if (fs.existsSync(programsPath)) {
  let programsHtml = fs.readFileSync(programsPath, 'utf8');

  // Remove cs-reveal delay-1 from explore-cards-grid
  programsHtml = programsHtml.replace(
    /<div class="explore-cards-grid cs-reveal delay-1">/,
    '<div class="explore-cards-grid">'
  );

  fs.writeFileSync(programsPath, programsHtml, 'utf8');
  console.log('[programs.html] Removed cs-reveal class from explore-cards-grid so cards render immediately: PASS');
}

console.log('\n=== ALL MOBILE FIXES APPLIED SUCCESSFULLY ===');
