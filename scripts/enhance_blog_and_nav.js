const fs = require('fs');

console.log('Starting enhancement for coaches active navlink and blog-detail page...');

// ============================================================================
// 1. UPDATE JS/SCRIPT.JS (FIX COACHES ACTIVE NAVLINK BUG)
// ============================================================================
let scriptJs = fs.readFileSync('js/script.js', 'utf8');

// Update route definitions
const oldRouteDefs = `  const isProgramDetail = !isContact && !isBlog && (path.includes('/programs/') || path.includes('program-detail') || document.body.classList.contains('program-detail-body'));
  const isPrograms = !isContact && !isBlog && !isServices && (isProgramDetail || path.includes('programs.html') || document.body.classList.contains('programs-page-body'));
  const isHome1 = !isContact && !isBlog && !isHome2 && !isAbout && !isPrograms && !isServices;`;

const newRouteDefs = `  const isProgramDetail = !isContact && !isBlog && (path.includes('/programs/') || path.includes('program-detail') || document.body.classList.contains('program-detail-body'));
  const isPrograms = !isContact && !isBlog && !isServices && (isProgramDetail || path.includes('programs.html') || document.body.classList.contains('programs-page-body'));
  const isCoaches = !isContact && !isBlog && !isServices && (path.includes('coaches.html') || path.includes('/coaches') || document.body.classList.contains('coaches-page-body'));
  const isHome1 = !isContact && !isBlog && !isHome2 && !isAbout && !isPrograms && !isServices && !isCoaches;`;

if (scriptJs.includes(oldRouteDefs)) {
  scriptJs = scriptJs.replace(oldRouteDefs, newRouteDefs);
  console.log('[script.js] Updated route definitions to include isCoaches.');
} else {
  console.log('[script.js] Route definitions pattern not found, checking alternative...');
}

// Update updateActiveNavOnScroll
const oldScrollLogic = `    if (isPrograms) {
      setActiveNavLink(getNavLinkByText('programs'));
      return;
    }
    if (isAbout) {
      setActiveNavLink(getNavLinkByText('about us'));
      return;
    }`;

const newScrollLogic = `    if (isCoaches) {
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
    }`;

if (scriptJs.includes(oldScrollLogic)) {
  scriptJs = scriptJs.replace(oldScrollLogic, newScrollLogic);
  console.log('[script.js] Updated updateActiveNavOnScroll with isCoaches.');
}

// Update initial active nav setting
const oldInitialLogic = `    } else if (isPrograms) {
      setActiveNavLink(getNavLinkByText('programs'));
    } else if (isAbout) {`;

const newInitialLogic = `    } else if (isCoaches) {
      setActiveNavLink(getNavLinkByText('coaches'));
    } else if (isPrograms) {
      setActiveNavLink(getNavLinkByText('programs'));
    } else if (isAbout) {`;

if (scriptJs.includes(oldInitialLogic)) {
  scriptJs = scriptJs.replace(oldInitialLogic, newInitialLogic);
  console.log('[script.js] Updated initial active nav setting with isCoaches.');
}

fs.writeFileSync('js/script.js', scriptJs, 'utf8');
console.log('js/script.js updated successfully.');

// ============================================================================
// 2. CREATE CSS/BLOG-DETAIL.CSS (GORGEOUS STYLING FOR BLOG DETAIL PAGE)
// ============================================================================
const blogDetailCss = `/* ==========================================================================
   CAREERSPRING BLOG DETAIL PAGE DEDICATED STYLESHEET
   - Reading Progress Bar
   - Editorial Masthead & Meta Byline
   - Interactive Table of Contents (Sticky Sidebar)
   - Rich Typography, Pull Quotes & Drop Caps
   - Interactive Strategic Levers
   - Career Plateau Self-Diagnostic Interactive Checklist
   - Author Spotlight Card
   - Strategic Executive FAQ Accordion
   - Related Intelligence Reading Cards
   - Executive Memo Newsletter Box
   - Monument Final Call to Action
   - Dark Theme & RTL Support
   ========================================================================== */

/* --------------------------------------------------------------------------
   BASE & PROGRESS BAR
   -------------------------------------------------------------------------- */
.blog-detail-body {
  background-color: var(--warm-ivory, #FAF8F5);
  color: var(--dark-espresso, #1F1612);
  overflow-x: hidden;
  position: relative;
}

[data-theme="dark"] .blog-detail-body {
  background-color: #120D0A !important;
  color: #EDE8E3 !important;
}

/* Fixed Reading Progress Bar */
.reading-progress-track {
  position: fixed;
  top: 72px;
  left: 0;
  width: 100%;
  height: 4px;
  background: rgba(110, 98, 89, 0.1);
  z-index: 999;
}

.reading-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, var(--sunset-amber, #E9A847), var(--burnt-terracotta, #DE5A34));
  transition: width 0.1s ease-out;
}

/* --------------------------------------------------------------------------
   BREADCRUMB & ARTICLE HEADER
   -------------------------------------------------------------------------- */
.blog-detail-main {
  padding: 120px 0 80px;
}

.article-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--muted-stone, #6E6259);
  margin-bottom: 2rem;
}

.article-breadcrumb a {
  color: var(--muted-stone, #6E6259);
  text-decoration: none;
  transition: color 0.2s ease;
}

.article-breadcrumb a:hover {
  color: var(--burnt-terracotta, #DE5A34);
}

.article-breadcrumb i {
  font-size: 0.75rem;
  opacity: 0.5;
}

.article-breadcrumb .current-crumb {
  color: var(--burnt-terracotta, #DE5A34);
}

.article-header-wrap {
  margin-bottom: 2.5rem;
}

.article-headline-main {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: clamp(2.4rem, 4.2vw, 3.6rem);
  line-height: 1.18;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 1.25rem;
  letter-spacing: -0.02em;
}

[data-theme="dark"] .article-headline-main {
  color: #FFFFFF !important;
}

.article-headline-main .serif-accent {
  font-family: var(--font-serif, 'DM Serif Display', Georgia, serif) !important;
  font-style: italic !important;
  color: var(--burnt-terracotta, #DE5A34) !important;
}

[data-theme="dark"] .article-headline-main .serif-accent {
  color: var(--burnt-terracotta-light, #DE7958) !important;
}

.article-subheadline-lead {
  font-size: 1.25rem;
  line-height: 1.65;
  color: var(--muted-stone, #5A4E45);
  max-width: 860px;
  margin-bottom: 2rem;
}

[data-theme="dark"] .article-subheadline-lead {
  color: #C0B7AE;
}

/* Byline & Social Bar */
.article-byline-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 0;
  border-top: 1px solid rgba(110, 98, 89, 0.16);
  border-bottom: 1px solid rgba(110, 98, 89, 0.16);
  flex-wrap: wrap;
  gap: 1.5rem;
}

[data-theme="dark"] .article-byline-bar {
  border-color: rgba(255, 255, 255, 0.1);
}

.author-meta-block {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar-img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--burnt-terracotta, #DE5A34);
}

.author-full-name {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.15rem;
  color: var(--dark-espresso, #1F1612);
  line-height: 1.2;
}

[data-theme="dark"] .author-full-name {
  color: #FFFFFF;
}

.author-title-role {
  font-size: 0.8rem;
  color: var(--muted-stone, #6E6259);
}

[data-theme="dark"] .author-title-role {
  color: #A39A8E;
}

.article-date-meta {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.85rem;
  color: var(--muted-stone, #6E6259);
  flex-wrap: wrap;
}

[data-theme="dark"] .article-date-meta {
  color: #B5ACA3;
}

.meta-dot {
  opacity: 0.4;
}

.article-social-share-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.share-btn-pill {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(110, 98, 89, 0.2);
  background: #FFFFFF;
  color: var(--dark-espresso, #1F1612);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.25s ease;
  text-decoration: none;
}

[data-theme="dark"] .share-btn-pill {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

.share-btn-pill:hover {
  background: var(--burnt-terracotta, #DE5A34);
  color: #FFFFFF;
  border-color: var(--burnt-terracotta, #DE5A34);
  transform: translateY(-2px);
}

/* Featured Visual Banner */
.article-featured-banner {
  margin: 2.5rem 0 3.5rem;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(31, 22, 18, 0.1);
  border: 1px solid rgba(222, 90, 52, 0.2);
  position: relative;
}

[data-theme="dark"] .article-featured-banner {
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
}

.article-hero-photo {
  width: 100%;
  height: auto;
  max-height: 520px;
  object-fit: cover;
  display: block;
}

.article-caption-tag {
  position: absolute;
  bottom: 18px;
  left: 20px;
  background: rgba(31, 22, 18, 0.85);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

/* --------------------------------------------------------------------------
   EDITORIAL LAYOUT (PROSE + SIDEBAR)
   -------------------------------------------------------------------------- */
.article-editorial-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 3.5rem;
  align-items: start;
}

/* Article Prose Typography */
.article-prose-content {
  font-size: 1.12rem;
  line-height: 1.85;
  color: var(--dark-espresso, #1F1612);
}

[data-theme="dark"] .article-prose-content {
  color: #E2DBD4 !important;
}

.article-prose-content h2 {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 2rem;
  color: var(--dark-espresso, #1F1612);
  margin: 2.8rem 0 1.25rem;
  line-height: 1.25;
}

[data-theme="dark"] .article-prose-content h2 {
  color: #FFFFFF !important;
}

.article-prose-content p {
  margin-bottom: 1.5rem;
}

/* Drop Cap on Opening Paragraph */
.article-prose-content > p:first-of-type::first-letter {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 3.8rem;
  float: left;
  line-height: 0.8;
  padding-right: 12px;
  padding-top: 4px;
  color: var(--burnt-terracotta, #DE5A34);
  font-weight: 700;
}

/* Key Takeaways Callout Card */
.article-takeaways-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 2.2rem 2rem;
  border: 1px solid rgba(222, 90, 52, 0.22);
  box-shadow: 0 12px 35px rgba(222, 90, 52, 0.08);
  margin-bottom: 2.5rem;
  position: relative;
}

[data-theme="dark"] .article-takeaways-card {
  background: #1B1410;
  border-color: rgba(222, 90, 52, 0.28);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
}

.takeaways-title {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.45rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

[data-theme="dark"] .takeaways-title {
  color: #FFFFFF;
}

.takeaways-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.takeaways-list li {
  position: relative;
  padding-left: 28px;
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--muted-stone, #5A4E45);
}

[data-theme="dark"] .takeaways-list li {
  color: #C0B7AE;
}

.takeaways-list li::before {
  content: '✦';
  position: absolute;
  left: 0;
  top: 0;
  color: var(--burnt-terracotta, #DE5A34);
  font-size: 1rem;
}

/* Pull Quotes / Blockquotes */
.editorial-blockquote {
  font-family: var(--font-serif, 'DM Serif Display', Georgia, serif);
  font-size: 1.55rem;
  font-style: italic;
  line-height: 1.55;
  color: var(--dark-espresso, #1F1612);
  border-left: 4px solid var(--burnt-terracotta, #DE5A34);
  padding: 1.25rem 2rem;
  margin: 2.5rem 0;
  background: rgba(222, 90, 52, 0.06);
  border-radius: 0 18px 18px 0;
  position: relative;
}

[data-theme="dark"] .editorial-blockquote {
  color: #FFFFFF;
  background: rgba(222, 90, 52, 0.1);
}

/* Strategic Levers Cards */
.strategic-lever-item {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 1.5rem 1.75rem;
  border: 1px solid rgba(110, 98, 89, 0.15);
  margin-bottom: 1.25rem;
  transition: all 0.3s ease;
}

[data-theme="dark"] .strategic-lever-item {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
}

.strategic-lever-item:hover {
  border-color: var(--burnt-terracotta, #DE5A34);
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(222, 90, 52, 0.1);
}

.strategic-lever-item h4 {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.25rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 0.5rem;
}

[data-theme="dark"] .strategic-lever-item h4 {
  color: #FFFFFF;
}

.strategic-lever-item p {
  font-size: 0.95rem;
  margin: 0;
  line-height: 1.6;
}

/* --------------------------------------------------------------------------
   STICKY SIDEBAR (TOC + CONSULTATION WIDGET)
   -------------------------------------------------------------------------- */
.article-sidebar-column {
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Table of Contents Card */
.sidebar-toc-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 1.8rem;
  border: 1px solid rgba(110, 98, 89, 0.15);
  box-shadow: 0 10px 30px rgba(31, 22, 18, 0.05);
}

[data-theme="dark"] .sidebar-toc-card {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.toc-heading {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.2rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

[data-theme="dark"] .toc-heading {
  color: #FFFFFF;
}

.toc-links-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.toc-link-item a {
  font-size: 0.88rem;
  color: var(--muted-stone, #6E6259);
  text-decoration: none;
  display: block;
  padding: 6px 12px;
  border-radius: 8px;
  transition: all 0.2s ease;
  line-height: 1.4;
}

[data-theme="dark"] .toc-link-item a {
  color: #B5ACA3;
}

.toc-link-item a:hover,
.toc-link-item.active a {
  color: var(--burnt-terracotta, #DE5A34);
  background: rgba(222, 90, 52, 0.08);
  font-weight: 600;
  padding-left: 16px;
}

/* Key Metrics Box */
.sidebar-metrics-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 1.8rem;
  border: 1px solid rgba(110, 98, 89, 0.15);
}

[data-theme="dark"] .sidebar-metrics-card {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
}

.metrics-stat-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.metrics-stat-row:last-child {
  margin-bottom: 0;
}

.metric-big-num {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--burnt-terracotta, #DE5A34);
  min-width: 70px;
  line-height: 1;
}

.metric-lbl-text {
  font-size: 0.82rem;
  color: var(--muted-stone, #5A4E45);
  line-height: 1.35;
}

[data-theme="dark"] .metric-lbl-text {
  color: #C0B7AE;
}

/* Sidebar Promo Card */
.sidebar-promo-card {
  background: radial-gradient(circle at 80% 20%, rgba(222, 90, 52, 0.22) 0%, rgba(31, 22, 18, 0.95) 70%), #1F1612;
  border-radius: 20px;
  padding: 2rem 1.8rem;
  color: #FFFFFF;
  box-shadow: 0 15px 40px rgba(31, 22, 18, 0.18);
  border: 1px solid rgba(222, 90, 52, 0.35);
}

.promo-pill {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--sunset-amber, #E9A847);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
  display: block;
}

.promo-heading {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.35rem;
  color: #FFFFFF;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.promo-desc {
  font-size: 0.86rem;
  color: #DDD6CF;
  line-height: 1.55;
  margin-bottom: 1.4rem;
}

/* --------------------------------------------------------------------------
   NEW SECTION: INTERACTIVE PLATEAU SELF-DIAGNOSTIC
   -------------------------------------------------------------------------- */
.plateau-diagnostic-section {
  background: #FFFFFF;
  border-radius: 24px;
  padding: 2.8rem 2.4rem;
  border: 1px solid rgba(222, 90, 52, 0.22);
  box-shadow: 0 15px 45px rgba(222, 90, 52, 0.08);
  margin: 3.5rem 0;
}

[data-theme="dark"] .plateau-diagnostic-section {
  background: #1B1410;
  border-color: rgba(222, 90, 52, 0.28);
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.35);
}

.diagnostic-header {
  margin-bottom: 1.75rem;
}

.diagnostic-title {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.85rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 0.5rem;
}

[data-theme="dark"] .diagnostic-title {
  color: #FFFFFF;
}

.diagnostic-desc {
  font-size: 0.95rem;
  color: var(--muted-stone, #5A4E45);
}

[data-theme="dark"] .diagnostic-desc {
  color: #B5ACA3;
}

.diagnostic-checklist {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.diagnostic-check-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  background: rgba(110, 98, 89, 0.04);
  border: 1px solid rgba(110, 98, 89, 0.12);
  cursor: pointer;
  transition: all 0.2s ease;
}

[data-theme="dark"] .diagnostic-check-item {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
}

.diagnostic-check-item:hover,
.diagnostic-check-item.checked {
  background: rgba(222, 90, 52, 0.08);
  border-color: var(--burnt-terracotta, #DE5A34);
}

.diagnostic-check-input {
  width: 20px;
  height: 20px;
  accent-color: var(--burnt-terracotta, #DE5A34);
  cursor: pointer;
  margin-top: 3px;
}

.diagnostic-label-text {
  font-size: 0.94rem;
  color: var(--dark-espresso, #1F1612);
  line-height: 1.5;
  cursor: pointer;
}

[data-theme="dark"] .diagnostic-label-text {
  color: #EDE8E3;
}

.diagnostic-result-meter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  background: rgba(233, 168, 71, 0.12);
  border-radius: 14px;
  border: 1px solid rgba(233, 168, 71, 0.35);
  flex-wrap: wrap;
  gap: 1rem;
}

.diagnostic-score-badge {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.25rem;
  color: var(--burnt-terracotta, #DE5A34);
}

/* --------------------------------------------------------------------------
   NEW SECTION: AUTHOR SPOTLIGHT
   -------------------------------------------------------------------------- */
.author-spotlight-section {
  background: #FFFFFF;
  border-radius: 24px;
  padding: 3rem 2.5rem;
  border: 1px solid rgba(110, 98, 89, 0.15);
  box-shadow: 0 12px 35px rgba(31, 22, 18, 0.06);
  margin: 3.5rem 0;
}

[data-theme="dark"] .author-spotlight-section {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
}

.author-spotlight-grid {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 2.25rem;
  align-items: center;
}

.spotlight-avatar {
  width: 140px;
  height: 140px;
  border-radius: 20px;
  object-fit: cover;
  border: 3px solid var(--burnt-terracotta, #DE5A34);
  box-shadow: 0 12px 25px rgba(222, 90, 52, 0.2);
}

.spotlight-eyebrow {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--sunset-amber, #E9A847);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.3rem;
}

.spotlight-name {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.75rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 0.35rem;
}

[data-theme="dark"] .spotlight-name {
  color: #FFFFFF;
}

.spotlight-role {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--burnt-terracotta, #DE5A34);
  margin-bottom: 1rem;
}

[data-theme="dark"] .spotlight-role {
  color: var(--burnt-terracotta-light, #DE7958);
}

.spotlight-bio {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--muted-stone, #5A4E45);
  margin-bottom: 1.5rem;
}

[data-theme="dark"] .spotlight-bio {
  color: #C0B7AE;
}

.spotlight-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* --------------------------------------------------------------------------
   NEW SECTION: EXECUTIVE FAQ ACCORDION
   -------------------------------------------------------------------------- */
.article-faq-section {
  margin: 3.5rem 0;
}

.faq-card-item {
  background: #FFFFFF;
  border-radius: 16px;
  border: 1px solid rgba(110, 98, 89, 0.14);
  margin-bottom: 1rem;
  overflow: hidden;
  transition: all 0.25s ease;
}

[data-theme="dark"] .faq-card-item {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
}

.faq-header-btn {
  width: 100%;
  padding: 1.25rem 1.5rem;
  background: transparent;
  border: none;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.2rem;
  color: var(--dark-espresso, #1F1612);
  cursor: pointer;
  transition: color 0.2s ease;
}

[data-theme="dark"] .faq-header-btn {
  color: #FFFFFF;
}

.faq-header-btn:hover {
  color: var(--burnt-terracotta, #DE5A34);
}

.faq-body-content {
  padding: 0 1.5rem 1.25rem;
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--muted-stone, #5A4E45);
}

[data-theme="dark"] .faq-body-content {
  color: #B5ACA3;
}

/* --------------------------------------------------------------------------
   NEW SECTION: RELATED INTELLIGENCE ARTICLES
   -------------------------------------------------------------------------- */
.related-intelligence-section {
  padding: 80px 0;
  border-top: 1px solid rgba(110, 98, 89, 0.16);
  background: rgba(246, 237, 227, 0.3);
}

[data-theme="dark"] .related-intelligence-section {
  border-top-color: rgba(255, 255, 255, 0.1);
  background: #16100C;
}

.related-article-card {
  background: #FFFFFF;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(222, 90, 52, 0.14);
  box-shadow: 0 10px 30px rgba(31, 22, 18, 0.05);
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  transition: all 0.35s ease;
}

[data-theme="dark"] .related-article-card {
  background: #1B1410;
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.related-article-card:hover {
  transform: translateY(-8px);
  border-color: var(--burnt-terracotta, #DE5A34);
  box-shadow: 0 20px 45px rgba(222, 90, 52, 0.15);
}

.related-card-media {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.related-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.related-article-card:hover .related-card-img {
  transform: scale(1.08);
}

.related-card-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(31, 22, 18, 0.85);
  backdrop-filter: blur(6px);
  color: #FFFFFF;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(233, 168, 71, 0.35);
}

.related-card-body {
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.related-card-time {
  font-size: 0.78rem;
  color: var(--sunset-amber, #E9A847);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.related-card-title {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 1.25rem;
  color: var(--dark-espresso, #1F1612);
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

[data-theme="dark"] .related-card-title {
  color: #FFFFFF;
}

.related-card-link-text {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--burnt-terracotta, #DE5A34);
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

/* --------------------------------------------------------------------------
   NEW SECTION: EXECUTIVE NEWSLETTER BOX
   -------------------------------------------------------------------------- */
.executive-newsletter-card {
  background: radial-gradient(circle at 85% 15%, rgba(222, 90, 52, 0.28) 0%, rgba(31, 22, 18, 0.96) 65%), #1F1612;
  border-radius: 24px;
  padding: 3.5rem 3rem;
  color: #FFFFFF;
  border: 1px solid rgba(222, 90, 52, 0.35);
  margin: 4rem 0;
  text-align: center;
}

.newsletter-heading {
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 2.2rem;
  color: #FFFFFF;
  margin-bottom: 0.85rem;
}

.newsletter-subtext {
  font-size: 1.05rem;
  color: #DDD6CF;
  max-width: 620px;
  margin: 0 auto 2rem;
}

.newsletter-form-row {
  display: flex;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.newsletter-input-cs {
  flex: 1;
  min-width: 260px;
  padding: 12px 18px;
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  font-size: 0.95rem;
  outline: none;
}

.newsletter-input-cs::placeholder {
  color: #A39A8E;
}

.newsletter-input-cs:focus {
  border-color: var(--burnt-terracotta, #DE5A34);
  background: rgba(255, 255, 255, 0.14);
}

/* --------------------------------------------------------------------------
   RESPONSIVE DESIGN
   -------------------------------------------------------------------------- */
@media (max-width: 991px) {
  .article-editorial-layout {
    grid-template-columns: 1fr;
  }
  .article-sidebar-column {
    position: static;
    margin-top: 3rem;
  }
  .author-spotlight-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .spotlight-avatar {
    margin: 0 auto;
  }
  .spotlight-actions {
    justify-content: center;
  }
}

@media (max-width: 767px) {
  .blog-detail-main {
    padding: 100px 0 60px;
  }
  .article-byline-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .article-social-share-bar {
    width: 100%;
    justify-content: flex-start;
  }
  .executive-newsletter-card {
    padding: 2.5rem 1.5rem;
  }
  .plateau-diagnostic-section {
    padding: 2rem 1.5rem;
  }
}
`;

fs.writeFileSync('css/blog-detail.css', blogDetailCss, 'utf8');
console.log('css/blog-detail.css created successfully.');

// ============================================================================
// 3. GENERATE ENHANCED BLOG-DETAIL.HTML
// ============================================================================
const blogDetailHtml = `<!DOCTYPE html>
<html lang="en" dir="ltr" data-theme="light">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Modern Playbook for Breaking Through Mid-Career Plateaus | CareerSpring Insights</title>
  <meta name="description"
    content="CareerSpring Executive Article: Why relying purely on hard skills stalls professional advancement after age 35, and how elite executives deliberately engineer market visibility.">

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
  <link rel="stylesheet" href="css/home-2.css">
  <!-- Dedicated Blog Detail Stylesheet -->
  <link rel="stylesheet" href="css/blog-detail.css">
</head>

<body class="blog-detail-body">

  <!-- Reading Progress Bar -->
  <div class="reading-progress-track">
    <div class="reading-progress-bar" id="reading-progress-bar"></div>
  </div>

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

      <!-- Center: 8 Navigation Links in Exact Order -->
      <nav aria-label="Main Navigation">
        <ul class="cs-nav-links">
          <li><a href="index.html" class="cs-nav-link">Home</a></li>
          <li><a href="home-2.html" class="cs-nav-link">Home 2</a></li>
          <li><a href="about.html" class="cs-nav-link">About Us</a></li>
          <li><a href="programs.html" class="cs-nav-link">Programs</a></li>
          <li><a href="coaches.html" class="cs-nav-link">Coaches</a></li>
          <li><a href="services.html" class="cs-nav-link">Service</a></li>
          <li><a href="blog.html" class="cs-nav-link active" aria-current="page">Blog</a></li>
          <li><a href="contact.html" class="cs-nav-link">Contact</a></li>
        </ul>
      </nav>

      <!-- Right: Separate Independent Controls & CTA -->
      <div class="cs-nav-actions">
        <!-- Separate RTL / LTR Toggle Button -->
        <button class="ctrl-btn-pill" id="rtl-toggle-btn" title="Toggle RTL / LTR Direction"
          aria-label="Toggle Direction">
          <i class="bi bi-translate"></i>
          <span id="rtl-toggle-label">RTL</span>
        </button>

        <!-- Separate Light / Dark Theme Toggle Button -->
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
       MAIN EDITORIAL ARTICLE CONTENT
       ======================================================================== -->
  <main class="blog-detail-main">
    <div class="cs-container">

      <!-- Breadcrumb Navigation -->
      <nav class="article-breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <i class="bi bi-chevron-right"></i>
        <a href="blog.html">Knowledge Magazine</a>
        <i class="bi bi-chevron-right"></i>
        <span class="current-crumb">Executive Strategy</span>
      </nav>

      <!-- Article Header -->
      <header class="article-header-wrap">
        <div class="eyebrow-pill amber-variant mb-3">
          <span class="pill-dot"></span>
          <span>EXECUTIVE STRATEGY • LEAD ESSAY</span>
        </div>

        <h1 class="article-headline-main">
          The Modern Playbook for Breaking Through<br>
          <span class="serif-accent">Mid-Career Plateaus</span>
        </h1>

        <p class="article-subheadline-lead">
          Why relying purely on hard skills stalls professional advancement after age 35, and how elite executives deliberately engineer market visibility and board positioning.
        </p>

        <div class="article-byline-bar">
          <div class="author-meta-block">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
              alt="Elena Rostova" class="author-avatar-img">
            <div>
              <div class="author-full-name">Elena Rostova</div>
              <div class="author-title-role">Senior Advisory Partner • CareerSpring London</div>
            </div>
          </div>

          <div class="article-date-meta">
            <span>Published: February 2026</span>
            <span class="meta-dot">•</span>
            <span><i class="bi bi-clock"></i> 6 min read</span>
            <span class="meta-dot">•</span>
            <span><i class="bi bi-shield-check text-terracotta"></i> Verified Intelligence</span>
          </div>

          <!-- Social Share Bar -->
          <div class="article-social-share-bar">
            <button class="share-btn-pill" id="share-copy-btn" title="Copy Article Link" aria-label="Copy Link">
              <i class="bi bi-link-45deg"></i>
            </button>
            <a href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener noreferrer"
              class="share-btn-pill" title="Share on LinkedIn" aria-label="Share on LinkedIn">
              <i class="bi bi-linkedin"></i>
            </a>
            <a href="https://twitter.com/intent/tweet" target="_blank" rel="noopener noreferrer"
              class="share-btn-pill" title="Share on X" aria-label="Share on Twitter / X">
              <i class="bi bi-twitter-x"></i>
            </a>
            <button class="share-btn-pill" id="bookmark-article-btn" title="Save Article" aria-label="Bookmark">
              <i class="bi bi-bookmark"></i>
            </button>
          </div>
        </div>
      </header>

      <!-- Featured Visual Banner -->
      <div class="article-featured-banner">
        <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85"
          alt="Boardroom Leadership Strategy" class="article-hero-photo">
        <div class="article-caption-tag">
          <i class="bi bi-camera me-1"></i> Executive Strategy Briefing • Mayfair Advisory Guild
        </div>
      </div>

      <!-- Article Body Grid: Main Content (Left) + Executive Sidebar (Right) -->
      <div class="article-editorial-layout">

        <!-- Left: Editorial Content -->
        <article class="article-prose-content">

          <!-- Core Strategic Takeaways Card -->
          <div class="article-takeaways-card">
            <h3 class="takeaways-title">
              <i class="bi bi-bookmark-star-fill text-terracotta"></i>
              <span>Core Strategic Takeaways</span>
            </h3>
            <ul class="takeaways-list">
              <li><strong>The Execution Paradox:</strong> High performance gets you promoted from Analyst to Director; strategic narrative and stakeholder alignment get you to Managing Director and the Board.</li>
              <li><strong>Confidential Market Currency:</strong> Over 70% of senior appointments never reach public job boards—they are curated through discreet executive search channels.</li>
              <li><strong>Personal Platform Architecture:</strong> Senior executives who deliberately publish industry viewpoints command 35% higher equity packages during lateral transitions.</li>
              <li><strong>The 90-Day Pivot:</strong> Shifting your career bio from tactical task lists to enterprise commercial impact produces immediate recruiter traction.</li>
            </ul>
          </div>

          <!-- Section 1 -->
          <h2 id="section-execution-trap">1. The Execution Trap: Why Hard Work Stops Being Enough</h2>
          <p>
            In the early and middle stages of any high-velocity career, performance is an almost linear game. You produce superior financial models, out-code your peers, or deliver client outcomes faster, and the organizational hierarchy rewards you with promotions.
          </p>
          <p>
            However, between the 10- and 15-year mark, this correlation systematically breaks down. At senior leadership levels, baseline competence is assumed. Search committees and board directors are no longer asking, <em>"Can this individual do the work?"</em> They are asking, <strong>"Can this individual govern risk, persuade institutional capital, and command boardroom trust?"</strong>
          </p>

          <blockquote class="editorial-blockquote">
            "Your technical excellence got you to the doorway of the executive suite. It will take a fundamentally restructured political narrative to unlock the door."
          </blockquote>

          <p>
            When directors plateau, the instinctive reaction is often to double down on execution: logging 70-hour weeks, obtaining another technical certification, or micromanaging downstream operations. This response is counterproductive. It reinforces an operator identity at the exact moment corporate stakeholders require an institutional leader.
          </p>

          <!-- Section 2 -->
          <h2 id="section-three-levers">2. The Three Levers of Executive Repositioning</h2>
          <p>
            To break through the invisible ceiling separating senior management from authentic corporate governance, ambitious professionals must activate three structural levers:
          </p>

          <div class="strategic-lever-item">
            <h4>Lever A: Shift From Output to Commercial Impact</h4>
            <p>
              Reframe your career bio not around tasks or team sizes, but around EBITDA generated, enterprise risk averted, and transformative cross-functional initiatives delivered. Quantify strategic velocity rather than operational hours.
            </p>
          </div>

          <div class="strategic-lever-item">
            <h4>Lever B: The Shadow Search Network</h4>
            <p>
              Retained search partners operate six to nine months ahead of public disclosure. Developing confidential relationships with top search partners ensures you are in the candidate slate before an RFP is written.
            </p>
          </div>

          <div class="strategic-lever-item">
            <h4>Lever C: Boardroom Rhetoric and Presence</h4>
            <p>
              Mastering executive presence requires disciplined brevity, answering questions top-down (the pyramid principle), and displaying emotional neutrality during high-pressure scenarios.
            </p>
          </div>

          <!-- Section 3 -->
          <h2 id="section-orchestrating-future">3. Orchestrating Your Next 12 Months</h2>
          <p>
            Career leaps are not spontaneous occurrences—they are engineered over disciplined 6- to 12-month campaign cycles. At CareerSpring, our four-stage approach (<a href="home-2.html" class="text-terracotta text-decoration-underline fw-bold">Diagnostic, Architecture, Polish, and Execution</a>) is designed to give you uncompromising competitive clarity.
          </p>
          <p>
            If you are currently experiencing the friction of a career plateau, the first step is an impartial assessment of how your capabilities are perceived in the external market.
          </p>

          <!-- NEW SECTION: Interactive Career Plateau Self-Diagnostic Checklist -->
          <div class="plateau-diagnostic-section" id="plateau-diagnostic">
            <div class="diagnostic-header">
              <div class="eyebrow-pill amber-variant mb-2">
                <span class="pill-dot"></span>
                <span>INTERACTIVE SELF-AUDIT</span>
              </div>
              <h3 class="diagnostic-title">Are You on a Mid-Career Plateau?</h3>
              <p class="diagnostic-desc">Check the signals that currently apply to your professional trajectory:</p>
            </div>

            <div class="diagnostic-checklist">
              <label class="diagnostic-check-item">
                <input type="checkbox" class="diagnostic-check-input" data-weight="1">
                <span class="diagnostic-label-text">
                  You consistently exceed operational targets, but executive promotions and high-visibility committee appointments bypass you.
                </span>
              </label>

              <label class="diagnostic-check-item">
                <input type="checkbox" class="diagnostic-check-input" data-weight="1">
                <span class="diagnostic-label-text">
                  Your LinkedIn and resume are written like job descriptions (listing duties and skills) rather than commercial P&amp;L impact narratives.
                </span>
              </label>

              <label class="diagnostic-check-item">
                <input type="checkbox" class="diagnostic-check-input" data-weight="1">
                <span class="diagnostic-label-text">
                  You have had zero proactive inbound inquiries from retained executive search firms or headhunters over the last 9 months.
                </span>
              </label>

              <label class="diagnostic-check-item">
                <input type="checkbox" class="diagnostic-check-input" data-weight="1">
                <span class="diagnostic-label-text">
                  Your network is primarily internal to your current employer, with limited peer relationships across competitor leadership circles.
                </span>
              </label>
            </div>

            <div class="diagnostic-result-meter">
              <div>
                <span class="text-muted small text-uppercase fw-bold">Audit Evaluation:</span>
                <div class="diagnostic-score-badge" id="diagnostic-score-display">0 of 4 Signals Identified (Low Stagnation Risk)</div>
              </div>
              <button class="cs-btn cs-btn-terracotta cs-btn-sm" data-open-modal="consultation">
                <span>Discuss Your Audit Results</span>
                <i class="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- NEW SECTION: Author Spotlight Card -->
          <div class="author-spotlight-section">
            <div class="author-spotlight-grid">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
                alt="Elena Rostova" class="spotlight-avatar">
              <div>
                <div class="spotlight-eyebrow">ARTICLE AUTHOR &amp; SENIOR FACULTY</div>
                <h3 class="spotlight-name">Elena Rostova</h3>
                <div class="spotlight-role">Head of Career Strategy &amp; Executive Search • CareerSpring</div>
                <p class="spotlight-bio">
                  Elena Rostova has advised over 500 C-suite executives and board directors across London, New York, and Zurich. Formerly a Global Talent Managing Director at Heidrick &amp; Struggles, she specializes in high-stakes lateral placements, compensation benchmarking, and boardroom narrative architecture.
                </p>
                <div class="spotlight-actions">
                  <a href="coaches.html" class="cs-btn cs-btn-sm cs-btn-terracotta">
                    <span>View Elena's Profile &amp; Programs</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                  <button class="cs-btn cs-btn-sm cs-btn-outline" data-open-modal="consultation">
                    <span>Book 1-on-1 Advisory</span>
                    <i class="bi bi-calendar2-check"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- NEW SECTION: Executive FAQ Accordion -->
          <div class="article-faq-section">
            <h3 class="takeaways-title mb-4">
              <i class="bi bi-question-circle-fill text-terracotta"></i>
              <span>Frequently Asked Strategic Questions</span>
            </h3>

            <div class="faq-card-item">
              <button class="faq-header-btn">
                <span>When is the optimal time to begin an executive search campaign?</span>
                <i class="bi bi-chevron-down"></i>
              </button>
              <div class="faq-body-content">
                Senior executive search processes average 6 to 9 months from initial recruiter outreach to final board compensation agreement. The optimal time to calibrate your platform is 12 months before you actively wish to make a lateral move—never when you are under immediate career friction.
              </div>
            </div>

            <div class="faq-card-item">
              <button class="faq-header-btn">
                <span>How do I protect my current position while seeking confidential board roles?</span>
                <i class="bi bi-chevron-down"></i>
              </button>
              <div class="faq-body-content">
                CareerSpring operates under strict ISO 27001 confidentiality protocols. We structure blind executive dossiers, calibrate your digital platform to signal thought leadership without triggering internal alarms, and work exclusively through retained partners who sign NDAs.
              </div>
            </div>

            <div class="faq-card-item">
              <button class="faq-header-btn">
                <span>What ROI do executives typically experience from strategic coaching?</span>
                <i class="bi bi-chevron-down"></i>
              </button>
              <div class="faq-body-content">
                Our executive mentees report an average 35% to 55% total compensation uplift upon lateral placement, alongside 4-month reduction in search campaign duration through direct retained recruiter access.
              </div>
            </div>
          </div>

          <!-- Article Return & Navigation Bar -->
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-3 pt-4 border-top">
            <a href="blog.html" class="cs-btn cs-btn-outline">
              <i class="bi bi-arrow-left"></i>
              <span>Back to Knowledge Magazine</span>
            </a>
            <a href="coaches.html" class="cs-btn cs-btn-terracotta">
              <span>Meet CareerSpring Coaches</span>
              <i class="bi bi-people-fill ms-1"></i>
            </a>
          </div>

        </article>

        <!-- Right: Executive Sidebar -->
        <aside class="article-sidebar-column">

          <!-- Table of Contents Card (Sticky Navigation) -->
          <div class="sidebar-toc-card">
            <h4 class="toc-heading">
              <i class="bi bi-list-nested text-terracotta"></i>
              <span>Table of Contents</span>
            </h4>
            <ul class="toc-links-list">
              <li class="toc-link-item active">
                <a href="#section-execution-trap">01. The Execution Trap</a>
              </li>
              <li class="toc-link-item">
                <a href="#section-three-levers">02. Three Strategic Levers</a>
              </li>
              <li class="toc-link-item">
                <a href="#section-orchestrating-future">03. Orchestrating 12 Months</a>
              </li>
              <li class="toc-link-item">
                <a href="#plateau-diagnostic">04. Self-Audit Checklist</a>
              </li>
            </ul>
          </div>

          <!-- Key Metrics Box -->
          <div class="sidebar-metrics-card">
            <h4 class="toc-heading mb-3">
              <i class="bi bi-bar-chart-line text-terracotta"></i>
              <span>Intelligence Metrics</span>
            </h4>
            <div class="metrics-stat-row">
              <div class="metric-big-num">70%</div>
              <div class="metric-lbl-text">Senior roles never posted on public job boards</div>
            </div>
            <div class="metrics-stat-row">
              <div class="metric-big-num">+35%</div>
              <div class="metric-lbl-text">Average equity package premium with published viewpoint</div>
            </div>
            <div class="metrics-stat-row">
              <div class="metric-big-num">800+</div>
              <div class="metric-lbl-text">Executive search committee loops conducted by faculty</div>
            </div>
          </div>

          <!-- Consultation Promo Card -->
          <div class="sidebar-promo-card">
            <span class="promo-pill">EXECUTIVE ADVISORY</span>
            <h4 class="promo-heading">Ready to Break Through Your Career Ceiling?</h4>
            <p class="promo-desc">
              Book a confidential 1-on-1 diagnostic consultation with our senior advisory team in London, New York, or virtual.
            </p>
            <button class="cs-btn cs-btn-terracotta w-100" data-open-modal="consultation">
              <span>Schedule Strategy Call</span>
              <i class="bi bi-calendar2-check ms-1"></i>
            </button>
          </div>

        </aside>

      </div>

      <!-- NEW SECTION: Executive Newsletter Subscription Box -->
      <div class="executive-newsletter-card">
        <div class="eyebrow-pill amber-variant mb-2">
          <span class="pill-dot"></span>
          <span>THE CAREERSPRING EXECUTIVE MEMO</span>
        </div>
        <h2 class="newsletter-heading">Join 14,000+ Leaders Receiving Strategic Playbooks</h2>
        <p class="newsletter-subtext">
          Direct analysis on C-suite hiring trends, compensation benchmarking, and boardroom governance delivered to your inbox monthly. Zero spam, complete confidentiality.
        </p>
        <form class="newsletter-form-row" onsubmit="event.preventDefault(); alert('Thank you for subscribing to the CareerSpring Executive Memo.');">
          <input type="email" class="newsletter-input-cs" placeholder="Enter your corporate email..." required>
          <button type="submit" class="cs-btn cs-btn-terracotta">
            <span>Subscribe</span>
            <i class="bi bi-send ms-1"></i>
          </button>
        </form>
      </div>

    </div>
  </main>

  <!-- ========================================================================
       NEW SECTION: RELATED INTELLIGENCE ARTICLES
       ======================================================================== -->
  <section class="related-intelligence-section">
    <div class="cs-container">
      <div class="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
        <div>
          <div class="eyebrow-pill sage-variant mb-2">
            <span class="pill-dot"></span>
            <span>RELATED INTELLIGENCE</span>
          </div>
          <h2 class="section-title mb-0">Recommended Reading</h2>
        </div>
        <a href="blog.html" class="cs-btn cs-btn-outline cs-btn-sm">
          <span>Explore All Articles</span>
          <i class="bi bi-arrow-right"></i>
        </a>
      </div>

      <div class="row g-4">
        <!-- Card 1 -->
        <div class="col-lg-4 col-md-6">
          <a href="blog-detail.html?id=3" class="related-article-card">
            <div class="related-card-media">
              <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80"
                alt="Interview Mastery" class="related-card-img" loading="lazy">
              <span class="related-card-badge">Interview Mastery</span>
            </div>
            <div class="related-card-body">
              <div class="related-card-time"><i class="bi bi-clock me-1"></i> 5 min read</div>
              <h3 class="related-card-title">Interview Mastery: How to Command Respect in Senior Panel Interviews</h3>
              <span class="related-card-link-text">Read Analysis <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>

        <!-- Card 2 -->
        <div class="col-lg-4 col-md-6">
          <a href="blog-detail.html?id=2" class="related-article-card">
            <div class="related-card-media">
              <img src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80"
                alt="Resume Architecture" class="related-card-img" loading="lazy">
              <span class="related-card-badge">Resume Strategy</span>
            </div>
            <div class="related-card-body">
              <div class="related-card-time"><i class="bi bi-clock me-1"></i> 6 min read</div>
              <h3 class="related-card-title">Resume Architecture: Translating Complex Impact into Boardroom Language</h3>
              <span class="related-card-link-text">Read Analysis <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>

        <!-- Card 3 -->
        <div class="col-lg-4 col-md-6">
          <a href="blog-detail.html?id=7" class="related-article-card">
            <div class="related-card-media">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80"
                alt="2026 Executive Hiring Outlook" class="related-card-img" loading="lazy">
              <span class="related-card-badge">Industry Outlook</span>
            </div>
            <div class="related-card-body">
              <div class="related-card-time"><i class="bi bi-clock me-1"></i> 7 min read</div>
              <h3 class="related-card-title">The 2026 Hiring Outlook: Emerging Roles, AI in Hiring, and Executive Shifts</h3>
              <span class="related-card-link-text">Read Analysis <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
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

  <!-- Consultation Modal -->
  <div class="modal-overlay" id="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog-box">
      <div class="modal-header-strip">
        <div class="modal-eyebrow">
          <span class="modal-dot"></span>
          <span>PRIVATE STRATEGY CONSULTATION</span>
        </div>
        <h3 id="modal-title">Book a Private Consultation</h3>
        <p class="modal-subtitle">Confidential 1-on-1 strategic diagnostic with senior CareerSpring partners.</p>
        <button class="modal-close-btn" id="modal-close-btn" aria-label="Close Modal">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="modal-body-pad">
        <form id="consultation-booking-form">
          <div class="form-row-cs">
            <div class="form-group-cs">
              <label for="client-name">Full Legal Name *</label>
              <input type="text" id="client-name" class="form-control-cs" placeholder="e.g. Eleanor Vance" required>
            </div>
            <div class="form-group-cs">
              <label for="client-email">Corporate / Private Email *</label>
              <input type="email" id="client-email" class="form-control-cs" placeholder="e.g. eleanor@company.com"
                required>
            </div>
          </div>

          <div class="form-row-cs">
            <div class="form-group-cs">
              <label for="client-phone">Direct Contact Number *</label>
              <input type="tel" id="client-phone" class="form-control-cs" placeholder="+1 (555) 000-0000" required>
            </div>
            <div class="form-group-cs">
              <label for="client-program">Advisory Program *</label>
              <select id="client-program" class="form-control-cs" required>
                <option value="" disabled selected>Select Targeted Program</option>
                <option value="Executive Career Coaching">Executive Career Coaching</option>
                <option value="Interview Preparation">Interview Preparation</option>
                <option value="Resume & Personal Branding">Resume &amp; Personal Branding</option>
                <option value="Professional Development">Professional Development</option>
                <option value="Board Seat Positioning">Board Seat Positioning</option>
                <option value="Compensation & Equity Advisory">Compensation &amp; Equity Advisory</option>
              </select>
            </div>
          </div>

          <div class="form-row-cs">
            <div class="form-group-cs">
              <label for="client-exp">Experience Level</label>
              <select id="client-exp" class="form-control-cs">
                <option value="Early-Career / Graduate">Early-Career / Graduate (0–3 Years)</option>
                <option value="Mid-Level Specialist">Mid-Level Specialist (4–8 Years)</option>
                <option value="Senior Director">Senior Director (9–15 Years)</option>
                <option value="Executive / C-Suite" selected>Executive / C-Suite (15+ Years)</option>
              </select>
            </div>
            <div class="form-group-cs">
              <label for="client-date">Preferred Consultation Date</label>
              <input type="date" id="client-date" class="form-control-cs">
            </div>
          </div>

          <div class="form-group-cs">
            <label for="client-notes">Strategic Context / Specific Goals</label>
            <textarea id="client-notes" class="form-control-cs" rows="3"
              placeholder="Briefly summarize your target corporate level, impending lateral move, or plateau challenges..."></textarea>
          </div>

          <div class="modal-submit-row">
            <button type="submit" class="cs-btn cs-btn-terracotta w-100" id="btn-submit-booking">
              <span>Confirm Advisory Request</span>
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </form>

        <div class="booking-success-message" id="modal-booking-success">
          <div class="success-icon-badge">
            <i class="bi bi-check2-circle"></i>
          </div>
          <h4>Consultation Request Logged</h4>
          <p>
            Your confidential diagnostic request has been routed to our senior partners. A dedicated advisory partner will contact you within 24 business hours.
          </p>
          <button class="cs-btn cs-btn-outline" id="btn-success-dismiss">
            <span>Close Window</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <script src="js/theme.js"></script>
  <script src="js/rtl.js"></script>
  <script src="js/script.js"></script>
  <!-- Dedicated Blog Detail Script -->
  <script src="js/blog-detail.js"></script>
</body>

</html>
`;

fs.writeFileSync('blog-detail.html', blogDetailHtml, 'utf8');
console.log('blog-detail.html updated successfully.');

// ============================================================================
// 4. UPDATE JS/BLOG-DETAIL.JS (ADD INTERACTIVITY & PRESERVE STATIC ESSAY)
// ============================================================================
let blogDetailJs = fs.readFileSync('js/blog-detail.js', 'utf8');

// Ensure resolveArticleData returns null or doesn't overwrite if on default article without params
const oldResolveLogic = `  function resolveArticleData() {
    var params = new URLSearchParams(window.location.search);
    var idParam = params.get('id');
    var slugParam = params.get('slug');

    var articleId = idParam || (slugParam && BLOG_SLUG_MAP[slugParam]) || '1';
    var article = BLOG_ARTICLES_DATA[articleId] || BLOG_ARTICLES_DATA['1'];
    return article;
  }`;

const newResolveLogic = `  function resolveArticleData() {
    var params = new URLSearchParams(window.location.search);
    var idParam = params.get('id');
    var slugParam = params.get('slug');

    if (!idParam && !slugParam) {
      // Default page has static curated layout for Elena Rostova - The Modern Playbook
      return null;
    }

    var articleId = idParam || (slugParam && BLOG_SLUG_MAP[slugParam]) || '1';
    var article = BLOG_ARTICLES_DATA[articleId];
    return article;
  }`;

if (blogDetailJs.includes(oldResolveLogic)) {
  blogDetailJs = blogDetailJs.replace(oldResolveLogic, newResolveLogic);
  console.log('[blog-detail.js] Updated resolveArticleData to preserve default static essay.');
}

// Add interactive logic: reading progress bar, table of contents spy, self-diagnostic tool, and copy link toast
const interactiveLogic = `
  // =========================================================================
  // INTERACTIVE BLOG DETAIL CONTROLLER ENHANCEMENTS
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Reading Progress Bar
    var progressBar = document.getElementById('reading-progress-bar');
    if (progressBar) {
      window.addEventListener('scroll', function () {
        var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        var scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
      });
    }

    // 2. Table of Contents Scrollspy
    var tocItems = document.querySelectorAll('.toc-link-item');
    var trackedSections = [
      document.getElementById('section-execution-trap'),
      document.getElementById('section-three-levers'),
      document.getElementById('section-orchestrating-future'),
      document.getElementById('plateau-diagnostic')
    ];

    if (tocItems.length && trackedSections[0]) {
      window.addEventListener('scroll', function () {
        var scrollPos = window.scrollY + 160;
        trackedSections.forEach(function (sec, idx) {
          if (!sec) return;
          var top = sec.offsetTop;
          var height = sec.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            tocItems.forEach(function (item) { item.classList.remove('active'); });
            if (tocItems[idx]) tocItems[idx].classList.add('active');
          }
        });
      });
    }

    // 3. Interactive Plateau Diagnostic Tool
    var checkInputs = document.querySelectorAll('.diagnostic-check-input');
    var scoreDisplay = document.getElementById('diagnostic-score-display');
    if (checkInputs.length && scoreDisplay) {
      function updateDiagnosticScore() {
        var checkedCount = 0;
        checkInputs.forEach(function (inp) {
          var item = inp.closest('.diagnostic-check-item');
          if (inp.checked) {
            checkedCount++;
            if (item) item.classList.add('checked');
          } else {
            if (item) item.classList.remove('checked');
          }
        });

        if (checkedCount === 0) {
          scoreDisplay.textContent = '0 of 4 Signals Identified (Low Stagnation Risk)';
          scoreDisplay.style.color = '#4CAF50';
        } else if (checkedCount === 1) {
          scoreDisplay.textContent = '1 of 4 Signals Identified (Early Warning Signs)';
          scoreDisplay.style.color = '#E9A847';
        } else if (checkedCount === 2) {
          scoreDisplay.textContent = '2 of 4 Signals Identified (Moderate Career Plateau)';
          scoreDisplay.style.color = '#DE7958';
        } else {
          scoreDisplay.textContent = checkedCount + ' of 4 Signals Identified (Critical Plateau - Immediate Intervention Advised)';
          scoreDisplay.style.color = '#DE5A34';
        }
      }

      checkInputs.forEach(function (inp) {
        inp.addEventListener('change', updateDiagnosticScore);
      });
    }

    // 4. FAQ Accordion Toggles
    var faqItems = document.querySelectorAll('.faq-card-item');
    faqItems.forEach(function (item) {
      var btn = item.querySelector('.faq-header-btn');
      var body = item.querySelector('.faq-body-content');
      if (btn && body) {
        btn.addEventListener('click', function () {
          var isOpen = body.style.display !== 'none';
          body.style.display = isOpen ? 'none' : 'block';
          var icon = btn.querySelector('i');
          if (icon) {
            icon.className = isOpen ? 'bi bi-chevron-down' : 'bi bi-chevron-up';
          }
        });
      }
    });

    // 5. Social Share & Bookmark Buttons
    var copyBtn = document.getElementById('share-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(window.location.href).then(function () {
          alert('Article link copied to clipboard!');
        }).catch(function () {
          alert('Article link: ' + window.location.href);
        });
      });
    }

    var bookmarkBtn = document.getElementById('bookmark-article-btn');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', function () {
        var icon = bookmarkBtn.querySelector('i');
        if (icon) {
          var isSaved = icon.classList.contains('bi-bookmark-fill');
          icon.className = isSaved ? 'bi bi-bookmark' : 'bi bi-bookmark-fill text-terracotta';
          alert(isSaved ? 'Article removed from saved briefings.' : 'Article saved to your CareerSpring briefings!');
        }
      });
    }
  });
`;

if (!blogDetailJs.includes('INTERACTIVE BLOG DETAIL CONTROLLER ENHANCEMENTS')) {
  blogDetailJs += interactiveLogic;
  fs.writeFileSync('js/blog-detail.js', blogDetailJs, 'utf8');
  console.log('js/blog-detail.js updated with interactive logic.');
}

console.log('All updates applied successfully!');
