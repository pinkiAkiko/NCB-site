import { buildHomePage } from "./pages/index.js";

const mountApp = () => {
  const app = document.getElementById("app");
  if (!app) {
    console.error("Missing #app container");
    return;
  }

  const page = buildHomePage();
  app.replaceChildren(page);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '#search') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          // Update URL without jumping
          history.pushState(null, null, href);
        }
      }
    });
  });

  // Handle form submissions
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // In a real application, this would submit to a server
      alert('Thank you for your submission. This is a demo site.');
    });
  });
};

document.addEventListener("DOMContentLoaded", mountApp);
