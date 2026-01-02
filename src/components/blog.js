export const createBlogSection = () => {
  const section = document.createElement("section");
  section.className = "section";

  section.innerHTML = `
    <div class="container">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 48px; flex-wrap: wrap; gap: 16px;">
        <h2 class="section-title" style="margin-bottom: 0;">Latest News and Updates</h2>
        <a href="#all-news" class="btn-donate-now" aria-label="View all news articles">All Latest News</a>
      </div>
      <div class="blog-grid">
        <article class="blog-card">
          <div class="blog-image" aria-hidden="true">
            <i class="fas fa-newspaper"></i>
          </div>
          <div class="blog-content">
            <span class="blog-category">Enforcement</span>
            <div class="blog-date">
              <i class="fas fa-calendar" aria-hidden="true"></i> March 10, 2024
            </div>
            <h3>Major Drug Bust Operation Successfully Completed</h3>
            <p>
              NCB conducted a successful operation resulting in the seizure of 
              significant quantities of illegal substances and the arrest of multiple suspects.
            </p>
            <a href="#blog1" class="btn-read-more" aria-label="Read more about major drug bust operation">Read More</a>
          </div>
        </article>
        <article class="blog-card">
          <div class="blog-image" aria-hidden="true">
            <i class="fas fa-bullhorn"></i>
          </div>
          <div class="blog-content">
            <span class="blog-category">Awareness</span>
            <div class="blog-date">
              <i class="fas fa-calendar" aria-hidden="true"></i> March 5, 2024
            </div>
            <h3>National Drug Awareness Week Launched</h3>
            <p>
              The annual National Drug Awareness Week has been launched with various 
              programs and activities across the country to educate the public.
            </p>
            <a href="#blog2" class="btn-read-more" aria-label="Read more about national drug awareness week">Read More</a>
          </div>
        </article>
        <article class="blog-card">
          <div class="blog-image" aria-hidden="true">
            <i class="fas fa-handshake"></i>
          </div>
          <div class="blog-content">
            <span class="blog-category">Partnership</span>
            <div class="blog-date">
              <i class="fas fa-calendar" aria-hidden="true"></i> February 28, 2024
            </div>
            <h3>International Cooperation Agreement Signed</h3>
            <p>
              NCB signed a cooperation agreement with international agencies to 
              strengthen cross-border efforts in combating drug trafficking.
            </p>
            <a href="#blog3" class="btn-read-more" aria-label="Read more about international cooperation agreement">Read More</a>
          </div>
        </article>
      </div>
    </div>
  `;

  return section;
};
