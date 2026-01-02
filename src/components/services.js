export const createServicesSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.id = "operations";

  section.innerHTML = `
    <div class="container">
      <div class="two-column-section">
        <div class="two-column-image" style="background: linear-gradient(135deg, #dbeafe, #1e3a8a); height: 300px; display: flex; align-items: center; justify-content: center; color: white; font-size: 2.5rem;" aria-hidden="true">
          <i class="fas fa-shield-alt"></i>
        </div>
        <div class="two-column-content">
          <h2>Essential Resources for Community Safety</h2>
          <p>
            The Narcotics Control Bureau provides comprehensive resources and services 
            to combat drug abuse and trafficking. Our multi-faceted approach includes 
            enforcement, prevention, and rehabilitation programs.
          </p>
          <div class="service-grid">
            <div class="service-card">
              <div class="service-icon" aria-hidden="true">
                <i class="fas fa-gavel"></i>
              </div>
              <div class="service-content">
                <h3>Legal Enforcement</h3>
                <p>Strict enforcement of narcotics laws and regulations to combat drug trafficking.</p>
              </div>
            </div>
            <div class="service-card">
              <div class="service-icon" aria-hidden="true">
                <i class="fas fa-child"></i>
              </div>
              <div class="service-content">
                <h3>Youth Protection</h3>
                <p>Specialized programs to protect and educate youth about drug abuse prevention.</p>
              </div>
            </div>
          </div>
          <ul style="list-style: none; padding: 0; margin: 16px 0;">
            <li style="margin-bottom: 8px;">
              <i class="fas fa-check-circle" style="color: #28a745; margin-right: 8px;" aria-hidden="true"></i>
              Comprehensive drug enforcement operations
            </li>
            <li style="margin-bottom: 12px;">
              <i class="fas fa-check-circle" style="color: #28a745; margin-right: 8px;" aria-hidden="true"></i>
              Public awareness and education campaigns
            </li>
            <li style="margin-bottom: 12px;">
              <i class="fas fa-check-circle" style="color: #28a745; margin-right: 8px;" aria-hidden="true"></i>
              Rehabilitation and support services
            </li>
          </ul>
          <a href="#about" class="btn-donate-now" aria-label="Read more about our services">Read More</a>
        </div>
      </div>
    </div>
  `;

  return section;
};

export const createInitiativesSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.style.backgroundColor = "var(--primary-blue)";
  section.style.color = "var(--white)";

  section.innerHTML = `
    <div class="container">
      <h2 class="section-title" style="color: var(--white);">Key Initiatives and Programs</h2>
      <p class="section-subtitle" style="color: rgba(255,255,255,0.9);">
        Explore our comprehensive programs designed to combat drug abuse and support communities
      </p>
      <div class="two-column-section">
        <div class="two-column-content">
          <h2 style="color: var(--white);">Our Service Foundation</h2>
          <p style="color: rgba(255,255,255,0.9);">
            The Narcotics Control Bureau operates through multiple service foundations 
            that address different aspects of drug control and prevention. Our integrated 
            approach ensures comprehensive coverage of all critical areas.
          </p>
          <div class="service-grid">
            <div class="service-card" style="background-color: rgba(255,255,255,0.1);">
              <div class="service-icon" style="background-color: rgba(255,255,255,0.2); color: var(--white);">
                <i class="fas fa-graduation-cap" aria-hidden="true"></i>
              </div>
              <div class="service-content">
                <h3 style="color: var(--white);">Drug Education Programs</h3>
                <p style="color: rgba(255,255,255,0.9);">Comprehensive educational initiatives for schools and communities.</p>
              </div>
            </div>
            <div class="service-card" style="background-color: rgba(255,255,255,0.1);">
              <div class="service-icon" style="background-color: rgba(255,255,255,0.2); color: var(--white);">
                <i class="fas fa-tint" aria-hidden="true"></i>
              </div>
              <div class="service-content">
                <h3 style="color: var(--white);">Clean Communities Initiative</h3>
                <p style="color: rgba(255,255,255,0.9);">Programs to create drug-free neighborhoods and communities.</p>
              </div>
            </div>
            <div class="service-card" style="background-color: rgba(255,255,255,0.1);">
              <div class="service-icon" style="background-color: rgba(255,255,255,0.2); color: var(--white);">
                <i class="fas fa-heart" aria-hidden="true"></i>
              </div>
              <div class="service-content">
                <h3 style="color: var(--white);">Health and Wellness Support</h3>
                <p style="color: rgba(255,255,255,0.9);">Support services for individuals and families affected by drug abuse.</p>
              </div>
            </div>
            <div class="service-card" style="background-color: rgba(255,255,255,0.1);">
              <div class="service-icon" style="background-color: rgba(255,255,255,0.2); color: var(--white);">
                <i class="fas fa-users" aria-hidden="true"></i>
              </div>
              <div class="service-content">
                <h3 style="color: var(--white);">Community Outreach</h3>
                <p style="color: rgba(255,255,255,0.9);">Engaging communities in drug prevention and awareness activities.</p>
              </div>
            </div>
          </div>
          <a href="#awareness" class="btn-donate-now" style="background-color: var(--white); color: var(--primary-blue);" aria-label="Read more about our initiatives">Read More</a>
        </div>
        <div class="two-column-image" style="background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.3)); height: 350px; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; border-radius: 6px;" aria-hidden="true">
          <i class="fas fa-handshake"></i>
        </div>
      </div>
    </div>
  `;

  return section;
};
