export const createCampaignsSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.style.backgroundColor = "var(--light-gray)";

  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Active Awareness Campaigns</h2>
      <p class="section-subtitle">
        Support our ongoing initiatives to create drug-free communities and raise public awareness
      </p>
      <div class="campaign-grid">
        <article class="campaign-card">
          <div class="campaign-image" aria-hidden="true">
            <i class="fas fa-school"></i>
          </div>
          <div class="campaign-content">
            <div class="progress-bar-container">
              <div class="progress-label">
                <span>Progress</span>
                <span>75% Complete</span>
              </div>
              <div class="progress-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width: 75%"></div>
              </div>
            </div>
            <h3>School Drug Prevention Program</h3>
            <p>
              Comprehensive drug awareness and prevention programs in schools across the country 
              to educate students about the dangers of drug abuse.
            </p>
            <a href="#campaign1" class="btn-donate-now" aria-label="Learn more about school drug prevention program">Learn More</a>
          </div>
        </article>
        <article class="campaign-card">
          <div class="campaign-image" aria-hidden="true">
            <i class="fas fa-home"></i>
          </div>
          <div class="campaign-content">
            <div class="progress-bar-container">
              <div class="progress-label">
                <span>Progress</span>
                <span>60% Complete</span>
              </div>
              <div class="progress-bar" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width: 60%"></div>
              </div>
            </div>
            <h3>Community Rehabilitation Centers</h3>
            <p>
              Establishing rehabilitation centers to support individuals recovering from drug 
              addiction and help them reintegrate into society.
            </p>
            <a href="#campaign2" class="btn-donate-now" aria-label="Learn more about community rehabilitation centers">Learn More</a>
          </div>
        </article>
        <article class="campaign-card">
          <div class="campaign-image" aria-hidden="true">
            <i class="fas fa-bullhorn"></i>
          </div>
          <div class="campaign-content">
            <div class="progress-bar-container">
              <div class="progress-label">
                <span>Progress</span>
                <span>85% Complete</span>
              </div>
              <div class="progress-bar" role="progressbar" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width: 85%"></div>
              </div>
            </div>
            <h3>Public Awareness Campaign</h3>
            <p>
              Nationwide awareness campaigns using media, workshops, and community events 
              to educate the public about drug abuse prevention.
            </p>
            <a href="#campaign3" class="btn-donate-now" aria-label="Learn more about public awareness campaign">Learn More</a>
          </div>
        </article>
      </div>
    </div>
  `;

  return section;
};
