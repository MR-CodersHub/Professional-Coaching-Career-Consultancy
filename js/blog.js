/**
 * CareerSpring Knowledge Magazine - Client Controller (js/blog.js)
 * Manages interactive 3-card hero carousel, category filtering, search,
 * continuous recommendations ticker, and newsletter interactions on blog.html.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initHeroCoverCarousel();
    initCategoryFilter();
    initArticleSearch();
    initRecommendationTicker();
    initNewsletterForm();
  });

  /**
   * =========================================================================
   * 01. Hero Section – Interactive Three-Card Carousel
   * =========================================================================
   * - Keeps 3 cards visible: left, centre, and right.
   * - Centre card is active and highlighted with slightly larger scale.
   * - Clicking side cards smoothly shifts them to the centre position.
   * - Clicking a side card does NOT navigate away; only 'Read Article' button
   *   in active card opens the blog post.
   * - Works with mouse clicks, touch swipes, and keyboard arrows.
   */
    function initHeroCoverCarousel() {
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

    // Touch & Pointer Drag Swiping for Hero Carousel ("touch and move to next swapping")
    var dragStartX = 0;
    var dragStartY = 0;
    var isPointerDragging = false;

    if (stack) {
      // Touch events with passive listeners
      stack.addEventListener('touchstart', function (e) {
        if (e.target.closest('.mag-cover-read-btn')) return;
        dragStartX = e.changedTouches[0].clientX;
        dragStartY = e.changedTouches[0].clientY;
        isPointerDragging = true;
        stack.classList.add('is-swiping');
      }, { passive: true });

      stack.addEventListener('touchend', function (e) {
        if (!isPointerDragging) return;
        isPointerDragging = false;
        stack.classList.remove('is-swiping');
        var dragEndX = e.changedTouches[0].clientX;
        var dragEndY = e.changedTouches[0].clientY;
        var diffX = dragEndX - dragStartX;
        var diffY = dragEndY - dragStartY;

        if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX < 0) {
            setActiveCover(activeIdx + 1); // Swipe left -> next cover
          } else {
            setActiveCover(activeIdx - 1); // Swipe right -> prev cover
          }
        }
      }, { passive: true });

      // Mouse drag swipe support for desktop
      stack.addEventListener('mousedown', function (e) {
        if (e.target.closest('.mag-cover-read-btn')) return;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        isPointerDragging = true;
        stack.classList.add('is-swiping');
      });

      window.addEventListener('mouseup', function (e) {
        if (!isPointerDragging) return;
        isPointerDragging = false;
        stack.classList.remove('is-swiping');
        var dragEndX = e.clientX;
        var dragEndY = e.clientY;
        var diffX = dragEndX - dragStartX;
        var diffY = dragEndY - dragStartY;

        if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX < 0) {
            setActiveCover(activeIdx + 1);
          } else {
            setActiveCover(activeIdx - 1);
          }
        }
      });
    }

    // Initial positioning setup
    setActiveCover(activeIdx);
  }

  /**
   * =========================================================================
   * 02. Category Filter Logic
   * =========================================================================
   */
  function initCategoryFilter() {
    var catBtns = document.querySelectorAll('.blog-cat-btn');
    var articleCards = document.querySelectorAll('.blog-article-card');
    var emptyState = document.getElementById('articles-empty-state');

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        var filter = this.getAttribute('data-filter') || 'all';
        var visibleCount = 0;

        articleCards.forEach(function (card) {
          var cardCat = card.getAttribute('data-category') || '';
          if (filter === 'all' || cardCat === filter) {
            card.style.display = '';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });

        if (emptyState) {
          emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
      });
    });
  }

  /**
   * =========================================================================
   * 03. Real-time Article Search
   * =========================================================================
   */
  function initArticleSearch() {
    var searchInput = document.getElementById('blog-search-input');
    var articleCards = document.querySelectorAll('.blog-article-card');
    var emptyState = document.getElementById('articles-empty-state');
    var catBtns = document.querySelectorAll('.blog-cat-btn');

    if (!searchInput) return;

    searchInput.addEventListener('input', function () {
      var query = this.value.trim().toLowerCase();
      var visibleCount = 0;

      // Reset category filter to "all" when typing search
      if (query.length > 0) {
        catBtns.forEach(function (b) {
          if (b.getAttribute('data-filter') === 'all') {
            b.classList.add('active');
          } else {
            b.classList.remove('active');
          }
        });
      }

      articleCards.forEach(function (card) {
        var title = (card.querySelector('.article-card-title') || {}).textContent || '';
        var desc = (card.querySelector('.article-card-desc') || {}).textContent || '';
        var cat = (card.querySelector('.card-cat-tag') || {}).textContent || '';

        var combined = (title + ' ' + desc + ' ' + cat).toLowerCase();

        if (query === '' || combined.includes(query)) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  /**
   * =========================================================================
   * 04. Curated Reading Pairings – Automatic Continuous Ticker Animation
   * =========================================================================
   * - Moves smoothly and continuously by default when visible.
   * - Feels like a gentle editorial content ticker.
   * - Pauses automatically on hover or keyboard focus so users can read.
   * - Duplicate cards ensure an infinite seamless loop without jumps.
   * - Manual Prev/Next buttons allow fast stepping.
   * - Pause toggle button offers explicit user control.
   * - Respects prefers-reduced-motion accessibility preferences.
   */
  function initRecommendationTicker() {
    var container = document.getElementById('rec-carousel-container');
    var prevBtn = document.getElementById('rec-carousel-prev');
    var nextBtn = document.getElementById('rec-carousel-next');
    var toggleBtn = document.getElementById('rec-ticker-toggle');

    if (!container) return;

    var track = container.querySelector('.recommendations-track');
    if (!track) return;

    // Check reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Clone original cards to enable seamless infinite wrapping
    var originalCards = Array.from(track.children);
    if (originalCards.length > 0) {
      originalCards.forEach(function (card) {
        var clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
    }

    var isPaused = prefersReducedMotion;
    var isUserPaused = prefersReducedMotion;
    var isInView = false;
    var scrollSpeed = 0.65; // Gentle editorial ticker pace
    var singleSetWidth = 0;
    var rafId = null;

    function calculateWidth() {
      singleSetWidth = track.scrollWidth / 2;
    }
    calculateWidth();
    window.addEventListener('resize', calculateWidth);

    function tickerStep() {
      if (!isPaused && !isUserPaused && isInView && singleSetWidth > 0) {
        container.scrollLeft += scrollSpeed;

        // When we pass the first set of cards, seamlessly jump back to 0
        if (container.scrollLeft >= singleSetWidth) {
          container.scrollLeft -= singleSetWidth;
        }
      }
      rafId = requestAnimationFrame(tickerStep);
    }

    // IntersectionObserver to only animate when section is in viewport
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isInView = entry.isIntersecting;
        });
      }, { threshold: 0.1 });

      observer.observe(container);
    } else {
      isInView = true;
    }

    rafId = requestAnimationFrame(tickerStep);

    // Pause on hover
    container.addEventListener('mouseenter', function () {
      isPaused = true;
    });

    container.addEventListener('mouseleave', function () {
      if (!isUserPaused) {
        isPaused = false;
      }
    });

    // Pause on focus
    container.addEventListener('focusin', function () {
      isPaused = true;
    });

    container.addEventListener('focusout', function () {
      if (!isUserPaused) {
        isPaused = false;
      }
    });

    // Manual pause / play toggle button
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isUserPaused = !isUserPaused;
        isPaused = isUserPaused;

        var icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.className = isUserPaused ? 'bi bi-play-fill' : 'bi bi-pause-fill';
        }
        toggleBtn.setAttribute('title', isUserPaused ? 'Resume continuous ticker' : 'Pause continuous ticker');
        toggleBtn.setAttribute('aria-label', isUserPaused ? 'Resume continuous ticker' : 'Pause continuous ticker');
      });
    }

    // Manual navigation buttons
    var manualStep = 340;

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        container.scrollBy({ left: manualStep, behavior: 'smooth' });
        // Briefly pause after manual click
        isPaused = true;
        setTimeout(function () {
          if (!isUserPaused) isPaused = false;
        }, 2200);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        container.scrollBy({ left: -manualStep, behavior: 'smooth' });
        isPaused = true;
        setTimeout(function () {
          if (!isUserPaused) isPaused = false;
        }, 2200);
      });
    }
  }

  /**
   * =========================================================================
   * 05. Newsletter Subscription Handler
   * =========================================================================
   */
  function initNewsletterForm() {
    var form = document.getElementById('blog-newsletter-form');
    var successMsg = document.getElementById('newsletter-success-note');

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (input && input.value.trim() && input.checkValidity()) {
        form.style.display = 'none';
        if (successMsg) {
          successMsg.classList.add('active');
        }
      }
    });
  }

})();
