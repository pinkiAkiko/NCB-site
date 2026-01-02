
export const createFooter = () => {
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="container container-wide">
      <div class="footer-grid">
        <div class="footer-column">
          <h4>Narcotics Control Bureau</h4>
          <p style="color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 20px;">
            Nodal Agency for drug law enforcement in India. Committed to a Drug-Free India.
          </p>
          <div class="contact-info" style="color: rgba(255,255,255,0.6); font-size: 14px;">
            <p><i class="fas fa-map-marker-alt"></i> West Block No. 1, Wing No. 5, R.K. Puram, New Delhi - 110066</p>
            <p><i class="fas fa-phone"></i> +91-11-26713178</p>
            <p><i class="fas fa-envelope"></i> info-ncb@nic.in</p>
          </div>
        </div>
        <div class="footer-column">
          <h4>Important Links</h4>
          <ul>
            <li><a href="#">Ministry of Home Affairs</a></li>
            <li><a href="#">Digital India</a></li>
            <li><a href="#">MyGov.in</a></li>
            <li><a href="#">India.gov.in</a></li>
            <li><a href="#">Cyber Crime Portal</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Annual Reports</a></li>
            <li><a href="#">Notifications</a></li>
            <li><a href="#">Press Releases</a></li>
            <li><a href="#">Photo Gallery</a></li>
            <li><a href="#">Media Gallery</a></li>
          </ul>
        </div>
        <div class="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Sitemap</a></li>
            <li><a href="#">Terms of Use</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 Narcotics Control Bureau. All Rights Reserved.</p>
        <div class="footer-links-bottom">
          <span>Last Updated: Jan 2024</span>
        </div>
      </div>
    </div>
  `;
  return footer;
};
