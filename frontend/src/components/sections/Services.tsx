
import {
  Code2,
  Palette,
  PanelsTopLeft,
  ShoppingCart,
  Database,
  Settings,
  ArrowUpRight,
} from 'lucide-react';

import { services } from '../../data/services';
import './css/Services.css';

const serviceIcons = {
  code: Code2,
  palette: Palette,
  layout: PanelsTopLeft,
  'shopping-cart': ShoppingCart,
  database: Database,
  settings: Settings,
};

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-header">
          <div className="services-heading">
            <span className="services-eyebrow">
              WHAT WE DO
            </span>

            <h2>
              Solutions built
              <br />
              for <span>your next move.</span>
            </h2>
          </div>

          <p className="services-intro">
            From the first idea to the final product,
            we create digital solutions that help
            businesses move forward.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon =
              serviceIcons[
                service.icon as keyof typeof serviceIcons
              ];

            return (
              <article
                className="service-card"
                key={service.number}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    / {service.number}
                  </span>

                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </div>

                <div className="service-card-bottom">
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <ArrowUpRight
                    className="service-arrow"
                    size={20}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="services-footer">
          <span>HAVE A DIFFERENT IDEA?</span>

          <a href="#contact">
            Let's discuss your project
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
