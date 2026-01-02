export const createFormSection = () => {
  const section = document.createElement("section");
  section.className = "section";
  section.style.backgroundColor = "var(--light-gray)";

  section.innerHTML = `
    <div class="container">
      <div class="form-section">
        <div class="donation-form-section">
          <h2>Support Our Mission</h2>
          <p>
            Your support helps us continue our vital work in drug prevention, 
            enforcement, and community education. Every contribution makes a difference.
          </p>
          <form aria-label="Support form">
            <div class="form-group">
              <label for="contribution-amount">Your Contribution Amount</label>
              <input 
                type="number" 
                id="contribution-amount" 
                name="amount" 
                class="amount-input" 
                value="1000" 
                min="100" 
                step="100"
                aria-label="Enter contribution amount in rupees"
              />
            </div>
            <div class="amount-buttons" role="group" aria-label="Quick amount selection">
              <button type="button" class="amount-btn" data-amount="500" aria-label="Select 500 rupees">₹500</button>
              <button type="button" class="amount-btn" data-amount="1000" aria-label="Select 1000 rupees">₹1,000</button>
              <button type="button" class="amount-btn" data-amount="2500" aria-label="Select 2500 rupees">₹2,500</button>
              <button type="button" class="amount-btn" data-amount="5000" aria-label="Select 5000 rupees">₹5,000</button>
            </div>
            <button type="submit" class="btn-submit">Support Now</button>
          </form>
        </div>
        <div class="quote-form-section">
          <div class="quote-form">
            <h3>Contact Us / Report Activity</h3>
            <form aria-label="Contact and report form">
              <div class="form-group">
                <label for="contact-name">Your Name <span aria-label="required">*</span></label>
                <input 
                  type="text" 
                  id="contact-name" 
                  name="name" 
                  required 
                  aria-required="true"
                  aria-label="Enter your full name"
                />
              </div>
              <div class="form-group">
                <label for="contact-email">Your Email <span aria-label="required">*</span></label>
                <input 
                  type="email" 
                  id="contact-email" 
                  name="email" 
                  required 
                  aria-required="true"
                  aria-label="Enter your email address"
                />
              </div>
              <div class="form-group">
                <label for="contact-phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="contact-phone" 
                  name="phone" 
                  aria-label="Enter your phone number"
                />
              </div>
              <div class="form-group">
                <label for="contact-subject">Subject</label>
                <select id="contact-subject" name="subject" aria-label="Select contact subject">
                  <option value="general">General Inquiry</option>
                  <option value="report">Report Drug Activity</option>
                  <option value="awareness">Awareness Program</option>
                  <option value="support">Support Services</option>
                </select>
              </div>
              <div class="form-group">
                <label for="contact-message">Message <span aria-label="required">*</span></label>
                <textarea 
                  id="contact-message" 
                  name="message" 
                  required 
                  aria-required="true"
                  aria-label="Enter your message"
                ></textarea>
              </div>
              <button type="submit" class="btn-submit">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;

  // Add event listeners for amount buttons
  setTimeout(() => {
    const amountButtons = section.querySelectorAll('.amount-btn');
    const amountInput = section.querySelector('#contribution-amount');
    
    amountButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const amount = btn.getAttribute('data-amount');
        if (amountInput) {
          amountInput.value = amount;
        }
        amountButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }, 0);

  return section;
};
