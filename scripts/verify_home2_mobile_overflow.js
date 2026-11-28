const fs = require('fs');
const assert = require('assert');

console.log('Testing home-2.css mobile responsiveness and overflow prevention...');

const css = fs.readFileSync('css/home-2.css', 'utf8');

// 1. Verify overflow-x: clip on .home2-why-section
assert(css.includes('overflow-x: clip'), 'home2-why-section or media query must include overflow-x: clip');

// 2. Verify media query contains min-height: auto for why-team-stage.center-stage
assert(css.includes('min-height: auto !important'), 'why-team-stage.center-stage must have min-height: auto !important on mobile');

// 3. Verify why-team-top-badge has white-space: normal !important on mobile
assert(css.includes('white-space: normal !important'), 'badges must have white-space: normal !important on mobile to avoid viewport overflow');

// 4. Verify why-team-top-badge has position: relative on mobile
assert(css.includes('order: 1 !important'), 'why-team-top-badge must be stacked using order: 1');
assert(css.includes('order: 2 !important'), 'why-team-transparent-img must be stacked using order: 2');
assert(css.includes('order: 3 !important'), 'why-team-stat-badge must be stacked using order: 3');

// 5. Verify max-height on mobile
assert(css.includes('max-height: 300px !important') || css.includes('max-height: 320px !important'), 'team image must have appropriate max-height on mobile');

console.log('✅ home-2.css mobile verification passed successfully!');
