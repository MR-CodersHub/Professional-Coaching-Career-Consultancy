const fs = require('fs');

let bdHtml = fs.readFileSync('blog-detail.html', 'utf8');

// Check navbar, footer, modal in blog-detail.html
const navMatch = bdHtml.match(/<header class="cs-navbar[^>]*>[\s\S]*?<\/header>/);
const footerMatch = bdHtml.match(/<footer class="cs-footer"[^>]*>[\s\S]*?<\/footer>/);
const modalMatch = bdHtml.match(/<div class="(?:modal-overlay|cs-modal-backdrop)" id="consultation-modal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);

console.log('blog-detail navbar:', !!navMatch);
console.log('blog-detail footer:', !!footerMatch);
console.log('blog-detail modal:', !!modalMatch);

// Load exact components
const exactNav = `  <header class="cs-navbar" id="main-navbar">
    <div class="cs-container cs-navbar-inner">
      <!-- Left: Brand Logo & Tagline -->
      <a href="index.html" class="brand-identity" aria-label="CareerSpring Home">
        <div class="brand-emblem">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19h4v-3h4v-3h4v-3h4"></path>
            <circle cx="20" cy="7" r="2" fill="#E9A847"></circle>
          </svg>
        </div>
        <div class="brand-text-wrap">
          <span class="brand-name">Career<span>Spring</span></span>
          <span class="brand-tagline">Guiding Ambition. Building Futures.</span>
        </div>
      </a>

      <!-- Center: Exactly 7 Navigation Links in Exact Order -->
      <nav aria-label="Main Navigation">
        <ul class="cs-nav-links">
          <li><a href="index.html" class="cs-nav-link">Home</a></li>
          <li><a href="home-2.html" class="cs-nav-link">Home 2</a></li>
          <li><a href="about.html" class="cs-nav-link">About Us</a></li>
          <li><a href="programs.html" class="cs-nav-link">Programs</a></li>
          <li><a href="services.html" class="cs-nav-link">Service</a></li>
          <li><a href="blog.html" class="cs-nav-link active" aria-current="page">Blog</a></li>
          <li><a href="index.html#contact" class="cs-nav-link">Contact</a></li>
        </ul>
      </nav>

      <!-- Right: Separate Independent Controls & CTA -->
      <div class="cs-nav-actions">
        <!-- Separate RTL / LTR Toggle Button -->
        <button class="ctrl-btn-pill" id="rtl-toggle-btn" title="Toggle RTL / LTR Direction" aria-label="Toggle Direction">
          <i class="bi bi-translate"></i>
          <span id="rtl-toggle-label">RTL</span>
        </button>

        <!-- Separate Light / Dark Theme Toggle Button -->
        <button class="theme-toggle-btn" id="theme-toggle-btn" title="Toggle Light / Dark Theme" aria-label="Toggle Theme">
          <span id="theme-toggle-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
  </header>`;

const exactFooter = `  <footer class="cs-footer">
    <div class="cs-container">
      <div class="footer-top-grid">
        
        <!-- Column 1: Brand & Ethos -->
        <div class="footer-brand-col">
          <div class="brand-identity" style="margin-bottom: 0.8rem;">
            <div class="brand-emblem">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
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
            CareerSpring is an international executive career consultancy. We partner with ambitious leaders, directors, and corporate specialists to realize their highest market value through rigorous strategic guidance.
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
            <li><a href="home-2.html">Home 2 (Executive Suite)</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="programs.html">Programs</a></li>
            <li><a href="services.html">Specialized Services</a></li>
            <li><a href="blog.html">Editorial Blog</a></li>
            <li><a href="index.html#contact">Contact Advisory</a></li>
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
  </footer>`;

const exactModal = `  <div class="modal-overlay" id="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog-box">
      
      <div class="modal-header-cs">
        <div class="modal-title-group">
          <h3 id="modal-title">Book a Private Consultation</h3>
          <p>Confidential 45-minute strategic evaluation with a senior advisor.</p>
        </div>
        <button class="modal-close-btn" id="modal-close-btn" aria-label="Close Modal">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="modal-body-cs">
        <form id="consultation-booking-form">
          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-name">Full Name *</label>
              <input type="text" id="client-name" class="form-control-cs" placeholder="e.g. Eleanor Vance" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-email">Corporate / Private Email *</label>
              <input type="email" id="client-email" class="form-control-cs" placeholder="e.g. eleanor@company.com" required>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-phone">Phone / WhatsApp *</label>
              <input type="tel" id="client-phone" class="form-control-cs" placeholder="+1 (555) 000-0000" required>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-program">Program of Interest *</label>
              <select id="client-program" class="form-control-cs" required>
                <option value="">Select an advancement track...</option>
                <option value="Executive Career Coaching">Executive Career Coaching</option>
                <option value="Interview Preparation">Interview Preparation</option>
                <option value="Resume & Personal Branding">Resume & Personal Branding</option>
                <option value="Professional Development">Professional Development</option>
                <option value="Executive Suite Immersion (Home 2)">Executive Suite Immersion (Home 2)</option>
                <option value="Confidential C-Suite Placement">Confidential C-Suite Placement</option>
              </select>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-exp">Current Seniority Level</label>
              <select id="client-exp" class="form-control-cs">
                <option value="Director / Senior Director">Director / Senior Director</option>
                <option value="VP / Senior VP">VP / Senior VP</option>
                <option value="C-Suite / Founder / Board">C-Suite / Founder / Board</option>
                <option value="Senior Manager / Lead">Senior Manager / Lead</option>
              </select>
            </div>
            <div class="form-group-cs">
              <label class="form-label-cs" for="client-date">Preferred Consultation Date</label>
              <input type="date" id="client-date" class="form-control-cs">
            </div>
          </div>

          <div class="form-group-cs">
            <label class="form-label-cs" for="client-notes">Primary Career Objective / Notes</label>
            <textarea id="client-notes" class="form-control-cs" rows="3" placeholder="Briefly summarize your target role, timeline, or current challenge..."></textarea>
          </div>

          <div class="modal-footer-cs">
            <button type="button" class="cs-btn cs-btn-outline cs-btn-sm" onclick="document.getElementById('modal-close-btn').click();">Cancel</button>
            <button type="submit" class="cs-btn cs-btn-terracotta cs-btn-sm">
              <span>Confirm Appointment</span>
              <i class="bi bi-shield-lock-fill"></i>
            </button>
          </div>
        </form>

        <div class="booking-success-message" id="modal-booking-success">
          <div class="success-check-icon">
            <i class="bi bi-check2"></i>
          </div>
          <h3 style="font-size: 1.6rem; font-weight: 700; margin-bottom: 0.6rem; color: var(--text-primary);">Consultation Reserved</h3>
          <p style="font-size: 1rem; color: var(--text-secondary); max-width: 440px; margin: 0 auto 1.8rem;">
            Thank you. Your consultation brief has been encrypted and assigned to our Senior Advisory Committee. You will receive an invitation within 24 hours.
          </p>
          <button class="cs-btn cs-btn-terracotta cs-btn-sm" onclick="document.getElementById('modal-close-btn').click();">
            <span>Return to Overview</span>
          </button>
        </div>
      </div>
    </div>
  </div>`;

// Replace Navbar in blog-detail.html
const oldNavRegex = /<header class="cs-navbar[^>]*>[\s\S]*?<\/header>/;
bdHtml = bdHtml.replace(oldNavRegex, exactNav);

// Replace Footer in blog-detail.html
const oldFooterRegex = /<footer class="cs-footer[^>]*>[\s\S]*?<\/footer>/;
bdHtml = bdHtml.replace(oldFooterRegex, exactFooter);

// Replace Modal in blog-detail.html
const oldModalRegex = /<div class="(?:modal-overlay|cs-modal-backdrop)" id="consultation-modal"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
bdHtml = bdHtml.replace(oldModalRegex, exactModal);

fs.writeFileSync('blog-detail.html', bdHtml, 'utf8');
console.log('Successfully updated blog-detail.html with exact home navbar, footer, and modal!');
