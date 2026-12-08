
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import penguins from '../../assets/kaboomi-penguins.png';
import './css/Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <img className="hero-penguins" src={penguins} alt="" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-content">
          {/* <span className="hero-eyebrow">
            <span className="hero-dot" />
            DIGITAL CREATIVE STUDIO
          </span> */}

          <h1>
            We build digital
            <br />
            experiences that
            <br />
            <span>move businesses.</span>
          </h1>

          <p className="hero-description">
            We design and develop meaningful digital solutions
            that help brands grow, connect, and stand out.
          </p>

          <div className="hero-actions">
            <a href="#works" className="hero-primary">
              Explore Our Work <ArrowUpRight size={18} />
            </a>

            <a href="#services" className="hero-secondary">
              Discover Services
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGN. DEVELOP. DELIVER.</span>
          <a href="#services">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
