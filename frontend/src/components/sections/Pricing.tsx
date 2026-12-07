
import {
  ArrowUpRight,
  Check,
  Sparkles,
} from 'lucide-react';

import './css/Pricing.css';

const plans = [
  {
    number: '01',
    name: 'Starter',
    description:
      'A great starting point for individuals and small businesses building their online presence.',
    price: 'Custom Quote',
    popular: false,
    features: [
      'Responsive website',
      'Modern UI design',
      'Up to 5 pages',
      'Basic contact form',
      'Basic SEO setup',
      'Deployment assistance',
    ],
  },
  {
    number: '02',
    name: 'Professional',
    description:
      'For growing businesses that need a stronger digital presence and more functionality.',
    price: 'Custom Quote',
    popular: true,
    features: [
      'Everything in Starter',
      'Custom UI/UX design',
      'Up to 10 pages',
      'Database integration',
      'Authentication system',
      'API integration',
      'Basic performance optimization',
    ],
  },
  {
    number: '03',
    name: 'Custom Solution',
    description:
      'Tailored digital products and web applications built around your specific requirements.',
    price: "Let's Discuss",
    popular: false,
    features: [
      'Custom web application',
      'Advanced UI/UX design',
      'Backend development',
      'Database architecture',
      'Third-party integrations',
      'Custom functionality',
      'Technical consultation',
    ],
  },
];

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="container">

        <div className="pricing-header">
          <span className="pricing-eyebrow">
            SIMPLE & TRANSPARENT
          </span>

          <div className="pricing-heading">
            <h2>
              The right plan
              <br />
              <span>for your next step.</span>
            </h2>

            <p>
              Every project is different. Choose a starting
              point, and let's find the right solution
              for your business.
            </p>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`pricing-card ${
                plan.popular ? 'pricing-popular' : ''
              }`}
              key={plan.number}
            >
              {plan.popular && (
                <div className="pricing-popular-label">
                  <Sparkles size={13} />
                  MOST POPULAR
                </div>
              )}

              <div className="pricing-card-top">
                <span className="pricing-number">
                  / {plan.number}
                </span>

                <h3>{plan.name}</h3>

                <p>{plan.description}</p>
              </div>

              <div className="pricing-price">
                <small>PROJECT PRICING</small>
                <strong>{plan.price}</strong>
                <span>Based on your project scope</span>
              </div>

              <a
                href="#contact"
                className="pricing-button"
              >
                Discuss This Plan
                <ArrowUpRight size={17} />
              </a>

              <div className="pricing-divider" />

              <div className="pricing-features">
                <span className="pricing-feature-heading">
                  WHAT'S INCLUDED
                </span>

                {plan.features.map((feature) => (
                  <div
                    className="pricing-feature"
                    key={feature}
                  >
                    <Check size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="pricing-bottom">
          <div>
            <strong>Need something different?</strong>
            <p>
              Tell us about your idea. We'll help you
              find the right approach.
            </p>
          </div>

          <a href="#contact">
            Get a custom quote
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
