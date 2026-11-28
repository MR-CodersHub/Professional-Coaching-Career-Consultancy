const fs = require('fs');

// ============================================================================
// 1. UPDATE blog.html
// ============================================================================
let blogHtml = fs.readFileSync('blog.html', 'utf8');

// A. Insert Card 3 and Card 4 in hero cover stack if not present
const card3Html = `
              <!-- Cover 3: The College-to-Corporate Leap (data-index 3) -->
              <article class="mag-cover mag-cover-hidden" data-index="3" data-article-url="blog-detail.html?id=4&slug=college-to-corporate-leap" tabindex="-1" role="button" aria-label="The College-to-Corporate Leap - Click to bring to center">
                <div class="mag-cover-masthead">
                  <span class="mag-cover-cat">STUDENT LIFE</span>
                  <span class="mag-cover-edition">ISSUE #33</span>
                </div>
                <img src="assets/images/why-choose-mentor-scene.jpg" alt="College to Corporate Leap cover" class="mag-cover-hero-img">
                <h3 class="mag-cover-title">The College-to-Corporate Leap</h3>
                <p class="mag-cover-desc">What first-time graduates wish they knew on Day 1 about workplace ambiguity, stakeholder communication, and performance rubrics.</p>
                <div class="mag-cover-footer">
                  <span>By David Thorne</span>
                  <span class="mag-cover-badge">PLAYBOOK</span>
                </div>
                <div class="mag-cover-cta-wrap">
                  <a href="blog-detail.html?id=4&slug=college-to-corporate-leap" class="mag-cover-read-btn">
                    <span>Read Article</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </article>

              <!-- Cover 4: Breaking Through Career Plateaus (data-index 4) -->
              <article class="mag-cover mag-cover-hidden" data-index="4" data-article-url="blog-detail.html?id=5&slug=breaking-career-plateaus" tabindex="-1" role="button" aria-label="Breaking Through Career Plateaus - Click to bring to center">
                <div class="mag-cover-masthead">
                  <span class="mag-cover-cat">CAREER STRATEGY</span>
                  <span class="mag-cover-edition">SPECIAL REPORT</span>
                </div>
                <img src="assets/images/collaborative-career-coaching-session.png" alt="Breaking Career Plateaus cover" class="mag-cover-hero-img">
                <h3 class="mag-cover-title">Breaking Career Plateaus</h3>
                <p class="mag-cover-desc">How deliberate positioning, executive presence, and a commercial narrative unlock non-linear trajectory jumps when hard execution stalls.</p>
                <div class="mag-cover-footer">
                  <span>By Elena Rostova</span>
                  <span class="mag-cover-badge">EXECUTIVE</span>
                </div>
                <div class="mag-cover-cta-wrap">
                  <a href="blog-detail.html?id=5&slug=breaking-career-plateaus" class="mag-cover-read-btn">
                    <span>Read Article</span>
                    <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </article>
`;

if (!blogHtml.includes('data-index="3"')) {
  const card2Marker = '<!-- Right Angled Cover: 7 Interview Mistakes (data-index 2) -->';
  const card2Idx = blogHtml.indexOf(card2Marker);
  if (card2Idx !== -1) {
    const afterCard2 = blogHtml.indexOf('</article>', card2Idx) + '</article>'.length;
    blogHtml = blogHtml.slice(0, afterCard2) + '\n' + card3Html + blogHtml.slice(afterCard2);
    console.log('Added Card 3 and Card 4 to hero carousel');
  }
}

// B. Update hero carousel dots to 5
const oldDotsRegex = /<div class="hero-cover-dots"[\s\S]*?<\/div>/;
const newDotsHtml = `<div class="hero-cover-dots" id="hero-cover-dots" role="tablist" aria-label="Hero carousel covers">
                <button class="hero-dot" data-idx="0" aria-label="View Skill Development Cover"></button>
                <button class="hero-dot active" data-idx="1" aria-label="View Resume Strategy Cover"></button>
                <button class="hero-dot" data-idx="2" aria-label="View Interview Mastery Cover"></button>
                <button class="hero-dot" data-idx="3" aria-label="View Student Life Cover"></button>
                <button class="hero-dot" data-idx="4" aria-label="View Career Strategy Cover"></button>
              </div>`;

if (oldDotsRegex.test(blogHtml)) {
  blogHtml = blogHtml.replace(oldDotsRegex, newDotsHtml);
  console.log('Updated hero dots to 5 dots');
}

// C. Remove Card 4 and Card 6 in Section 04 reading room
const card4Regex = /<!-- Card 4:[^]*?<\/article>/;
if (card4Regex.test(blogHtml)) {
  blogHtml = blogHtml.replace(card4Regex, '');
  console.log('Removed Card 4 from reading room grid');
}

const card6Regex = /<!-- Card 6:[^]*?<\/article>/;
if (card6Regex.test(blogHtml)) {
  blogHtml = blogHtml.replace(card6Regex, '');
  console.log('Removed Card 6 from reading room grid');
}

// D. Ensure section titles second lines have accent-text and italic styling
blogHtml = blogHtml.replace(
  'What Would You Like<br>\n          <em>to Learn Today?</em>',
  'What Would You Like<br>\n          <em class="accent-text">to Learn Today?</em>'
);
blogHtml = blogHtml.replace(
  'What Would You Like<br>\r\n          <em>to Learn Today?</em>',
  'What Would You Like<br>\r\n          <em class="accent-text">to Learn Today?</em>'
);

blogHtml = blogHtml.replace(
  "Understand the World<br>\n          <em>You're Preparing For.</em>",
  "Understand the World<br>\n          <em class=\"accent-text\">You're Preparing For.</em>"
);
blogHtml = blogHtml.replace(
  "Understand the World<br>\r\n          <em>You're Preparing For.</em>",
  "Understand the World<br>\r\n          <em class=\"accent-text\">You're Preparing For.</em>"
);

blogHtml = blogHtml.replace(
  'Fresh Perspectives,<br>\n          <em>New Possibilities.</em>',
  'Fresh Perspectives,<br>\n          <em class="accent-text">New Possibilities.</em>'
);
blogHtml = blogHtml.replace(
  'Fresh Perspectives,<br>\r\n          <em>New Possibilities.</em>',
  'Fresh Perspectives,<br>\r\n          <em class="accent-text">New Possibilities.</em>'
);

fs.writeFileSync('blog.html', blogHtml, 'utf8');
console.log('blog.html successfully updated!');

// ============================================================================
// 2. UPDATE js/blog.js for 5-card carousel
// ============================================================================
let jsContent = fs.readFileSync('js/blog.js', 'utf8');

const updatedInitCarousel = `  function initHeroCoverCarousel() {
    var stack = document.getElementById('hero-cover-stack');
    var covers = document.querySelectorAll('.mag-cover');
    var prevBtn = document.getElementById('hero-cover-prev');
    var nextBtn = document.getElementById('hero-cover-next');
    var dots = document.querySelectorAll('.hero-dot');

    if (!covers || covers.length < 3) return;

    var totalCovers = covers.length;
    var activeIdx = 1; // Default: 'The Perfect Fresher Resume'

    function setActiveCover(newIdx) {
      activeIdx = ((newIdx % totalCovers) + totalCovers) % totalCovers;

      var leftIdx = ((activeIdx - 1) + totalCovers) % totalCovers;
      var rightIdx = (activeIdx + 1) % totalCovers;

      covers.forEach(function (cover) {
        var idx = parseInt(cover.getAttribute('data-index'), 10);
        cover.classList.remove('mag-cover-left', 'mag-cover-center', 'mag-cover-right', 'active-center', 'mag-cover-hidden');

        if (idx === activeIdx) {
          cover.classList.add('mag-cover-center', 'active-center');
          cover.setAttribute('aria-hidden', 'false');
          cover.setAttribute('tabindex', '0');
        } else if (idx === leftIdx) {
          cover.classList.add('mag-cover-left');
          cover.setAttribute('aria-hidden', 'true');
          cover.setAttribute('tabindex', '0');
        } else if (idx === rightIdx) {
          cover.classList.add('mag-cover-right');
          cover.setAttribute('aria-hidden', 'true');
          cover.setAttribute('tabindex', '0');
        } else {
          cover.classList.add('mag-cover-hidden');
          cover.setAttribute('aria-hidden', 'true');
          cover.setAttribute('tabindex', '-1');
        }
      });

      dots.forEach(function (dot) {
        var dIdx = parseInt(dot.getAttribute('data-idx'), 10);
        dot.classList.toggle('active', dIdx === activeIdx);
      });
    }

    // Click handler for covers
    covers.forEach(function (cover) {
      cover.addEventListener('click', function (e) {
        var isReadBtn = e.target.closest('.mag-cover-read-btn');
        var idx = parseInt(this.getAttribute('data-index'), 10);

        if (idx === activeIdx) {
          // Center active card: only navigate if clicking dedicated Read button
          if (!isReadBtn) {
            e.preventDefault();
          }
        } else {
          // Side card clicked: smoothly bring to center first without navigating
          e.preventDefault();
          e.stopPropagation();
          setActiveCover(idx);
        }
      });

      // Keyboard support: Enter / Space to bring to center
      cover.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          var idx = parseInt(this.getAttribute('data-index'), 10);
          if (idx !== activeIdx) {
            e.preventDefault();
            setActiveCover(idx);
          }
        }
      });
    });

    // Arrow navigation buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        setActiveCover(activeIdx - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        setActiveCover(activeIdx + 1);
      });
    }

    // Dot indicators
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var dIdx = parseInt(this.getAttribute('data-idx'), 10);
        if (!isNaN(dIdx)) {
          setActiveCover(dIdx);
        }
      });
    });

    // Keyboard arrow keys when hero stack is focused
    if (stack) {
      stack.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          setActiveCover(activeIdx - 1);
        } else if (e.key === 'ArrowRight') {
          setActiveCover(activeIdx + 1);
        }
      });
    }

    // Touch swipe support for mobile
    var touchStartX = 0;
    var touchEndX = 0;

    if (stack) {
      stack.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      stack.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });
    }

    function handleSwipe() {
      var swipeThreshold = 40;
      if (touchEndX < touchStartX - swipeThreshold) {
        setActiveCover(activeIdx + 1); // Swipe left -> next cover
      }
      if (touchEndX > touchStartX + swipeThreshold) {
        setActiveCover(activeIdx - 1); // Swipe right -> prev cover
      }
    }

    // Initial positioning setup
    setActiveCover(activeIdx);
  }`;

// Replace initHeroCoverCarousel in js/blog.js
const initRegex = /function initHeroCoverCarousel\(\) \{[\s\S]*?setActiveCover\(activeIdx\);\s*\}/;
if (initRegex.test(jsContent)) {
  jsContent = jsContent.replace(initRegex, updatedInitCarousel);
  fs.writeFileSync('js/blog.js', jsContent, 'utf8');
  console.log('js/blog.js carousel updated for 5 cards smoothly!');
} else {
  console.error('Could not match initHeroCoverCarousel in js/blog.js');
}
