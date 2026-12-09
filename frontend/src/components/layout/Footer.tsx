import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Camera,
  MessageCircle,
} from "lucide-react";

import brandLogo from "../../assets/Kaboomi.png";
import "./css/Footer.css";

const EMAIL = "kaboomistudios@gmail.com";
const WHATSAPP_NUMBER = "6285798162625";
const INSTAGRAM_URL = "https://www.instagram.com/kaboomistudios/";

const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/#home" className="footer-logo">
              <img
                src={brandLogo}
                alt="Kaboomi Studios"
                className="brand-logo-image"
              />
            </a>

            <p>
              We build meaningful digital experiences
              through design, technology, and creativity.
            </p>

            <a href="/#contact" className="footer-cta">
              Start a project <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="footer-navigation">
            <div className="footer-column">
              <span className="footer-label">EXPLORE</span>

              <a href="/#home">Home</a>
              <a href="/#services">Services</a>
              <a href="/#works">Our Works</a>
              <a href="/#pricing">Pricing</a>
              <a href="/#about">About Us</a>
              <a href="/#team">Our Team</a>
            </div>

            <div className="footer-column">
              <span className="footer-label">GET IN TOUCH</span>

              <a
                href="/#contact"
                className="footer-contact-link"
              >
                Contact
              </a>

              <a
                href={emailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <Mail size={15} />
                Email Us
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <Camera size={15} />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} KABOOM! STUDIOS. All rights reserved.
          </p>

          <a href="/#home" className="footer-back-top">
            BACK TO TOP <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
