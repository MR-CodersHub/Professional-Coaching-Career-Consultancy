/**
 * CareerSpring Help & Connection Hub - Client Controller (js/contact.js)
 * Manages:
 * 1. "Your Career Question, Our Starting Point" Interactive Selector & Live Guidance Box
 * 2. Bi-directional Synchronization between Selector Cards and Form Dropdown
 * 3. Quick Copy for Communication Channels
 * 4. Interactive Leaflet Map for Verified London Headquarters & New York Advisory Hubs
 * 5. Transparent Process & FAQ Accordion Interactivity
 * 6. Contact Form Submission Validation & Feedback
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initReasonSelector();
    initQuickCopy();
    initInteractiveMap();
    initContactFaq();
    initContactForm();
  });

  /**
   * 1 & 2: "Your Career Question, Our Starting Point"
   * Interactive Selector & Bi-directional Form Sync
   */
  function initReasonSelector() {
    var reasonCards = document.querySelectorAll('.reason-option-card');
    var serviceSelect = document.getElementById('contact-service-select');
    var startingPointBox = document.getElementById('selected-starting-point');
    var startingPointTitle = document.getElementById('starting-point-title');
    var startingPointDesc = document.getElementById('starting-point-desc');
    var startingPointBtn = document.getElementById('starting-point-btn');

    if (!reasonCards.length || !serviceSelect) return;

    var startingPointData = {
      'Career Coaching': {
        title: 'Career Direction & Roadmap Exploration',
        desc: "Let's explore your interests, strengths, and possible career paths to build a personalized long-term roadmap."
      },
      'Resume Building': {
        title: 'Resume Improvement & ATS Optimization',
        desc: "We'll audit your draft for ATS compliance, quantify your achievements with PAR bullets, and craft an executive profile."
      },
      'Interview Prep': {
        title: 'Interview Preparation & Mock Drills',
        desc: "Practice behavioral STAR frameworks, technical whiteboarding, and negotiation drills with verified hiring mentors."
      },
      'Professional Development': {
        title: 'Professional Skills & Executive Poise',
        desc: "Master workplace communication, leadership poise, stakeholder diplomacy, and executive presence for high-stakes environments."
      },
      'Programs & Courses': {
        title: 'Program Enquiries & Structured Curricula',
        desc: "Learn about cohort structures, mentor pairing, pricing tiers, and flexible evening/weekend formats across all tracks."
      },
      'General Enquiry': {
        title: 'General Inquiries & Admissions Support',
        desc: "Have a unique inquiry, institutional partnership, or question not listed above? We'll route you to the right advisor."
      }
    };

    function updateStartingPoint(targetKey, shouldScroll) {
      // Update active card styling
      reasonCards.forEach(function (card) {
        if (card.getAttribute('data-target') === targetKey) {
          card.classList.add('active');
        } else {
          card.classList.remove('active');
        }
      });

      // Update Live Guidance Box
      var info = startingPointData[targetKey];
      if (info && startingPointTitle && startingPointDesc) {
        startingPointTitle.textContent = info.title;
        startingPointDesc.textContent = info.desc;

        if (startingPointBox) {
          startingPointBox.style.transform = 'scale(0.99)';
          setTimeout(function () {
            startingPointBox.style.transform = 'scale(1)';
          }, 150);
        }
      }

      // Synchronize Form Select Dropdown
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === targetKey || serviceSelect.options[i].text.indexOf(targetKey) !== -1) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }

      // Optionally scroll to message box
      if (shouldScroll) {
        var messageField = document.getElementById('contact-message');
        if (messageField) {
          var yOffset = -120;
          var y = messageField.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
          setTimeout(function () {
            messageField.focus();
          }, 450);
        }
      }
    }

    // Attach click listeners to cards
    reasonCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var target = this.getAttribute('data-target') || 'Career Coaching';
        updateStartingPoint(target, false);
      });
    });

    // Starting Point Action Button ("Use this starting point in my message")
    if (startingPointBtn) {
      startingPointBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var activeCard = document.querySelector('.reason-option-card.active');
        var target = activeCard ? activeCard.getAttribute('data-target') : 'Career Coaching';
        updateStartingPoint(target, true);
      });
    }

    // Form Dropdown Change Listener (Sync back to cards)
    serviceSelect.addEventListener('change', function () {
      updateStartingPoint(this.value, false);
    });
  }

  /**
   * 3: Quick Copy Feedback for Channel Card
   */
  function initQuickCopy() {
    var copyBtns = document.querySelectorAll('.channel-quick-copy');

    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var textToCopy = this.getAttribute('data-copy') || 'advisory@careerspring.com';
        var copyTextSpan = this.querySelector('.copy-text');

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(function () {
            showCopiedState(btn, copyTextSpan);
          }).catch(function () {
            fallbackCopy(textToCopy, btn, copyTextSpan);
          });
        } else {
          fallbackCopy(textToCopy, btn, copyTextSpan);
        }
      });
    });

    function showCopiedState(btn, span) {
      var origText = span ? span.textContent : 'Copy';
      if (span) span.textContent = 'Copied!';
      btn.style.background = '#2E7D32';
      btn.style.color = '#FFFFFF';

      setTimeout(function () {
        if (span) span.textContent = origText;
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    }

    function fallbackCopy(text, btn, span) {
      var temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showCopiedState(btn, span);
    }
  }

  /**
   * 4: Interactive Leaflet Map for Verified Hubs
   * London: One Mayfair Place, Mayfair, London W1J 8AJ (51.5074, -0.1436)
   * New York: 590 Madison Ave, 21st Floor, New York, NY 10022 (40.7622, -73.9723)
   */
  function initInteractiveMap() {
    var mapContainer = document.getElementById('careerspring-map');
    if (!mapContainer || typeof L === 'undefined') return;

    var hubs = {
      london: {
        name: 'London Headquarters',
        address: 'One Mayfair Place, Mayfair, London W1J 8AJ, UK',
        coords: [51.5074, -0.1436],
        hours: 'Mon–Fri: 08:00 – 20:00 GMT',
        phone: '+44 (0) 20 7946 0880',
        sub: '51.5074° N, 0.1436° W • Verified Primary Headquarters',
        dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=One+Mayfair+Place+London+W1J+8AJ'
      },
      newyork: {
        name: 'New York Advisory Office',
        address: '590 Madison Avenue, 21st Floor, New York, NY 10022, USA',
        coords: [40.7622, -73.9723],
        hours: 'Mon–Fri: 09:00 – 18:00 EST',
        phone: '+1 (212) 555-0198',
        sub: '40.7622° N, 73.9723° W • North America Advisory Hub',
        dirUrl: 'https://www.google.com/maps/dir/?api=1&destination=590+Madison+Avenue+New+York+NY+10022'
      }
    };

    var currentHubKey = 'london';

    // Initialize Map with public OpenStreetMap tiles (Zero API key required)
    var map = L.map('careerspring-map', {
      center: hubs.london.coords,
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: false
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    // Custom CareerSpring SVG Pin Marker Icon
    function createPinIcon() {
      return L.divIcon({
        className: 'custom-cs-pin',
        html: '<div class="cs-pin-marker"><div class="cs-pin-radar"></div><div class="cs-pin-body"><i class="bi bi-geo-alt-fill"></i></div></div>',
        iconSize: [44, 44],
        iconAnchor: [22, 40],
        popupAnchor: [0, -36]
      });
    }

    var markers = {};

    // Create markers for both hubs
    Object.keys(hubs).forEach(function (key) {
      var hub = hubs[key];
      var marker = L.marker(hub.coords, { icon: createPinIcon() }).addTo(map);

      var popupHtml = [
        '<div class="cs-map-popup">',
        '  <div class="cs-map-popup-title">' + hub.name + '</div>',
        '  <div class="cs-map-popup-addr"><i class="bi bi-geo-alt-fill" style="color: #C65D3B;"></i> ' + hub.address + '</div>',
        '  <div class="cs-map-popup-addr"><i class="bi bi-clock-fill" style="color: #E9A847;"></i> ' + hub.hours + '</div>',
        '  <a href="' + hub.dirUrl + '" target="_blank" rel="noopener noreferrer" class="cs-map-popup-dir-btn">',
        '    <span>Get Directions</span> <i class="bi bi-arrow-up-right"></i>',
        '  </a>',
        '</div>'
      ].join('');

      marker.bindPopup(popupHtml);
      markers[key] = marker;

      marker.on('click', function () {
        selectHub(key, false);
      });
    });

    // Open London Popup by default after render
    setTimeout(function () {
      markers.london.openPopup();
    }, 400);

    // Elements
    var tabLondon = document.getElementById('tab-london');
    var tabNewyork = document.getElementById('tab-newyork');
    var officeCardLondon = document.getElementById('office-card-london');
    var officeCardNewyork = document.getElementById('office-card-newyork');
    var activeTitle = document.getElementById('map-active-title');
    var activeCoords = document.getElementById('map-sub-coords');
    var directionsLink = document.getElementById('map-directions-link');
    var recenterBtn = document.getElementById('map-recenter-btn');

    function selectHub(hubKey, shouldFly) {
      currentHubKey = hubKey;
      var hub = hubs[hubKey];
      if (!hub) return;

      // Update Tabs
      if (tabLondon && tabNewyork) {
        if (hubKey === 'london') {
          tabLondon.classList.add('active');
          tabLondon.setAttribute('aria-selected', 'true');
          tabNewyork.classList.remove('active');
          tabNewyork.setAttribute('aria-selected', 'false');
        } else {
          tabNewyork.classList.add('active');
          tabNewyork.setAttribute('aria-selected', 'true');
          tabLondon.classList.remove('active');
          tabLondon.setAttribute('aria-selected', 'false');
        }
      }

      // Update Office Cards
      if (officeCardLondon && officeCardNewyork) {
        if (hubKey === 'london') {
          officeCardLondon.classList.add('active');
          officeCardNewyork.classList.remove('active');
        } else {
          officeCardNewyork.classList.add('active');
          officeCardLondon.classList.remove('active');
        }
      }

      // Update Status Bar
      if (activeTitle) activeTitle.textContent = hub.address;
      if (activeCoords) activeCoords.textContent = hub.sub;
      if (directionsLink) directionsLink.href = hub.dirUrl;

      // Pan / Fly Map
      if (shouldFly !== false) {
        map.flyTo(hub.coords, 15, { duration: 1.2 });
        setTimeout(function () {
          if (markers[hubKey]) markers[hubKey].openPopup();
        }, 1250);
      }
    }

    // Tab buttons
    if (tabLondon) {
      tabLondon.addEventListener('click', function () { selectHub('london', true); });
    }
    if (tabNewyork) {
      tabNewyork.addEventListener('click', function () { selectHub('newyork', true); });
    }

    // Card buttons ("Show on Map")
    var cardViewBtns = document.querySelectorAll('.office-view-map-btn');
    cardViewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var hubKey = this.getAttribute('data-hub') || 'london';
        selectHub(hubKey, true);

        // Scroll to map smoothly on mobile
        if (window.innerWidth < 992) {
          mapContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });

    // Recenter button
    if (recenterBtn) {
      recenterBtn.addEventListener('click', function () {
        var hub = hubs[currentHubKey];
        if (hub) {
          map.setView(hub.coords, 15);
          if (markers[currentHubKey]) markers[currentHubKey].openPopup();
        }
      });
    }

    // Invalidate map size on window resize
    window.addEventListener('resize', function () {
      map.invalidateSize();
    });
  }

  /**
   * 5: FAQ Accordion Interactivity
   */
  function initContactFaq() {
    var faqItems = document.querySelectorAll('.contact-faq-item');

    faqItems.forEach(function (item) {
      var trigger = item.querySelector('.contact-faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('active');

        // Close other items
        faqItems.forEach(function (otherItem) {
          otherItem.classList.remove('active');
          var otherTrigger = otherItem.querySelector('.contact-faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });

        // Toggle current
        if (!isOpen) {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /**
   * 6: Main Contact Form Submission & Feedback
   */
  function initContactForm() {
    var form = document.getElementById('main-contact-form');
    var successBanner = document.getElementById('contact-form-success');

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('contact-name');
      var emailInput = document.getElementById('contact-email');
      var messageInput = document.getElementById('contact-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Please fill out all required fields (Name, Email, and Message).');
        return;
      }

      // Hide form and display success confirmation
      form.style.display = 'none';
      if (successBanner) {
        successBanner.classList.add('active');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

})();
