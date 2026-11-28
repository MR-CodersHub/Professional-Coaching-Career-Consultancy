const fs = require('fs');

console.log('Updating services.html, service.html, and css/services.css...');

// ============================================================================
// 1. UPDATE CSS/SERVICES.CSS
// ============================================================================
let servicesCss = fs.readFileSync('css/services.css', 'utf8');

// Add/Update .cs-badge and eyebrow pill consistency
const csBadgeRules = `
/* Home Page Consistent Eyebrow Pill for Topics */
.cs-badge,
.cs-badge-terracotta {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 1.15rem;
  border-radius: var(--radius-full, 50px);
  background: var(--badge-bg, rgba(222, 90, 52, 0.08));
  color: var(--badge-text, var(--burnt-terracotta, #DE5A34));
  border: 1px solid var(--border-terracotta, rgba(222, 90, 52, 0.3));
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition: all 0.25s ease;
}

[data-theme="dark"] .cs-badge,
[data-theme="dark"] .cs-badge-terracotta {
  background: rgba(222, 90, 52, 0.15);
  color: var(--burnt-terracotta-light, #DE7958);
  border-color: rgba(222, 90, 52, 0.35);
}

.cs-badge i,
.cs-badge-terracotta i {
  font-size: 0.85rem;
}
`;

if (!servicesCss.includes('Home Page Consistent Eyebrow Pill')) {
  servicesCss = csBadgeRules + '\n' + servicesCss;
}

// Update Hero Visual & Animation Rules in services.css
const oldHeroVisualRegex = /\/\* Hero Unboxed Visual Stage \*\/[\s\S]*?\.services-hero-visual:hover \.hero-cutout-img \{[\s\S]*?\}/;

const newHeroVisualStyles = `/* Hero Unboxed Visual Stage - Balanced Size & Dynamic Multi-Layered Animations */
.services-hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 480px;
  padding: 1rem;
}

.hero-unboxed-stage {
  position: relative;
  width: 100%;
  max-width: 580px;
  min-height: 440px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.photo-ambient-ring {
  position: absolute;
  width: 90%;
  height: 90%;
  max-width: 440px;
  max-height: 440px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, rgba(233, 168, 71, 0.3) 0%, rgba(222, 90, 52, 0.16) 50%, transparent 75%);
  filter: blur(35px);
  z-index: 1;
  pointer-events: none;
  animation: auraPulse 6s ease-in-out infinite alternate;
}

@keyframes auraPulse {
  0% { transform: scale(0.92); opacity: 0.65; }
  100% { transform: scale(1.08); opacity: 1; }
}

/* Primary Cutout: Perfectly Proportioned with Smooth Floating Animation */
.hero-cutout-img {
  width: 100%;
  max-width: 520px;
  max-height: 460px;
  object-fit: contain;
  transform: translateY(0);
  filter: drop-shadow(0 18px 36px rgba(40, 32, 29, 0.2));
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease;
  display: block;
  z-index: 2;
  position: relative;
  animation: heroFloatSmooth 5s ease-in-out infinite;
}

@keyframes heroFloatSmooth {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

.services-hero-visual:hover .hero-cutout-img {
  transform: translateY(-6px) scale(1.02);
  filter: drop-shadow(0 24px 44px rgba(222, 90, 52, 0.26));
}

/* Floating Micro Badges with Gentle Out-of-Phase Floating Animations */
.hero-float-badge {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  padding: 8px 16px;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--dark-espresso, #1F1612);
  border: 1px solid rgba(222, 90, 52, 0.25);
  box-shadow: 0 10px 25px rgba(31, 22, 18, 0.1);
  z-index: 4;
  pointer-events: none;
  transition: transform 0.3s ease;
}

[data-theme="dark"] .hero-float-badge {
  background: rgba(28, 20, 16, 0.94);
  color: #FFFFFF;
  border-color: rgba(222, 90, 52, 0.35);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.float-badge-left {
  top: 30px;
  left: -10px;
  animation: floatBadgeA 4.8s ease-in-out infinite alternate;
}

.float-badge-right {
  bottom: 25px;
  right: -10px;
  animation: floatBadgeB 5.4s ease-in-out infinite alternate;
}

@keyframes floatBadgeA {
  0% { transform: translateY(0px) rotate(0deg); }
  100% { transform: translateY(-10px) rotate(-1.5deg); }
}

@keyframes floatBadgeB {
  0% { transform: translateY(0px) rotate(0deg); }
  100% { transform: translateY(-8px) rotate(1.5deg); }
}`;

if (oldHeroVisualRegex.test(servicesCss)) {
  servicesCss = servicesCss.replace(oldHeroVisualRegex, newHeroVisualStyles);
  console.log('[services.css] Replaced old hero visual styles with balanced size & animations.');
} else {
  servicesCss += '\n' + newHeroVisualStyles;
  console.log('[services.css] Appended new hero visual styles.');
}

fs.writeFileSync('css/services.css', servicesCss, 'utf8');
console.log('css/services.css updated successfully.');

// ============================================================================
// 2. UPDATE SERVICES.HTML & SERVICE.HTML
// ============================================================================
function updateServicesHtml(filename) {
  let html = fs.readFileSync(filename, 'utf8');

  // Replace Hero Eyebrow with Home Page style
  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1\.2rem;">\s*<i class="bi bi-compass-fill"><\/i>\s*<span>COMPREHENSIVE CAREER SUPPORT<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1.2rem;">
            <span class="pill-dot"></span>
            <span>COMPREHENSIVE CAREER SUPPORT</span>
          </div>`
  );

  // Replace other cs-badge instances across sections with eyebrow-pill
  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1rem;">\s*<i class="bi bi-grid-1x2-fill"><\/i>\s*<span>SUPPORT FOR EVERY STEP<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1rem;">
          <span class="pill-dot"></span>
          <span>SUPPORT FOR EVERY STEP</span>
        </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1\.1rem;">\s*<i class="bi bi-file-earmark-check-fill"><\/i>\s*<span>Resume Building & Guidance<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1.1rem;">
            <span class="pill-dot"></span>
            <span>Resume Building & Guidance</span>
          </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1\.1rem;">\s*<i class="bi bi-mic-fill"><\/i>\s*<span>Interview Preparation<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1.1rem;">
            <span class="pill-dot"></span>
            <span>Interview Preparation</span>
          </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1rem;">\s*<i class="bi bi-compass-fill"><\/i>\s*<span>Strategic Career Navigation<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1rem;">
          <span class="pill-dot"></span>
          <span>Strategic Career Navigation</span>
        </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1rem;">\s*<i class="bi bi-shield-lock-fill"><\/i>\s*<span>Verified Advisory Process<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1rem;">
            <span class="pill-dot"></span>
            <span>Verified Advisory Process</span>
          </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1rem;">\s*<i class="bi bi-lightbulb-fill"><\/i>\s*<span>Executive Competencies<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1rem;">
            <span class="pill-dot"></span>
            <span>Executive Competencies</span>
          </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 1rem;">\s*<i class="bi bi-compass-fill"><\/i>\s*<span>Guided Career Discovery Experience<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 1rem;">
          <span class="pill-dot"></span>
          <span>Guided Career Discovery Experience</span>
        </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-terracotta" style="margin-bottom: 0\.9rem;">\s*<i class="bi bi-patch-question-fill"><\/i>\s*<span>Answers to Your Questions<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill" style="margin-bottom: 0.9rem;">
            <span class="pill-dot"></span>
            <span>Answers to Your Questions</span>
          </div>`
  );

  html = html.replace(
    /<div class="cs-badge cs-badge-amber" style="margin-bottom: 1\.2rem; background: rgba\(233, 168, 71, 0\.2\); color: #E9A847; border: 1px solid rgba\(233, 168, 71, 0\.4\);">\s*<i class="bi bi-rocket-takeoff-fill"><\/i>\s*<span>Take the Next Step<\/span>\s*<\/div>/g,
    `<div class="eyebrow-pill amber-variant" style="margin-bottom: 1.2rem;">
            <span class="pill-dot"></span>
            <span>Take the Next Step</span>
          </div>`
  );

  // Update Hero Visual with Floating Animated Badges
  const oldVisualStage = `<div class="services-hero-visual">
          <div class="hero-unboxed-stage">
            <div class="photo-ambient-ring" aria-hidden="true"></div>

            <!-- Primary Image: Career Success Support Toolkit.png with Smooth Floating Animation -->
            <img src="assets/images/Career Success Support Toolkit.png" 
                 alt="Career Success Support Toolkit representing career coaching and mentorship" 
                 class="hero-cutout-img"
                 loading="eager">
          </div>
        </div>`;

  const newVisualStage = `<div class="services-hero-visual">
          <div class="hero-unboxed-stage">
            <!-- Breathing Ambient Glow Halo -->
            <div class="photo-ambient-ring" aria-hidden="true"></div>

            <!-- Floating Badge Top Left (Animated) -->
            <div class="hero-float-badge float-badge-left">
              <i class="bi bi-patch-check-fill text-terracotta"></i>
              <span>100% Tailored Mentorship</span>
            </div>

            <!-- Primary Image: Career Success Support Toolkit.png with Smooth Floating Animation -->
            <img src="assets/images/Career Success Support Toolkit.png" 
                 alt="Career Success Support Toolkit representing career coaching and mentorship" 
                 class="hero-cutout-img"
                 loading="eager">

            <!-- Floating Badge Bottom Right (Animated) -->
            <div class="hero-float-badge float-badge-right">
              <i class="bi bi-star-fill text-amber"></i>
              <span>4.9/5 Senior Mentor Rating</span>
            </div>
          </div>
        </div>`;

  if (html.includes(oldVisualStage)) {
    html = html.replace(oldVisualStage, newVisualStage);
    console.log(`[${filename}] Added animated floating badges and ambient halo to hero visual.`);
  } else {
    console.log(`[${filename}] oldVisualStage not matched exactly, checking regex...`);
    html = html.replace(
      /<div class="services-hero-visual">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/,
      `${newVisualStage}\n      </div>\n    </div>\n  </section>`
    );
  }

  fs.writeFileSync(filename, html, 'utf8');
  console.log(`${filename} updated successfully.`);
}

updateServicesHtml('services.html');
updateServicesHtml('service.html');
console.log('All services enhancements completed!');
