
export const createHeroSection = () => {
  const hero = document.createElement("section");
  hero.className = "manas-banner-section";
  hero.innerHTML = `
    <div class="manas-banner-main">
      <div class="container container-wide">
        <div class="banner-flex">
          <div class="banner-logos-left">
             <img src="./assets/logo.png" alt="NCB Logo" class="banner-ncb-logo">
          </div>
          <div class="banner-center-content">
            <h1>MANAS - National Narcotics Helpline Platform</h1>
            <div class="tagline">Together we can make India drug-free</div>
            <div class="toll-free-card">
              <span class="toll-free-label">24x7 Toll Free</span>
              <span class="toll-free-number">1933</span>
            </div>
          </div>
          <div class="banner-right-graphics">
             <div class="graphics-placeholder">
                <i class="fas fa-users-cog"></i>
             </div>
          </div>
        </div>
      </div>
    </div>
  `;
  return hero;
};
