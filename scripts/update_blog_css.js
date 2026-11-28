const fs = require('fs');

let css = fs.readFileSync('css/blog.css', 'utf8');

// 1. Replace .mag-cover and side cover styling so ALL covers are clean WHITE
const oldCoversBlockRegex = /\/\* Individual Magazine Cover[\s\S]*?\/\* Hero Carousel Navigation Controls \*\//;

const newCoversBlock = `/* Individual Magazine Cover (Clean White Style across all cards) */
.mag-cover {
  position: absolute;
  width: 320px;
  height: 460px;
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border-radius: 16px;
  box-shadow: 0 16px 38px rgba(40, 32, 29, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(40, 32, 29, 0.12);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
              opacity 0.5s ease, 
              box-shadow 0.5s ease,
              border-color 0.4s ease;
  cursor: pointer;
}

.mag-cover:focus-visible {
  outline: 2px solid var(--burnt-terracotta);
  outline-offset: 4px;
}

[data-theme="dark"] .mag-cover {
  background: #201b19 !important;
  color: #f7ede8 !important;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}

/* Center Active Highlighted Cover */
.mag-cover.mag-cover-center,
.mag-cover.active-center {
  left: 50%;
  z-index: 5;
  transform: translate3d(-70px, -10px, 0) scale(1.05) rotate(0deg);
  opacity: 1;
  background: #ffffff !important;
  border-top: 5px solid var(--burnt-terracotta) !important;
  box-shadow: 0 32px 70px rgba(40, 32, 29, 0.22), 0 4px 16px rgba(0, 0, 0, 0.08);
  cursor: default;
}

[data-theme="dark"] .mag-cover.mag-cover-center,
[data-theme="dark"] .mag-cover.active-center {
  background: #25201d !important;
  border-color: var(--burnt-terracotta);
}

.mag-cover.mag-cover-center .mag-cover-cta-wrap,
.mag-cover.active-center .mag-cover-cta-wrap {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

/* Left Angled Side Cover (White card styling) */
.mag-cover.mag-cover-left {
  left: 50%;
  transform: translate3d(-175px, 15px, 0) scale(0.88) rotate(-6deg);
  z-index: 2;
  opacity: 0.88;
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border: 1px solid rgba(40, 32, 29, 0.12);
}

.mag-cover.mag-cover-left:hover {
  opacity: 0.98;
  transform: translate3d(-180px, 8px, 0) scale(0.91) rotate(-4deg);
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
}

.mag-cover.mag-cover-left .mag-cover-title {
  color: var(--text-primary) !important;
}

.mag-cover.mag-cover-left .mag-cover-desc {
  color: var(--text-secondary) !important;
}

/* Right Angled Side Cover (White card styling) */
.mag-cover.mag-cover-right {
  left: 50%;
  transform: translate3d(35px, 18px, 0) scale(0.88) rotate(6deg);
  z-index: 3;
  opacity: 0.88;
  background: #ffffff !important;
  color: var(--text-primary) !important;
  border: 1px solid rgba(40, 32, 29, 0.12);
}

.mag-cover.mag-cover-right:hover {
  opacity: 0.98;
  transform: translate3d(40px, 10px, 0) scale(0.91) rotate(4deg);
  box-shadow: 0 24px 50px rgba(40, 32, 29, 0.18);
}

.mag-cover.mag-cover-right .mag-cover-title {
  color: var(--text-primary) !important;
}

.mag-cover.mag-cover-right .mag-cover-desc {
  color: var(--text-secondary) !important;
}

/* Hidden Inactive Covers in 5-Card Carousel */
.mag-cover.mag-cover-hidden {
  left: 50%;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translate3d(-70px, 45px, 0) scale(0.65) !important;
  z-index: 0 !important;
}

/* CTA Read Button inside cover */
.mag-cover-cta-wrap {
  margin-top: 0.8rem;
  opacity: 0;
  pointer-events: none;
  transform: translateY(6px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.mag-cover-read-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF !important;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(198, 93, 59, 0.3);
}

.mag-cover-read-btn:hover {
  background: var(--burnt-terracotta-hover, #AF4F30);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(198, 93, 59, 0.45);
}

/* Hero Carousel Navigation Controls */`;

if (oldCoversBlockRegex.test(css)) {
  css = css.replace(oldCoversBlockRegex, newCoversBlock);
  console.log('Replaced hero cover styles with clean white 5-card carousel styling');
} else {
  console.error('Could not match oldCoversBlockRegex');
}

// 2. Add Heading 2nd line orange styling and outline resets
const headingEnhancements = `
/* All Section Headings Second Line in Orange Terracotta */
.blog-section-title em,
.blog-section-title .accent-text,
.blog-section-title .serif-accent,
.blog-cta-headline em,
.blog-cta-headline .accent-text,
.blog-hero-title em,
.blog-hero-title .accent-text,
.benchmark-box-title em {
  font-family: var(--font-serif) !important;
  font-style: italic !important;
  color: var(--burnt-terracotta, #C65D3B) !important;
}

/* Focus and Outline reset to prevent browser blue borders (Image 3 & 9) */
.blog-masthead-meta,
.eyebrow-pill,
.blog-masthead-meta span,
.eyebrow-pill span {
  outline: none !important;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
`;

// Append heading enhancements
css += '\n' + headingEnhancements;

// 3. Add desktop styles for Section 05 Data Benchmark Stats Cards
const statsCardsDesktopStyles = `
/* Section 05: Data-Driven Recruitment Benchmarks Desktop Styles */
.insights-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.8rem;
  margin-top: 3rem;
  margin-bottom: 3.5rem;
}

.stat-editorial-card {
  background: var(--bg-card, #FFFFFF);
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.1));
  border-radius: 18px;
  padding: 2.2rem 1.8rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 10px 28px rgba(40, 32, 29, 0.05);
  position: relative;
  overflow: hidden;
}

.stat-editorial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--burnt-terracotta, #C65D3B);
}

.stat-editorial-card:hover {
  transform: translateY(-4px);
  border-color: rgba(198, 93, 59, 0.35);
  box-shadow: 0 16px 36px rgba(198, 93, 59, 0.12);
}

.stat-metric-pill {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burnt-terracotta, #C65D3B);
  margin-bottom: 0.75rem;
}

.stat-num-hero {
  font-family: var(--font-serif);
  font-size: clamp(2.8rem, 4vw, 3.8rem);
  font-weight: 700;
  color: var(--burnt-terracotta, #C65D3B);
  line-height: 1;
  margin-bottom: 0.8rem;
  letter-spacing: -0.02em;
}

.stat-metric-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary, #1A1615);
  margin-bottom: 0.6rem;
  line-height: 1.35;
}

.stat-metric-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary, #655E5A);
  margin: 0;
}

[data-theme="dark"] .stat-editorial-card {
  background: #201B19;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

[data-theme="dark"] .stat-metric-title {
  color: #FFFFFF;
}

[data-theme="dark"] .stat-metric-desc {
  color: #C8BFB8;
}
`;

css += '\n' + statsCardsDesktopStyles;

// 4. Add Consultation Modal Complete High-Fidelity Styling (Fixes Image 1)
const modalStyles = `
/* Consultation Booking Modal Complete High-Fidelity Styling */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(16, 12, 10, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.modal-overlay.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.modal-dialog-box {
  background: var(--bg-card, #FFFFFF);
  border-radius: 20px;
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.12));
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  transform: translateY(20px) scale(0.97);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-overlay.active .modal-dialog-box {
  transform: translateY(0) scale(1);
}

.modal-header-cs {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.8rem 2rem 1.2rem;
  border-bottom: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
}

.modal-title-group h3 {
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.modal-title-group p {
  font-size: 0.88rem;
  color: var(--text-muted);
  margin-bottom: 0;
}

.modal-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(40, 32, 29, 0.06);
  border: none;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-close-btn:hover {
  background: var(--burnt-terracotta, #C65D3B);
  color: #FFFFFF;
}

.modal-body-cs {
  padding: 1.8rem 2rem 2rem;
}

.form-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.1rem;
}

@media (max-width: 600px) {
  .form-grid-2 {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
}

.form-group-cs {
  margin-bottom: 1.15rem;
  display: flex;
  flex-direction: column;
}

.form-label-cs {
  display: block;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
  letter-spacing: 0.01em;
}

.form-control-cs {
  width: 100% !important;
  box-sizing: border-box !important;
  padding: 0.85rem 1.1rem;
  border-radius: 10px;
  border: 1.5px solid var(--border-subtle, rgba(40, 32, 29, 0.15));
  background: var(--bg-card-contrast, #FAFAFA);
  color: var(--text-primary, #1A1615);
  font-family: inherit;
  font-size: 0.95rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-control-cs:focus {
  outline: none;
  border-color: var(--burnt-terracotta, #C65D3B);
  box-shadow: 0 0 0 3px rgba(198, 93, 59, 0.18);
  background: var(--bg-card, #FFFFFF);
}

textarea.form-control-cs {
  min-height: 100px;
  resize: vertical;
}

.modal-footer-cs {
  padding-top: 1.2rem;
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  border-top: 1px solid var(--border-subtle, rgba(40, 32, 29, 0.08));
}

[data-theme="dark"] .modal-dialog-box {
  background: #1e1b19;
  border-color: rgba(255, 255, 255, 0.1);
  color: #F7EDE8;
}

[data-theme="dark"] .modal-header-cs {
  border-bottom-color: rgba(255, 255, 255, 0.08);
}

[data-theme="dark"] .modal-close-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
}

[data-theme="dark"] .form-control-cs {
  background: #28221f;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

[data-theme="dark"] .form-control-cs:focus {
  background: #2e2724;
  border-color: var(--burnt-terracotta);
}

[data-theme="dark"] .modal-footer-cs {
  border-top-color: rgba(255, 255, 255, 0.08);
}
`;

css += '\n' + modalStyles;

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('css/blog.css successfully updated with all fixes!');
