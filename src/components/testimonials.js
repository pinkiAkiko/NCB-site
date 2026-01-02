export const createTestimonialsSection = () => {
  const section = document.createElement("section");
  section.className = "section testimonials-section";

  section.innerHTML = `
    <div class="container">
      <div class="testimonials-content">
        <div class="testimonial-image">
          <i class="fas fa-video" aria-hidden="true"></i>
          <button class="play-button" aria-label="Play testimonial video">
            <i class="fas fa-play" aria-hidden="true"></i>
          </button>
        </div>
        <div class="testimonial-content">
          <h2>What People Are Saying</h2>
          <div class="rating" aria-label="5 out of 5 stars">
            <i class="fas fa-star" aria-hidden="true"></i>
            <i class="fas fa-star" aria-hidden="true"></i>
            <i class="fas fa-star" aria-hidden="true"></i>
            <i class="fas fa-star" aria-hidden="true"></i>
            <i class="fas fa-star" aria-hidden="true"></i>
          </div>
          <blockquote class="testimonial-quote">
            "The Narcotics Control Bureau's awareness programs have made a significant 
            impact in our community. Their dedication to preventing drug abuse and 
            supporting those in need is truly commendable."
          </blockquote>
          <p class="testimonial-author">Community Leader, New Delhi</p>
        </div>
      </div>
    </div>
  `;

  return section;
};
