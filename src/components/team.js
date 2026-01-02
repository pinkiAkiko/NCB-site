export const createTeamSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.id = "about";

  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Meet Our Leadership Team</h2>
      <p class="section-subtitle">
        Experienced professionals dedicated to combating drug abuse and protecting our communities
      </p>
      <div class="team-grid">
        <article class="team-card">
          <div class="team-image" aria-hidden="true">
            <img src="./assets/dg_ncb.jpg" alt="Director General">
          </div>
          <div class="team-content">
            <h3>Director General</h3>
            <p>Senior Officer</p>
            <div class="social-icons" style="justify-content: center; margin-top: 16px;">
              <a href="#" class="social-icon" aria-label="LinkedIn profile" style="color: var(--primary-blue);">
                <i class="fab fa-linkedin-in" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
        <article class="team-card">
          <div class="team-image" aria-hidden="true">
            <i class="fas fa-user-tie"></i>
          </div>
          <div class="team-content">
            <h3>Deputy Director</h3>
            <p>Operations Head</p>
            <div class="social-icons" style="justify-content: center; margin-top: 16px;">
              <a href="#" class="social-icon" aria-label="LinkedIn profile" style="color: var(--primary-blue);">
                <i class="fab fa-linkedin-in" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
        <article class="team-card">
          <div class="team-image" aria-hidden="true">
            <i class="fas fa-user-tie"></i>
          </div>
          <div class="team-content">
            <h3>Assistant Director</h3>
            <p>Awareness Programs</p>
            <div class="social-icons" style="justify-content: center; margin-top: 16px;">
              <a href="#" class="social-icon" aria-label="LinkedIn profile" style="color: var(--primary-blue);">
                <i class="fab fa-linkedin-in" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  `;

  return section;
};
