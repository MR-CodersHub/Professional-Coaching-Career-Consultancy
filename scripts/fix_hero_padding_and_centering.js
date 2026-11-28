const fs = require('fs');

let css = fs.readFileSync('css/blog.css', 'utf8');

// 1. Increase top padding of the hero section
const sectionPaddingRegex = /\.blog-hero-editorial-section\s*\{[\s\S]*?overflow:\s*hidden;\s*\}/;

const newSectionPadding = `.blog-hero-editorial-section {
  position: relative;
  padding: 8.5rem 0 5.5rem;
  background: linear-gradient(135deg, #FFF9F5 0%, #FFF3EC 50%, #FFEFE6 100%);
  overflow: hidden;
}`;

if (sectionPaddingRegex.test(css)) {
  css = css.replace(sectionPaddingRegex, newSectionPadding);
  console.log('Successfully updated blog-hero-editorial-section padding to 8.5rem top');
} else {
  console.error('Could not match sectionPaddingRegex');
}

// 2. Adjust .blog-hero-grid to balanced columns and tighter gap
const gridRegex = /\.blog-hero-grid\s*\{[\s\S]*?z-index:\s*2;\s*\}/;

const newGrid = `.blog-hero-grid {
  display: grid;
  grid-template-columns: 1.02fr 1fr;
  gap: 2.2rem;
  align-items: center;
  position: relative;
  z-index: 2;
}`;

if (gridRegex.test(css)) {
  css = css.replace(gridRegex, newGrid);
  console.log('Successfully updated blog-hero-grid to balanced 1.02fr 1fr with 2.2rem gap');
} else {
  console.error('Could not match gridRegex');
}

// 3. Fix the transforms so the cards are truly centered and shifted leftwards away from the right edge
const oldTransformsRegex = /\/\* Left Angled Side Cover: Tilted cleanly behind center \*\/[\s\S]*?\/\* Hidden Inactive Covers \*\/[\s\S]*?z-index:\s*0\s*!important;\s*\}/;

const newTransforms = `/* Left Angled Side Cover: Tilted cleanly behind center */
.mag-cover.mag-cover-left {
  left: 50%;
  transform: translate3d(calc(-50% - 110px), 25px, 0) scale(0.88) rotate(-11deg);
  z-index: 2;
  opacity: 0.92;
}

.mag-cover.mag-cover-left:hover {
  opacity: 0.98;
  transform: translate3d(calc(-50% - 115px), 16px, 0) scale(0.9) rotate(-8deg);
}

/* Right Angled Side Cover: Tilted cleanly behind center */
.mag-cover.mag-cover-right {
  left: 50%;
  transform: translate3d(calc(-50% + 110px), 30px, 0) scale(0.88) rotate(11deg);
  z-index: 3;
  opacity: 0.92;
}

.mag-cover.mag-cover-right:hover {
  opacity: 0.98;
  transform: translate3d(calc(-50% + 115px), 20px, 0) scale(0.9) rotate(8deg);
}

/* Center Active Dominant Cover: Perfectly centered in stack */
.mag-cover.mag-cover-center,
.mag-cover.active-center {
  left: 50%;
  z-index: 5;
  transform: translate3d(-50%, -8px, 0) scale(1.04) rotate(0deg);
  opacity: 1;
  cursor: default;
}

html:not([data-theme="dark"]) .mag-cover.mag-cover-center,
[data-theme="light"] .mag-cover.mag-cover-center {
  background: #ffffff !important;
  box-shadow: 0 32px 75px rgba(40, 32, 29, 0.18), 0 4px 16px rgba(0, 0, 0, 0.06);
}

/* Hidden Inactive Covers */
.mag-cover.mag-cover-hidden {
  left: 50%;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translate3d(-50%, 50px, 0) scale(0.65) !important;
  z-index: 0 !important;
}`;

if (oldTransformsRegex.test(css)) {
  css = css.replace(oldTransformsRegex, newTransforms);
  console.log('Successfully updated card transforms to calc(-50%...) centering cards and shifting left');
} else {
  console.error('Could not match oldTransformsRegex');
}

// 4. Update radiating lines position to align with centered right card
const radiatingRegex = /\.hero-radiating-lines\s*\{[\s\S]*?opacity:\s*0\.9;\s*\}/;

const newRadiating = `.hero-radiating-lines {
  position: absolute;
  top: 10px;
  left: calc(50% + 115px);
  pointer-events: none;
  z-index: 6;
  opacity: 0.9;
}`;

if (radiatingRegex.test(css)) {
  css = css.replace(radiatingRegex, newRadiating);
  console.log('Successfully updated hero-radiating-lines position');
} else {
  console.error('Could not match radiatingRegex');
}

// 5. Also update .blog-hero-magazine-stage to ensure comfortable left alignment
const stageRegex = /\.blog-hero-magazine-stage\s*\{[\s\S]*?padding:\s*1\.5rem\s*0\.5rem\s*0\.5rem;\s*\}/;

const newStage = `.blog-hero-magazine-stage {
  position: relative;
  min-height: 590px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
  padding: 1rem 0.5rem 0.5rem;
  margin-left: -20px;
}`;

if (stageRegex.test(css)) {
  css = css.replace(stageRegex, newStage);
  console.log('Successfully updated blog-hero-magazine-stage with leftward offset');
} else {
  console.error('Could not match stageRegex');
}

fs.writeFileSync('css/blog.css', css, 'utf8');
console.log('Finished updating css/blog.css');
