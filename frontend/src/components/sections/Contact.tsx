
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Camera,
  Send,
} from "lucide-react";

import "./css/Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-label">
            <span className="label-dot"></span>
            CONTACT US
          </span>

          <h2>
            Have a project
            <br />
            in <span>mind?</span>
          </h2>

          <p>
            Tell us about your idea. Let's turn it into
            something meaningful and impactful.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-info-top">
              <span>LET'S WORK TOGETHER</span>
              <h3>
                Good ideas deserve
                <br />
                great execution.
              </h3>
              <p>
                Whether you need a website, a digital product,
                or a creative partner, we're ready to help.
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:hello@example.com">
                <span className="contact-link-icon">
                  <Mail size={19} />
                </span>
                <span>
                  <small>EMAIL US</small>
                  <strong>hello@example.com</strong>
                </span>
                <ArrowUpRight size={19} />
              </a>

              <a href="#" target="_blank" rel="noreferrer">
                <span className="contact-link-icon">
                  <MessageCircle size={19} />
                </span>
                <span>
                  <small>WHATSAPP</small>
                  <strong>Let's chat directly</strong>
                </span>
                <ArrowUpRight size={19} />
              </a>

              <a href="#" target="_blank" rel="noreferrer">
                    <span className="contact-link-icon">
                        <Camera size={19} />
                    </span>
                    <span>
                        <small>INSTAGRAM</small>
                        <strong>Follow our journey</strong>
                    </span>
                    <ArrowUpRight size={19} />
                </a>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="form-heading">
              <span>01 / START A PROJECT</span>
              <h3>Tell us what you need.</h3>
            </div>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-service">What service do you need?</label>
              <select id="contact-service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Website Development</option>
                <option>UI/UX Design</option>
                <option>Landing Page</option>
                <option>E-Commerce</option>
                <option>Backend & Database</option>
                <option>Website Maintenance</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Project Details</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us a little about your project..."
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>

            <p className="form-note">
              This form is currently a design preview. Message delivery
              will be connected later.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
