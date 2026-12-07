
import {
  Code2,
  Palette,
  PanelsTopLeft,
  ShoppingCart,
  Database,
  Settings,
  ArrowUpRight,
} from 'lucide-react';

import './css/Services.css';

const services = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive, and high-performance websites built to support your business goals.',
    icon: Code2,
    tags: ['React', 'TypeScript', 'Responsive'],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description:
      'Thoughtful interfaces and user experiences that make your digital product intuitive and engaging.',
    icon: Palette,
    tags: ['Wireframe', 'Prototyping', 'Design'],
  },
  {
    number: '03',
    title: 'Landing Page',
    description:
      'Focused landing pages designed to introduce your brand, present your offer, and convert visitors.',
    icon: PanelsTopLeft,
    tags: ['Business', 'Campaign', 'Conversion'],
  },
  {
    number: '04',
    title: 'E-Commerce',
    description:
      'Online stores with organized product displays and practical shopping experiences.',
    icon: ShoppingCart,
    tags: ['Online Store', 'Products', 'Checkout'],
  },
  {
    number: '05',
    title: 'Backend & Database',
    description:
      'Reliable application logic, database structures, and API integrations for your digital products.',
    icon: Database,
    tags: ['API', 'Database', 'Integration'],
  },
  {
    number: '06',
    title: 'Website Maintenance',
    description:
      'Ongoing updates, bug fixes, performance improvements, and technical support for your website.',
    icon: Settings,
    tags: ['Updates', 'Bug Fixes', 'Support'],
  },
];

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
            const Icon = service.icon;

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
