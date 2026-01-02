export const createEventsSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.id = "news";

  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Latest Events and Programs</h2>
      <p class="section-subtitle">
        Stay updated with our recent events, awareness programs, and community initiatives
      </p>
      <div class="events-grid">
        <article class="event-card">
          <div class="event-image" aria-hidden="true">
            <i class="fas fa-users"></i>
          </div>
          <div class="event-content">
            <div class="event-date">
              <i class="fas fa-calendar-alt" aria-hidden="true"></i> March 15, 2024 | 10:00 AM
            </div>
            <h3>Community Drug Awareness Workshop</h3>
            <p>
              Interactive workshop for community members to learn about drug prevention, 
              recognizing signs of abuse, and supporting recovery efforts.
            </p>
            <a href="#event1" class="btn-event-details" aria-label="View details for community drug awareness workshop">Event Details</a>
          </div>
        </article>
        <article class="event-card">
          <div class="event-image" aria-hidden="true">
            <i class="fas fa-graduation-cap"></i>
          </div>
          <div class="event-content">
            <div class="event-date">
              <i class="fas fa-calendar-alt" aria-hidden="true"></i> March 22, 2024 | 2:00 PM
            </div>
            <h3>School Drug Prevention Program Launch</h3>
            <p>
              Launch of comprehensive drug prevention curriculum in schools, 
              including teacher training and student awareness sessions.
            </p>
            <a href="#event2" class="btn-event-details" aria-label="View details for school drug prevention program launch">Event Details</a>
          </div>
        </article>
        <article class="event-card">
          <div class="event-image" aria-hidden="true">
            <i class="fas fa-handshake"></i>
          </div>
          <div class="event-content">
            <div class="event-date">
              <i class="fas fa-calendar-alt" aria-hidden="true"></i> April 5, 2024 | 11:00 AM
            </div>
            <h3>Inter-Agency Coordination Meeting</h3>
            <p>
              Meeting with law enforcement agencies and community organizations 
              to coordinate efforts in drug control and prevention.
            </p>
            <a href="#event3" class="btn-event-details" aria-label="View details for inter-agency coordination meeting">Event Details</a>
          </div>
        </article>
      </div>
    </div>
  `;

  return section;
};
