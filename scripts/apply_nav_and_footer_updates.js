const fs = require('fs');

const files = [
  'index.html',
  'home-2.html',
  'about.html',
  'programs.html',
  'program-detail.html',
  'coaches.html',
  'services.html',
  'service.html',
  'service-detail.html',
  'services-detail.html',
  'blog.html',
  'blog-detail.html',
  'contact.html',
  'privacy.html',
  'terms.html'
];

const profileDropdownHtml = `
          <!-- Profile User Dropdown -->
          <div class="cs-profile-dropdown-wrapper">
            <button class="profile-toggle-btn" id="profile-toggle-btn" title="Account / Profile" aria-label="User Account" aria-expanded="false">
              <i class="bi bi-person-circle"></i>
            </button>
            <div class="cs-profile-dropdown-menu" id="profile-dropdown-menu" role="menu">
              <div class="profile-dropdown-header">
                <span class="profile-dropdown-title">Account Portal</span>
                <span class="profile-dropdown-sub">Access your dashboard</span>
              </div>
              <div class="profile-dropdown-divider"></div>
              <a href="#login" class="profile-dropdown-item" data-open-auth="login" role="menuitem">
                <i class="bi bi-box-arrow-in-right"></i>
                <span>Login</span>
              </a>
              <a href="#signup" class="profile-dropdown-item" data-open-auth="signup" role="menuitem">
                <i class="bi bi-person-plus"></i>
                <span>Sign Up</span>
              </a>
            </div>
          </div>`;

const mobileAuthLinksHtml = `
            <!-- Mobile Screen Authentication Links -->
            <li class="mobile-nav-auth-item"><a href="#login" class="cs-nav-link cs-nav-auth-link" data-open-auth="login"><i class="bi bi-box-arrow-in-right"></i> <span>Login</span></a></li>
            <li class="mobile-nav-auth-item"><a href="#signup" class="cs-nav-link cs-nav-auth-link signup-highlight" data-open-auth="signup"><i class="bi bi-person-plus"></i> <span>Sign Up</span></a></li>
          </ul>`;

const contactColumnAndBottomBar = `
        <!-- Column 4: Contact Details -->
        <div>
          <h4 class="footer-col-heading">Contact Details</h4>
          <ul class="footer-contact-items">
            <li>
              <i class="bi bi-geo-alt-fill"></i>
              <span>One Canada Square, Canary Wharf, London E14 5AA, United Kingdom</span>
            </li>
            <li>
              <i class="bi bi-telephone-fill"></i>
              <span>+44 20 7946 0991 (Global Client Line)</span>
            </li>
            <li>
              <i class="bi bi-envelope-fill"></i>
              <span>advisory@careerspring.org</span>
            </li>
            <li>
              <i class="bi bi-clock-fill"></i>
              <span>Mon – Fri: 08:00 – 19:00 GMT (Sessions available worldwide 24/7)</span>
            </li>
          </ul>
        </div>

      </div> <!-- end .footer-top-grid -->

      <!-- Footer Bottom Legal & Copyright -->
      <div class="footer-bottom-bar">
        <div>
          © 2026 CareerSpring Consultancy Group Ltd. All rights reserved. Registered in England & Wales.
        </div>
        <ul class="footer-legal-links">
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms & Conditions</a></li>
          <li><a href="contact.html">Client Confidentiality Code</a></li>
          <li><a href="contact.html">ISO 27001 Certified</a></li>
        </ul>
      </div>`;

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, 'utf8');

  // 1. Add Profile Dropdown near theme icon if not already present
  if (!html.includes('cs-profile-dropdown-wrapper')) {
    // Insert right after </button> of #theme-toggle-btn
    const themeBtnEnd = html.indexOf('</button>', html.indexOf('id="theme-toggle-btn"'));
    if (themeBtnEnd !== -1) {
      html = html.substring(0, themeBtnEnd + 9) + profileDropdownHtml + html.substring(themeBtnEnd + 9);
    }
  }

  // 2. Add Mobile Auth Links inside .cs-nav-links before closing </ul>
  if (!html.includes('mobile-nav-auth-item')) {
    // Replace the closing </ul> of cs-nav-links
    const navLinksStart = html.indexOf('class="cs-nav-links"');
    if (navLinksStart !== -1) {
      const navLinksEnd = html.indexOf('</ul>', navLinksStart);
      if (navLinksEnd !== -1) {
        html = html.substring(0, navLinksEnd) + mobileAuthLinksHtml + html.substring(navLinksEnd + 5);
      }
    }
  }

  // 3. Restore 4-Column Footer with Contact Details and clean footer-bottom-bar
  if (html.includes('class="cs-footer"') || html.includes("class='cs-footer'")) {
    // Check if Contact Column is missing or if footer-bottom-bar is wrongly nested
    const footerStart = html.indexOf('<footer');
    const footerEnd = html.indexOf('</footer>', footerStart);
    if (footerStart !== -1 && footerEnd !== -1) {
      const footerHtml = html.substring(footerStart, footerEnd + 9);

      // If Column 4: Contact Details / Global Headquarters is missing:
      if (!footerHtml.includes('footer-contact-items') && !footerHtml.includes('Global Headquarters')) {
        // Find Column 3's end </div> before footer-bottom-bar
        const col3Marker = footerHtml.indexOf('Our Programs');
        if (col3Marker !== -1) {
          // Find the </ul> and closing </div> of Column 3
          const ulEnd = footerHtml.indexOf('</ul>', col3Marker);
          const col3DivEnd = footerHtml.indexOf('</div>', ulEnd);
          if (col3DivEnd !== -1) {
            // Replace everything from col3DivEnd + 6 up to the closing </div>\s*</footer>
            // Look for where </div>\s*</footer> happens
            const footerCloseIdx = footerHtml.lastIndexOf('</div>');
            const newFooterInner = footerHtml.substring(0, col3DivEnd + 6) + contactColumnAndBottomBar + '\n    </div>\n  ';
            const finalFooterHtml = newFooterInner + '</footer>';
            html = html.substring(0, footerStart) + finalFooterHtml + html.substring(footerEnd + 9);
          }
        }
      } else {
        // Contact column is already present (e.g. privacy.html, service-detail.html, terms.html)
        // Make sure footer-bottom-bar is outside footer-top-grid and has privacy & terms links
        // Ensure privacy.html and terms.html have proper links
      }
    }
  }

  fs.writeFileSync(file, html, 'utf8');
  console.log(`Updated: ${file}`);
});
console.log('All HTML files processed!');
