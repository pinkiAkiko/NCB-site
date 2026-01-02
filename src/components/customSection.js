
export const createDGMessageSection = () => {
    const section = document.createElement("section");
    section.className = "dg-message-section";
    section.innerHTML = `
    <div class="container">
      <div class="dg-container">
        <div class="dg-image-box">
          <div class="dg-frame">
            <img src="./assets/dg_ncb.jpg" alt="Shri S.N. Pradhan, Director General, NCB" class="dg-photo">
          </div>
          <div class="dg-info">
            <h3>Shri S.N. Pradhan</h3>
            <p class="dg-designation">Director General</p>
            <p class="dg-org">Narcotics Control Bureau (NCB)</p>
          </div>
        </div>
        <div class="dg-content-box">
          <div class="dg-quote-icon"><i class="fas fa-quote-left"></i></div>
          <p class="dg-text">
            Narcotics Control Bureau (NCB) is the nodal drug law enforcement and intelligence agency of India responsible for fighting drug trafficking and the abuse of illegal substances. 
            Under the guidance of the Ministry of Home Affairs, we are committed to building a "Nasha Mukt Bharat" (Addiction Free India).
          </p>
          <p class="dg-text">
            Our mission is to coordinate with various ministries, departments, and international organizations to ensure a drug-free society through enforcement, awareness, and rehabilitation.
          </p>
          <div class="dg-actions">
            <a href="#" class="btn-dg-more">Read Full Message <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </div>
  `;
    return section;
};

export const createActionBoxes = () => {
    const section = document.createElement("section");
    section.className = "action-boxes-section";
    section.innerHTML = `
    <div class="container">
      <div class="action-grid">
        <div class="action-card sankalp">
          <div class="action-card-inner">
            <div class="action-icon-circle">
               <i class="fas fa-users"></i>
            </div>
            <h3>Sankalp</h3>
            <p>Taking a pledge for a drug-free lifestyle and community.</p>
            <a href="#" class="action-btn">Take Pledge</a>
          </div>
        </div>
        <div class="action-card sapath">
          <div class="action-card-inner">
            <div class="action-icon-circle">
              <i class="fas fa-hand-paper"></i>
            </div>
            <h3>Sapath</h3>
            <p>The oath of integrity and commitment towards national security.</p>
            <a href="#" class="action-btn">Take Oath</a>
          </div>
        </div>
        <div class="action-card sudhar">
          <div class="action-card-inner">
            <div class="action-icon-circle">
               <i class="fas fa-heartbeat"></i>
            </div>
            <h3>Sudhar</h3>
            <p>Rehabilitation and support for a better tomorrow.</p>
            <a href="#" class="action-btn">Find Help</a>
          </div>
        </div>
      </div>
    </div>
  `;
    return section;
};

export const createManasInfoSection = () => {
    const section = document.createElement("section");
    section.className = "manas-info-section";
    section.innerHTML = `
    <div class="container container-wide">
      <div class="manas-layout">
        <aside class="side-nav">
          <div class="manas-logo-side">
            MANAS
          </div>
          <ul class="side-menu">
            <li><a href="#" class="active"><i class="fas fa-info-circle"></i> About MANAS</a></li>
            <li><a href="#"><i class="fas fa-phone-alt"></i> Help-Line Platform</a></li>
            <li><a href="#"><i class="fas fa-book-open"></i> Training Modules</a></li>
            <li><a href="#"><i class="fas fa-question-circle"></i> FAQs</a></li>
            <li><a href="#"><i class="fas fa-file-pdf"></i> Resources</a></li>
            <li><a href="#"><i class="fas fa-map-marker-alt"></i> Trace Us</a></li>
          </ul>
        </aside>
        <div class="main-content-column">
          <div class="blue-card-banner">
             <div class="blue-card-content">
                <h2>MANAS - 1933</h2>
                <div class="divider"></div>
                <p>Nodal drug law enforcement and intelligence agency of India</p>
             </div>
             <div class="blue-card-graphic">
                <img src="./assets/logo.png" alt="NCB" class="watermark-logo">
             </div>
          </div>
          <div class="content-text-area">
             <h3>About Narcotics Control Bureau</h3>
             <p>
                The Narcotics Control Bureau (NCB) is the nodal drug law enforcement and intelligence agency of India responsible for fighting drug trafficking and the abuse of illegal substances. 
                The NCB was created on 17 March 1986 to enable the full implementation of the Narcotic Drugs and Psychotropic Substances Act, 1985.
             </p>
             <p>
                It coordinates activities by various officers, State Governments and other authorities under the N.D.P.S. Act, 1985, the Customs Act, 1962, the Drugs and Cosmetics Act, 1940 and any other law for the time being in force which is relevant to the enforcement of the provisions of the N.D.P.S. Act, 1985.
             </p>
             <div class="contact-card-map">
                <div class="contact-details">
                   <h4>Headquarters</h4>
                   <p>West Block No. 1, Wing No. 5, R.K. Puram, New Delhi - 110066</p>
                   <p>Email: info@ncb.gov.in</p>
                   <p>Phone: +91 11 26713178</p>
                </div>
                <div class="map-placeholder">
                   <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112080.375628469!2d77.068897394335!3d28.527236540645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204d!2sNarcotics%20Control%20Bureau!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="200" style="border:0; border-radius: 15px;" allowfullscreen="" loading="lazy"></iframe>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  `;
    return section;
};
