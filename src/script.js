
/**
 * NCB01 - Stable Script
 * This file contains all components in a single, standard JS file to avoid ES module CORS issues.
 */

// Accessibility functions
function changeFontSize(action) {
    const root = document.documentElement;
    const currentSize = parseFloat(getComputedStyle(root).getPropertyValue('--font-base-size') || 16);
    if (action === 'plus') root.style.setProperty('--font-base-size', (currentSize + 1) + 'px');
    if (action === 'minus') root.style.setProperty('--font-base-size', (currentSize - 1) + 'px');
    if (action === 'normal') root.style.setProperty('--font-base-size', '16px');
}

// Components
const createHeroSection = () => {
    return `
    <section class="manas-hero">
      <div class="container container-wide">
        <div class="hero-flex">
          <div class="hero-text">
            <h2>MANAS - National Narcotics Helpline Platform</h2>
            <p class="hero-tagline">Together we can make India drug-free</p>
            <div class="hero-tollfree">
              <span class="label">24x7 Toll Free</span>
              <span class="number">1933</span>
            </div>
          </div>
          <div class="hero-visual">
             <!-- Graphics representing help/support -->
             <div class="support-graphic">
                <i class="fas fa-headset"></i>
             </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

const createDGMessage = () => {
    return `
    <section class="dg-section">
      <div class="container">
        <div class="dg-card">
          <div class="dg-image-part">
            <img src="./assets/dg_ncb.jpg" alt="Director General NCB">
            <div class="dg-meta">
              <h3>Shri S.N. Pradhan</h3>
              <p>Director General, NCB</p>
            </div>
          </div>
          <div class="dg-content-part">
            <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
            <p class="message-text">
              Narcotics Control Bureau (NCB) is the nodal drug law enforcement and intelligence agency of India responsible for fighting drug trafficking and the abuse of illegal substances. Under the guidance of the Ministry of Home Affairs, we are committed to building a "Nasha Mukt Bharat" (Addiction Free India).
            </p>
            <a href="#" class="read-more">Read Full Message <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </section>
  `;
};

const createActionGrid = () => {
    return `
    <section class="action-section">
      <div class="container text-center">
        <div class="action-grid">
          <div class="action-card color-blue">
            <div class="icon"><i class="fas fa-hands-helping"></i></div>
            <h3>Sankalp</h3>
            <p>Taking a pledge for a drug-free lifestyle and community.</p>
            <a href="#" class="btn-action">Take Pledge</a>
          </div>
          <div class="action-card color-navy">
            <div class="icon"><i class="fas fa-user-shield"></i></div>
            <h3>Sapath</h3>
            <p>The oath of integrity and commitment towards national security.</p>
            <a href="#" class="btn-action">Take Oath</a>
          </div>
          <div class="action-card color-accent">
            <div class="icon"><i class="fas fa-heartbeat"></i></div>
            <h3>Sudhar</h3>
            <p>Rehabilitation and support for a better tomorrow.</p>
            <a href="#" class="btn-action">Find Support</a>
          </div>
        </div>
      </div>
    </section>
  `;
};

const createManasInfo = () => {
    return `
    <section class="manas-info-area">
      <div class="container container-wide">
        <div class="manas-row">
          <aside class="manas-sidebar">
            <div class="sidebar-header">MANAS</div>
            <ul class="sidebar-links">
               <li><a href="#" class="active"><i class="fas fa-info-circle"></i> About MANAS</a></li>
               <li><a href="#"><i class="fas fa-phone-alt"></i> Help-Line Platform</a></li>
               <li><a href="#"><i class="fas fa-book"></i> Training Modules</a></li>
               <li><a href="#"><i class="fas fa-question-circle"></i> FAQs</a></li>
               <li><a href="#"><i class="fas fa-file-pdf"></i> Resources</a></li>
               <li><a href="#"><i class="fas fa-map-marker-alt"></i> Trace Us</a></li>
            </ul>
          </aside>
          <div class="manas-main">
            <div class="manas-blue-banner">
              <div class="banner-content">
                <h2>MANAS - 1933</h2>
                <div class="line"></div>
                <p>National Narcotics helpline platform for drug law enforcement.</p>
              </div>
              <img src="./assets/logo.png" alt="NCB Watermark" class="watermark">
            </div>
            <article class="content-body">
              <h3>About Narcotics Control Bureau</h3>
              <p>The Narcotics Control Bureau (NCB) is the nodal drug law enforcement and intelligence agency of India responsible for fighting drug trafficking and the abuse of illegal substances. The NCB was created on 17 March 1986 to enable the full implementation of the Narcotic Drugs and Psychotropic Substances Act, 1985.</p>
              <p>It coordinates activities by various officers, State Governments and other authorities under the N.D.P.S. Act, 1985, the Customs Act, 1962, the Drugs and Cosmetics Act, 1940 and any other law for the time being in force which is relevant to the enforcement of the provisions of the N.D.P.S. Act, 1985.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
};

const createFooterContent = () => {
    return `
    <div class="container container-wide">
      <div class="footer-grid">
        <div class="footer-col col-main">
          <h3>Narcotics Control Bureau</h3>
          <p>West Block No. 1, Wing No. 5, R.K. Puram, New Delhi - 110066</p>
          <p>Email: info-ncb@nic.in</p>
          <p>Phone: +91-11-26713178</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Ministry of Home Affairs</a></li>
            <li><a href="#">MyGov.in</a></li>
            <li><a href="#">India.gov.in</a></li>
            <li><a href="#">Digital India</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Announcements</a></li>
            <li><a href="#">Tenders</a></li>
            <li><a href="#">Recruitment</a></li>
            <li><a href="#">Sitemap</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 Narcotics Control Bureau. Website designed and developed by Antigravity.</p>
        <p>Last Updated: 02 Jan 2026</p>
      </div>
    </div>
  `;
};

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    const footer = document.getElementById('footer');

    app.innerHTML = `
    ${createHeroSection()}
    ${createDGMessage()}
    ${createActionGrid()}
    ${createManasInfo()}
  `;

    footer.innerHTML = createFooterContent();

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav-open');
        });
    }
});
